"use strict";
const MASTER="EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT";
const texts = {
  "ru": {
    "navLiquidity":"Торговые пулы","navSupply":"Заморозка и стейкинг","filterButton":"Фильтр", "filterByBadges":"Метки кошельков", "filterReset":"Сбросить",
    "filterHint":"При выборе нескольких меток показываются кошельки, имеющие все выбранные метки.",
    "filterSearchPlaceholder":"Найти метку…",
    "volumeTitle": "Объём сделок",
    "volumeEmpty": "За этот период сделки не найдены",
    "largeTrades": "Крупные сделки",
    "minimumSize": "От, TON",
    "walletSearch": "Поиск кошелька",
    "walletPlaceholder": "Адрес кошелька или .ton-домен",
    "walletFind": "Найти",
    "walletPending": "Проверяем кошелёк…",
    "walletInvalid": "Введите корректный адрес TON или .ton-домен.",
    "walletDomainMissing": "Домен не привязан к кошельку или не найден.",
    "walletNetwork": "Сервис TON недоступен. Попробуйте ещё раз.",
    "walletBalance": "Баланс",
    "walletBalanceUnknown": "Данные о балансе недоступны",
    "walletTop": "Место в топ‑20 держателей",
    "walletOperations": "Последние операции по токену",
    "walletNoOperations": "В загруженной истории операций нет.",
    "rankGained": "Подъём на",
    "rankLost": "Снижение на",
    "badgeLegend": "О метках",
    "noLargeTrades": "Сделок по этим условиям нет.",
    "badgeStaking": "",
    "badgeAuthor": "",
    "badgeVnuk": "",
    "badgeBlue": "",
    "badgeFragment": "Владелец NFT анонимного номера Fragment",
    "badgeOg": "Более пяти лет с первой активации кошелька.",
    "badgeBurn": "Сожжено от 1 000 токенов проекта, включая переводы на нулевой адрес.",
    "badgeArni": "",
    "badgeNapiwas": "",
    "badgeDnsLinked": "Привязан в TON DNS",
    "badgeDigits": "Четырёхзначный .ton-домен в кошельке или подтверждённая привязка в TON DNS.",
    "badgeSub": "",
    "blueCollection":"","activated":"Активация","burnBadge":"Сожжено от 1 000 токенов","toZero":"На нулевой адрес","operationDetails":"Подробности операции","supplyTitle":"Заморозка и стейкинг","supplyFrozen":"Заморожено","supplyFrozenHint":"","supplyStaked":"Стейкинг","supplyStakedHint":"","supplyUsdHint":"Оценка по последней доступной сделке и TON/USD",
    "intro": "Сделки, держатели и сжигания $NOT в сети TON.",
    "swap": "Обмен на STON.fi",
    "price": "Полная оценка NOT (FDV)",
    "summary": "NOT за 24 часа",
    "activity": "Операции",
    "wallets": "Рейтинги",
    "buy": "Покупка",
    "sell": "Продажа",
    "burn": "Сжигание",
    "holders": "Держатели",
    "sellers": "Продавцы",
    "services": "Сервисы и контракты",
    "more": "Показать ещё",
    "less": "Свернуть",
    "copy": "Копировать адрес",
    "copied": "Скопировано",
    "no": "Нет данных",
    "noTrades": "За этот период в проверенной истории нет сделок.",
    "partial": "Частичная история",
    "since": "История с",
    "updated": "Данные на",
    "none": "За период записей нет",
    "sold": "Продано NOT",
    "balance": "Баланс NOT",
    "all": "Показать все",
    "delayed": "Обновление задерживается",
    "chart": "Оценка капитализации",
    "burnCount": "Сжигания",
    "projectDirectory": "Сайт Notcoin",
    "navMarket": "Рынок",
    "links": "Полезные ссылки",
    "exploreContract": "Контракт",
    "toMarket": "Открыть рынок",
    "up": "Наверх ↑",
    "capMethod": "Последняя цена × весь выпуск (FDV). Капитализация обращения не подтверждена.",
    "capPartial": "Изменение по доступной истории",
    "capNoTrades": "Новых сделок за период нет · последний известный уровень",
    "capLow": "Минимум", "capHigh": "Максимум",
    "burnKey": "Сжигание",
    "pointHint": "Коснись графика или выбери точку стрелками ← →.",
    "activityHint": "Подтверждённые сделки в настроенных парах TON/USDT и сжигания.",
    "filterAll": "Все",
    "buys": "Покупки",
    "sells": "Продажи",
    "people": "Кошельки",
    "buyers": "покупатели",
    "sellersLabel": "продавцы",
    "volumeUnit": "Объём",
    "burnedTotal": "Сожжено",
    "events": "Операций",
    "openTx": "На gram.org",
    "allHolders": "Всего адресов",
    "holderHint": "Крупнейшие остатки NOT и доля от общего предложения.",
    "sellerHint": "Кошельки по сумме проданных NOT за выбранный период.",
    "projectResources": "Сообщество и рынок",
    "contractLabel": "Контракт NOT",
    "feedTime": "Сделки",
    "periodNames": [
      "1 час",
      "24 часа",
      "Неделя",
      "Месяц",
      "6 мес.",
      "Год"
    ],
    "dayLabels": [
      "24 часа",
      "7 дней",
      "30 дней"
    ],
    "withBadges": "Только адреса с доменной меткой",
    "noneTagged": "Среди проверенных адресов для этого фильтра записей нет."
  },
  "en": {
    "navLiquidity":"Trading pools","navSupply":"Locks and staking","filterButton":"Filter", "filterByBadges":"Wallet badges", "filterReset":"Reset",
    "filterHint":"Selecting multiple badges shows wallets that have all selected badges.",
    "filterSearchPlaceholder":"Search badges…",
    "volumeTitle": "Trade volume",
    "volumeEmpty": "No trades found for this period",
    "largeTrades": "Large trades",
    "minimumSize": "Minimum TON",
    "walletSearch": "Wallet search",
    "walletPlaceholder": "TON address or .ton domain",
    "walletFind": "Find",
    "walletPending": "Checking wallet…",
    "walletInvalid": "Enter a valid TON address or .ton domain.",
    "walletDomainMissing": "The domain was not found or has no wallet linked.",
    "walletNetwork": "TON data is unavailable. Try again.",
    "walletBalance": "Balance",
    "walletBalanceUnknown": "Balance data is unavailable",
    "walletTop": "Top 20 holder rank",
    "walletOperations": "Recent token activity",
    "walletNoOperations": "No activity in the loaded history.",
    "rankGained": "Places gained:",
    "rankLost": "Places lost:",
    "badgeLegend": "Badge guide",
    "noLargeTrades": "No trades match these filters.",
    "badgeStaking": "",
    "badgeAuthor": "",
    "badgeVnuk": "",
    "badgeBlue": "",
    "badgeFragment": "Owns a Fragment anonymous number NFT",
    "badgeOg": "Over five years since the wallet was first activated.",
    "badgeBurn": "At least 1,000 project tokens burned, including transfers to the zero address.",
    "badgeArni": "",
    "badgeNapiwas": "",
    "badgeDnsLinked": "Linked in TON DNS",
    "badgeDigits": "A four-digit .ton domain owned by the wallet or verified as linked in TON DNS.",
    "badgeSub": "",
    "blueCollection":"","activated":"Activated","burnBadge":"Burned at least 1,000 tokens","toZero":"Transfer to zero address","operationDetails":"Transaction details","supplyTitle":"Frozen and staking","supplyFrozen":"Frozen","supplyFrozenHint":"","supplyStaked":"Staking","supplyStakedHint":"","supplyUsdHint":"Estimate from latest available trade and TON/USD",
    "intro": "Trades, holders and $NOT burns on TON.",
    "swap": "Swap on STON.fi",
    "price": "NOT fully diluted valuation (FDV)",
    "summary": "NOT in 24 hours",
    "activity": "Activity",
    "wallets": "Rankings",
    "buy": "Buy",
    "sell": "Sell",
    "burn": "Burn",
    "holders": "Holders",
    "sellers": "Sellers",
    "services": "Services & contracts",
    "more": "Show more",
    "less": "Collapse",
    "copy": "Copy address",
    "copied": "Copied",
    "no": "No data",
    "noTrades": "No trades in the verified history for this period.",
    "partial": "Partial history",
    "since": "History from",
    "updated": "Data as of",
    "none": "No records for this period",
    "sold": "NOT sold",
    "balance": "NOT balance",
    "all": "Show all",
    "delayed": "Update overdue",
    "chart": "Estimated market cap",
    "burnCount": "Burns",
    "projectDirectory": "Notcoin website",
    "navMarket": "Market",
    "links": "Useful links",
    "exploreContract": "Contract",
    "toMarket": "Open market",
    "up": "Back to top ↑",
    "capMethod": "Last trade price × total supply (FDV); circulating supply unverified.",
    "capPartial": "Change over available history",
    "capNoTrades": "No new trades in this period · last known level",
    "capLow": "Low", "capHigh": "High",
    "burnKey": "Burn",
    "pointHint": "Tap the chart or use the ← → arrow keys to inspect a trade.",
    "activityHint": "Verified trades in configured TON/USDT pairs and burns.",
    "filterAll": "All",
    "buys": "Buys",
    "sells": "Sells",
    "people": "Wallets",
    "buyers": "buyers",
    "sellersLabel": "sellers",
    "volumeUnit": "Volume",
    "burnedTotal": "Burned",
    "events": "Transactions",
    "openTx": "View on gram.org",
    "allHolders": "Total addresses",
    "holderHint": "Largest NOT balances and their share of the total supply.",
    "sellerHint": "Wallets ranked by total NOT sold during the selected period.",
    "projectResources": "Community and market",
    "contractLabel": "NOT contract",
    "feedTime": "Trades",
    "periodNames": [
      "1 hour",
      "24 hours",
      "Week",
      "Month",
      "6 mo.",
      "Year"
    ],
    "dayLabels": [
      "24 hours",
      "7 days",
      "30 days"
    ],
    "withBadges": "Only wallets with a domain badge",
    "noneTagged": "No records from verified domain holders match this filter."
  }
};
let feedKind="all";
texts.ru.projectChannel="Канал проекта";texts.en.projectChannel="Project channel";
texts.ru.buildLabel="Сборка";texts.en.buildLabel="Build";
const $=id=>document.getElementById(id);
let snapshot=JSON.parse($("snapshot").textContent), lang="ru", period=1, ranking="holders", sellerDays=1, expanded=false, currency="TON";
let syncState={phase:"idle",checkedAt:0};
try{lang=localStorage.getItem("observatory-notcoin-2f956143c461-lang")==="en"?"en":"ru";currency=localStorage.getItem("observatory-notcoin-2f956143c461-currency")==="USD"?"USD":"TON"}catch{}
const t=key=>texts[lang][key], day=86400, ranges=[3600,day,7*day,30*day,182*day,365*day];
function el(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e}
function link(href,txt){const a=el("a",txt);a.href=href;a.target="_blank";a.rel="noopener noreferrer";return a}
function format(n,d=1){
 const number=Number(n);
 if(!Number.isFinite(number))return "—";
 if(number!==0&&Math.abs(number)<0.05)return (number<0?"−":"")+"<"+(lang==="ru"?"0,1":"0.1");
 return number.toLocaleString(lang,{minimumFractionDigits:1,maximumFractionDigits:1});
}
function stamp(s){return s?new Date(s*1000).toLocaleString(lang,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",year:"numeric"}):"—"}
function short(w){return w?w.slice(0,6)+"…"+w.slice(-5):"—"}
// Use a user-friendly TON address for explorer links and the visible short label.
function explorerAddress(raw,bounceable=false) {
  if (!/^(-1|0):[0-9a-f]{64}$/i.test(raw)) return raw;
  const [chain, hex] = raw.split(":");
  const bytes = [bounceable?0x11:0x51, Number(chain) & 255, ...hex.match(/../g).map(byte => parseInt(byte,16))];
  let crc = 0;
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let bit=0; bit<8; bit++) crc = ((crc << 1) ^ ((crc & 0x8000) ? 0x1021 : 0)) & 65535;
  }
  return btoa(String.fromCharCode(...bytes, crc >> 8, crc & 255)).replaceAll("+","-").replaceAll("/","_");
}
function addr(raw,name) {
  const wallet=explorerAddress(raw);
  const a=link("https://gram.org/address/"+encodeURIComponent(wallet),name||short(wallet));
  a.title=wallet+" · gram.org";
  return a;
}
const walletLabels = {
  ru:{buy:"Покупатель",sell:"Продавец",burn:"Сжигание",activeBuy:"Посл. покупка",activeSell:"Посл. продажа",
      digits:"4 цифры",checked:"Проверено владение",moreNames:"Ещё домены",
      key:"Цвет адреса показывает роль кошелька в этой операции.", holderKey:"Цвет адреса — по последней сделке в отслеживаемых пулах. Серый — сделка не найдена."},
  en:{buy:"Buyer",sell:"Seller",burn:"Burn",activeBuy:"Last trade: buy",activeSell:"Last trade: sell",
      digits:"4 digits",checked:"Ownership checked",moreNames:"More domains",
      key:"The address colour identifies the wallet’s role in this transaction.",holderKey:"Address colours show the last observed trade across tracked pools. Grey means no trade was found in the archive."}
};
const wl=key=>walletLabels[lang][key];
function freshIdentity(wallet){
  const record=snapshot.identity?.byWallet?.[wallet];
  return record?.checked>=Date.now()/1000-day ? record : null;
}
function linkedDomain(wallet){
  return freshIdentity(wallet)?.domain||null;
}
const fourDigitDomain=/^[0-9]{4}\.ton$/;
function numericDomains(wallet,verifiedDomain){
  const record=freshIdentity(wallet);
  const holders=snapshot.holders;
  const holderName=holders?.asOf>=Date.now()/1000-day
    ? holders.holders.find(row=>row.wallet===wallet)?.name : null;
  const linked=[record?.domain,...(record?.linkedDigits||[]),holderName,verifiedDomain]
    .filter(name=>fourDigitDomain.test(name||""));
  const owned=(snapshot.domains?.byWallet?.[wallet]?.digits||[]).filter(name=>fourDigitDomain.test(name));
  return {names:[...new Set([...linked,...owned])],linked:new Set(linked)};
}
function hasDomainBadge(wallet){
  return Boolean(linkedDomain(wallet)||numericDomains(wallet).names.length);
}

