"""One-time, fail-closed migration from Notcoin legacy to canonical TON Observatory 2.0.0.

Run only on the qa/notcoin-v2-20261217 branch, after checking out the
canonical factory at the pinned commit. It does not publish TON Storage.
Existing account history is preserved in git main and unverified DeDust
price events are quarantined from the v2 chart.
"""
from __future__ import annotations
import copy
import datetime
import json
import re
import shutil
import sys
from decimal import Decimal, InvalidOperation
from pathlib import Path

BASE=Path(__file__).resolve().parents[1]
TEMPLATE=BASE/"_template"
OUTPUT=BASE/".v2-generated"
INPUT=BASE/".v2-input"
MASTER="EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT"
TEMPLATE_COMMIT="2847f2e172147312ba205854e9e3ff04562dd5e3"
EXTRA_USDT="EQARK5MKz_MK51U5AZjK3hxhLg1SmQG2Z-4Pb7Zapi_xwmrN"
USDT="EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs"


def fail(condition, message):
    if not condition:
        raise RuntimeError(message)


def new_config():
    cfg=json.loads((BASE/"project.json").read_text())
    fail(cfg["master"]==MASTER and cfg["decimals"]==9,"Notcoin identity mismatch")
    cfg["logo_file"]="token-logo.webp"
    cfg["logo_origin"]="project_website"
    cfg["logo_source"]="https://cdn.joincommunity.xyz/explore/icons/notcoin-logo-rounded.svg"
    cfg["flag_catalog_key"]="036"
    cfg["project_description"]={
      "text":"Notcoin (NOT) — токен TON проекта Notcoin, известного игровыми инициативами внутри Telegram. На сайте проекта перечислены игры, включая Notcoin clicker. Данная обсерватория является независимым аналитическим сервисом, а не официальной площадкой Notcoin.",
      "origin":"reviewed_sources",
      "sources":["https://notcoin.org/ecosystem/","https://notcoin.org/history/"],
      "checked_at":"2026-11-22"
    }
    cfg["services"]={
      "UQD4uGNdB4a3f52mYOZf0x1nCmdd1DAvrLppL0a1cetTYCQx":"Binance",
      "EQDPfqI17W9lF-3OmAJu92GOn22BoTMdTmW6cY4s0V-ArRRY":"Bybit"
    }
    # Swap.coffee Read (2026-12-17) independently confirmed this USDT pool
    # and both pre-existing NOT/TON pools by exact jetton master.
    existing={p["address"]:p for p in cfg["pools"]}
    existing[EXTRA_USDT]={
      "address":EXTRA_USDT,"dex":"stonfi","quote":"USDT",
      "quote_master":USDT,"quote_decimals":6,
      "evidence":"Swap.coffee Read MCP search_pools and get_token_stats, 2026-12-17"
    }
    cfg["pools"]=list(existing.values())
    fail(cfg["primary_pool"] in existing and
         existing[cfg["primary_pool"]]["quote"]=="TON","Incorrect primary NOT/TON pool")
    cfg["max_html_bytes"]=2_500_000
    cfg["template_repository"]="Freebielife/TON-Observatory-Template"
    cfg["migration"]={
      "sourceMain":"2026-12-17 pre-migration",
      "factoryCommit":TEMPLATE_COMMIT,
      "marketPolicy":"Only confirmed source pool swap prices. Historical DeDust gas-inclusive events excluded until independently verified.",
      "poolComparison":"Swap.coffee Read, verified on 2026-12-17, API data not client dependency",
    }
    INPUT.mkdir(exist_ok=True)
    shutil.copy2(BASE/"web/project-logo.webp",INPUT/"token-logo.webp")
    (INPUT/"project.json").write_text(json.dumps(cfg,ensure_ascii=False,indent=2))
    return cfg


def transplant(dst, src):
    dst.parent.mkdir(parents=True,exist_ok=True)
    shutil.copy2(src,dst)


def patch_text(path,needle,replacement,required=True):
    content=path.read_text()
    if needle not in content:
        if required:
            raise RuntimeError("V2 migration anchor not found: "+str(path)+": "+needle[:110])
        return False
    path.write_text(content.replace(needle,replacement,1))
    return True


