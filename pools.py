"""Daily token pool discovery. Match both workchain and jetton master."""
import json
import math
import os
from pathlib import Path
from urllib.parse import urlencode, quote
from urllib.request import Request, urlopen

from assets import MASTER, fetch
from scripts.request_budget import remaining
from scripts.project_runtime import canonical_address

NATIVE = "EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c"
VENUES = {"dedust": "DeDust", "dedust_v2": "DeDust", "stonfi": "STON.fi", "stonfi_v2": "STON.fi", "tonco": "TONCO", "tonco_v2": "TONCO", "mooncx": "Moon.cx", "moon": "Moon.cx", "bidask": "BidAsk", "coffee": "Swap.coffee"}


def normalize_venue(name):
    key = name.lower()
    for fragment, venue in (("ston.fi", "STON.fi"), ("dedust", "DeDust"),
                            ("tonco", "TONCO"), ("moon", "Moon.cx")):
        if fragment in key:
            return venue
    return "Swap.coffee" if key.replace(" ", "").replace(".", "") in ("swapcoffee", "coffee") else name


def number(value):
    if value is None:
        return None
    value = float(value)
    if not math.isfinite(value) or value < 0:
        raise ValueError("Invalid pool quantity")
    return value


def matching(address, sides, dex, master, usd):
    sides = [{**s, "address": NATIVE if s["address"] in (None, "TON") else s["address"]} for s in sides]
    addresses = [canonical_address(s["address"]) for s in sides]
    if addresses.count(canonical_address(master)) != 1:
        return None
    other = sides[1 - addresses.index(canonical_address(master))]
    canonical_address(address)
    return {"address": address, "token": other["address"] or NATIVE,
            "symbol": other["symbol"], "dex": dex, "liquidityUsd": number(usd)}


def indexed(master):
    return parse_indexed(fetch(f"/token-pairs/v1/ton/{master}", api="https://api.dexscreener.com", attempts=1), master)


def parse_indexed(pairs, master):
    if not isinstance(pairs, list):
        raise ValueError("Invalid pair list")
    rows = []
    for pair in pairs:
        if pair["chainId"] != "ton" or pair["dexId"] not in VENUES:
            continue
        sides = [pair["baseToken"], pair["quoteToken"]]
        liquidity = pair.get("liquidity") or {}
        row = matching(pair["pairAddress"], sides, VENUES[pair["dexId"]], master, liquidity.get("usd"))
        if row:
            row["source"] = "DEX Screener"
            if (pair.get("volume") or {}).get("h24") is not None:
                row.update(volume24hUsd=number(pair["volume"]["h24"]), volumeSource="DEX Screener")
            row["reserves"] = [{"symbol": side["symbol"], "amount": number(liquidity[key])}
                               for key, side in zip(("base", "quote"), sides) if liquidity.get(key) is not None]
            url = pair.get("url", "")
            if url.startswith("https://dexscreener.com/ton/") and url.rsplit("/", 1)[1].lower() == row["address"].lower():
                row["analytics"] = url
            rows.append(row)
    return rows


def moon(master):
    payload = fetch("/v1/pools", api="https://gw.moon.cx", attempts=1)
    if payload.get("incompleteTypes") or not isinstance(payload["groups"], list):
        raise ValueError("Incomplete Moon.cx catalogue")
    rows = []
    for group in payload["groups"]:
        for pool in group["pools"]:
            sides = [pool.get(k) or group[k] for k in ("token0", "token1")]
            row = matching(pool["id"], sides, "Moon.cx", master, pool.get("tvlUsd"))
            if row:
                rows.append(row)
    return rows


def tonco(master):
    query = "{ pools { address jetton0 { address symbol } jetton1 { address symbol } } }"
    request = Request("https://indexer.tonco.io/", data=json.dumps({"query": query}).encode(),
                      headers={"Content-Type": "application/json", "Accept": "application/json"})
    with urlopen(request, timeout=remaining(15)) as response:
        payload = json.load(response)
    if payload.get("errors") or not isinstance(payload["data"]["pools"], list):
        raise ValueError("Incomplete TONCO catalogue")
    rows = []
    for pool in payload["data"]["pools"]:
        row = matching(pool["address"], [pool["jetton0"], pool["jetton1"]], "TONCO", master, None)
        if row:
            rows.append(row)
    return rows


