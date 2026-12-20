const {test}=require('node:test');
const assert=require('node:assert/strict');
const {marketCapSeries}=require('../web/market-cap.js');
const row=(time,project,ton=1)=>({pool:"EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2",time,tokenAmount:String(project),ton:String(ton),tx:String(time),kind:'buy'});
const snapshot=rows=>({holders:{totalSupply:'1000000'},trades:{asOf:200,since:1,rows}});
test('fewer tokens per TON raises valuation; baseline uses the last earlier trade',()=>{
 const d=marketCapSeries(snapshot([row(190,50),row(90,100)]),100);
 assert.equal(d.latestCap,20000);assert.equal(d.change,100);assert.equal(d.points[0].time,100);assert.equal(d.points[0].row.time,90);assert.equal(d.partial,false);
});
test('missing supply does not fabricate a market cap',()=>{
 const s=snapshot([row(190,50)]);delete s.holders;
 assert.equal(marketCapSeries(s,100).latestCap,null);assert.deepEqual(marketCapSeries(s,100).points,[]);
});
test('same bucket retains a spike followed by a return to the initial level',()=>{
 const d=marketCapSeries(snapshot([row(110,100),row(111,10),row(112,200),row(113,100)]),100,1);
 assert.equal(d.high,100000);assert.equal(d.low,5000);assert.equal(d.points.length,4);
});
test('no recent trades carries last observed value and reports zero new trades',()=>{
 const d=marketCapSeries(snapshot([row(90,100)]),100);
 assert.equal(d.latestCap,10000);assert.equal(d.tradeCount,0);assert.equal(d.change,0);assert.equal(d.points[0].time,100);
});
test('incomplete history is marked partial and invalid/future rows are excluded',()=>{
 const d=marketCapSeries(snapshot([row(120,100),row(190,50),row(195,0),row(210,1)]),100);
 assert.equal(d.partial,true);assert.equal(d.tradeCount,2);assert.equal(d.latest.time,190);assert.equal(d.change,100);
});
test('historical estimate deliberately uses the supplied current total supply',()=>{
 const s=snapshot([row(90,100),row(190,50)]);const a=marketCapSeries(s,100);s.holders.totalSupply='500000';const b=marketCapSeries(s,100);
 assert.equal(b.latestCap,a.latestCap/2);assert.equal(b.change,a.change);
});
test('USD uses the applicable historical rate and filters other pool prices',()=>{
 const s=snapshot([
  {...row(90,100),dex:'STON.fi'},
  {...row(170,50),dex:'STON.fi'},
  {...row(190,10),dex:'DeDust',pool:'other-pool'}
 ]);
 s.rates={rows:[[80,2],[150,3],[180,4]]};
 const d=marketCapSeries(s,100,60,'USD');
 assert.deepEqual(d.points.map(p=>p.cap),[20000,60000,80000]);
 assert.equal(d.latestCap,80000);
 assert.equal(d.change,300);
});
test('USD stays empty without rates and TON remains available',()=>{
 const s=snapshot([row(190,100)]);
 assert.equal(marketCapSeries(s,100,60,'USD').latestCap,null);
 assert.equal(marketCapSeries(s,100).latestCap,10000);
});

const marketFixture=()=>{
 const pool=row(1,1).pool,now=Math.floor(Date.now()/1000/60)*60+30;
 const bars=[{time:now-150,open:2,high:8,low:1,close:3,volume:20,trades:1},{time:now-90,open:3,high:3,low:3,close:3,volume:0,trades:0},{time:now-30,open:3,high:3,low:3,close:3,volume:0,trades:0}];
 return {token:'NOT',holders:{totalSupply:'100'},market:{token:'NOT',primaryPool:pool,asOf:now,candles:{usd:{minute:{pool,asOf:now,resolution:60,candles:bars}},ton:{minute:{pool,asOf:now,resolution:60,candles:bars.map(r=>({...r,open:r.open*2,high:r.high*2,low:r.low*2,close:r.close*2}))}}}}};
};
test('indexed OHLC retains extrema and does not count flat fills as fresh trades',()=>{
 const s=marketFixture(),d=marketCapSeries(s,120,1,'USD');
 assert.equal(d.latestCap,300);assert.equal(d.low,100);assert.equal(d.high,800);assert.equal(d.change,50);
 assert.equal(d.latest.time,s.market.asOf-150);assert.equal(d.tradeCount,1);assert.equal(d.partial,false);
 assert(d.points.some(p=>p.cap===800));assert(d.points.some(p=>p.cap===100));
 assert.equal(marketCapSeries(s,120,1,'TON').latestCap,600);
});
test('wrong pool and insufficient candle history cannot supply a chart',()=>{
 const s=marketFixture();assert.equal(marketCapSeries(s,10000,1,'USD').candleRows,undefined);
 s.market.candles.usd.minute.pool='wrong';assert.equal(marketCapSeries(s,120,1,'USD').candleRows,undefined);
});