def migrate_snapshot(cfg):
    old=json.loads((BASE/"data/snapshot.json").read_text())
    fail(old.get("token")==MASTER and old.get("schema")==1,"Old data belong to another token")
    new=copy.deepcopy(old)
    configured={p["address"]:p for p in cfg["pools"]}
    rejected=[]
    kept=[]
    for item in old.get("trades",{}).get("rows",[]):
        if item.get("kind") not in ("buy","sell"):
            rejected.append(item);continue
        pool=configured.get(item.get("pool"))
        if pool is None:
            rejected.append(item);continue
        # Legacy DeDust action summaries can include unspent TON execution gas;
        # only new independently verified pool-event rows can set v2 price.
        if pool["dex"]=="dedust" and not item.get("dedust_pool_proof"):
            rejected.append(item);continue
        if item.get("dex") != ("STON.fi" if pool["dex"]=="stonfi" else "DeDust"):
            rejected.append(item);continue
        item=dict(item)
        item["quote"]=pool["quote"]
        item["quoteAmount"]=str(item.get("quoteAmount") or item.get("ton") or "0")
        try:
            fail(Decimal(str(item["quoteAmount"]))>0,"Non-positive quote")
            fail(Decimal(str(item["tokenAmount"]))>0,"Non-positive amount")
        except (InvalidOperation, RuntimeError, KeyError):
            rejected.append(item);continue
        kept.append(item)
    # This is NOT complete historical coverage across configured pools.
    trade=new.setdefault("trades",{"asOf":max(1,int(new.get("updated",1))),"since":1})
    trade["rows"]=kept
    if kept:
        trade["since"]=max(int(trade.get("since",1)),min(int(x["time"]) for x in kept))
    trade["complete"]=False
    new["engineVersion"]="2.0.0"
    new["methodology"]={
      "valuation":"FDV = latest verified configured primary pool price × token total supply; circulating supply unverified",
      "primary_pool":cfg["primary_pool"],
      "primary_quote":"TON",
      "quote":"TON uses 9 decimals and canonical USDT uses 6",
      "historical_de_dust":"Legacy DeDust summary rows quarantined; require dedust_swap pool-event proof",
      "historyCoverage":"Partial, only retained supported verified-source STON.fi rows and subsequent on-chain collections",
      "burns":"Report only confirmed notifications/zero transfers; duplicate tx counted once"
    }
    new.setdefault("errors",[])
    out=BASE/"data/snapshot.json"
    out.write_text(json.dumps(new,ensure_ascii=False,separators=(",",":")))
    return len(kept),len(rejected)


