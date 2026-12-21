const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => [...el.querySelectorAll(s)];

const LEAGUES = ["Semua liga","Liga 1 Indonesia","Premier League","La Liga","Serie A","Bundesliga","Liga Champions"];
const COLORS = {
  "Persija":"linear-gradient(145deg,#f97316,#b91c1c)","Persib":"linear-gradient(145deg,#2563eb,#172554)",
  "Persebaya":"linear-gradient(145deg,#16a34a,#052e16)","Arema FC":"linear-gradient(145deg,#38bdf8,#1e3a8a)",
  "Bali United":"linear-gradient(145deg,#dc2626,#450a0a)","Borneo FC":"linear-gradient(145deg,#f59e0b,#7c2d12)",
  "Arsenal":"linear-gradient(145deg,#ef4444,#7f1d1d)","Man City":"linear-gradient(145deg,#38bdf8,#075985)",
  "Liverpool":"linear-gradient(145deg,#dc2626,#450a0a)","Chelsea":"linear-gradient(145deg,#2563eb,#172554)",
  "Real Madrid":"linear-gradient(145deg,#f8fafc,#94a3b8)","Barcelona":"linear-gradient(145deg,#7c2d12,#1e3a8a)",
  "Atlético":"linear-gradient(145deg,#ef4444,#f8fafc)","Sevilla":"linear-gradient(145deg,#f8fafc,#dc2626)",
  "Inter":"linear-gradient(145deg,#2563eb,#020617)","AC Milan":"linear-gradient(145deg,#dc2626,#020617)",
  "Juventus":"linear-gradient(145deg,#f8fafc,#020617)","Napoli":"linear-gradient(145deg,#0ea5e9,#172554)",
  "Bayern":"linear-gradient(145deg,#dc2626,#7f1d1d)","Dortmund":"linear-gradient(145deg,#facc15,#111827)",
  "Leverkusen":"linear-gradient(145deg,#dc2626,#111827)","Leipzig":"linear-gradient(145deg,#f8fafc,#dc2626)",
  "PSG":"linear-gradient(145deg,#1d4ed8,#dc2626)","Marseille":"linear-gradient(145deg,#38bdf8,#f8fafc)"
};
const initials = name => name.split(/\s+/).map(w=>w[0]).join("").slice(0,3).toUpperCase();
const now = new Date();
const at = (dayOffset, hour, minute=0) => {
  const d = new Date(now); d.setDate(d.getDate()+dayOffset); d.setHours(hour,minute,0,0); return d;
};
const minutesAgo = m => new Date(Date.now()-m*60000);
const minutesFromNow = m => new Date(Date.now()+m*60000);