def by_address(master, addresses):
    """Recheck each historical pair even if token-wide results omit it."""
    rows, failed = [], []
    for offset in range(0, len(addresses), 30):
        batch = addresses[offset:offset+30]
        try:
            payload = fetch("/latest/dex/pairs/ton/"+",".join(quote(a, safe=":") for a in batch),
                            api="https://api.dexscreener.com", attempts=1)
            found = parse_indexed(payload.get("pairs") or [], master)
            wanted = {canonical_address(a) for a in batch}
            exact = [p for p in found if canonical_address(p["address"]) in wanted]
            rows.extend(exact)
            seen = {canonical_address(p["address"]) for p in exact}
            failed.extend(a for a in batch if canonical_address(a) not in seen)
        except (OSError, ValueError, KeyError, TypeError):
            failed.extend(batch)
    return rows, failed


def swap_request(path):
    headers = {"Accept": "application/json", "User-Agent": "TON-observatory/2.0"}
    key = os.getenv("SWAP_COFFEE_API_KEY")
    if key:
        headers["X-Api-Key"] = key
    # No browser credentials; use the existing optional per-repo secret or public API.
    with urlopen(Request("https://backend.swap.coffee"+path, headers=headers), timeout=remaining(15)) as response:
        return json.load(response)


def swap_catalog(master):
    all_rows = []
    total = None
    for page in range(1, 21):
        query = urlencode({"search_text":master,"trusted":"false","size":100,"page":page})
        groups = swap_request("/v1/yield/pools?"+query)
        if not isinstance(groups, list) or len(groups) != 1:
            raise ValueError("Unexpected Swap.coffee groups")
        group = groups[0]
        if total is None: total = int(group["total_count"])
        if int(group["total_count"]) != total:
            raise ValueError("Pool list changed during pagination")
        chunk = group["pools"]
        if not isinstance(chunk, list): raise ValueError("Invalid pool list")
        all_rows.extend(chunk)
        if len(all_rows) >= total:
            if len(all_rows) != total or len({canonical_address(p["address"]) if p.get("pool") and p.get("protocol") in VENUES else (p.get("protocol"), str(p["address"])) for p in all_rows}) != total:
                raise ValueError("Incomplete or duplicate pool pagination")
            break
        if not chunk: raise ValueError("Incomplete Swap.coffee pagination")
    else: raise ValueError("Swap.coffee pagination limit")
    try:
        stats = swap_request("/v1/dextrades/"+quote(master,safe="")+"/pools")
        if not isinstance(stats,list): raise ValueError("Invalid Swap.coffee volumes")
        stats_error = False
    except (OSError, ValueError, KeyError, TypeError):
        stats, stats_error = [], True
    return {"groups":[{"total_count":total,"pools":all_rows}],"top":stats,
            "poolsTotal":len(stats),"statsUnavailable":stats_error}


def merge_swap(section, proof, master=MASTER):
    """Add identities and volume evidence, without fabricating reserves or zero TVL."""
    now = int(proof["checkedAt"])
    if section.get("crosscheck",{}).get("checkedAt",0) >= now:
        return section
    rows = {canonical_address(p["address"]):dict(p) for p in section.get("rows",[])}
    stats = {canonical_address(x["pool"]):x for x in proof.get("top",[]) if x.get("tokens")}
    found, conflicts = set(), []
    for group in proof["groups"]:
        if int(group["total_count"]) != len(group["pools"]): raise ValueError("Incomplete pool crosscheck")
        for p in group["pools"]:
            dex = VENUES.get(p["protocol"])
            if not dex or not p.get("pool") or len(p["tokens"]) != 2: continue
            if any(t["address"]["blockchain"]!="ton" for t in p["tokens"]): continue
            sides = [{"address":NATIVE if t["address"]["address"]=="native" else t["address"]["address"],"symbol":t["metadata"]["symbol"]} for t in p["tokens"]]
            tvl = number(p.get("pool_statistics",{}).get("tvl_usd"))
            candidate = matching(p["address"],sides,dex,master,tvl if tvl and tvl>0 else None)
            if not candidate: continue
            key = canonical_address(p["address"]);found.add(key)
            old = rows.get(key)
            if old and (canonical_address(old["token"])!=canonical_address(candidate["token"]) or normalize_venue(old["dex"])!=dex):
                conflicts.append(key); old["indexDisagreement"]=True; continue
            row = dict(old) if old else {**candidate,"source":"Swap.coffee","asOf":now}
            row["swapCheckedAt"] = now
            row["swapTvlUsd"] = tvl
            row["poolVersion"] = p["protocol"]
            if old and old.get("liquidityUsd",0) is not None and number(old.get("liquidityUsd",0))>0 and tvl==0:
                row["indexDisagreement"]=True; conflicts.append(key)
            elif old and tvl is not None and tvl>0 and old.get("liquidityUsd") is not None and abs(tvl-number(old["liquidityUsd"]))>max(1,number(old["liquidityUsd"])*.2):
                row["indexDisagreement"]=True; conflicts.append(key)
            else: row.pop("indexDisagreement",None)
            if tvl is not None and tvl>0:
                row.update(liquidityUsd=tvl,liquidityAsOf=now)
            trade = stats.get(key)
            if trade and normalize_venue(VENUES.get(trade["dex"],trade["dex"]))==dex:
                addresses = {canonical_address(NATIVE if t["address"]=="native" else t["address"]) for t in trade["tokens"]}
                if addresses=={canonical_address(master),canonical_address(candidate["token"])}:
                    row.update(volume24hUsd=number(trade["volume_24h_usd"]),volumeSource="Swap.coffee",volumeAsOf=now)
            rows[key]=row
    return {**section,"rows":list(rows.values()),"crosscheck":{"checkedAt":now,"source":"Swap.coffee","catalogueCount":len(found),"statsCount":proof.get("poolsTotal"),"conflicts":conflicts,"catalogueComplete":True,"statsUnavailable":proof.get("statsUnavailable",False),"complete":False}}


