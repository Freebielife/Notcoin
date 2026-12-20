/* Estimated valuation in TON or USD, with no external chart library. */
(function(root){
  function candleSeries(snapshot,duration,buckets,currency){
    const market=snapshot.market,primary=snapshot.methodology?.primary_pool||"EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2";
    const supply=Number(snapshot.holders?.totalSupply);
    if(!market||market.token!==snapshot.token||market.primaryPool!==primary||!(supply>0)||!Number.isFinite(supply)||!(duration>0))return null;
    const options=Object.values(market.candles?.[currency.toLowerCase()]||{}).filter(v=>v.pool===primary&&v.asOf>0&&Date.now()/1000-v.asOf<86400&&v.candles?.length).sort((a,b)=>a.resolution-b.resolution);
    const covering=v=>v.candles[0].time<=v.asOf-duration&&v.candles.at(-1).time+v.resolution>=v.asOf;
    const section=options.find(covering);
    if(!section)return null;
    const end=section.asOf,start=end-duration,resolution=section.resolution;
    const rows=section.candles.filter(r=>r.time+resolution>start&&r.time<=end);
    if(!rows.length||rows.some(r=>!['open','high','low','close'].every(k=>Number.isFinite(r[k])&&r[k]>0)||r.low>Math.min(r.open,r.close)||r.high<Math.max(r.open,r.close)))return null;
    const points=[];
    for(const r of rows){
      // OHLC records contain extrema, not their intrabar timestamps. Show both at the bar time.
      const time=Math.max(start,r.time),finish=Math.min(end,r.time+resolution);
      points.push({time,cap:r.open*supply},{time,cap:r.low*supply},{time,cap:r.high*supply},{time:finish,cap:r.close*supply});
    }
    const groups=new Map();
    for(const point of points){const key=Math.floor((point.time-start)/duration*buckets);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(point);}
    const reduced=[];
    for(const group of groups.values()){
      const picked=new Set([group[0],group.at(-1),group.reduce((a,b)=>a.cap<b.cap?a:b),group.reduce((a,b)=>a.cap>b.cap?a:b)]);
      reduced.push(...group.filter(p=>picked.has(p)));
    }
    const latest=section.candles.filter(r=>r.time<=end&&r.trades>0).at(-1);
    return {supply,end,start,latest:latest?{time:latest.time}:null,latestCap:rows.at(-1).close*supply,points:reduced,
      change:(rows.at(-1).close/rows[0].open-1)*100,partial:false,tradeCount:rows.reduce((n,r)=>n+r.trades,0),
      low:Math.min(...rows.map(r=>r.low))*supply,high:Math.max(...rows.map(r=>r.high))*supply,candleRows:rows,resolution};
  }
  function marketCapSeries(snapshot, duration, buckets=60, currency="TON"){
    const indexed=candleSeries(snapshot,duration,buckets,currency);if(indexed)return indexed;
    const supply=Number(snapshot.holders?.totalSupply), end=Number(snapshot.trades?.asOf), start=end-duration;
    const validSupply=Number.isFinite(supply)&&supply>0;
    const rates=snapshot.rates?.rows||[];
    function usdAt(time){
      let start=0,end=rates.length;
      while(start<end){
        const middle=(start+end)>>1;
        if(rates[middle][0]<=time)start=middle+1;
        else end=middle;
      }
      const rate=rates[start-1];
      return rate&&time-rate[0]<=2*86400?rate[1]:null;
    }
    const primary=snapshot.methodology?.primary_pool||"EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2";
    const rows=(snapshot.trades?.rows||[]).filter(r=>
      r.pool===primary&&Number.isFinite(r.time)&&r.time<=end&&
      Number.isFinite(Number(r.tokenAmount))&&Number(r.tokenAmount)>0&&Number.isFinite(Number(r.quoteAmount??r.ton))&&Number(r.quoteAmount??r.ton)>0)
      .slice().sort((a,b)=>a.time-b.time||(a.lt||"").localeCompare(b.lt||"",undefined,{numeric:true})||a.tx.localeCompare(b.tx));
    function value(row,time=row.time){
      const stable=row.quote==="USDT";
      const rate=stable?(currency==="USD"?1:usdAt(time)):(currency==="USD"?usdAt(time):1);
      return rate===null?null:Number(row.quoteAmount??row.ton)/Number(row.tokenAmount)*supply*(stable&&currency==="TON"?1/rate:rate);
    }
    const latest=rows.at(-1);
    const result={supply,end,start,latest,latestCap:validSupply&&latest?value(latest,end):null,points:[],change:null,partial:true,tradeCount:0};
    if(!validSupply||!Number.isFinite(end)||!Number.isFinite(duration)||duration<=0) return result;
    const before=rows.filter(r=>r.time<=start).at(-1);
    const within=rows.filter(r=>r.time>=start);
    const points=within.map(row=>({time:row.time,cap:value(row),row})).filter(point=>point.cap!==null);
    result.tradeCount=within.length;
    const startingCap=before?value(before,start):null;
    const missingRate=points.length<within.length;
    if(before&&before.time<start&&startingCap!==null) points.unshift({time:start,cap:startingCap,row:before});
    if(latest&&latest.time<end&&result.latestCap!==null&&(currency==="USD"||latest.quote==="USDT")){
      points.push({time:end,cap:result.latestCap,row:latest});
    }
    if(!points.length)return result;
    result.partial=snapshot.trades.complete===false || startingCap===null || snapshot.trades.since>start || missingRate;
    result.low=points.reduce((min,p)=>Math.min(min,p.cap),Infinity); result.high=points.reduce((max,p)=>Math.max(max,p.cap),0);
    const first=points[0], last=points.at(-1);
    if(points.length>1||(!result.partial&&before)) result.change=(last.cap/first.cap-1)*100;
    // Keep each interval's first, last, low and high so a large trade cannot disappear.
    const groups=new Map();
    for(const p of points){
      const key=Math.floor((p.time-start)/duration*buckets);
      if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push(p);
    }
    for(const group of groups.values()){
      const picked=new Set([group[0],group.at(-1),group.reduce((a,b)=>a.cap<b.cap?a:b),group.reduce((a,b)=>a.cap>b.cap?a:b)]);
      result.points.push(...group.filter(p=>picked.has(p)));
    }
    return result;
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={marketCapSeries};
  else root.marketCapSeries=marketCapSeries;
})(globalThis);