const customBadgeDefs=[];
const fragmentCollection="0:0e41dc1dc3c9067ed24248580e12b3359818d83dee0304fabcf80845eafafdb2";


function appendProjectBadges(wrapper,wallet,verifiedDomain,ownsFragment){
  const identity=snapshot.identity?.byWallet?.[wallet];
  const badges=el("span",undefined,"projectBadges");
  if(identity?.activated){
    const date=new Date(identity.activated*1000);
    const fifth=new Date(date);
    fifth.setUTCFullYear(date.getUTCFullYear()+5);
    if(fifth.getUTCMonth()!==date.getUTCMonth())fifth.setUTCDate(0);
    if(Date.now()>fifth.getTime()){
      const badge=el("span",undefined,"projectBadge og");
      badge.append(el("span","OG"));
      badge.title=t("activated")+" "+stamp(identity.activated);
      badge.setAttribute("aria-label","OG · "+badge.title);
      badges.append(badge);
    }
  }
  const fragment=snapshot.fragmentNumbers?.byWallet?.[wallet];
  if(ownsFragment ?? (fragment?.owns && fragment.checkedAt>=Date.now()/1000-2*day)){
    const badge=el("span","+888","projectBadge fragmentNumber");
    badge.title=t("badgeFragment");
    badge.setAttribute("aria-label","+888 · "+badge.title);
    badges.append(badge);
  }
  const domains=snapshot.domains?.byWallet?.[wallet];
  const digits=numericDomains(wallet,verifiedDomain);
  appendDomainBadge(wrapper,digits.names,"digits",domains?.digitsAt,digits.linked);
  for(const definition of customBadgeDefs){
    const proof=snapshot.badges?.sources?.[definition.id];
    if(!proof || proof.asOf<Date.now()/1000-24*3600 || !proof.wallets?.[wallet])continue;
    const badge=definition.url?link(definition.url,""):el("span");
    badge.className="projectBadge customBadge";
    badge.style.setProperty("--badge-accent",definition.color||"#76bfff");
    badge.title=(lang==="ru"?definition.description_ru:definition.description_en);
    badge.setAttribute("aria-label",definition.label+" · "+badge.title);
    const image=document.querySelector(
      '#wallets .badgeLegend dt[data-project-badge="'+definition.id+'"] img');
    if(image)badge.append(image.cloneNode(true));
    else badge.append(el("span",definition.label.slice(0,2),"customBadgeSymbol"));
    badge.append(el("span",definition.label,"badgeLabel"));
    badges.append(badge);
  }
  if((burnTotals?.get(wallet)||0n)>=1000n*10n**9n){
    const badge=el("span","Burn","projectBadge burner");
    badge.title=t("burnBadge");
    badge.setAttribute("aria-label",badge.title);
    badges.append(badge);
  }
  if(badges.childElementCount)wrapper.append(badges);
}
function appendDomainBadge(badges,names,type,checked,linked){
  if(!names.length)return;
  const name=names[0];
  const badge=el("span",name,"domainBadge "+type);
  const proof=linked?.has(name)?t("badgeDnsLinked"):wl("checked")+" · "+stamp(checked);
  badge.title=wl(type)+" · "+proof;
  badges.append(badge);
  if(names.length>1){
    const rest=el("details",undefined,"domainDetails");
    rest.append(el("summary",wl("moreNames")+" (+"+(names.length-1)+")"),
      el("span",names.slice(1).join(" · ")));
    badges.append(rest);
  }
}
function walletIdentity(raw,name,kind,{activity=false, holder=false, verifiedDomain, ownsFragment}={}){
  const wrapper=el("span",undefined,"walletIdentity");
  const identity=snapshot.identity?.byWallet?.[raw];
  const domain=linkedDomain(raw);
  const address=addr(raw,(holder&&serviceRole(raw))||domain||identity?.directoryName||name);
  if(identity?.roleSource)address.title=(identity.serviceCategory||"service")+" · "+identity.roleSource;
  address.className="walletAddress "+(kind||"neutral");
  if(!activity&&holder&&kind){
    wrapper.append(el("span",wl(kind==="buy"?"activeBuy":"activeSell"),"walletRole "+kind));
  }
  wrapper.append(address);
  // Flag only identified service accounts. Unknown wallets are never guessed.
  if(holder&&typeof identity?.role==="string"&&identity.role.trim()){
    wrapper.classList.add("serviceWallet");
    const service=el("span","·","serviceGear");
    service.title=(lang==="ru"?"Сервисный кошелёк · ":"Service wallet · ")+(identity.role==="unclassified_contract" ? (lang==="ru" ? "Смарт-контракт · назначение неизвестно" : "Smart contract · purpose unverified") : identity.role);
    if(identity.roleSource==="https://github.com/tonkeeper/ton-assets/blob/main/accounts.json"){
      service.title+=(lang==="ru"?" · Метка Tonkeeper; открыть источник":" · Tonkeeper label; open source");
      const proof=el("a");
      proof.href=identity.roleSource;proof.target="_blank";proof.rel="noopener noreferrer";
      proof.setAttribute("aria-label",service.title);
      proof.append(service);wrapper.append(proof);
    }else wrapper.append(service);
    service.setAttribute("aria-label",service.title);
  }
  appendProjectBadges(wrapper,raw,verifiedDomain,ownsFragment);
  return wrapper;
}
function burnRows(){
  const rows=new Map();
  for(const r of [...(snapshot.zeroBurns?.rows||[]),...(snapshot.burns?.rows||[])])rows.set(r.tx,r);
  return [...rows.values()];
}
function tokenUnits(value){
  const [whole,fraction=""]=String(value).split(".");
  if(!/^\d+$/.test(whole)||!/^\d{0,9}$/.test(fraction))return 0n;
  return BigInt(whole)*10n**9n+BigInt(fraction.padEnd(9,"0"));
}
let burnTotals;
function updateBurnTotals(){
  burnTotals=new Map();
  for(const row of burnRows()){
    burnTotals.set(row.wallet,(burnTotals.get(row.wallet)||0n)+tokenUnits(row.tokenAmount));
  }
}
function lastTradeByWallet(){
  const latest=new Map();
  for(const r of snapshot.trades?.rows||[]){
    if(!latest.has(r.wallet))latest.set(r.wallet,r.kind);
  }
  return latest;
}
function tx(row){const a=link("https://gram.org/tx/"+row.tx,t("openTx"));a.title=row.tx;return a}
function countFormat(number){return Number.isFinite(Number(number))?Math.trunc(Number(number)).toLocaleString(lang):"—"}
function select(id,labels,selected,onClick){const node=$(id);node.replaceChildren();labels.forEach((name,i)=>{const b=el("button",name);b.classList.toggle("on",i===selected);b.setAttribute("aria-pressed",i===selected);b.onclick=()=>onClick(i);node.append(b)})}
function freshness(s){if(!s?.asOf)return t("no");return t("updated")+" "+stamp(s.asOf)+(Date.now()/1000-s.asOf>4*3600?" · "+t("delayed"):"")}
function coverage(section,cut){return section&&section.since>cut?t("partial")+" · "+t("since")+" "+stamp(section.since):""}
function capFormat(n,compact=false){
 const number=Number(n);
 if(!Number.isFinite(number))return "—";
 if(number!==0&&Math.abs(number)<0.05)return (number<0?"−":"")+"<"+(lang==="ru"?"0,1":"0.1");
 return number.toLocaleString(lang,{minimumFractionDigits:1,maximumFractionDigits:1,...(compact?{notation:"compact"}:{})});
}
function svg(tag,attrs){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n}
function volumeBars(start,end,width,left,right,model){
 if(model?.candleRows){
   const bins=Array(30).fill(0),step=(end-start)/30;
   for(const r of model.candleRows){if(r.time>=start&&r.time<=end)bins[Math.min(29,Math.floor((r.time-start)/step))]+=r.volume;}
   $("volumeBuys").textContent=t("volumeTitle")+" · "+format(bins.reduce((a,b)=>a+b,0),2)+" USD";
   $("volumeSells").textContent="";
   const peak=Math.max(...bins),plot=svg("svg",{viewBox:"0 0 "+width+" 58",preserveAspectRatio:"none",role:"img","aria-label":t("volumeTitle")});
   bins.forEach((value,i)=>{if(!value||!peak)return;const bar=svg("rect",{x:left+i*(right-left)/30,y:56-value/peak*52,width:Math.max(1,(right-left)/30-1),height:value/peak*52,fill:"#57cba1"});const title=svg("title",{});title.textContent=stamp(start+i*step)+" · "+format(value,2)+" USD";bar.append(title);plot.append(bar)});
   $("volumeEmpty").hidden=peak>0;$("tradeVolume").replaceChildren(...(peak>0?[plot]:[]));return;
 }
 const main=$("tradeVolume");
 if(!snapshot.trades){
   $("volumeBuys").textContent=t("buys")+" · —";
   $("volumeSells").textContent=t("sells")+" · —";
   $("volumeEmpty").hidden=false;
   $("volumeEmpty").textContent=t("no");
   main.replaceChildren();
   return;
 }

 const rows=snapshot.trades?.rows||[];
 const bins=Array.from({length:30},()=>({buy:0,sell:0}));
 let incomplete=false;
 const step=(end-start)/bins.length;
 if(step>0){
   for(const row of rows){
     if((row.kind!=="buy"&&row.kind!=="sell")||row.time<start||row.time>end)continue;
     const value=tradeTon(row);
     if(!Number.isFinite(value)){incomplete=true;continue;}if(value<=0)continue;
     bins[Math.min(bins.length-1,Math.floor((row.time-start)/step))][row.kind]+=value;
   }
 }
 const totals=bins.reduce((sum,bin)=>({buy:sum.buy+bin.buy,sell:sum.sell+bin.sell}),{buy:0,sell:0});
 $("volumeBuys").textContent=t("buys")+" · "+(incomplete?"—":format(totals.buy)+" TON");
 $("volumeSells").textContent=t("sells")+" · "+(incomplete?"—":format(totals.sell)+" TON");
 const peak=Math.max(...bins.map(bin=>bin.buy+bin.sell));
 $("volumeEmpty").hidden=peak>0;
 const plot=svg("svg",{viewBox:"0 0 "+width+" 58",preserveAspectRatio:"none",role:"img","aria-label":t("volumeTitle")});
 const spacing=(right-left)/bins.length;
 if(peak>0){
   plot.append(svg("path",{d:"M"+left+" 56H"+right,stroke:"#344b5b"}));
   for(const [i,bin] of bins.entries()){
     let floor=56;
     const bars=svg("g",{});
     const title=svg("title",{});
     title.textContent=stamp(start+i*step)+" · "+t("buys")+" "+format(bin.buy)+" · "+t("sells")+" "+format(bin.sell)+" TON";
     bars.append(title);
     for(const kind of ["buy","sell"]){
       if(!bin[kind])continue;
       const height=bin[kind]/peak*52;
       floor-=height;
       bars.append(svg("rect",{x:left+i*spacing,y:floor,width:Math.max(1,spacing-1),height,fill:kind==="buy"?"#57cba1":"#f27f8a"}));
     }
     if(bars.childElementCount>1)plot.append(bars);
   }
 }
 main.replaceChildren(...(peak>0?[plot]:[]));
}

