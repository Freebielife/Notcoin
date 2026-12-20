"""Verify the actual upload HTML, including offline and partial-data states."""
import json
import os
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path.cwd()
html=(root/'index.html').read_text()
client=(root/'data/client-snapshot.json').read_text()
full=(root/'data/snapshot.json').read_text()
expected=json.loads(client)
master=expected['token']
amount_key='ludoman' if 'Ludoman' in str(root) else 'tokenAmount'
with sync_playwright() as p:
    executable=os.getenv('CHROMIUM_EXECUTABLE')
    if not executable and not Path(p.chromium.executable_path).exists():
        executable=shutil.which('chromium')
    browser=p.chromium.launch(headless=True,executable_path=executable,args=['--no-sandbox'])
    for width in [320,390,800,1280]:
        page=browser.new_page(viewport={'width':width,'height':900})
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        def respond(route):
            url=route.request.url
            if 'client-snapshot.json' in url:
                route.fulfill(status=200,content_type='application/json',body=client)
            elif 'snapshot.json' in url:
                route.fulfill(status=200,content_type='application/json',body=full)
            else:route.abort()
        page.route('**/*',respond)
        page.set_content(html,wait_until='load')
        page.wait_for_function("syncState.phase === 'success'",timeout=20000)
        assert page.evaluate('snapshot.updated')==expected['updated']
        assert page.locator('.hero .tradeActions a').count()==2
        buys=page.locator('a[href*="ref_freebie_"]').evaluate_all('ns=>ns.map(n=>n.href)')
        assert len(buys)==2 and buys[0]==buys[1] and buys[0].endswith(master)
        assert page.locator('#discoveredPools details').count()>=4
        names=page.locator('#discoveredPools details').evaluate_all('ns=>ns.slice(0,4).map(n=>n.dataset.venue)')
        assert names==['STON.fi','DeDust','TONCO','Moon.cx'],names
        assert page.locator('#discoveredPools details[open]').count()==0
        page.locator('#discoveredPools summary').first.click()
        assert page.locator('#discoveredPools details[open]').count()==1
        # Fresh market totals, primary-pool charts and source-free pool actions.
        assert page.evaluate("snapshot.market.stats.trades_buy > 0")
        assert all(value != '—' for value in page.locator('#stats .stat b').all_text_contents()[:3])
        assert page.evaluate("['TON','USD'].every(c=>ranges.every(d=>marketCapSeries(snapshot,d,60,c).candleRows?.length>0))")
        assert page.locator('#plot svg').count()==1
        assert page.locator('#feed .operationRow').count()>0
        assert page.evaluate("indexedTradeRows().every(r=>r.wallet&&Number.isFinite(r.estimatedTokens)&&r.estimatedTokens>0)")
        cards=page.locator('.poolCard')
        assert cards.count()>3
        assert cards.evaluate_all("ns=>ns.every(n=>n.querySelectorAll('a').length===1&&n.querySelector('a').href.startsWith('https://gram.org/address/'))")
        assert not cards.evaluate_all("ns=>ns.some(n=>/Swap\\.coffee|GeckoTerminal|Screener|источник|source/i.test(n.textContent))")
        assert page.locator('a[href*="github.com/Freebielife"]').count()==0
        assert page.locator('#rank .rankingRow').count()==10
        page.locator('#holdersMore').click()
        assert page.locator('#rank .rankingRow').count()==20
        page.locator('#holdersMore').click()
        assert page.locator('#rank .rankingRow').count()==10
        assert page.locator('#burnSummary .burnLine').count()==3
        assert page.locator('#burnTitle').inner_text()=='Сожжено'
        page.locator('#en').click()
        assert page.locator('#burnTitle').inner_text()=='Burned'
        page.locator('#ru').click()
        # Same transaction in two sources must not be counted twice; retain nanounits.
        page.evaluate('''key=>{
          const tx={tx:'fixture',wallet:'0:'+ 'a'.repeat(64),[key]:'9007199254740993.000000001'};
          snapshot.burns={asOf:Math.floor(Date.now()/1000),since:1,rows:[tx]};
          snapshot.zeroBurns={asOf:Math.floor(Date.now()/1000),since:1,rows:[tx]};
          snapshot.errors=[];renderBurnSummary();
        }''',amount_key)
        values=page.locator('#burnSummary .burnValue strong').all_text_contents()
        assert values[0]==values[2] and '000000001' in values[2],values
        assert values[1].startswith('0 '),values
        # Missing evidence is not a confirmed zero.
        page.evaluate('snapshot.burns=undefined;snapshot.zeroBurns=undefined;renderBurnSummary()')
        assert all('Нет данных' in x for x in page.locator('#burnSummary .burnValue').all_text_contents())
        # A single staking source takes the full grid width and has separate amount/date.
        page.evaluate('''()=>{
          snapshot.staking={asOf:Math.floor(Date.now()/1000),principal:'123.456',source:'JVault'};
          snapshot.vesting={asOf:Math.floor(Date.now()/1000),reserved:'0',source:'TON Raffles'};
          renderSupply();
        }''')
        assert page.locator('#supply .supplyCard').count()==1
        assert page.locator('#supply .singleSupply').count()==1
        assert page.locator('#supply .supplySource').is_visible()
        assert page.locator('#supply .supplyDate').is_visible()
        invalid=page.locator('a[href]').evaluate_all("ns=>ns.map(n=>n.getAttribute('href')).filter(h=>h&&!/^(https?:|tg:|ton:|tonkeeper:|tc:|#|mailto:)/.test(h))")
        assert not invalid,invalid
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
        assert page.locator('script[src],link[rel="stylesheet"],iframe,img[src^="https:"]').count()==0
        assert not errors,errors
        (root/'build').mkdir(exist_ok=True)
        page.screenshot(path=str(root/'build'/f'acceptance-{width}.png'),full_page=True)
        page.close()
        print('Responsive V2 passed',width,flush=True)
    page=browser.new_page(viewport={'width':390,'height':900})
    page.route('**/*',lambda route:route.abort())
    page.set_content(html,wait_until='load')
    assert page.locator('#contract').is_visible()
    assert page.locator('#refreshData').is_visible()
    assert page.locator('#burnTitle').inner_text()=='Сожжено'
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    browser.close()
print('Offline rendering, links, TOP20, supply, exact burn totals and RU/EN passed')
