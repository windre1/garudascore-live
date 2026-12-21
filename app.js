const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const state={source:"indonesia",query:"",real:false};
const API_BASE="https://garuda-api.senyumbox.web.id";

const COLORS=["linear-gradient(145deg,#dc2626,#450a0a)","linear-gradient(145deg,#2563eb,#172554)","linear-gradient(145deg,#16a34a,#052e16)","linear-gradient(145deg,#f59e0b,#7c2d12)","linear-gradient(145deg,#7c3aed,#2e1065)","linear-gradient(145deg,#0891b2,#164e63)","linear-gradient(145deg,#db2777,#500724)","linear-gradient(145deg,#475569,#020617)"];
const initials=n=>n.split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase();
const colorFor=n=>COLORS[[...n].reduce((a,c)=>a+c.charCodeAt(0),0)%COLORS.length];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const crest=(n,logo)=>logo?`<span class="crest" style="background:#fff"><img src="${esc(logo)}" alt="" loading="lazy" style="width:78%;height:78%;object-fit:contain"></span>`:`<span class="crest" style="background:${colorFor(n)}" aria-hidden="true">${initials(n)}</span>`;
const fmtTime=d=>new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit",hour12:false}).format(d).replace(":",".");
const fmtDate=d=>new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(d);
const minsAgo=m=>new Date(Date.now()-m*60000);
const minsLater=m=>new Date(Date.now()+m*60000);
const daysLater=(d,h,mi=0)=>{const x=new Date();x.setDate(x.getDate()+d);x.setHours(h,mi,0,0);return x};

function statusOf(m){return m.status||(m.minute?"live":(m.kickoff>new Date()?"upcoming":"finished"))}
function badge(m){
  const s=statusOf(m);
  if(s==="live")return `<span class="status live">LIVE ${m.minute}'</span>`;
  if(s==="upcoming")return `<span class="status upcoming">UPCOMING</span>`;
  return `<span class="status finished">FINISHED</span>`;
}
function score(m){return statusOf(m)==="upcoming"?"VS":`${m.homeScore} - ${m.awayScore}`}

const indonesiaBase=[
  ["Indonesian Super League","PSIM Yogyakarta","Persijap Jepara",95,"Mr Yap"],
  ["Indonesian Super League","Persija","Persib",-57,"Bang Jago",2,1,57],
  ["Premier League","Arsenal","Man City",-24,"Mr Chen",1,1,24],
  ["La Liga","Real Madrid","Barcelona",-78,"Don Carlo",2,2,78],
  ["Indonesian Super League","Persebaya","Arema FC",150,"Cak Mad"],
  ["Serie A","Inter","AC Milan",210,"Mr Rossi"],
  ["Bundesliga","Bayern","Dortmund",290,"Herr Franz"],
  ["Indonesian Super League","Bali United","Borneo FC",1440,"Bli Made"],
  ["Premier League","Chelsea","Liverpool",1560,"Mr Smith"],
  ["La Liga","Atlético","Sevilla",1620,"Don Diego"],
  ["Serie A","Juventus","Napoli",1740,"Mr Bianconeri"],
  ["Bundesliga","Leverkusen","Leipzig",1800,"Herr Klaus"],
  ["Liga Champions","PSG","Liverpool",1980,"Monsieur Paul"],
  ["Indonesian Super League","Dewa United","PSM Makassar",2100,"Bang Dewa"],
  ["Premier League","Tottenham","Newcastle",2220,"Mr London"],
  ["La Liga","Valencia","Villarreal",2340,"Don Che"],
  ["Serie A","Roma","Lazio",2460,"Mr Capitale"],
  ["Bundesliga","Frankfurt","Stuttgart",2580,"Herr Adler"],
  ["Indonesian Super League","Semen Padang","Persita",2700,"Uda Kabau"],
  ["Premier League","Brighton","West Ham",2820,"Mr Seagull"],
  ["Liga Champions","Marseille","Arsenal",2940,"Monsieur Sud"]
];
const INDONESIA=indonesiaBase.map((r,i)=>({
  id:`id-${i}`,source:"indonesia",league:r[0],home:r[1],away:r[2],
  kickoff:r[3]<0?minsAgo(-r[3]):minsLater(r[3]),commentator:r[4],
  homeScore:r[5],awayScore:r[6],minute:r[7],venue:"Stadion utama"
}));