let lookupResult,lookupPending;
const walletPattern=/^(0|-1):[0-9a-f]{64}$/i;
const dnsPattern=/^(?:[a-z0-9-]+\.)+ton$/i;

function rawLookupAddress(value){
 if(walletPattern.test(value))return value.toLowerCase();
 if(!/^[A-Za-z0-9+/_-]{48}$/.test(value))return null;
 const bytes=atob(value.replaceAll("-","+").replaceAll("_","/"));
 const tag=bytes.charCodeAt(0),chain=bytes.charCodeAt(1);
 if(![0x11,0x51].includes(tag)||![0,255].includes(chain))return null;
 const hex=Array.from(bytes.slice(2,34),c=>c.charCodeAt(0).toString(16).padStart(2,"0")).join("");
 const raw=(chain===255?-1:0)+":"+hex;
 const supplied=value.replaceAll("+","-").replaceAll("/","_");
 return explorerAddress(raw,tag===0x11)===supplied?raw:null;
}

async function lookupData(path,signal){
 const result=await fetch("https://tonapi.io/v2"+path,{signal,headers:{Accept:"application/json"}});
 if(result.status===404)return null;
 if(!result.ok)throw new Error("Wallet lookup failed");
 return result.json();
}

function renderLookup(){
 $("walletQuery").placeholder=t("walletPlaceholder");
 $("walletQuery").setAttribute("aria-label",t("walletPlaceholder"));
 $("walletFind").textContent=t("walletFind");
 const target=$("walletResult");target.replaceChildren();
 if(!lookupResult){target.hidden=true;return}
 target.hidden=false;
 const {wallet,name,balance,status,ownsFragment}=lookupResult;
 if(status&&(!wallet||status==="walletPending")){target.append(el("p",t(status),"note"));return}
 const holders=snapshot.holders?.holders||[];
 const rank=holders.findIndex(row=>row.wallet===wallet);
 const holder=holders[rank];
 const title=el("h3");
 title.append(walletIdentity(wallet,name||holder?.name,undefined,{holder:true,verifiedDomain:name,ownsFragment}));
 target.append(title);
 const value=balance??holder?.tokenAmount;
 const holding=el("p",value==null?t("walletBalanceUnknown"):t("walletBalance")+": "+format(value,4)+" NOT");
 if(balance==null&&holder)holding.append(" · "+stamp(snapshot.holders.asOf));
 target.append(holding);
 if(rank>=0){
   const entry=el("p",t("walletTop")+" ");
   entry.append(rankPosition(rank,snapshot.holders.previousRanks?.[wallet]));
   target.append(entry);
 }
 const recent=[...(snapshot.trades?.rows||[]),...burnRows()].filter(row=>row.wallet===wallet)
   .sort((a,b)=>b.time-a.time||a.tx.localeCompare(b.tx)).slice(0,5);
 target.append(el("h4",t("walletOperations")));
 if(!recent.length){target.append(el("p",t("walletNoOperations"),"note"));return}
 const entries=el("ul");
 for(const row of recent){
   const item=el("li");
   item.append(el("span",t(row.kind)+" · "+format(row.tokenAmount,4)+" NOT")," · ",tx(row));
   entries.append(item);
 }
 target.append(entries);
}

async function findWallet(event){
 event.preventDefault();
 lookupPending?.abort();
 lookupPending=null;
 const input=$("walletQuery").value.trim();
 let wallet=rawLookupAddress(input),name=null,balance=null,ownsFragment;
 if(!wallet&&!dnsPattern.test(input)){lookupResult={status:"walletInvalid"};renderLookup();return}
 const controller=new AbortController();lookupPending=controller;
 const timeout=setTimeout(()=>controller.abort(),12000);
 lookupResult={status:"walletPending"};renderLookup();
 try{
   if(!wallet){
     const query=input.toLowerCase();
     const cached=Object.keys(snapshot.identity?.byWallet||{}).find(key=>linkedDomain(key)===query)
       || (snapshot.holders?.asOf>=Date.now()/1000-day ? snapshot.holders.holders.find(row=>row.name===query)?.wallet : null);
     try{
       const record=await lookupData("/dns/"+encodeURIComponent(query)+"/resolve",controller.signal);
       wallet=rawLookupAddress(record?.wallet?.address||"");
     }catch(error){ if(!cached)throw error; wallet=cached; }
     if(!wallet){
       if(lookupPending===controller)lookupResult={status:"walletDomainMissing"};
       return;
     }
     name=query;
   }
   const account="/accounts/"+encodeURIComponent(wallet);
   const [jetton,nfts]=await Promise.allSettled([
     lookupData(account+"/jettons/"+MASTER,controller.signal),
     lookupData(account+"/nfts?"+new URLSearchParams({collection:fragmentCollection,limit:100}),controller.signal)
   ]);
   const record=jetton.value;
   const items=nfts.value?.nft_items;
   if(Array.isArray(items)){
     const ownsNumber=items.some(item=>item.verified===true && item.collection?.address===fragmentCollection &&
       item.owner?.address===wallet && wallet!=="0:"+"0".repeat(64));
     if(ownsNumber || items.length<100)ownsFragment=ownsNumber;
   }
   if(record&&rawLookupAddress(record.jetton?.address||"")===rawLookupAddress(MASTER)&&/^\d+$/.test(record.balance)){
     const decimals=Number(record.jetton.decimals);
     if(Number.isInteger(decimals)&&decimals>=0&&decimals<=30)balance=Number(record.balance)/10**decimals;
   }
 }catch{
   if(!wallet){
     if(lookupPending===controller)lookupResult={status:"walletNetwork"};
     return;
   }
 }finally{
   clearTimeout(timeout);
   if(lookupPending===controller){
     if(wallet)lookupResult={wallet,name,balance,ownsFragment};
     renderLookup();
   }
 }
}