def seed_crosscheck(section, now):
    path=Path(__file__).resolve().parent/"data/pool-crosscheck.json"
    if path.exists():
        proof = json.loads(path.read_text())
        if int(proof["checkedAt"]) <= now:
            return merge_swap(section,proof)
    return section


def collect(now, previous=None, master=MASTER):
    previous = seed_crosscheck(previous or {}, now)
    groups = dict(previous.get("venues", {}))
    rows = {canonical_address(p["address"]): {**p, "dex": normalize_venue(p["dex"]),
                                             "liquidityUsd": number(p.get("liquidityUsd")),
                                             "source": p.get("source", previous.get("source", "GeckoTerminal")),
                                             "asOf": p.get("asOf", previous.get("asOf", 0))}
            for p in previous.get("rows", [])}
    successes = []
    failed = []
    for source, reader, venues in (("DEX Screener", indexed, ["STON.fi", "DeDust"]),
                                   ("Moon.cx", moon, ["Moon.cx"]), ("TONCO", tonco, ["TONCO"])):
        try:
            found = reader(master)
        except (OSError, ValueError, KeyError, TypeError) as error:
            failed.append(source)
            print(source, type(error).__name__, flush=True)
            continue
        successes.append(source)
        for venue in venues:
            groups[venue] = {"asOf": now, "complete": source != "DEX Screener"}
        for pool in found:
            key = canonical_address(pool["address"])
            old = rows.get(key, {})
            if source != "DEX Screener" and old.get("asOf") == now:
                pool = {**pool, **old}
            elif pool.get("liquidityUsd") is None and old.get("liquidityUsd") is not None:
                # The discovery proves the pair exists, not that its last known
                # reserve valuation is current. Keep the older proof unchanged.
                continue
            rows[key] = {**old, **pool, "asOf": now, "source": pool.get("source", source)}
            if "volume24hUsd" in pool: rows[key]["volumeAsOf"] = now
    # Token-wide indexes are not exhaustive. Query missed pools by exact contract.
    stale = [p["address"] for p in rows.values() if p.get("asOf") != now]
    resolved, missing = by_address(master, stale)
    for pool in resolved:
        key = canonical_address(pool["address"])
        old = rows[key]
        if canonical_address(old["token"]) != canonical_address(pool["token"]):
            missing.append(pool["address"]); continue
        if pool.get("liquidityUsd") is None and old.get("liquidityUsd") is not None:
            # A pair identity alone cannot replace its previous reserve valuation.
            missing.append(pool["address"])
            rows[key] = {**old, "pairCheckedAt": now}
            if "volume24hUsd" in pool:
                rows[key].update(volume24hUsd=pool["volume24hUsd"],volumeAsOf=now,volumeSource="DEX Screener")
            continue
        rows[key] = {**old, **pool, "asOf": now, "source": "DEX Screener"}
        if "volume24hUsd" in pool: rows[key]["volumeAsOf"] = now
    section = {**previous,"asOf":now if successes or resolved else previous.get("asOf",0),"rows":list(rows.values()),"venues":groups,"failed":failed,"unresolved":missing}
    try:
        proof = {**swap_catalog(master), "checkedAt":now}
        section=merge_swap(section,proof,master)
        if proof.get("statsUnavailable"): failed.append("Swap.coffee volumes")
        successes.append("Swap.coffee")
    except (OSError, ValueError, KeyError, TypeError):
        failed.append("Swap.coffee")
    if not successes and not resolved:
        raise ValueError("Pool sources unavailable")
    section["asOf"]=now
    section["failed"]=failed
    return section
