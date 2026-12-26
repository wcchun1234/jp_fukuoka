const $ = selector => document.querySelector(selector);
const nav = {day:["calendar","行程"],routes:["route","交通"],hotels:["bed","酒店"],tasks:["list","清單"],money:["budget","預算"]};
const weekdays = "日一二三四五六";
const key = "fukuoka-trip-2026";
let state = {};
try { state = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
let page, index, timer;
const japanDay = () => new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo"}).format(new Date());
const today = () => days.findIndex(day => day.date === japanDay());
const stamp = day => day.date.slice(5).split("-").map(Number).join("/");
const weekday = i => weekdays[i];
const map = place => "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(place);
const direction = (place, mode="transit") => "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(place)+"&travelmode="+mode;
const link = (url,label,icon="external",style="") => `<a class="action ${style}" href="${url}" target="_blank" rel="noopener noreferrer">${icons[icon]}${label}</a>`;
const button = (action,label,icon,style="") => `<button class="action ${style}" data-action="${action}">${icons[icon]||""}${label}</button>`;
const panel = (title,body) => `<section class="panel"><h2 class="section-title">${title}</h2>${body}</section>`;
const activeHotel = () => index<3?0:1;
const isBackup = i => !!days[i].tour && !!state["alt"+i];
const stops = i => isBackup(i)?(days[i].alternative || backup):days[i].stops;
function stopKey(i,j){
  if(i===1) return "daimyo-"+j;
  if(i!==5) return "stop"+i+"-"+(isBackup(i)?"alt":"main")+j;
  if(isBackup(i)) return "stop5-main"+j;
  // Keep the saved return journey when inserting the walking stop.
  return ["beppu-0","beppu-1","beppu-2","beppu-3","yunotsubo","beppu-4"][j];
}
function notify(message){
  clearTimeout(timer);
  $("#message").textContent=message;
  timer=setTimeout(()=>$("#message").textContent="",2600);
}
function save(k,v){
  state[k]=v;
  try {localStorage.setItem(key,JSON.stringify(state));}
  catch {notify("瀏覽器未能儲存，今次開啟期間仍可使用。");}
}
function dates(){
  $("#dates").hidden=!["day","routes"].includes(page);
  $("#dates").innerHTML=days.map((d,i)=>{
    const complete=stops(i).every((s,j)=>state[stopKey(i,j)]);
    return `<a href="#${page}/${i+1}" class="date ${complete?"done":""}" ${index===i?'aria-current="date"':""}>
      <b>${stamp(d)}</b> <span>${isBackup(i)?"市區":d.area}</span></a>`;
  }).join("");
}
function nextStop(){
  const list = stops(index);
  const next = list.findIndex((_, j) => !state[stopKey(index,j)]);
  if(next < 0) return '<section class="next-stop"><strong>今日行程已完成</strong></section>';
  const [time,title,,place] = list[next];
  return `<section class="next-stop"><div><small>下一站 · ${time}</small><h2>${title}</h2></div>${title.startsWith("UO") ? button("locate","航班詳情","plane") : link(direction(place),"帶我去","pin")}</section>`;
}
function timeline(){
  const day=days[index], list=stops(index);
  const count=list.filter((s,j)=>state[stopKey(index,j)]).length;
  const title=isBackup(index)?"福岡市內 · 雨天備案":day.title;
  return `<article class="panel">
    <div class="heading"><div><small>第 ${index+1} 日 · 星期${weekday(index)}</small><h2>${title}</h2></div>
    <button class="action density" data-action="density" aria-pressed="${!!state.compact}">${icons.list}${state.compact?"詳細":"精簡"}</button></div>
    <div class="day-meter"><progress max="${list.length}" value="${count}" aria-label="當日進度"></progress><span class="progress"><b>${count}</b> / ${list.length} 已完成</span></div>
    ${index===5&&isBackup(index)?'<div class="notice">博多豐一休息，免費接駁車停駛。午餐去運河城。</div>':""}
    ${day.alert&&!isBackup(index)?`<div class="notice">${day.alert}</div>`:""}
    ${list.map(([time,title,note,place,url,label,icon="map"],j)=>{
      const id=stopKey(index,j),done=!!state[id];
      return `<div class="stop ${done?"complete":""}">
        <span class="time">${time}</span><span class="node">${icons[icon]}</span>
        <div><h3><button class="stop-title" data-action="expand" aria-expanded="${!state.compact}">${title}</button></h3><p>${note}</p>
        <div class="buttons">${link(map(place),"地圖","map")}${url?link(url,label,"external",label==="Klook 訂團"?"primary":""):""}</div></div>
        <button class="tick" aria-pressed="${done}" aria-label="完成 ${title}" data-tick="${id}">${done?icons.check:""}</button>
      </div>`;
    }).join("")}
    <div class="buttons">${index<6?`<a class="action full" href="#day/${index+2}">下一日 · ${stamp(days[index+1])} ${days[index+1].area}</a>`:""}</div>
  </article>`;
}
function hotelCard(id,full=false){
  const h=hotels[id];
  return `<article class="panel hotel">
    <div class="row"><span class="label">${icons.bed}${full?"住宿":"今晚酒店"}</span><small>${h.stay}</small></div>
    <h3>${h.name}</h3><p>${h.address}</p>
    ${full?`<p>${h.walk} · 15:00 入住 · ${h.out} 退房</p><p>${h.note}</p>`:""}
    <div class="buttons">${link(direction(h.address),"返酒店","pin","primary")}${button("taxi"+id,"的士日文","copy")}</div>
    ${full?`<div class="buttons"><a class="action" href="tel:${h.tel}">${icons.phone}${h.tel}</a>${link(h.site,"酒店官網")}</div>`:""}
  </article>`;
}
function bookings(){
  const day=days[index];
  if(!day.tour) return "";
  const booked=!!state[day.tour];
  return `<article class="panel">
    <div class="row"><b>一日團預訂</b><small>${booked?"已確認":"待確認"}</small></div>
    <div class="buttons">${link(links[day.tour],"Klook 詳情")}${button("book",booked?"改回待確認":"標記已預訂","check")}</div>
    <p class="small">請核對兩位名額、集合地點及取消期限。</p>
  </article>`;
}
const fallback = {
  "440000":[],
  "400000":[[270,2,7,60],[202,4,11,50],[200,6,11,30],[201,5,12,30],[202,6,11,60],[200,3,10,40]],
  "410000":[[270,1,7,70],[202,2,10,50],[200,4,12,30],[201,3,12,30],[202,5,11,60],[201,1,10,30]]
};
const region = () => isBackup(index)?"400000":({2:"410000",5:"440000"}[index]||"400000");
function forecast(code){
  const local=state["weather"+code];
  return local?.data ? local : {issued:"2026-12-25T11:00",data:Object.fromEntries(fallback[code].map((row,i)=>[days[i].date,row]))};
}
function weatherLabel(value){
  const code=Number(value);
  if([206,270,271,272,281,282,283,361,371,400,401,402,403,405,406,407,409,411,413,414,420,421,422,423,425,426,427,450].includes(code))return ["snow","有雪或雨"];
  if([202,203,206,207,208,212,213,214,220,221,222,223,224,225,226,231,240,250,260,261,300,301,302,303,304,306,308,309,311,313,314,315,316,317,320,321,322,323,324,325,326,327,328,329,340,350].includes(code))return ["rain","有雨"];
  if(code===200)return ["cloud","多雲"];
  if(code===201||code===101)return ["sun","晴間多雲"];
  if(code===100)return ["sun","天晴"];
  return ["cloud","查看氣象廳"];
}
function weatherSummary(){
  const row=forecast(region()).data[days[index].date];
  if(!row) return icons.cloud+" 天氣";
  const [icon,label]=weatherLabel(row[0]);
  return icons[icon]+" "+row[1]+"–"+row[2]+"°C · "+label;
}
function weather(){
  const day=days[index],code=region(),report=forecast(code);
  const {data}=report, issued=report.issuedByDay?.[day.date] || report.issued;
  const row=data[day.date];
  const [icon,label]=row?weatherLabel(row[0]):["cloud",""];
  const time=issued.slice(5,10).replace("-","/")+" "+issued.slice(11,16);
  return `<section class="panel weather">
    <div class="row"><span class="label">${icons.cloud}${code==="440000"?"大分":code==="410000"?"佐賀":"福岡"}天氣 · ${stamp(day)}</span>
      <button aria-label="更新天氣" data-action="refresh">${icons.refresh}</button></div>
    <div class="reading">${icons[icon]}<div>${row?`<strong>${row[1]}–${row[2]}°C</strong><span>${label} · 降水 ${row[3]}%</span>`:"<span>暫時未有呢日嘅預報</span>"}</div></div>
    <p>${isBackup(index)?"市區備案已啟用。先確認團方通知同取消安排。":day.tip}</p>
    <div class="buttons">${link(links.jma+code,"氣象廳")}${day.tour?button("alternate",isBackup(index)?"返回一日團":"切換雨天備案","refresh"):""}
    ${index<6?`<a class="action mobile-hotel" href="#hotels/${index+1}">${icons.bed}返酒店</a>`:""}</div>
    <small class="small">${row?"日本氣象廳 · "+time+" 發布（日本時間）":"預報範圍以氣象廳為準"}</small>
  </section>`;
}
async function refresh(code,manual=false){
  try{
    const url="https://www.jma.go.jp/bosai/forecast/data/forecast/"+code+".json";
    const res=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(9000)});
    if(!res.ok) throw Error("forecast");
    const weekly=(await res.json()).find(w=>w.timeSeries[0].areas[0].pops);
    const [conditions,temps]=weekly.timeSeries;
    const previous=forecast(code);
    const data={...previous.data};
    const issuedByDay={...Object.fromEntries(Object.keys(data).map(date=>[date,previous.issued])),...previous.issuedByDay};
    for(const [i,date] of conditions.timeDefines.entries()){
      const area=conditions.areas[0],city=temps.areas[0],j=temps.timeDefines.indexOf(date);
      const row=[area.weatherCodes[i],city.tempsMin[j],city.tempsMax[j],area.pops[i]];
      if(row.every(s=>s!=null&&s!=="")&&date.slice(0,10)>=japanDay()){data[date.slice(0,10)]=row; issuedByDay[date.slice(0,10)]=weekly.reportDatetime;}
    }
    if(weekly.reportDatetime>=forecast(code).issued)save("weather"+code,{data,issuedByDay,issued:weekly.reportDatetime});
    if(manual)notify("已查閱氣象廳最新資料");
    if(page==="day"&&region()===code){
      $(".weather").outerHTML=weather();
      $('[data-action="weatherJump"]').innerHTML=weatherSummary();
    }
  }catch{if(manual) notify("暫時連接唔到氣象廳，保留上次資料。");}
}
function routes(){
  const h=hotels[activeHotel()];
  const body=stops(index).filter(([,title])=>!title.startsWith("UO")).map(([time,title,note,place])=>`<div class="cardline">
    <div><small>${time}</small><h3>${title}</h3></div>${link(direction(place),"導航","pin")}</div>`).join("");
  return `<div class="grid"><div class="stack">${panel(stamp(days[index])+" · 行程導航",body)}</div>
    <div class="stack">${hotelCard(activeHotel(),true)}
    ${panel("去福岡機場",`<p>1/2 14:00 由博多出發，15:00 到國際線。地鐵只到國內線，轉免費接駁巴士。</p>
    <div class="buttons">${link(direction("福岡空港 国際線ターミナル"),"公共交通","train")}${button("airport","的士日文","copy")}</div>`)}
    ${panel("緊急求助",'<p>日本警察 110 · 救護車及消防 119</p><div class="buttons"><a class="action" href="tel:110">警察 110</a><a class="action" href="tel:119">急救 119</a></div>')}
    <small>由目前位置出發。Google Maps 需要網絡。</small></div></div>`;
}
function tasks(){
  const all=checklist.flatMap(group=>group[1]);
  const count=all.filter(t=>state[t]).length;
  return `<div class="heading"><h2>出發清單</h2><span class="progress">${count} / ${all.length} 已完成</span></div>
  <div class="stack">${checklist.map(([title,items])=>panel(title,items.map(t=>`<label class="item"><input type="checkbox" data-task="${t}" ${state[t]?"checked":""}><span>${t}</span></label>`).join(""))).join("")}
  <small>進度只儲存喺呢部裝置嘅瀏覽器。</small></div>`;
}
function money(){
  const expenses=[["餐飲","30,000–45,000"],["市內交通","6,000–10,000"],["應急","8,000–12,000"],["溫泉及其他","按實價"]];
  return `<div class="grid"><div class="stack">${panel("兩位預算 · 日圓",`<p>按行程估算，未計購物、機票、酒店同一日團。填入你預計嘅開支，下面會自動加總。</p>
  ${expenses.map(([name,hint],i)=>`<label class="expense"><span>${name}<br><small>${hint}</small></span><input type="number" min="0" step="1" inputmode="numeric" data-cost="${i}" value="${state["cost"+i]??""}" placeholder="¥"></label>`).join("")}
  <div class="row total">合計 <output id="total"></output></div>`)}
  ${panel("一日團 · 港元",`<p>佐賀參考 HK$339／位，兩位 HK$678。由布院以結帳價為準。採摘及入浴預留自費。</p><div class="buttons">${link(links.saga,"佐賀團")}${link(links.beppu,"由布院團")}</div>`)}
  </div><div class="stack">${panel("波葉之湯",`<p>普通假日兩位參考價</p>
    <div class="cardline">公眾浴場 <b>¥2,600</b></div><div class="cardline">岩盤浴連入浴 <b>¥4,400</b></div><div class="cardline">私人風呂 90 分鐘 <b>¥4,300</b></div>
    <p class="notice">12/26–1/6 特別收費。紋身或紋身貼禁止入館。</p>
    <div class="buttons">${link(links.namiha,"最新價格")}${link("https://namiha.jp/shisetsu/family/","私人風呂預約")}</div>`)}
    ${panel("其他費用","<p>跨年活動飲品兩位 ¥1,600 起。酒店、機票按訂單計，團費已包嘅餐膳可從餐飲預算扣返。</p>")}</div></div>`;
}
function total(){
  const sum=[0,1,2,3].reduce((v,n)=>v+(Number(state["cost"+n])||0),0);
  $("#total").textContent="¥"+sum.toLocaleString("zh-HK");
}
function render(){
  const [section,n]=location.hash.slice(1).split("/");
  page=Object.hasOwn(nav,section)?section:"day";
  index=Math.min(6,Math.max(0,Number(n)-1||0));
  if(!Number.isInteger(index))index=0;
  $("nav").innerHTML=Object.entries(nav).map(([id,[icon,name]])=>`<a href="#${id}/${index+1}" ${page===id?'aria-current="page"':""}>${icons[icon]}${name}</a>`).join("");
  dates();
  document.body.dataset.page=page;
  $(".hero").hidden=page!=="day";
  const renderers={day:()=>`${nextStop()}<div class="trip-tools"><button data-action="weatherJump">${weatherSummary()}</button><a href="#routes/${index+1}">${icons.route} 交通</a>${days[index].tour?button("quickAlternate",isBackup(index)?"原行程":"雨天方案",""):""}</div><div class="grid"><div class="stack">${timeline()}</div><aside class="stack side">${weather()}${index<6?hotelCard(activeHotel()):""}${bookings()}</aside></div>`,
    routes,hotels:()=>`<div class="grid hotel-grid">${hotelCard(activeHotel(),true)}${hotelCard(1-activeHotel(),true)}</div>`,tasks,money};
  const titles = {routes:"交通導航", hotels:"住宿同返酒店路線", money:"旅費預算"};
  const heading = titles[page] ? `<h1 class="page-title">${titles[page]}</h1>` : "";
  $("#content").innerHTML=heading+renderers[page]();
  document.title = (page==="day" ? stamp(days[index])+" "+days[index].area : nav[page][1])+"｜福岡冬日旅程";
  if(page==="money")total();
  if(page==="day"&&index===5&&isBackup(index))$("#content .stack").insertAdjacentHTML("beforeend",panel("溫泉安排",`<p>公眾浴場 10:00–23:00，最後受理 22:15。私人房 90 分鐘，最後受理 21:00。紋身或紋身貼禁止入館。</p><div class="buttons">${link("https://namiha.jp/shisetsu/family/","私人風呂預約")}<a class="action" href="#money/6">參考收費</a></div>`));
}
function showTours(){
  const tours = days.filter(day => day.tour);
  const cards = tours.map(day => {
    const destination = day.tour === "saga" ? "佐賀" : "由布院＋別府";
    return `<section class="tour-card">
      <h3>${stamp(day)} · ${destination}</h3>
      <p>${day.alert}</p>
      ${link(links[day.tour],"去 Klook 睇"+destination+"團","external","primary")}
    </section>`;
  });
  $("#details").innerHTML = `<h2 id="dialog-title">Klook 一日團</h2>${cards.join("")}`;
  $("#detail").showModal();
}
function showTaxi(id){
  const h=hotels[id];
  const destination=h?h.jp+"\n"+h.address:"福岡空港 国際線ターミナル";
  const phrase=destination+"までお願いします。";
  $("#details").innerHTML=`<h2 id="dialog-title">畀司機睇</h2><p class="jp">${phrase.replace("\n","<br>")}</p>${button("copy","複製日文","copy")}`;
  $("#detail").showModal();
}
document.addEventListener("click",async e=>{
  const b=e.target.closest("button");
  if(!b)return;
  const action=b.dataset.action;
  if(action==="tours") showTours();
  if(b.id==="today"){
    const current=today();
    location.hash="day/"+(current<0?1:current+1);
    if(current<0)notify("行程日期以日本時間計，已顯示第一日。");
    window.scrollTo(0,0);
  }
  if(b.dataset.tick){
    const id=b.dataset.tick;
    save(id,!state[id]);
    b.setAttribute("aria-pressed",state[id]);
    b.innerHTML=state[id]?icons.check:"";
    b.closest(".stop").classList.toggle("complete",state[id]);
    const completed=stops(index).filter((s,j)=>state[stopKey(index,j)]).length;
    $(".progress b").textContent=completed;
    $(".day-meter progress").value=completed;
    $(".next-stop").outerHTML=nextStop();
    dates();
  }
  if(action==="expand"){
    b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true");
  }
  if(action==="density"){
    save("compact",!state.compact);
    b.setAttribute("aria-pressed",state.compact);
    b.innerHTML=icons.list+(state.compact?"詳細":"精簡");
    $$(".stop-title").forEach(title=>title.setAttribute("aria-expanded",!state.compact));
  }
  if(action==="locate"){
    const title=$(".stop:not(.complete) .stop-title");
    title.setAttribute("aria-expanded","true");
    title.scrollIntoView({block:"center"});
    title.focus({preventScroll:true});
  }
  if(action==="alternate" || action==="quickAlternate"){
    save("alt"+index,!isBackup(index));
    render();
    $("#content").scrollIntoView({block:"start"});
  }
  if(action==="weatherJump") $(".weather").scrollIntoView({block:"center"});
  if(action==="refresh")refresh(region(),true);
  if(action==="book"){save(days[index].tour,!state[days[index].tour]);$(".side article:last-child").outerHTML=bookings();}
  if(action?.startsWith("taxi"))showTaxi(Number(action.slice(4)));
  if(action==="airport")showTaxi(-1);
  if(action==="copy"){
    try {await navigator.clipboard.writeText($(".jp").innerText);b.textContent="已複製";}
    catch {b.textContent="請長按上面文字複製";}
  }
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.dataset.task){
    save(t.dataset.task,t.checked);
    $(".progress").textContent=$$("input:checked").length+" / "+$$("input[type=checkbox]").length+" 已完成";
  }
});
function $$(selector){return document.querySelectorAll(selector);}
document.addEventListener("input",e=>{
  if(e.target.dataset.cost!==undefined){
    save("cost"+e.target.dataset.cost,Math.max(0,Math.round(Number(e.target.value)||0))||"");
    total();
  }
});
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0);});
function connection(){
  $("#offline").textContent=navigator.onLine?(navigator.serviceWorker?.controller?"離線行程已備妥":"網絡已連接"):"離線中 · 地圖及最新天氣需連線";
}
window.addEventListener("offline",connection);
window.addEventListener("online",()=>{connection();refresh(region());});
if("serviceWorker" in navigator){
  navigator.serviceWorker.register("./sw.js").then(()=>navigator.serviceWorker.ready).then(connection).catch(()=>{});
  navigator.serviceWorker.addEventListener("controllerchange",connection);
}
if(!location.hash)history.replaceState(null,"","#day/"+(today()<0?1:today()+1));
render();
connection();
if(navigator.onLine)for(const code of Object.keys(fallback))refresh(code);