function rankPosition(index,previous){
 const position=el("span",undefined,"position");
 position.append(el("span",String(index+1).padStart(2,"0")));
 if(Number.isInteger(previous)&&previous!==index+1){
   const delta=previous-index-1, up=delta>0;
   const badge=el("span",(up?"↑":"↓")+Math.abs(delta),"rankMove "+(up?"gained":"lost"));
   badge.setAttribute("aria-label",t(up?"rankGained":"rankLost")+" "+Math.abs(delta));
   position.append(badge);
 }
 return position;
}

function tradeTon(row){
 if(row.quote!=="USDT"&&row.quote!=="USD")return Number(row.ton);
 const rate=(snapshot.rates?.rows||[]).filter(r=>r[0]<=row.time&&row.time-r[0]<=2*day).at(-1)?.[1];
 return rate>0?Number(row.quoteAmount)/rate:NaN;
}
function quoteVolume(rows){
 const values=rows.map(tradeTon);return values.every(Number.isFinite)?format(values.reduce((a,b)=>a+b,0))+" TON":"—";
}
function chart(){
 const section=snapshot.trades, model=marketCapSeries(snapshot,ranges[period],60,currency), {start,end,points}=model;
 const capWithUnit=n=>capFormat(n)+' '+currency;
 $('chartUnit').textContent=(lang==='ru'?'Оценка':'Estimate')+' · '+currency;
 $('lastPrice').textContent=model.latestCap!==null?capWithUnit(model.latestCap):'—';
 const change=$('capChange');change.textContent=model.change===null?'':(model.change>=0?'+':'')+format(model.change,2)+'%';
 change.className='capChange '+(model.change===null?'':model.change>=0?'capPositive':'capNegative');
 $('capPeriod').textContent=!points.length?t('no'):t('periodNames')[period];
 $('capLow').textContent=model.low===undefined?'':t('capLow')+' · '+capWithUnit(model.low);
 $('capHigh').textContent=model.high===undefined?'':t('capHigh')+' · '+capWithUnit(model.high);
 const plot=$('plot');plot.replaceChildren();
 const width=Math.max(240,plot.clientWidth||800),left=8,right=width-76,top=20,bottom=184;
 const box=svg('svg',{viewBox:`0 0 ${width} 238`,preserveAspectRatio:'none',role:'group','aria-label':t('chart')});
 const x=time=>left+(time-start)/ranges[period]*(right-left);
 // The chart stays interactive; public technical readout has been removed.
 const colour=model.change===null||model.change>=0?'#38dda0':'#ff2020';
 $('market').style.setProperty('--chart-colour',colour);
 if(points.length){
   const pad=(model.high-model.low)*.12||Math.max(model.low*.015,1e-12);
   const min=Math.max(0,model.low-pad),max=model.high+pad;
   const y=value=>bottom-(value-min)/(max-min)*(bottom-top);
   for(let i=0;i<4;i++){
     const value=max-(max-min)*i/3, height=y(value);
     box.append(svg('path',{d:`M${left} ${height}H${right}`,stroke:'#344b5b','stroke-dasharray':'2 6'}));
     const label=svg('text',{x:right+9,y:height+4});label.textContent=capFormat(value,true);box.append(label);
   }
   const defs=svg('defs',{}),gradient=svg('linearGradient',{id:'capFill',x1:0,y1:0,x2:0,y2:1});
   gradient.append(svg('stop',{offset:'0%', 'stop-color':colour,'stop-opacity':'.26'}),svg('stop',{offset:'100%','stop-color':colour,'stop-opacity':'.015'}));defs.append(gradient);box.append(defs);
   const coords=points.map(p=>[x(p.time),y(p.cap)]),last=coords.at(-1),first=coords[0];
   box.append(svg('path',{d:`M${left} ${first[1]}H${right}`,stroke:'#7290a2','stroke-opacity':'.45','stroke-dasharray':'5 6'}));
   const line=coords.map((p,i)=>(i?'L':'M')+p.join(' ')).join(' ');
   box.append(svg('path',{d:line+`L${right} ${last[1]}L${right} ${bottom+2}L${first[0]} ${bottom+2}Z`,fill:'url(#capFill)'}));
   if(coords.length>1)box.append(svg('path',{d:line,fill:'none',stroke:colour,'stroke-width':2.7,'stroke-linejoin':'round','stroke-linecap':'round'}));
   if(last[0]<right)box.append(svg('path',{d:`M${last[0]} ${last[1]}H${right}`,stroke:colour,'stroke-width':1.5,'stroke-dasharray':'4 5',opacity:'.7'}));
   box.append(svg('circle',{cx:last[0],cy:last[1],r:4,fill:colour,stroke:'#e6fff5','stroke-width':1.5}));
   const cursorLine=svg('path',{stroke:'#c0d6e1','stroke-dasharray':'3 4',visibility:'hidden'});
   const cursor=svg('circle',{r:5,fill:'#10151c',stroke:colour,'stroke-width':3,visibility:'hidden'});box.append(cursorLine,cursor);
   let active=points.length-1;
   function inspect(i){
     active=i;const p=points[i],pos=coords[i];
     cursor.setAttribute('cx',pos[0]);cursor.setAttribute('cy',pos[1]);cursor.setAttribute('visibility','visible');
     cursorLine.setAttribute('d',`M${pos[0]} ${top}V${bottom}`);cursorLine.setAttribute('visibility','visible');
     // Cursor only: transaction details remain available in the operations feed.
   }
   inspect(active);
   box.setAttribute('tabindex','0');box.setAttribute('aria-description',t('pointHint'));
   function pointer(e){
     if(e.target.closest('.marker'))return;
     const rect=box.getBoundingClientRect(),at=(e.clientX-rect.left)*width/rect.width;
     inspect(coords.reduce((best,p,i)=>Math.abs(p[0]-at)<Math.abs(coords[best][0]-at)?i:best,0));
   }
   box.addEventListener('pointerdown',pointer);
   box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)pointer(e)});
   box.addEventListener('keydown',e=>{
     if(e.target!==box||!['ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();inspect(Math.max(0,Math.min(active+(e.key==='ArrowLeft'?-1:1),points.length-1)));
   });
 }else{const label=svg('text',{x:left,y:100});label.textContent=t('no');box.append(label)}
 for(const r of burnRows().filter(r=>r.time>=start&&r.time<=end)){
   const g=svg('a',{href:'https://gram.org/tx/'+r.tx,class:'marker','aria-label':t('burn')+' '+format(r.tokenAmount)+' NOT'});
   const cx=Math.max(12,Math.min(right,x(r.time)));
   g.append(svg('rect',{x:cx-11,y:191,width:25,height:25,rx:6,fill:'#ffedd9'}));
   const icon=svg('text',{x:cx-7,y:209,style:'font-size:15px'});icon.textContent='🔥';g.append(icon);
   // Burn markers now link straight to the chain explorer without a readout.
   box.append(g);
 }
 const axisTime=seconds=>Number.isFinite(seconds)?new Date(seconds*1000).toLocaleString(lang,period===0?{hour:'2-digit',minute:'2-digit'}:period===1?{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}:{day:'numeric',month:'short',year:'2-digit'}):'—';
 for(const [pos,time,anchor] of [[left,start,'start'],[width-3,end,'end']]){
   const label=svg('text',{x:pos,y:234,'text-anchor':anchor});label.textContent=axisTime(time);box.append(label);
 }
 plot.append(box);
 volumeBars(start,end,width,left,right,model);

}
/* Shared compact animated buying and selling icons. */
function trendMark(kind){
 const buy=kind==="buy";
 const mini=svg("svg",{viewBox:"0 0 52 28","class":"trendMini trend-"+kind,
   "aria-hidden":"true",focusable:"false"});
 const line=buy?"M3 24 L13 18 L21 20 L30 11 L39 13 L49 3":
   "M3 4 L13 9 L21 7 L30 17 L39 15 L49 25";
 const arrow=buy?"M41 3 L49 3 L49 11":"M41 25 L49 25 L49 17";
 mini.append(svg("path",{d:line,"class":"trendBase"}),
   svg("path",{d:line,"class":"trendLine"}),
   svg("path",{d:arrow,"class":"trendArrow"}));
 return mini;
}
function stats(){
 const trades=snapshot.trades,burns=snapshot.burns&&snapshot.zeroBurns?{...snapshot.burns,asOf:Math.min(snapshot.burns.asOf,snapshot.zeroBurns.asOf),rows:burnRows()}:snapshot.burns;
 const within=s=>(s?.rows||[]).filter(r=>r.time>s.asOf-day&&r.time<=s.asOf);
 const rows=within(trades), buys=rows.filter(r=>r.kind==="buy"), sells=rows.filter(r=>r.kind==="sell");
 const sum=(items,key)=>items.reduce((v,r)=>v+Number(r[key]),0);
 const count=s=>new Set(s.map(r=>r.wallet)).size;
 const values=[
   [t("buys"),buys.length,t("volumeUnit")+" · "+quoteVolume(buys),trades,"buy"],
   [t("sells"),sells.length,t("volumeUnit")+" · "+quoteVolume(sells),trades,"sell"],
   [t("people"),count(buys)+" / "+count(sells),t("buyers")+" / "+t("sellersLabel"),trades,""],
   [t("burnedTotal"),format(sum(within(burns),"tokenAmount")),t("events")+" · "+within(burns).length,burns,"burn"]];
 const indexed=snapshot.market?.stats;
 if(snapshot.market?.token===MASTER&&indexed&&Date.now()/1000-indexed.asOf<day&&indexed.to-indexed.from===day){
   const source={asOf:indexed.to,since:indexed.from,complete:true};
   values[0]=[t("buys"),indexed.trades_buy,t("volumeUnit")+" · "+format(indexed.volume_buy,2)+" USD",source,"buy"];
   values[1]=[t("sells"),indexed.trades_sell,t("volumeUnit")+" · "+format(indexed.volume_sell,2)+" USD",source,"sell"];
   values[2]=[t("people"),indexed.unique_buyers+" / "+indexed.unique_sellers,t("buyers")+" / "+t("sellersLabel"),source,""];
 }
 $("stats").replaceChildren(...values.map(([label,value,detail,source,cls])=>{
   const complete=source&&source.complete!==false&&source.since<=source.asOf-day, item=el("div",undefined,"stat");
   const heading=el("span",undefined,"statHeading "+cls);
   heading.append(document.createTextNode(label));
   if(cls==="buy"||cls==="sell")heading.append(trendMark(cls));
   if(!cls)heading.classList.add("withOldIcon","peopleIcon");
   item.append(heading,el("b",complete?value:"—"),el("small",complete?detail:source?t("partial"):t("no")));
   return item;
 }));
}
function row(first,sub,value,last){const a=el("div"),b=el("div"),d=el("div",undefined,"row");a.append(first,sub);b.append(value,last);d.append(a,b);return d}