// Data demo dibuat relatif terhadap waktu pengunjung agar status live/jadwal/hasil selalu masuk akal.
const MATCHES = [
  {id:"m1",league:"Liga 1 Indonesia",home:"Persija",away:"Persib",kickoff:minutesAgo(57),homeScore:2,awayScore:1,minute:57,venue:"Stadion Utama GBK",broadcaster:"Siaran resmi",events:[[12,"Gol Persija — sundulan tiang dekat"],[34,"Gol Persib — serangan balik cepat"],[51,"Gol Persija — tembakan melengkung"]],stats:[54,11,5,4]},
  {id:"m2",league:"Premier League",home:"Arsenal",away:"Man City",kickoff:minutesAgo(24),homeScore:1,awayScore:1,minute:24,venue:"Emirates Stadium",broadcaster:"Siaran resmi",events:[[9,"Gol Arsenal — kombinasi satu sentuhan"],[21,"Gol Man City — sundulan korner"]],stats:[47,6,3,2]},
  {id:"m3",league:"La Liga",home:"Real Madrid",away:"Barcelona",kickoff:minutesAgo(78),homeScore:2,awayScore:2,minute:78,venue:"Santiago Bernabéu",broadcaster:"Siaran resmi",events:[[15,"Gol Barcelona"],[39,"Gol Real Madrid"],[63,"Gol Barcelona"],[74,"Gol Real Madrid"]],stats:[51,13,6,5]},
  {id:"m4",league:"Liga 1 Indonesia",home:"Persebaya",away:"Arema FC",kickoff:minutesFromNow(95),venue:"Stadion Gelora Bung Tomo",broadcaster:"Siaran resmi"},
  {id:"m5",league:"Serie A",home:"Inter",away:"AC Milan",kickoff:minutesFromNow(180),venue:"San Siro",broadcaster:"Siaran resmi"},
  {id:"m6",league:"Bundesliga",home:"Bayern",away:"Dortmund",kickoff:minutesFromNow(260),venue:"Allianz Arena",broadcaster:"Siaran resmi"},
  {id:"m7",league:"Liga Champions",home:"PSG",away:"Liverpool",kickoff:at(1,3,0),venue:"Parc des Princes",broadcaster:"Siaran resmi"},
  {id:"m8",league:"Liga 1 Indonesia",home:"Bali United",away:"Borneo FC",kickoff:at(1,19,0),venue:"Stadion Kapten I Wayan Dipta",broadcaster:"Siaran resmi"},
  {id:"m9",league:"Premier League",home:"Chelsea",away:"Liverpool",kickoff:at(1,22,30),venue:"Stamford Bridge",broadcaster:"Siaran resmi"},
  {id:"m10",league:"La Liga",home:"Atlético",away:"Sevilla",kickoff:at(1,23,0),venue:"Metropolitano",broadcaster:"Siaran resmi"},
  {id:"m11",league:"Serie A",home:"Juventus",away:"Napoli",kickoff:at(2,2,45),venue:"Allianz Stadium",broadcaster:"Siaran resmi"},
  {id:"m12",league:"Bundesliga",home:"Leverkusen",away:"Leipzig",kickoff:at(2,21,30),venue:"BayArena",broadcaster:"Siaran resmi"},
  {id:"m13",league:"Liga 1 Indonesia",home:"Arema FC",away:"Bali United",kickoff:at(-1,19,0),homeScore:0,awayScore:2,venue:"Stadion Kanjuruhan",broadcaster:"Siaran resmi",events:[[28,"Gol Bali United"],[82,"Gol Bali United"]],stats:[43,8,2,6]},
  {id:"m14",league:"Premier League",home:"Liverpool",away:"Arsenal",kickoff:at(-1,23,30),homeScore:3,awayScore:1,venue:"Anfield",broadcaster:"Siaran resmi",events:[[11,"Gol Liverpool"],[44,"Gol Arsenal"],[67,"Gol Liverpool"],[89,"Gol Liverpool"]],stats:[56,15,7,4]},
  {id:"m15",league:"Liga Champions",home:"Marseille",away:"PSG",kickoff:at(-1,3,0),homeScore:1,awayScore:1,venue:"Stade Vélodrome",broadcaster:"Siaran resmi",events:[[36,"Gol Marseille"],[71,"Gol PSG"]],stats:[42,9,4,5]},
  {id:"m16",league:"Liga 1 Indonesia",home:"Borneo FC",away:"Persebaya",kickoff:at(2,15,30),venue:"Stadion Segiri",broadcaster:"Siaran resmi"}
];

const STANDINGS = {
  "Liga 1 Indonesia":[["Persib",16,11,3,2,28,12,36,"WWWDW"],["Persija",16,10,4,2,27,14,34,"WDWWW"],["Borneo FC",16,10,2,4,25,16,32,"WLWW D".replace(" ","")],["Persebaya",16,8,5,3,22,15,29,"DWWDL"],["Bali United",16,8,4,4,24,18,28,"WDLWW"],["Arema FC",16,6,5,5,19,20,23,"DLWDD"],["Dewa United",16,6,4,6,21,22,22,"LWDWL"],["PSM Makassar",16,5,6,5,17,18,21,"DDWLD"]],
  "Premier League":[["Arsenal",17,12,3,2,36,14,39,"WWWDW"],["Man City",17,11,4,2,38,17,37,"WDWWW"],["Liverpool",17,10,4,3,34,20,34,"WLWWW"],["Chelsea",17,9,4,4,29,21,31,"DWWLD"],["Tottenham",17,8,4,5,30,24,28,"WDLWW"],["Newcastle",17,8,3,6,27,23,27,"LWWDL"]],
  "La Liga":[["Real Madrid",17,13,2,2,39,15,41,"WWWDW"],["Barcelona",17,12,3,2,42,18,39,"WDWWW"],["Atlético",17,10,5,2,29,14,35,"DWWWD"],["Sevilla",17,8,4,5,24,22,28,"WDLWL"]],
  "Serie A":[["Inter",16,12,2,2,35,13,38,"WWWDW"],["Napoli",16,11,3,2,30,15,36,"WDWWW"],["Juventus",16,9,6,1,27,13,33,"DDWWD"],["AC Milan",16,9,4,3,28,18,31,"WDLWW"]],
  "Bundesliga":[["Bayern",15,12,2,1,45,16,38,"WWWDW"],["Leverkusen",15,10,4,1,36,18,34,"WDWWW"],["Dortmund",15,9,3,3,32,20,30,"WLWW D".replace(" ","")],["Leipzig",15,8,3,4,28,21,27,"DLWWL"]],
  "Liga Champions":[["Liverpool",6,5,0,1,17,6,15,"WWWLW"],["PSG",6,4,1,1,15,8,13,"WDWWW"],["Marseille",6,3,1,2,11,10,10,"WLWD L".replace(" ","")],["Arsenal",6,3,0,3,10,11,9,"LWWLL"]]
};

