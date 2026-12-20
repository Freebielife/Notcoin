"""Idempotent data migration, applied to the latest snapshot at build time.

Keep concurrent refreshes intact. Never certify historical aggregate DeDust
amounts as pool-event amounts, or overwrite a newer pool crosscheck with a seed.
"""
import json
import os
from pathlib import Path


def atomic(path, value):
    path=Path(path)
    path.parent.mkdir(parents=True,exist_ok=True)
    temporary=path.with_name(path.name+'.tmp')
    temporary.write_text(json.dumps(value,ensure_ascii=False,separators=(',',':'),allow_nan=False))
    os.replace(temporary,path)


def prepare(root, snapshot):
    root=Path(root)
    section=snapshot.get('trades',{})
    legacy=[r for r in section.get('rows',[]) if r.get('dex')=='DeDust'
            and r.get('priceSource')!='dedust_pool_event']
    changed=False
    if legacy:
        path=root/'data/legacy-unverified-dedust.json'
        archive=json.loads(path.read_text()) if path.exists() else {
            'reason':'Historical aggregate amounts require pool-event verification; excluded from live quotes and totals',
            'rows':[]}
        rows={r['tx']:r for r in archive['rows']}
        rows.update({r['tx']:r for r in legacy})
        archive['rows']=list(rows.values())
        # The archive must be written before any evidence is removed.
        atomic(path,archive)
        section['rows']=[r for r in section['rows'] if r not in legacy]
        changed=True
    if section.get('asOf') and (legacy or snapshot.get('dataMigrations',{}).get('dedustPoolEvents')!=2):
        section['complete']=False
        history=snapshot.setdefault('tradeHistory',{})
        states=history.setdefault('byPool',{})
        import trades
        for pool,(dex,_) in trades.POOLS.items():
            if dex=='dedust':
                states.pop(pool,None)
                section.setdefault('coveredPools',{}).pop(pool,None)
                section.setdefault('poolAsOf',{}).pop(pool,None)
        # Preserve valid primary-pool history, while the missing DEX is backfilled.
        if trades.PRIMARY not in states:
            states[trades.PRIMARY]={'beforeLt':'0','since':section['since'],
                                  'complete':section['since']<=section['asOf']-366*86400}
        history['complete']=False
        section['complete']=False
        snapshot.setdefault('dataMigrations',{})['dedustPoolEvents']=2
        snapshot['errors']=sorted(set(snapshot.get('errors',[]))|{'tradeHistory'})
        changed=True
    seed=root/'data/pool-crosscheck.json'
    if seed.exists():
        proof=json.loads(seed.read_text())
        if snapshot.get('pools',{}).get('crosscheck',{}).get('checkedAt',0)<proof['checkedAt']:
            import pools
            section=pools.merge_swap(snapshot.get('pools',{}),proof)
            section['asOf']=max(section.get('asOf',0),proof['checkedAt'])
            snapshot['pools']=section
            changed=True
    seed=root/'data/swap-market-seed.json'
    if seed.exists():
        import swap_market
        market=swap_market.apply_seed(snapshot.get("market"),json.loads(seed.read_text()))
        if market!=snapshot.get("market"):
            snapshot["market"]=market
            snapshot["updated"]=max(snapshot.get("updated",0),market["asOf"])
            changed=True
    if changed:
        # Migration changes the interpretation of existing evidence, not its age.
        atomic(root/'data/snapshot.json',snapshot)
    return snapshot