/* Shared badge definitions: the same keys drive labels, filters and future observatories. */
const badgeFilterDefs=[["og","OG"],["fragmentNumber","+888"],["digits","0000.ton"],["burner","Burn"]];
const selectedBadgeFilters=new Set();
function hasWalletBadge(wallet,key){
 if(key==="digits")return numericDomains(wallet).names.length>0;
 if(key==="fragmentNumber"){
   const item=snapshot.fragmentNumbers?.byWallet?.[wallet];
   return Boolean(item?.owns&&item.checkedAt>=Date.now()/1000-2*day);
 }
 if(key==="og"){
   const activated=snapshot.identity?.byWallet?.[wallet]?.activated;
   if(!activated)return false;
   const date=new Date(activated*1000),fifth=new Date(date);
   fifth.setUTCFullYear(date.getUTCFullYear()+5);
   if(fifth.getUTCMonth()!==date.getUTCMonth())fifth.setUTCDate(0);
   return Date.now()>fifth.getTime();
 }
 if(key==="burner")return (burnTotals?.get(wallet)||0n)>=1000n*10n**9n;
 const sources=snapshot.badges?.sources;
 const valid=k=>sources?.[k]?.asOf>=Date.now()/1000-24*3600&&Boolean(sources[k].wallets?.[wallet]);
 return valid(key)||((key==="vnuk"||key==="joystick")&&valid(key+"Nft"));
}
function renderBadgeFilterList(){
 const list=$("badgeFilterList");
 if(!list)return;
 const needle=($("badgeFilterSearch")?.value||"").trim().toLocaleLowerCase();
 list.replaceChildren();
 for(const [key,label] of badgeFilterDefs){
   if(!label.toLocaleLowerCase().includes(needle))continue;
   const item=el("label",undefined,"badgeFilterItem");
   const check=el("input");check.type="checkbox";check.checked=selectedBadgeFilters.has(key);
   check.onchange=()=>{if(check.checked)selectedBadgeFilters.add(key);else selectedBadgeFilters.delete(key);expanded=false;listOperations();};
   item.append(check);const icon=document.querySelector('#wallets .badgeLegend dt[data-project-badge="'+key+'"] img');if(icon)item.append(icon.cloneNode(true));item.append(el("span",label));list.append(item);
 }
 $("badgeFilterCount").textContent=selectedBadgeFilters.size?"("+selectedBadgeFilters.size+")":"";
}
function listOperations(){list();}

function indexedTradeRows(){
 const recent=snapshot.market?.recent;
 if(snapshot.market?.token!==MASTER||!recent||Date.now()/1000-recent.asOf>6*3600)return null;
 return recent.rows.map(r=>({...r,wallet:rawLookupAddress(r.wallet),kind:r.is_buy?"buy":"sell",quote:"USD",quoteAmount:r.volume_usd,estimatedTokens:r.volume_usd/r.price_usd})).filter(r=>r.wallet&&Number.isFinite(r.estimatedTokens)&&r.estimatedTokens>0);
}
function list(){
 const kinds=["all","buy","sell","burn"];
 select("filters",[t("filterAll"),t("buys"),t("sells"),t("burnCount")],kinds.indexOf(feedKind),i=>{feedKind=kinds[i];expanded=false;list()});
 renderBadgeFilterList();
 const large=$("largeTrades").checked,threshold=$("minTradeSize").valueAsNumber;
 $("minTradeSize").disabled=!large;
 const combined=[...(indexedTradeRows()??snapshot.trades?.rows??[]),...burnRows()]
  .filter(r=>!large||(r.kind!=="burn"&&Number.isFinite(threshold)&&threshold>=0&&tradeTon(r)>=threshold))
  .filter(r=>(feedKind==="all"||r.kind===feedKind)
    &&(!$("feedDomains").checked||hasDomainBadge(r.wallet))
    &&[...selectedBadgeFilters].every(key=>hasWalletBadge(r.wallet,key)))
  .sort((a,b)=>b.time-a.time||a.tx.localeCompare(b.tx)).slice(0,50);
 const visible=expanded?combined:combined.slice(0,10);
 $("feed").replaceChildren(...visible.map(r=>{
   const item=el("article",undefined,"row operationRow trade-"+r.kind);
   const header=el("div",undefined,"opHeader");
   const title=el("strong",r.method==="zero"?t("toZero"):t(r.kind),"opKind "+r.kind);
   const date=el("time",stamp(r.time),"opDate");
   date.dateTime=new Date(r.time*1000).toISOString();
   const titleGroup=el("span",undefined,"opTitleGroup");
   titleGroup.append(title);
   if(r.kind==="buy"||r.kind==="sell"){
     titleGroup.append(trendMark(r.kind));
   }
   header.append(titleGroup,date);
   const amounts=el("div",undefined,"opAmounts");
   const token=el("div",undefined,"opAmount opToken");
   token.append(el("strong",r.estimatedTokens!=null?"≈ "+format(r.estimatedTokens):format(r.tokenAmount),"opAmountValue"),el("small","NOT","opAmountUnit"));
   const gram=el("div",undefined,"opAmount opGram");
   const quote=r.quoteAmount??r.ton;
   gram.append(el("strong",quote!=null&&Number(quote)>0?format(quote,4):"—","opAmountValue"),el("small",r.quote||"TON","opAmountUnit"));
   amounts.append(token,gram);
   const footer=el("div",undefined,"opFooter");
   const wallet=el("div",undefined,"opWallet");
   wallet.append(walletIdentity(r.wallet,r.name,r.kind,{activity:true}));
   const transaction=link("https://gram.org/tx/"+r.tx,lang==="ru"?"Транзакция":"Transaction");
   transaction.className="opTransaction";
   transaction.title=r.tx;
   transaction.target="_blank";
   transaction.rel="noopener noreferrer";
   footer.append(wallet,transaction);
   item.append(header,amounts,footer);
   if(r.kind==="buy"||r.kind==="sell"){
     const watermark=el("div",undefined,"operationWatermark");
     watermark.setAttribute("aria-hidden","true");
     for(let i=0;i<5;i++)watermark.append(brandMarkNode("project"));
     item.prepend(watermark);
   }
   return item;
 }));
 const needed=feedKind==="burn"?["burns","zeroBurns"]:feedKind==="all"?["trades","burns","zeroBurns"]:["trades"];
 const feedUnavailable=needed.some(key=>!snapshot[key]||(snapshot.errors||[]).includes(key));
 if(!combined.length)$("feed").append(el("p",feedUnavailable?t("no"):t(large?"noLargeTrades":$("feedDomains").checked||selectedBadgeFilters.size?"noneTagged":"none"),"empty"));
 const more=$("more");
 more.hidden=combined.length<=10;
 more.setAttribute("aria-expanded",String(expanded));
 more.setAttribute("aria-controls","feed");
 more.textContent=expanded?t("less")+" ↑":t("more")+" ("+(combined.length-10)+") ↓";
}
function rankedSellers(source){
 const groups=new Map();
 const cut=(source?.asOf||0)-sellerDays*day;
 for(const row of source?.rows||[]){
   if(row.kind!=="sell"||row.time<=cut||row.time>source.asOf)continue;
   const group=groups.get(row.wallet)||{...row,units:0n,count:0};
   group.units+=tokenUnits(row.tokenAmount);
   group.count++;
   groups.set(row.wallet,group);
 }
 return [...groups.values()].sort((a,b)=>{
   if(a.units!==b.units)return a.units>b.units?-1:1;
   return a.wallet<b.wallet?-1:1;
 });
}
function serviceRole(wallet){
 const role=snapshot.identity?.byWallet?.[wallet]?.role;
 if(role==="unclassified_contract")return lang==="ru"?"Смарт-контракт":"Smart contract";
 return typeof role==="string"&&role.trim()?role.trim():null;
}
let holdersExpanded=false;
function ranks(){
 const lastActivity=lastTradeByWallet();
 const isHolder=ranking==="holders",isService=ranking==="services";
 const source=ranking==="sellers"?snapshot.trades:snapshot.holders;
 const views=["holders","sellers","services"];
 select("views",[t("holders"),t("sellers"),t("services")],views.indexOf(ranking),i=>{ranking=views[i];holdersExpanded=false;ranks()});
 $("sellerPeriods").replaceChildren();
 if(!isHolder&&!isService)select("sellerPeriods",t("dayLabels"),[1,7,30].indexOf(sellerDays),i=>{sellerDays=[1,7,30][i];ranks()});
 const data=(isHolder||isService?(source?.holders||[]).filter(r=>Boolean(serviceRole(r.wallet))===isService):
   rankedSellers(source).filter(r=>!serviceRole(r.wallet))).slice(0,20);
 // Historical ranks mixed services and people; do not display misleading movements.
 const previous=null;
 const visibleRanks=isHolder&&!holdersExpanded?data.slice(0,10):data;
 $("rank").replaceChildren(...visibleRanks.map((r,i)=>{
   const title=el("b");
   title.append(rankPosition(i,previous?.[r.wallet]),walletIdentity(r.wallet,r.name,(isHolder||isService)?lastActivity.get(r.wallet):"sell",{holder:isHolder||isService}));
   const entry=row(title,el("small",(isHolder||isService)?t("balance"):t("sold")),
     el("b",format((isHolder||isService)?r.tokenAmount:Number(r.units)/1e9)+" NOT"),
     el("small",(isHolder||isService)?format(r.share,4)+"%":(lang==="ru"?"Сделок: ":"Trades: ")+countFormat(r.count)));
   entry.classList.add("rankingRow");
   if(i<10&&isHolder){
     entry.classList.add("diamondHands");
     entry.firstElementChild.prepend(el("span","TOP 10","rankHonor diamondHonor"));
   }else if(i<10&&!isService&&!isHolder&&(sellerDays===7||sellerDays===30)){
     entry.classList.add("bestSellers");
     entry.firstElementChild.prepend(el("span","Best Sellers","rankHonor bestHonor"));
   }
   return entry;
 }));
 if(!isHolder&&!isService&&snapshot.offlinePreview&&source?.since>source.asOf-sellerDays*day)
   $("rank").prepend(el("p",t("partial")+" · "+t("since")+" "+stamp(source.since),"empty"));
 const more=$("holdersMore");
 more.hidden=!isHolder||data.length<=10;
 more.setAttribute("aria-expanded",String(holdersExpanded));
 more.replaceChildren(el("span",undefined,"oldIcon "+(holdersExpanded?"rankArrowUp":"rankArrowDown")),el("span",holdersExpanded?(lang==="ru"?"Свернуть до топ 10":"Show top 10"):(lang==="ru"?"Показать топ 20":"Show top 20")));
 more.onclick=()=>{const collapsing=holdersExpanded;holdersExpanded=!holdersExpanded;ranks();if(collapsing)more.scrollIntoView({block:"nearest",behavior:"instant"})};
 if(!data.length)$("rank").append(el("p",(source&&!(snapshot.errors||[]).includes(isHolder||isService?"holders":"trades"))?t("none"):t("no"),"empty"));
}