const state = {
  status:"all", league:"Semua liga", day:0, query:"",
  favorites:new Set(JSON.parse(localStorage.getItem("garudascore:favorites")||"[]"))
};

function statusOf(m){
  if(m.minute) return "live";
  return m.kickoff > new Date() ? "upcoming" : "finished";
}
function dayOffset(date){
  const a=new Date(date); a.setHours(0,0,0,0);
  const b=new Date(); b.setHours(0,0,0,0);
  return Math.round((a-b)/86400000);
}
function fmtTime(date){
  return new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit",hour12:false}).format(date).replace(":",".")+" WIB";
}
function fmtDate(date){
  return new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(date);
}
function badge(m){
  const s=statusOf(m);
  if(s==="live") return `<span class="badge">● LIVE ${m.minute}'</span>`;
  if(s==="upcoming") return `<span class="badge upcoming">JADWAL</span>`;
  return `<span class="badge finished">SELESAI</span>`;
}
function crest(name,small=false){
  return `<span class="crest ${small?"small":""}" style="background:${COLORS[name]||"linear-gradient(145deg,#334155,#0f172a)"}" aria-hidden="true">${initials(name)}</span>`;
}
function scoreText(m){
  return statusOf(m)==="upcoming" ? "VS" : `${m.homeScore} - ${m.awayScore}`;
}
function toast(msg){
  const el=$("#toast"); el.textContent=msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove("show"),2400);
}