const chinaLeagues=["Giao Hữu CLB","V.League 1","Chinese Super League","K League 1","J1 League","Thai League 1","A-League","Malaysia Super League"];
const chinaTeams=["Hà Nội FC","Viettel FC","Shanghai Port","Beijing Guoan","Ulsan Hyundai","Jeonbuk Motors","Yokohama F. Marinos","Kawasaki Frontale","Buriram United","Port FC","Sydney FC","Melbourne Victory","Johor Darul Ta'zim","Selangor FC","Công An Hà Nội","Thép Xanh Nam Định","Shandong Taishan","Chengdu Rongcheng","Pohang Steelers","FC Seoul","Vissel Kobe","Sanfrecce Hiroshima","BG Pathum United","Muangthong United","Perth Glory","Adelaide United","Kedah Darul Aman","Sabah FC","Hoàng Anh Gia Lai","Sông Lam Nghệ An"];
const CHINA=Array.from({length:100},(_,i)=>{
  const home=chinaTeams[i%chinaTeams.length];
  let away=chinaTeams[(i*7+11)%chinaTeams.length];
  if(away===home)away=chinaTeams[(i+1)%chinaTeams.length];
  const live=i<18;
  return {
    id:`cn-${i}`,source:"china",league:chinaLeagues[i%chinaLeagues.length],home,away,
    kickoff:live?minsAgo(8+(i*4)%76):daysLater(Math.floor(i/38),13+(i%9),[0,15,30,45][i%4]),
    minute:live?8+(i*4)%76:undefined,
    homeScore:live?i%4:undefined,awayScore:live?(i+1)%3:undefined,
    commentator:`BLV ${["Minh","Huy","Long","Tuấn","Khang"][i%5]}`,venue:"Stadion tuan rumah"
  };
});

const englishBase=[
  ["England Premier League","Arsenal","Man City",-24,1,1,24],
  ["England Premier League","Chelsea","Liverpool",1560],
  ["England Premier League","Tottenham","Newcastle",2220],
  ["Spain La Liga","Real Madrid","Barcelona",-78,2,2,78],
  ["Spain La Liga","Atlético","Sevilla",1620],
  ["Italy Serie A","Inter","AC Milan",210],
  ["Italy Serie A","Juventus","Napoli",1740],
  ["Germany Bundesliga","Bayern","Dortmund",290],
  ["Germany Bundesliga","Leverkusen","Leipzig",1800],
  ["France Ligue 1","PSG","Marseille",1980],
  ["Netherlands Eredivisie","Ajax","PSV",2100],
  ["Portugal Primeira Liga","Benfica","Porto",2220],
  ["Ethiopia Premier League","Bishoftu Ketema","Debre Birhan Ketema",2400],
  ["Australia A-League","Sydney FC","Melbourne Victory",2520],
  ["Japan J1 League","Yokohama F. Marinos","Kawasaki Frontale",2640],
  ["South Korea K League 1","Ulsan Hyundai","Jeonbuk Motors",2760]
];
const ENGLISH=englishBase.map((r,i)=>({
  id:`en-${i}`,source:"english",league:r[0],home:r[1],away:r[2],
  kickoff:r[3]<0?minsAgo(-r[3]):minsLater(r[3]),homeScore:r[4],awayScore:r[5],minute:r[6],venue:"Stadion tuan rumah"
}));

const HIGHLIGHTS=[
  ["Persija 2-1 Persib","Gol melengkung penentu derby","linear-gradient(145deg,#7c2d12,#111827)"],
  ["Real Madrid 2-2 Barcelona","Empat gol di El Clásico demo","linear-gradient(145deg,#312e81,#7c2d12)"],
  ["Arsenal 1-1 Man City","Balas gol cepat di London","linear-gradient(145deg,#7f1d1d,#075985)"],
  ["Bali United 2-0 Arema FC","Dua gol tanpa balas","linear-gradient(145deg,#450a0a,#14532d)"],
  ["Liverpool 3-1 Arsenal","Anfield bergemuruh","linear-gradient(145deg,#7f1d1d,#450a0a)"],
  ["PSG 1-1 Marseille","Derby Prancis berakhir imbang","linear-gradient(145deg,#1e3a8a,#0c4a6e)"]
];