/* Self-contained brand marks: real Notcoin art and inline vector / letter marks.
   No third-party fonts, icon CDNs, scripts or external UI dependencies. */
const brandLabels={project:"N",ton:"◆",gram:"G",usdt:"₮",
  telegram:"",x:"",github:"GH",ston:"S",dedust:"D",tonco:"C",gecko:"G",
  gramorg:"◎",tonviewer:"TV",dexscreener:"DX",tonraffles:"TR",
  jvault:"JV",getgems:"GG",fragment:"F",web:"W",explorer:"↗"};
/* Owner-approved source artwork is embedded in index.html, with no network calls. */
function applyApprovedBrand(node,kind){
 const atlas=typeof window==="object"?window.OBSERVATORY_BRAND_ATLAS:null;
 const pos=atlas?.positions?.[kind];
 if(!atlas?.image||!Array.isArray(pos))return false;
 const artwork=el("span",undefined,"brandTile");
 artwork.style.backgroundImage='url("'+atlas.image+'")';
 artwork.style.backgroundSize=(atlas.cols*100)+"% "+(atlas.rows*100)+"%";
 artwork.style.backgroundPosition=(100*pos[0]/(atlas.cols-1))+"% "+(100*pos[1]/(atlas.rows-1))+"%";
 node.classList.add("hasApprovedArtwork");
 node.append(artwork);
 return true;
}
function brandMarkNode(kind){
 const icon=el("span",undefined,"brandGlyph brand-"+kind);
 icon.setAttribute("aria-hidden","true");
 // Only approved and locally embedded brand graphics may replace placeholders.
 if(["project", "dedust", "ston", "tonco", "dyor", "telegram", "ton", "usdt", "dexscreener", "fragment", "tonviewer", "jvault", "getgems", "x", "tonraffles"].includes(kind)){icon.classList.add("hasMotionFlag");const face=el("span",undefined,"flagFace");face.style.setProperty("--flag",kind==="project"?"var(--project-flag)":"var(--flag-"+kind+")");icon.append(face);return icon;}
 if(applyApprovedBrand(icon,kind))return icon;
 const approved=typeof window==="object"?window.OBSERVATORY_ICON_PACK?.[kind]:null;
 if(approved){
   const logo=el("img");
   logo.alt="";
   logo.width=18;
   logo.height=18;
   logo.loading="eager";
   logo.decoding="async";
   logo.src=approved;
   icon.append(logo);
   return icon;
 }
 if(kind==="telegram"){
   const plane=svg("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"});
   plane.append(svg("path",{d:"M21 3 L3 10.5 L10 13.4 L12.9 21 L21 3 Z M10 13.4 L21 3 L15.1 16.1",stroke:"currentColor","stroke-width":"1.8","stroke-linejoin":"round","stroke-linecap":"round"}));
   icon.append(plane);
 } else if(kind==="x"){
   const mark=svg("svg",{viewBox:"0 0 24 24",fill:"none","aria-hidden":"true"});
   mark.append(svg("path",{d:"M4 3 L9 3 L20 21 L15 21 Z M20 3 L13.1 11.1 M10.9 13.8 L4 21",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round"}));
   icon.append(mark);
 }else{
   icon.textContent=brandLabels[kind]||"•";
 }
 return icon;
}
function markFromLink(anchor){
 if(anchor.closest("#supply")&&anchor.querySelector("#stakingTotal"))return "jvault";
 let host;
 try{host=new URL(anchor.href,location.href).hostname.toLowerCase()}catch{return null}
 if(host==="t.me"||host==="telegram.me")return"telegram";
 if(host==="x.com"||host==="twitter.com")return"x";
 if(host==="github.com")return"github";
 if(host.endsWith("ston.fi"))return"ston";
 if(host.endsWith("dedust.io"))return"dedust";
 if(host.includes("tonco"))return"tonco";
 if(host.includes("geckoterminal"))return"gecko";
 if(host==="dyor.io"||host.endsWith(".dyor.io"))return"dyor";
 if(host==="gram.org")return"gramorg";
 if(host.includes("tonviewer"))return"tonviewer";
 if(host.includes("dexscreener"))return"dexscreener";
 if(host.includes("tonraffles"))return"tonraffles";
 if(host.includes("jvault"))return"jvault";
 if(host.includes("getgems"))return"getgems";
 if(host.includes("fragment.com"))return"fragment";
 if(host==="notcoin.org")return"project";
 return null;
}
function decorateBrandLinks(){
 // Common badge art and status are kept independent of project NFT collections.
 for(const item of document.querySelectorAll("[data-brand]")){
   if(!item.querySelector(".brandGlyph"))item.prepend(brandMarkNode(item.dataset.brand));
 }
 for(const item of document.querySelectorAll("#wallets .badgeLegend dt[data-badge-key]")){
   if(item.querySelector(".projectBadge"))continue;
   const key=item.dataset.badgeKey;
   const badge=el("span",undefined,"projectBadge badgePreview "+key);
   if(key==="napiwas"){
     const beer=el("span",undefined,"beerIcon");
     beer.setAttribute("aria-hidden","true");
     badge.append(beer);
   }else{
     const icon=$("badge-icon-"+key)?.content.firstElementChild?.cloneNode(true);
     if(icon)badge.append(icon);
   }
   badge.setAttribute("aria-hidden","true");
   item.prepend(badge);
 }
 const legendBrands={"+888":"fragment"};
 for(const label of document.querySelectorAll("#wallets .badgeLegend dt")){
  const kind=legendBrands[label.textContent.trim()];
  if(kind&&!label.querySelector(".brandGlyph"))label.prepend(brandMarkNode(kind),document.createTextNode(" "));
 }
 const selector=".introLinks a,.resourceList a,#pools .poolActions a,#pools .poolSources a,.supplyGrid a";
 for(const anchor of document.querySelectorAll(selector)){
   if(anchor.querySelector(".brandGlyph"))continue;
   const brand=anchor.dataset.brand||markFromLink(anchor);
   if(!brand || anchor.matches(".tradeActions [data-t=projectChannel]"))continue;
   anchor.classList.add("brandedLink");
   anchor.prepend(brandMarkNode(brand));
   if(anchor.hostname&&anchor.hostname!==location.hostname){
     anchor.target="_blank";
     anchor.rel="noopener noreferrer";
   }
 }
 for(const card of document.querySelectorAll("#pools .poolCard")){
   const descriptor=card.querySelector("p")?.textContent?.toLowerCase()||"";
   card.classList.remove("dex-dedust","dex-ston","dex-tonco","dex-mixed");
   const hasDedust=descriptor.includes("dedust");
   const hasSton=descriptor.includes("ston.fi");
   if(hasDedust&&hasSton)card.classList.add("dex-mixed");
   else if(descriptor.includes("tonco"))card.classList.add("dex-tonco");
   else if(hasDedust)card.classList.add("dex-dedust");
   else if(hasSton)card.classList.add("dex-ston");
   // Identify the actual DEX on its pool card, even when actions link to a chart.
   const venueLine=card.querySelector("p");
   if(venueLine&&!venueLine.querySelector(".dexMarks")){
     const venueNames=[];
     if(hasDedust)venueNames.push("dedust");
     if(hasSton)venueNames.push("ston");
     if(descriptor.includes("tonco"))venueNames.push("tonco");
     if(venueNames.length){
       const marks=el("span",undefined,"dexMarks");
       marks.setAttribute("aria-hidden","true");
       for(const venue of venueNames)marks.append(brandMarkNode(venue));
       venueLine.prepend(marks,document.createTextNode(" "));
     }
   }
   // Display recognisable token marks rather than text alone. Preserve symbols.
   const name=card.querySelector("h3");
   if(name&&!name.querySelector(".brandGlyph")){
     const label=name.textContent;
     const match=label.match(/^(NOT)\s*\/\s*(.+)$/i);
     if(match){
       const quote=match[2].replace(/\s*\(TON\)\s*$/i,"").trim().toLowerCase();
       const raw=rawLookupAddress(card.dataset.quoteAddress);const native=rawLookupAddress("EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c");const tether=rawLookupAddress("EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs");const tokenKind=raw===native?"ton":raw===tether?"usdt":raw===rawLookupAddress("EQCQZpelevHNsbw5IUtwSa4Cs8kqWww0KsYeDri9kwS18eCz")?"dyor":null;
       name.replaceChildren(brandMarkNode("project"),document.createTextNode(" NOT / "));
       if(tokenKind)name.append(brandMarkNode(tokenKind),document.createTextNode(" "+match[2]));
       else name.append(document.createTextNode(match[2]));
     }
   }
 }
}

const configuredPools=[{"address":"EQCaY8Ifl2S6lRBMBJeY35LIuMXPc8JfItWG4tl7lBGrSoR2","token":"EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c","symbol":"TON","dex":"STON.fi","source":"Configured verified pool","liquidityUsd":null},{"address":"EQCUhnOllvxtLDEj3_9k0yMeTQ4Wv6rFBtXr2wnzKzucZeER","token":"EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c","symbol":"TON","dex":"DeDust","source":"Configured verified pool","liquidityUsd":null},{"address":"EQARK5MKz_MK51U5AZjK3hxhLg1SmQG2Z-4Pb7Zapi_xwmrN","token":"EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs","symbol":"USDT","dex":"STON.fi","source":"Configured verified pool","liquidityUsd":null}];
const venueBrands = {"STON.fi":"ston", "DeDust":"dedust", "TONCO":"tonco", "Moon.cx":null};
function poolStatus(pool) {
 const reserves=pool.reserves || [];
 if(pool.status==="closed")return "closed";
 if(reserves.length===2 && reserves.every(r=>r.amount===0))return "empty";
 if(pool.liquidityUsd>0 || reserves.some(r=>r.amount>0))return "active";
 return "unknown";
}
function poolOrder(pool) {
 const status=poolStatus(pool);
 if(status==="active")return Number.isFinite(pool.liquidityUsd)?0:1;
 return {unknown:2,empty:3,closed:4}[status];
}
function poolCard(pool,section) {
 const ru=lang==="ru";
 const card=el("article",undefined,"poolCard");
 card.dataset.quoteAddress=pool.token;
 const status=poolStatus(pool);
 const labels=ru?{active:"Есть ликвидность",empty:"Без ликвидности",unknown:"Состояние неизвестно",closed:"Закрыт"}:
                  {active:"Has liquidity",empty:"No liquidity",unknown:"Status unknown",closed:"Closed"};
 card.append(el("h3","NOT / "+pool.symbol),el("p",labels[status]));
 if(Number.isFinite(pool.liquidityUsd)){
   const amount=pool.liquidityUsd.toLocaleString(lang,{style:"currency",currency:"USD",maximumFractionDigits:2});
   card.append(el("p",(ru?"Ликвидность · ":"Liquidity · ")+amount));
 }
 for(const r of pool.reserves||[])card.append(el("small",r.amount.toLocaleString(lang,{maximumSignificantDigits:7})+" "+r.symbol));
 if(Number.isFinite(pool.volume24hUsd))card.append(el("small",(ru?"Объём 24 ч · ":"Volume 24h · ")+format(pool.volume24hUsd,2)+" USD"));
 const proofTime=pool.liquidityAsOf||pool.asOf;
 if(proofTime)card.append(el("small",stamp(proofTime)));
 const actions=el("div",undefined,"poolActions");
 actions.append(link("https://gram.org/address/"+encodeURIComponent(pool.address),ru?"Контракт пула":"Pool contract"));
 card.append(actions);
 return card;
}
function normalizeVenue(dex){const v=String(dex).toLowerCase();return v.replace(/[^a-z]/g,"")==="swapcoffee"?"Swap.coffee":v.includes("ston.fi")?"STON.fi":v.includes("dedust")?"DeDust":v.includes("tonco")?"TONCO":v.includes("moon")?"Moon.cx":dex;}
function renderPools() {
 const section=snapshot.pools||{},ru=lang==="ru",container=$("discoveredPools");
 const seen=new Set((section.rows||[]).map(p=>rawLookupAddress(p.address)));
 const available=[...(section.rows||[]),...configuredPools.filter(p=>!seen.has(rawLookupAddress(p.address)))];
 const open=new Set(Array.from(container.querySelectorAll("details[open]"),d=>d.dataset.venue));
 const groups=[];
 const venues={...venueBrands};
 for(const pool of (section.rows||[])){const name=normalizeVenue(pool.dex);if(!(name in venues))venues[name]=null;}
 for(const [venue,brand] of Object.entries(venues)){
   const unique=[...new Map(available.map(p=>[rawLookupAddress(p.address),p])).values()];
   const rows=unique.filter(p=>normalizeVenue(p.dex)===venue && rawLookupAddress(p.address))
     .map(p=>({...p,liquidityUsd:typeof p.liquidityUsd==="string"&&p.liquidityUsd.trim()!==""&&Number.isFinite(Number(p.liquidityUsd))?Number(p.liquidityUsd):p.liquidityUsd}));
   rows.sort((a,b)=>poolOrder(a)-poolOrder(b)||(b.liquidityUsd||0)-(a.liquidityUsd||0)||a.address.localeCompare(b.address));
   const details=el("details",undefined,"venue");
   details.dataset.venue=venue;details.open=open.has(venue);
   const title=el("summary");
   if(brand)title.append(brandMarkNode(brand));
   title.append(el("span",(ru?"Торговые пулы ":"Trading pools · ")+venue));
   const known=section.venues?.[venue]?.complete;
   const unknown=ru?"Нет данных":"No data";
   title.append(el("span",rows.length||known?String(rows.length):unknown,"venueCount"));
   const grid=el("div",undefined,"poolGrid");
   grid.append(...rows.map(p=>poolCard(p,section)));
   if(!rows.length)grid.append(el("p",known?(ru?"Пулы не найдены":"No pools found"):unknown));
   if(section.venues?.[venue]?.asOf)grid.append(el("small",(ru?"Проверено ":"Checked ")+stamp(section.venues[venue].asOf)));
   details.append(title,grid);groups.push(details);
 }
 container.replaceChildren(...groups);
}
function renderSupply(){
 const ru=lang==="ru", frozen=snapshot.vesting, staking=snapshot.staking;
 const locked=Number(frozen?.reserved)>0, staked=Number(staking?.principal)>0;
 const section=$("supply"), nav=document.querySelector('#nav a[href="#supply"]');
 section.hidden=nav.hidden=!(locked||staked);
 if(section.hidden)return;
 const heading=locked&&staked?t("supplyTitle"):locked?(ru?"Заморозка":"Locks"):(ru?"Стейкинг":"Staking");
 section.querySelector("h2").textContent=nav.textContent=heading;
 const model=marketCapSeries(snapshot,30*day,60,"USD"), total=Number(snapshot.holders?.totalSupply);
 const price=model.latestCap>0&&total>0&&Date.now()/1000-(model.latest?.time||0)<=7200?model.latestCap/total:null;
 const grid=section.querySelector(".supplyGrid");grid.classList.toggle("singleSupply",locked!==staked);
 const cards=[];
 for(const [proof,amount,label] of [[frozen,frozen?.reserved,ru?"Заморозка":"Locks"],[staking,staking?.principal,ru?"Стейкинг":"Staking"]]){
  if(!(Number(amount)>0))continue;
  const card=el("article",undefined,"supplyCard");if(locked&&staked)card.append(el("h3",label));
  const sources=Object.entries(proof.sources||{}).filter(([_,x])=>Number(x.principal)>0);
  const names=sources.length?sources.map(([name])=>name):[proof.source||""];
  if(names.length===1){const line=el("div",undefined,"supplySource");const name=names[0];const brand=/jvault/i.test(name)?"jvault":/raffles/i.test(name)?"tonraffles":null;if(brand)line.append(brandMarkNode(brand));line.append(el("span",name));card.append(line);}
  const amountLine=el("div",undefined,"supplyAmount");amountLine.append(brandMarkNode("project"),el("strong",format(amount)+" NOT"));card.append(amountLine);
  if(price!==null){const line=el("div",undefined,"supplyValue");const dollar=el("span","$","usdGlyph");dollar.setAttribute("aria-hidden","true");line.append(dollar,el("span","≈ "+format(Number(amount)*price,2)+" USD"));card.append(line);}
  else card.append(el("small",ru?"Оценка: нет данных":"Valuation unavailable"));
  for(const [name,source] of sources.length>1?sources:[]){const line=el("div",undefined,"supplySource");line.append(brandMarkNode(/jvault/i.test(name)?"jvault":"tonraffles"),el("span",name+" · "+format(source.principal)+" NOT · "+stamp(source.asOf)));card.append(line);}
  const key=proof===frozen?"vesting":"staking";card.append(el("small",(snapshot.errors||[]).includes(key)?(ru?"Последние известные данные: ":"Last known data: ")+stamp(proof.proofAsOf||proof.asOf):(ru?"Проверено: ":"Checked: ")+stamp(proof.proofAsOf||proof.asOf),"supplyDate"));
  if(proof.nextUnlock)card.append(el("small",(ru?"Разблокировка: ":"Unlock: ")+stamp(proof.nextUnlock)));cards.push(card);
 }
 grid.replaceChildren(...cards);
}
function renderChartControls(){
 $("currency").setAttribute("aria-label",lang==="ru"?"Валюта капитализации":"Market cap currency");
 $("periods").setAttribute("aria-label",lang==="ru"?"Период графика":"Chart period");
 select("currency",["TON","USD"],currency==="USD"?1:0,i=>{
   currency=i?"USD":"TON";
   try{localStorage.setItem("observatory-notcoin-2f956143c461-currency",currency)}catch{}
   renderChartControls();chart();
 });
 select("periods",t("periodNames"),period,i=>{period=i;renderChartControls();chart();if(snapshot.offlinePreview&&!marketCapSeries(snapshot,ranges[i],60,currency).candleRows&&snapshot.trades?.since>snapshot.trades.asOf-ranges[i])refresh({full:true})});
}

function renderBurnSummary(){
 const ru=lang==="ru", seen=new Set(), sums={burns:0n,zeroBurns:0n}, counts={burns:0,zeroBurns:0};
 for(const key of ["burns","zeroBurns"]){
  for(const row of snapshot[key]?.rows||[]){
   if(!row.tx||seen.has(row.tx))continue;
   const value=String(row.tokenAmount??"");
   if(!/^\d+(?:\.\d{1,9})?$/.test(value))continue;
   seen.add(row.tx);sums[key]+=tokenUnits(value);counts[key]++;
  }
 }
 const complete=key=>!!snapshot[key] && (snapshot[key].complete===true || snapshot[key].since===1)
   && !(snapshot.errors||[]).includes(key) && Date.now()/1000-(snapshot[key].asOf||0)<=86400;
 const formatUnits=n=>{
  const base=n/1000000000n, fraction=String(n%1000000000n).padStart(9,"0").replace(/0+$/,"");
  return base.toLocaleString(lang)+(fraction? (ru?",":".")+fraction:"");
 };
 $("burnTitle").textContent=$("burnNav").textContent=ru?"Сожжено":"Burned";
 const total=sums.burns+sums.zeroBurns;
 $("burnSummary").replaceChildren(...[
  [ru?"Сожжено контрактом":"Burned via contract",sums.burns,complete("burns"),counts.burns],
  [ru?"На нулевой адрес":"Sent to zero address",sums.zeroBurns,complete("zeroBurns"),counts.zeroBurns],
  [ru?"Итого сожжено":"Total burned",total,complete("burns")&&complete("zeroBurns"),seen.size]
 ].map(([label,amount,full,count])=>{
  const line=el("div",undefined,"burnLine"), value=el("span",undefined,"burnValue");
  const text=!count&&!full?(ru?"Нет данных":"No data"):
   (!full?(ru?"Не менее ":"At least "):"")+formatUnits(amount)+" NOT";
  value.append(brandMarkNode("project"),el("strong",text));line.append(el("span",label,"burnLabel"),value);return line;
 }));
 const model=marketCapSeries(snapshot,2*day,60,"USD"), supply=Number(snapshot.holders?.totalSupply);
 const price=total>0n&&supply>0&&model.latestCap>0&&Date.now()/1000-(model.latest?.time||0)<=7200?model.latestCap/supply:null;
 const proofs=["burns","zeroBurns"].filter(k=>snapshot[k]).map(k=>(k==="burns"?(ru?"Контракт: ":"Contract: "):(ru?"Нулевой адрес: ":"Zero address: "))+stamp(snapshot[k].asOf));
 $("burnValuation").textContent=proofs.join(" · ")+(price===null?"":" · ≈ "+format(Number(total)/1e9*price,2)+" USD");
}

function render(){
 for(const node of document.querySelectorAll('[data-t="navMarket"],[data-t="price"],[data-t="wallets"],[data-t="summary"],[data-t="activity"],[data-t="navLiquidity"],[data-t="links"],[data-t="supplyTitle"],[data-t="navSupply"],#badgeFilterToggle,#copy,#syncStatus,#refreshData,#pools-title,.tradeActions [data-t="projectChannel"]'))node.classList.add("withOldIcon");
 document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(n=>n.textContent=t(n.dataset.t));for(const l of ["ru","en"]){$(l).classList.toggle("on",l===lang);$(l).setAttribute("aria-pressed",l===lang);$(l).onclick=()=>{lang=l;try{localStorage.setItem("observatory-notcoin-2f956143c461-lang",l)}catch{}render()}}
 renderChartControls();$("badgeFilterSearch").placeholder=t("filterSearchPlaceholder");$("copy").textContent=t("copy");$("contract").href="https://gram.org/jetton/"+MASTER;$("contractAddress").textContent=MASTER;updateBurnTotals();chart();stats();list();ranks();renderLookup();renderSupply();renderBurnSummary();renderPools();decorateBrandLinks();renderSyncStatus()}
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(MASTER);$("copy").textContent=t("copied")}catch{window.prompt(t("copy"),MASTER)}};
$("walletSearchForm").onsubmit=findWallet;
$("largeTrades").onchange=$("minTradeSize").oninput=()=>{expanded=false;list()};
$("feedDomains").onchange=()=>{expanded=false;list()};
$("more").onclick=()=>{expanded=!expanded;list()};
$("badgeFilterToggle").onclick=()=>{
 const panel=$("badgeFilterPanel");panel.hidden=!panel.hidden;
 $("badgeFilterToggle").setAttribute("aria-expanded",String(!panel.hidden));
 if(!panel.hidden)$("badgeFilterSearch").focus();
};
$("badgeFilterSearch").oninput=renderBadgeFilterList;
$("clearBadgeFilters").onclick=()=>{
 selectedBadgeFilters.clear();$("badgeFilterSearch").value="";
 $("feedDomains").checked=false;$("largeTrades").checked=false;
 expanded=false;list();
};
render();
let chartWidth=$("plot").clientWidth, resizeFrame;
function resizeChart(){
 cancelAnimationFrame(resizeFrame);
 resizeFrame=requestAnimationFrame(()=>{
   const width=$("plot").clientWidth;
   if(width!==chartWidth){chartWidth=width;chart();}
 });
}
if(window.ResizeObserver)new ResizeObserver(resizeChart).observe($("plot"));
else window.addEventListener("resize",resizeChart);
function renderSyncStatus(){
 const ru=lang==="ru",loading=syncState.phase==="loading",failed=syncState.phase==="error";
 const date=snapshot.updated>1?new Intl.DateTimeFormat(ru?"ru":"en",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(new Date(snapshot.updated*1000)):(ru?"Нет данных":"No data");
 const partial=(snapshot.errors||[]).length>0;
 const status=loading?(ru?"Проверяем…":"Checking…"):failed?(ru?"Сохранённый снимок":"Saved snapshot"):partial?(ru?"Частичные данные":"Partial data"):"";
 $("syncStatus").textContent=[date,status].filter(Boolean).join(" · ");
 $("syncStatus").title=(ru?"Последние данные: ":"Latest data: ")+stamp(snapshot.updated);
 $("refreshData").textContent=ru?"Обновить":"Refresh";
 $("refreshData").disabled=loading;
}

const refresh=createSnapshotLoader({
 getSnapshot:()=>snapshot,
 applySnapshot:next=>{
  for(const key of ["market","zeroBurns","identity","fragmentNumbers","pools","vesting","staking"]){
    if(snapshot[key]&&(!next[key]||snapshot[key].asOf>next[key].asOf))next[key]=snapshot[key];
  }
  const keys=["market","trades","holders","rates","methodology","burns","zeroBurns","domains","identity","badges","fragmentNumbers","pools","staking","vesting","errors"];
  const changed=new Set(keys.filter(k=>JSON.stringify(snapshot[k])!==JSON.stringify(next[k])));
  snapshot=next;
  const any=(...keys)=>keys.some(k=>changed.has(k));
  if(any("market","burns","zeroBurns"))updateBurnTotals();
  if(any("market","burns","zeroBurns","holders","trades","rates"))renderBurnSummary();
  if(any("market","trades","holders","rates","methodology","burns","zeroBurns"))chart();
  if(any("market","trades","burns","zeroBurns","rates","errors"))stats();
  if(any("market","trades","holders","burns","zeroBurns","domains","identity","badges","fragmentNumbers","rates","errors")){
    list();ranks();renderLookup();
  }
  if(any("market","vesting","staking","holders","trades","rates","methodology","errors"))renderSupply();
  if(any("market","burns","zeroBurns","trades","holders","rates","errors"))renderBurnSummary();
  if(any("pools")){renderPools();decorateBrandLinks();}

 },
 onState:state=>{syncState={...syncState,...state};renderSyncStatus()}
});
$('refreshData').onclick=()=>refresh();
refresh();
setInterval(()=>{if(!document.hidden)refresh()},300000);
setInterval(renderSyncStatus,60000);
window.addEventListener('online',refresh);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});