function renderFeatured(){
  const m=MATCHES.find(x=>statusOf(x)==="live")||MATCHES[0];
  $("#featuredCard").innerHTML=`
    <div class="featured-top"><span>${m.league}</span>${badge(m)}</div>
    <div class="featured-teams">
      <div class="team-block">${crest(m.home)}<span>${m.home}</span></div>
      <div><div class="featured-score">${scoreText(m)}</div><div class="featured-minute">${statusOf(m)==="live"?`Menit ${m.minute}'`:fmtTime(m.kickoff)}</div></div>
      <div class="team-block">${crest(m.away)}<span>${m.away}</span></div>
    </div>
    <div class="progress" aria-label="Progres pertandingan"><i style="width:${Math.min(100,(m.minute||0)/90*100)}%"></i></div>
    <div class="match-meta"><span>⌖ ${m.venue}</span><span>${fmtDate(m.kickoff)}</span></div>
    <div class="featured-actions" style="margin-top:20px">
      <button class="btn primary" type="button" data-open="${m.id}">Lihat detail pertandingan</button>
      <button class="btn ghost" type="button" data-share="${m.id}">Bagikan</button>
    </div>`;
}

function renderFilters(){
  const days=[[-1,"Kemarin"],[0,"Hari ini"],[1,"Besok"],[2,"Lusa"]];
  $("#dateRow").innerHTML=days.map(([v,label])=>{
    const d=new Date(); d.setDate(d.getDate()+v);
    const sub=new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short"}).format(d);
    return `<button type="button" class="chip ${state.day===v?"active":""}" data-day="${v}">${label} • ${sub}</button>`;
  }).join("");
  $("#leagueRow").innerHTML=LEAGUES.map(l=>`<button type="button" class="chip league ${state.league===l?"active":""}" data-league="${l}">${l}</button>`).join("");
  $$("[data-status]").forEach(b=>b.classList.toggle("active",b.dataset.status===state.status));
}

function filtered(){
  return MATCHES.filter(m=>{
    if(dayOffset(m.kickoff)!==state.day) return false;
    if(state.league!=="Semua liga" && m.league!==state.league) return false;
    if(state.status==="favorite" && !state.favorites.has(m.id)) return false;
    if(!["all","favorite"].includes(state.status) && statusOf(m)!==state.status) return false;
    const q=state.query.trim().toLowerCase();
    if(q && !`${m.home} ${m.away} ${m.league}`.toLowerCase().includes(q)) return false;
    return true;
  }).sort((a,b)=>a.kickoff-b.kickoff);
}

function matchCard(m){
  const fav=state.favorites.has(m.id);
  const when=statusOf(m)==="live"?`Menit ${m.minute}'`:statusOf(m)==="upcoming"?fmtTime(m.kickoff):"Hasil akhir";
  return `<article class="match-card" data-open="${m.id}" tabindex="0" role="button" aria-label="Detail ${m.home} melawan ${m.away}">
    <div class="match-meta"><span>${m.league}</span>${badge(m)}</div>
    <div class="match-teams">
      <div class="match-team">${crest(m.home,true)}<span>${m.home}</span></div>
      <div class="score">${scoreText(m)}<small>${when}</small></div>
      <div class="match-team away">${crest(m.away,true)}<span>${m.away}</span></div>
    </div>
    <div class="match-foot"><span>⌖ ${m.venue}</span><span>
      <button class="fav ${fav?"on":""}" type="button" data-fav="${m.id}" aria-label="${fav?"Hapus dari":"Tambah ke"} favorit">${fav?"★":"☆"}</button>
      <button class="fav" type="button" data-share="${m.id}" aria-label="Bagikan pertandingan">↗</button>
    </span></div>
  </article>`;
}

function renderMatches(){
  renderFilters();
  const list=filtered();
  const labels={ "-1":"Kemarin","0":"Hari ini","1":"Besok","2":"Lusa" };
  $("#matchTitle").textContent=labels[state.day];
  $("#resultInfo").textContent=`${list.length} pertandingan • zona waktu WIB`;
  $("#emptyState").hidden=list.length>0;
  const groups={};
  list.forEach(m=>(groups[m.league]??=[]).push(m));
  $("#matchList").innerHTML=Object.entries(groups).map(([league,items])=>`
    <div class="league-group"><h3 class="league-title">${league}</h3>
    <div class="match-grid">${items.map(matchCard).join("")}</div></div>`).join("");
}

function renderStandings(){
  const league=$("#standingsLeague").value||"Liga 1 Indonesia";
  $("#standingsTitle").textContent=league;
  $("#standingsBody").innerHTML=(STANDINGS[league]||[]).map((r,i)=>{
    const [team,p,w,d,l,gf,ga,pts,form]=r;
    const zone=i<2?"zone-ucl":i>= (STANDINGS[league].length-2)?"zone-rel":"";
    return `<tr class="${zone}"><td><span class="pos">${i+1}</span></td>
      <td><b>${team}</b></td><td>${p}</td><td>${w}</td><td>${d}</td><td>${l}</td><td>${gf-ga>0?"+":""}${gf-ga}</td><td><b>${pts}</b></td>
      <td><span class="form">${form.split("").map(x=>`<i class="${x.toLowerCase()}">${x}</i>`).join("")}</span></td></tr>`;
  }).join("");
}