def add_burn_panel():
    page=BASE/"web/page.html"
    html=page.read_text()
    fail('<section id="pools"' in html,"Missing v2 trading pools section")
    html=html.replace('<section id="pools"',
      '<section id="burned" class="panel resources" aria-labelledby="burnTitle">'
      '<h2 id="burnTitle" class="withOldIcon"></h2>'
      '<div id="burnSummary"></div><small id="burnValuation"></small>'
      '</section>\n<section id="pools"',1)
    fail('id="nav"' in html,"Missing main nav")
    # Burn link is placed directly before pools in the nav, separated from flags.
    token='<a href="#pools" data-t="navLiquidity">'
    fail(token in html,"Burn navigation anchor missing")
    html=html.replace(token,'<a href="#burned" id="burnNav" class="withOldIcon"></a>'+token,1)
    page.write_text(html)
    app=BASE/"web/app.js"
    js=app.read_text()
    snippet="""
function renderBurnSummary(){
 const ru=lang==="ru", panel=$("burnSummary");
 const seen=new Set(),all=[];
 for(const [key,kind] of [["zeroBurns","zero"],["burns","contract"]]){
  for(const tx of snapshot[key]?.rows||[]){
   if(seen.has(tx.tx))continue;
   seen.add(tx.tx);all.push({...tx,burnSource:kind});
  }
 }
 const units=(s)=>{
  const m=String(s||"0").match(/^(\\d+)(?:\\.(\\d{0,9}))?$/);
  return m?BigInt(m[1])*1000000000n+BigInt((m[2]||"").padEnd(9,"0")):0n;
 };
 const fmt=(n)=>{
  const base=n/1000000000n,dec=String(n%1000000000n).padStart(9,"0").replace(/0+$/,"");
  return Number(base).toLocaleString(lang)+(dec?("."+dec):"");
 };
 const known={zero:0n,contract:0n};
 for(const row of all)known[row.burnSource]+=units(row.tokenAmount);
 const confirmed=known.zero+known.contract;
 const partial=["zeroBurns","burns"].some(k=>!snapshot[k]?.complete);
 const lines=[
  [ru?"На нулевой адрес":"Sent to zero address",known.zero,"old-039"],
  [ru?"Сожжено контрактом":"Burned via contract",known.contract,"old-051"],
  [ru?"Итого сожжено":"Total burned",confirmed,"old-025"]
 ];
 $("burnTitle").textContent=$("burnNav").textContent=ru?"Сожжено":"Burned";
 panel.replaceChildren(...lines.map(([label,amount,icon])=>{
  const row=el("div",undefined,"burnLine");
  const head=el("span",undefined,"burnLabel");
  head.append(el("span",undefined,"oldIcon "+icon),el("span",label));
  const value=el("span",undefined,"burnValue");
  value.append(brandMarkNode("project"),el("strong",(!amount&&!all.length&&!(!partial)?
   (ru?"0":"0") : (!amount&&partial?"—":fmt(amount)))+" NOT"));
  row.append(head,value);return row;
 }));
 const totals=Number(confirmed)/1e9, supply=Number(snapshot.holders?.totalSupply);
 const model=marketCapSeries(snapshot,2*day,60,"USD");
 const price=totals>0&&supply>0&&model.latestCap>0&&Date.now()/1000-(model.latest?.time||0)<=7200?
  model.latestCap/supply:null;
 $("burnValuation").textContent=(!all.length&&partial?
   (ru?"Нет проверенных данных о полной истории":"Full burn history unverified"):
   partial?(ru?"Подтверждено не менее указанного количества":"At least the stated amounts are confirmed"):
   (ru?"Полная проверка истории":"Full history verified"))+
   (price!==null?" · ≈ "+format(totals*price,2)+" USD":" · "+(ru?"USD-оценка недоступна":"USD valuation unavailable"));
}
"""
    # DOM render and live refresh must both re-evaluate confirmed burns.
    needle="function render(){"
    fail(needle in js,"Missing v2 render entry")
    js=js.replace(needle,snippet+"\n"+needle,1)
    fail("renderSupply();renderPools();" in js,"Missing v2 render chain")
    js=js.replace("renderSupply();renderPools();","renderSupply();renderBurnSummary();renderPools();",1)
    key='if(any("burns","zeroBurns"))updateBurnTotals();'
    fail(key in js,"Missing v2 burn refresh hook")
    js=js.replace(key,key+'\n  if(any("burns","zeroBurns","holders","trades","rates"))renderBurnSummary();',1)
    app.write_text(js)
    css=BASE/"web/telegram-taste.css"
    css.write_text(css.read_text()+"""
#burned{background:linear-gradient(145deg,#31251e,#162238);border-color:#705240}
#burnNav,#burnTitle{--icon:var(--old-025)}
#burnSummary{display:grid;gap:.4rem}
.burnLine{display:flex;align-items:center;justify-content:space-between;gap:.6rem;flex-wrap:wrap;
 padding:.65rem 0;border-bottom:1px solid #6a513b}
.burnLine:last-child{border-bottom:0;color:#ffdaaa}
.burnLabel{display:inline-flex;gap:.5rem;align-items:center}
.burnLabel .oldIcon{width:20px;height:20px;flex:0 0 20px}
.burnValue{display:inline-flex;align-items:center;gap:.4rem;max-width:100%;min-width:0;
 overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.burnValue strong{overflow-wrap:anywhere}
#burnValuation{color:#dcc9b5}
@media(max-width:380px){.burnLine{align-items:flex-start}.burnValue{margin-inline-start:auto}}
""")