const jumps=Array.from(document.querySelectorAll("#nav a"));
const pageHeader=document.querySelector("header");
function measureHeader(){
 document.documentElement.style.scrollPaddingTop=(pageHeader.offsetHeight+12)+"px";
}
measureHeader();
if(window.ResizeObserver)new ResizeObserver(measureHeader).observe(pageHeader);
function activeSection(){
 const y=window.scrollY+pageHeader.offsetHeight+28;
 const narrow=window.matchMedia("(max-width:800px)").matches;
 const hash=window.location.hash;
 let target=jumps[0];
 for(const jump of jumps){
   const section=document.querySelector(jump.hash);
   if(jump.hidden||section.hidden)continue;
   if(section.getBoundingClientRect().top+window.scrollY>y)continue;
   if(!narrow&&jump.hash==="#wallets"&&hash!=="#wallets")continue;
   target=jump;
 }
 for(const jump of jumps){
   jump.classList.toggle("on",jump===target);
   if(jump===target)jump.setAttribute("aria-current","location");else jump.removeAttribute("aria-current");
 }
}
let navFrame=0;
window.addEventListener("scroll",()=>{
 if(!navFrame)navFrame=requestAnimationFrame(()=>{navFrame=0;activeSection()});
},{passive:true});
window.addEventListener("hashchange",activeSection);
activeSection();