function renderStatic(){
  $("#standingsLeague").innerHTML=Object.keys(STANDINGS).map(l=>`<option>${l}</option>`).join("");
  const scorers=[["R. Struick","Persija",14],["D. James","Persib",12],["M. Rashford","Barcelona",11],["E. Haaland","Man City",18],["H. Kane","Bayern",17]];
  $("#scorerList").innerHTML=scorers.map(([name,club,goals],i)=>`<li><div><b>${i+1}. ${name}</b><span>${club}</span></div><b class="goals">${goals}</b></li>`).join("");

  const highlights=[
    ["DERBY IBU KOTA","2–1","Persija unggul lewat gol melengkung menit 51 dalam laga demo yang berjalan terbuka.","linear-gradient(145deg,#7c2d12,#111827)"],
    ["DUEL PAPAN ATAS","1–1","Arsenal dan Man City saling balas gol cepat; tempo tinggi sejak menit pertama.","linear-gradient(145deg,#7f1d1d,#075985)"],
    ["EL CLÁSICO","2–2","Empat gol, dua kali keunggulan berubah, dan menit akhir yang menegangkan.","linear-gradient(145deg,#312e81,#7c2d12)"]
  ];
  $("#highlightGrid").innerHTML=highlights.map(([tag,score,text,bg])=>`<article class="highlight-card">
    <div class="highlight-art" style="background:${bg}"><span>${tag}</span><b>${score}</b><span>RINGKASAN EDITORIAL</span></div>
    <div class="card-body"><h3>${tag.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}</h3><p>${text}</p></div></article>`).join("");

  const news=[
    ["Analisis","Kenapa jadwal yang rapi mengalahkan popup","Penggemar datang untuk skor dan jam kick-off. Kecepatan, filter yang jelas, dan halaman liga yang terindeks adalah fondasi trafik jangka panjang."],
    ["Panduan","Cara membaca status live, jadwal, dan hasil","Badge merah berarti pertandingan berjalan, biru berarti belum kick-off, abu berarti selesai. Semua jam ditampilkan dalam WIB."],
    ["Produk","Siap disambungkan ke API resmi","Struktur data demo ini meniru bentuk API sepak bola: liga, tim, kick-off, skor, menit, venue, dan statistik pertandingan."]
  ];
  $("#newsGrid").innerHTML=news.map(([tag,title,text])=>`<article class="news-card"><div class="card-body">
    <span class="tag">${tag}</span><h3 style="margin-top:10px">${title}</h3><p>${text}</p></div></article>`).join("");
}