let META={
  china:{title:"CHINA FOOTBALL STREAMING",subtitle:"Live Matches & Streaming Channel",data:CHINA},
  indonesia:{title:"INDONESIA FOOTBALL STREAMING",subtitle:"Jadwal & Live Matches Indonesia",data:INDONESIA},
  english:{title:"ENGLISH FOOTBALL STREAMING",subtitle:"Live Matches & Streaming Channel",data:ENGLISH},
  highlights:{title:"FOOTBALL HIGHLIGHTS",subtitle:"Cuplikan & ringkasan pertandingan",data:[]}
};

function filtered(list){
  const q=state.query.trim().toLowerCase();
  if(!q)return list;
  return list.filter(m=>`${m.home} ${m.away} ${m.league}`.toLowerCase().includes(q));
}
function chinaCard(m){
  return `<button type="button" class="china-card" data-open="${m.id}">
    <div class="card-top"><span>${m.league}</span>${badge(m)}</div>
    <div class="teams-line">
      <div class="team">${crest(m.home,m.homeLogo)}<span>${m.home}</span></div>
      <div class="score">${score(m)}${statusOf(m)==="live"?`<small>LIVE ${m.minute}'</small>`:""}</div>
      <div class="team away">${crest(m.away,m.awayLogo)}<span>${m.away}</span></div>
    </div>
    <div class="kickoff">${fmtTime(m.kickoff)} - ${fmtDate(m.kickoff)}</div>
  </button>`;
}
function indonesiaCard(m){
  return `<article class="livecard-match" data-open="${m.id}" tabindex="0" role="button">
    <div class="livecard-header"><span>${m.league}</span>${badge(m)}</div>
    <div class="livecard-teams">
      <div class="team">${crest(m.home,m.homeLogo)}<span>${m.home}</span></div>
      <div class="score" style="color:#111827">${score(m)}</div>
      <div class="team away">${crest(m.away,m.awayLogo)}<span>${m.away}</span></div>
    </div>
    <div class="livecard-time">${fmtTime(m.kickoff)} • ${fmtDate(m.kickoff)}</div>
    <div class="commentator">● ${m.commentator}</div>
    <div class="card-actions">
      <button type="button" data-copy="${m.id}">Copy</button>
      <button type="button" data-share="${m.id}">Share</button>
      <button type="button" class="watch" data-open="${m.id}">Detail</button>
    </div>
  </article>`;
}
function englishList(list){
  const groups={};
  list.forEach(m=>(groups[m.league]??=[]).push(m));
  return Object.entries(groups).map(([league,items])=>`<div class="league-block"><h2>${league}</h2>${
    items.map(m=>`<button type="button" class="english-row" data-open="${m.id}">
      <time>${statusOf(m)==="live"?`${m.minute}'`:fmtTime(m.kickoff)}</time>
      <span class="home">${m.home}</span><b>${score(m)}</b><span class="away">${m.away}</span><span class="tv">▣</span>
    </button>`).join("")
  }</div>`).join("");
}
function highlightsList(){
  const q=state.query.trim().toLowerCase();
  const items=HIGHLIGHTS.filter(h=>!q||h.join(" ").toLowerCase().includes(q));
  if(!items.length)return `<div class="empty">Tidak ada highlights yang cocok.</div>`;
  return `<div class="highlight-grid">${items.map(([title,text,bg])=>`
    <button type="button" class="highlight-card" data-highlight="${title}">
      <div class="highlight-thumb" style="background:${bg}"><span>▶</span></div>
      <div class="highlight-body"><b>${title}</b><small>${text}</small></div>
    </button>`).join("")}</div>`;
}
function render(){
  const meta=META[state.source];
  $("#sourceTitle").textContent=meta.title;
  $("#sourceSubtitle").textContent=meta.subtitle;
  $$("[data-source]").forEach(b=>b.classList.toggle("active",b.dataset.source===state.source));
  let html="",count=0;
  if(state.source==="highlights"){
    html=highlightsList(); count=HIGHLIGHTS.length;
  }else{
    const list=filtered(meta.data); count=list.length;
    if(!list.length)html=`<div class="empty">Tidak ada pertandingan yang cocok.</div>`;
    else if(state.source==="china")html=`<div class="china-list">${list.map(chinaCard).join("")}</div>`;
    else if(state.source==="indonesia")html=`<div class="indonesia-grid">${list.map(indonesiaCard).join("")}</div>`;
    else html=englishList(list);
  }
  $("#matchCount").textContent=`${count} pertandingan`;
  $("#matchContainer").innerHTML=html;
}
function findMatch(id){return [...META.china.data,...META.indonesia.data,...META.english.data].find(m=>m.id===id)}
function toast(msg){
  const el=$("#toast");el.textContent=msg;el.classList.add("show");
  clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2300);
}
function openDetail(id){
  const m=findMatch(id);if(!m)return;
  $("#detailContent").innerHTML=`
    <p style="color:#ff8292;font-weight:900;letter-spacing:.12em;font-size:12px">${m.league.toUpperCase()}</p>
    <h2>${m.home} vs ${m.away}</h2>
    ${badge(m)}
    <div class="detail-score">
      <div>${crest(m.home,m.homeLogo)}<b>${m.home}</b></div>
      <strong>${score(m)}</strong>
      <div>${crest(m.away,m.awayLogo)}<b>${m.away}</b></div>
    </div>
    <p style="color:#9db4cc">${fmtTime(m.kickoff)} WIB • ${fmtDate(m.kickoff)} • ${m.venue}</p>
    <ul class="timeline">
      <li><b>${statusOf(m)==="live"?`${m.minute}'`:fmtTime(m.kickoff)}</b><span>${statusOf(m)==="live"?state.real?"Pertandingan sedang berjalan.":"Pertandingan sedang berjalan (data demo).":state.real?"Kick-off sesuai jadwal.":"Kick-off sesuai jadwal demo."}</span></li>
      <li><b>Info</b><span>Komentator: ${m.commentator||"Belum diumumkan"}</span></li>
      <li><b>Siaran</b><span>Versi produksi diarahkan ke pemegang hak siar resmi.</span></li>
    </ul>
    <button type="button" data-share="${m.id}" style="width:100%;border:0;background:#1a73e8;color:#fff;border-radius:999px;padding:13px;font-weight:850;cursor:pointer">Bagikan pertandingan</button>`;
  $("#modalBackdrop").hidden=false;
  $("#detailSheet").classList.add("open");
  $("#detailSheet").setAttribute("aria-hidden","false");
}
function closeDetail(){
  $("#modalBackdrop").hidden=true;
  $("#detailSheet").classList.remove("open");
  $("#detailSheet").setAttribute("aria-hidden","true");
}
async function shareMatch(id){
  const m=findMatch(id);if(!m)return;
  const text=`${m.home} vs ${m.away} — ${m.league}, ${fmtDate(m.kickoff)} ${fmtTime(m.kickoff)} WIB`;
  try{
    if(navigator.share)await navigator.share({title:"GarudaScore",text,url:location.href});
    else{await navigator.clipboard.writeText(`${text}\n${location.href}`);toast("Tautan disalin");}
  }catch{}
}

document.addEventListener("click",async e=>{
  const source=e.target.closest("[data-source]");
  if(source){state.source=source.dataset.source;render();$("#jadwal").scrollIntoView({behavior:"smooth"});return}
  const sourceLink=e.target.closest("[data-source-link]");
  if(sourceLink){state.source=sourceLink.dataset.sourceLink;render();return}
  const copy=e.target.closest("[data-copy]");
  if(copy){
    e.stopPropagation();const m=findMatch(copy.dataset.copy);
    await navigator.clipboard.writeText(`${m.home} vs ${m.away} — ${fmtDate(m.kickoff)} ${fmtTime(m.kickoff)} WIB`);
    toast("Jadwal disalin");return;
  }
  const share=e.target.closest("[data-share]");
  if(share){e.stopPropagation();shareMatch(share.dataset.share);return}
  const hl=e.target.closest("[data-highlight]");
  if(hl){toast(`Highlights demo: ${hl.dataset.highlight}`);return}
  const open=e.target.closest("[data-open]");
  if(open)openDetail(open.dataset.open);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape")closeDetail();
  const card=e.target.closest?.("[data-open]");
  if(card&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openDetail(card.dataset.open)}
});
$("#searchInput").addEventListener("input",e=>{state.query=e.target.value;render()});
$("#sheetClose").addEventListener("click",closeDetail);
$("#modalBackdrop").addEventListener("click",closeDetail);
$("#closeNote").addEventListener("click",()=>$("#sourceNote").remove());
$("#playDemo").addEventListener("click",()=>toast("Ini pratinjau demo, bukan siaran pertandingan."));
$("#subscribeBtn").addEventListener("click",e=>{e.currentTarget.textContent="Subscribed";toast("Terima kasih sudah subscribe demo")});


// --- Data asli dari GarudaScore API (API-Football via Worker cache) ---
const LIVE_CODES=new Set(["1H","HT","2H","ET","BT","P","LIVE","INT"]);
const DONE_CODES=new Set(["FT","AET","PEN","AWD","WO"]);
const ASIA=new Set(["Indonesia","Vietnam","China","South Korea","Japan","Thailand","Malaysia","Australia","Saudi Arabia","Qatar","India","Uzbekistan","Iran","Iraq","United Arab Emirates","Philippines","Singapore","Myanmar","Cambodia","Hong Kong"]);
function mapMatch(m){
  const code=m.status?.short||"NS";
  return {
    id:`api-${m.id}`,league:m.league?.name||"-",country:m.league?.country||"",
    home:m.home?.name||"-",away:m.away?.name||"-",
    homeLogo:m.home?.logo,awayLogo:m.away?.logo,
    kickoff:new Date(m.kickoff),
    status:LIVE_CODES.has(code)?"live":(DONE_CODES.has(code)?"finished":"upcoming"),
    minute:m.status?.elapsed||undefined,
    homeScore:m.score?.home??undefined,awayScore:m.score?.away??undefined,
    commentator:m.league?.country||"",venue:m.venue||"Stadion tuan rumah"
  };
}
async function loadRealData(){
  try{
    const jakartaDate=offset=>{const d=new Date(Date.now()+offset*86400000);return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta"}).format(d)};
    const [today,tomorrow]=await Promise.all([0,1].map(async offset=>{
      const r=await fetch(`${API_BASE}/api/fixtures?date=${jakartaDate(offset)}`);
      if(!r.ok)throw new Error(String(r.status));
      return r.json();
    }));
    const all=[...(today.matches||[]),...(tomorrow.matches||[])].map(mapMatch)
      .sort((a,b)=>a.kickoff-b.kickoff);
    if(!all.length)return;
    const indonesia=all.filter(m=>m.country==="Indonesia");
    const asia=all.filter(m=>ASIA.has(m.country));
    const europe=all.filter(m=>!ASIA.has(m.country));
    META={
      china:{title:"ASIA FOOTBALL STREAMING",subtitle:"Live Matches & Streaming Channel",data:asia.length?asia:all.slice(0,100)},
      indonesia:{title:"INDONESIA FOOTBALL STREAMING",subtitle:"Jadwal & Live Matches Indonesia",data:indonesia.length?indonesia:all.slice(0,21)},
      english:{title:"ENGLISH FOOTBALL STREAMING",subtitle:"Live Matches & Streaming Channel",data:europe.length?europe:all.slice(0,40)},
      highlights:META.highlights
    };
    state.real=true;
    const note=document.querySelector(".demo-note");
    if(note)note.textContent="Data asli dari API-Football lewat GarudaScore API (cache 15 menit). Tautan nonton diarahkan ke pemegang hak siar resmi.";
    const badgeEl=document.querySelector(".source-note");
    if(badgeEl&&badgeEl.firstChild)badgeEl.firstChild.textContent="DATA ASLI — API-FOOTBALL ";
    render();
  }catch(e){/* API belum diinput / offline: tetap mode demo */}
}

render();
loadRealData();
setInterval(()=>{
  if(state.real){loadRealData();return}
  [...CHINA,...INDONESIA,...ENGLISH].forEach(m=>{if(m.minute&&m.minute<90)m.minute++});
  render();
},300000);