def preserve_project_identity():
    # Keep this repo's independently audited Tonkeeper-first labeling, per-user
    # exchange sources and active smart-contract classification.
    for path in ("observatory.py","service_registry.py","common-services.json",
                 "scripts/notcoin_contracts.py","tests/test_service_registry.py",
                 "tests/test_notcoin_contracts.py","tests/test_notcoin_service_audit.py"):
        if (BASE/path).exists():
            # Already present in checked-out original repo and not replaced.
            continue
        raise RuntimeError("Missing Notcoin-specific source "+path)
    f=BASE/"scripts/refresh_observatory.py"
    patch_text(f,"import observatory\n","import observatory\nfrom scripts import notcoin_contracts\n")
    patch_text(f,"service_registry.update(snap, now, observatory.KNOWN_SERVICES)",
               "service_registry.update(snap, now, {**observatory.KNOWN_SERVICES, **observatory.USER_DECLARED_SERVICES})")
    patch_text(f,"    stage(\"badges\",",
               "    stage(\"accountTypes\", lambda prior: notcoin_contracts.collect(snap, prior, now), interval=3600)\n    notcoin_contracts.apply(snap, now)\n    save(snap)\n    stage(\"badges\",")
    # Preserve account-state classification, but show neutral terminology.
    app=BASE/"web/app.js"
    txt=app.read_text()
    needle='return typeof role==="string"&&role.trim()?role.trim():null;'
    fail(needle in txt,"Canonical v2 service-role hook absent")
    txt=txt.replace(needle,'if(role==="unclassified_contract")return lang==="ru"?"Смарт-контракт":"Smart contract";\n '+needle,1)
    txt=txt.replace('(holder&&identity?.role)||domain||name',
                    '(holder&&serviceRole(raw))||domain||identity?.directoryName||name')
    app.write_text(txt)


def main():
    import subprocess
    branch=subprocess.check_output(["git","branch","--show-current"],cwd=BASE,text=True).strip()
    fail(branch=="qa/notcoin-v2-20261217","Refusing to migrate outside QA branch")
    fail((TEMPLATE/"scripts/scaffold_observatory.py").is_file(),"Canonical factory not checked out")
    original=json.loads((BASE/"data/snapshot.json").read_text())
    cfg=new_config()
    if OUTPUT.exists():shutil.rmtree(OUTPUT)
    env=None
    # Factory is a standalone canonical source; spawn it in its own cwd.
    subprocess.run([sys.executable,"-m","scripts.scaffold_observatory",
      "--config",str(INPUT/"project.json"),"--output",str(OUTPUT)],
      cwd=TEMPLATE,check=True)
    # Overlay canonical v2 files but NEVER overwrite existing Notcoin identity
    # source, its curated labels, old data, or the working runner schedule.
    excluded={"README.md","project.json","data/snapshot.json","observatory.py",
      "service_registry.py","common-services.json",
      "tests/test_service_registry.py","scripts/notcoin_contracts.py",
      ".github/workflows/update.yml"}
    for src in OUTPUT.rglob("*"):
        if not src.is_file() or "__pycache__" in src.parts:continue
        rel=src.relative_to(OUTPUT).as_posix()
        if rel in excluded:continue
        transplant(BASE/rel,src)
    # Copy source identity and release data into the new runtime.
    generated=json.loads((OUTPUT/"project.json").read_text())
    old=copy.deepcopy(cfg)
    old.update(generated)
    old["max_html_bytes"]=2_500_000
    old["migration"]=cfg["migration"]
    old["methodology"]["historical_price_validation"]="Legacy DeDust summary swaps excluded pending pool-event verification"
    (BASE/"project.json").write_text(json.dumps(old,ensure_ascii=False,indent=2))
    kept,removed=migrate_snapshot(old)
    preserve_project_identity()
    add_burn_panel()
    readme=BASE/"README.md"
    readme.write_text(readme.read_text()+"""
\n## Observatory v2.0.0 (2026-12-17)
Migration on a dedicated QA branch from canonical
[TON-Observatory-Template](https://github.com/Freebielife/TON-Observatory-Template).
Confirmed: contract, 9 decimals, independent logo and animated TONecoFlags #036,
Telegram channel, official DEX NOT/TON and NOT/USDT pools.
Historical unverifiable DeDust TON action summaries are not promoted to prices.
The full old snapshot remains recoverable at the pre-migration main commit.
The source-attributed Tonkeeper address book and Binance/Bybit owner labels remain.
The single-page bundle has a 2.5 MB hard cap; full history is hosted on GitHub.
\n""")
    (BASE/"ENGINE_VERSION").write_text("2.0.0\n")
    for path in ("web/page.html","web/app.js","scripts/refresh_observatory.py"):
        content=(BASE/path).read_text()
        fail("NOT" in content or path.endswith("refresh_observatory.py"),"Foreign project compiled into "+path)
    print("MIGRATION_CONFIG_OK",cfg["master"],cfg["primary_pool"],flush=True)
    print("MIGRATION_SNAPSHOT",len(original.get("trades",{}).get("rows",[])),
      kept,removed,flush=True)
    print("MIGRATION_FLAG",old["branding"]["sectionFlag"],flush=True)


if __name__=="__main__":
    main()