function openDrawer(id){
  const m=MATCHES.find(x=>x.id===id); if(!m) return;
  const stats=m.stats||[50,0,0,0];
  const events=m.events?.length?m.events.map(([min,text])=>`<li><b>${min}'</b><span>${text}</span></li>`).join(""):`<li><b>${fmtTime(m.kickoff)}</b><span>Kick-off dijadwalkan di ${m.venue}. Line-up tampil setelah data resmi tersambung.</span></li>`;
  $("#drawerContent").innerHTML=`
    <p class="eyebrow">${m.league}</p>
    <h2 id="drawerTitle">${m.home} vs ${m.away}</h2>
    <div class="featured-teams">
      <div class="team-block">${crest(m.home)}<span>${m.home}</span></div>
      <div><div class="featured-score">${scoreText(m)}</div><div class="featured-minute">${statusOf(m)==="live"?`LIVE ${m.minute}'`:fmtTime(m.kickoff)}</div></div>
      <div class="team-block">${crest(m.away)}<span>${m.away}</span></div>
    </div>
    <div class="match-meta"><span>⌖ ${m.venue}</span><span>${fmtDate(m.kickoff)}</span></div>
    <h3 style="margin-top:30px">Jalannya pertandingan</h3>
    <ul class="timeline">${events}</ul>
    <h3>Statistik demo</h3>
    <div class="stat-row"><b>${stats[0]}%</b><span>Penguasaan bola</span><b>${100-stats[0]}%</b></div>
    <div class="stat-bars"><i style="--w:${stats[0]}%"></i><i style="--w:${100-stats[0]}%"></i></div>
    <div class="stat-row"><b>${stats[1]}</b><span>Total tembakan</span><b>${Math.max(0,stats[1]-2)}</b></div>
    <div class="stat-row"><b>${stats[2]}</b><span>Tepat sasaran</span><b>${stats[3]}</b></div>
    <div class="official-note" style="margin-top:24px"><b>Info siaran</b><p>${m.broadcaster}. Versi produksi akan menautkan hanya ke pemegang hak siar resmi.</p></div>
    <button class="btn primary" style="width:100%;margin-top:18px" type="button" data-share="${m.id}">Bagikan pertandingan</button>`;
  $("#drawerBackdrop").hidden=false;
  $("#matchDrawer").classList.add("open");
  $("#matchDrawer").setAttribute("aria-hidden","false");
  $("#drawerClose").focus();
}
function closeDrawer(){
  $("#drawerBackdrop").hidden=true;
  $("#matchDrawer").classList.remove("open");
  $("#matchDrawer").setAttribute("aria-hidden","true");
}
async function shareMatch(id){
  const m=MATCHES.find(x=>x.id===id); if(!m) return;
  const text=`${m.home} vs ${m.away} — ${m.league}, ${fmtDate(m.kickoff)} ${fmtTime(m.kickoff)}`;
  try{
    if(navigator.share) await navigator.share({title:"GarudaScore",text,url:location.href});
    else { await navigator.clipboard.writeText(`${text}\n${location.href}`); toast("Tautan pertandingan disalin"); }
  }catch{ /* pengguna membatalkan */ }
}

function renderStats(){
  const today=MATCHES.filter(m=>dayOffset(m.kickoff)===0);
  $("#statMatches").textContent=today.length;
  $("#statLeagues").textContent=new Set(today.map(m=>m.league)).size;
  $("#statGoals").textContent=MATCHES.reduce((n,m)=>n+(m.homeScore||0)+(m.awayScore||0),0);
  $("#liveCount").textContent=MATCHES.filter(m=>statusOf(m)==="live").length;
}

document.addEventListener("click",e=>{
  const fav=e.target.closest("[data-fav]");
  if(fav){
    e.stopPropagation();
    const id=fav.dataset.fav;
    state.favorites.has(id)?state.favorites.delete(id):state.favorites.add(id);
    localStorage.setItem("garudascore:favorites",JSON.stringify([...state.favorites]));
    renderMatches(); toast(state.favorites.has(id)?"Ditambah ke favorit":"Dihapus dari favorit"); return;
  }
  const share=e.target.closest("[data-share]");
  if(share){ e.stopPropagation(); shareMatch(share.dataset.share); return; }
  const jump=e.target.closest("[data-jump-status]");
  if(jump){ state.status=jump.dataset.jumpStatus; state.day=0; renderMatches(); $("#pertandingan").scrollIntoView({behavior:"smooth"}); return; }
  const status=e.target.closest("[data-status]");
  if(status){ state.status=status.dataset.status; renderMatches(); return; }
  const day=e.target.closest("[data-day]");
  if(day){ state.day=Number(day.dataset.day); renderMatches(); return; }
  const league=e.target.closest("[data-league]");
  if(league){ state.league=league.dataset.league; renderMatches(); return; }
  const open=e.target.closest("[data-open]");
  if(open) openDrawer(open.dataset.open);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape") closeDrawer();
  const card=e.target.closest?.("[data-open]");
  if(card && (e.key==="Enter"||e.key===" ")){ e.preventDefault(); openDrawer(card.dataset.open); }
});
$("#searchInput").addEventListener("input",e=>{state.query=e.target.value;renderMatches();});
$("#resetFilter").addEventListener("click",()=>{
  Object.assign(state,{status:"all",league:"Semua liga",day:0,query:""});
  $("#searchInput").value=""; renderMatches();
});
$("#standingsLeague").addEventListener("change",renderStandings);
$("#drawerClose").addEventListener("click",closeDrawer);
$("#drawerBackdrop").addEventListener("click",closeDrawer);
$("#themeBtn").addEventListener("click",()=>{
  document.body.classList.toggle("light");
  localStorage.setItem("garudascore:theme",document.body.classList.contains("light")?"light":"dark");
});
if(localStorage.getItem("garudascore:theme")==="light") document.body.classList.add("light");
$("#year").textContent=new Date().getFullYear();

renderStatic(); renderFeatured(); renderMatches(); renderStandings(); renderStats();
// Simulasi menit live berjalan agar demo terasa hidup tanpa mengklaim data nyata.
setInterval(()=>{
  let changed=false;
  MATCHES.forEach(m=>{ if(m.minute && m.minute<90){ m.minute++; changed=true; }});
  if(changed){ renderFeatured(); renderMatches(); }
},60000);