// Keep return information on this browser history entry only.
for(const buy of document.querySelectorAll('a[href^="https://t.me/TrenchingApp?"]')){
 buy.addEventListener("click",()=>{
   try{
     const pools=Array.from(document.querySelectorAll(".venue[open]"),d=>d.dataset.venue);
     history.scrollRestoration="manual";
     const anchor=buy.closest("#links")?"links":"hero";
     history.replaceState({...history.state,observatoryReturn:{anchor,offset:buy.getBoundingClientRect().top,y:window.scrollY,pools}}, "");
   }catch{}
 });
}
window.addEventListener("pageshow",event=>{
 const saved=history.state?.observatoryReturn;
 if(!saved || !Array.isArray(saved.pools) || !Number.isFinite(saved.y))return;
 const state={...history.state};
 delete state.observatoryReturn;
 try{history.replaceState(state,"")}catch{}
 if(event.persisted){history.scrollRestoration="auto";return;}
 for(const group of document.querySelectorAll(".venue"))group.open=saved.pools.includes(group.dataset.venue);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const selector=saved.anchor==="links"?".contractActions":".tradeActions";
   const buy=document.querySelector(selector+' a[href^="https://t.me/TrenchingApp?"]');
   const top=buy && Number.isFinite(saved.offset)?window.scrollY+buy.getBoundingClientRect().top-saved.offset:saved.y;
   window.scrollTo({top,behavior:"instant"});
   history.scrollRestoration="auto";
 }));
});
