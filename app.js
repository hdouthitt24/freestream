const titles = [
 {id:1,name:"Ember City",kind:"movie",genre:"Drama",year:"2026",access:"free",description:"In a city learning to rebuild, a young photographer discovers that every neighborhood has a story worth saving.",colors:["#8b241e","#e46b24"],symbol:"EC"},
 {id:2,name:"The Last Signal",kind:"show",genre:"Mystery",year:"2026",access:"premium",description:"A strange transmission connects five strangers and changes the quiet town they call home.",colors:["#122e43","#367c91"],symbol:"LS"},
 {id:3,name:"Weekend Shift",kind:"show",genre:"Comedy",year:"2025",access:"free",description:"A new crew at a neighborhood diner learns that the busiest shifts come with the biggest surprises.",colors:["#7b3c1e","#e59a37"],symbol:"WS"},
 {id:4,name:"Red Horizon",kind:"movie",genre:"Adventure",year:"2026",access:"premium",description:"Two friends set out across a wide-open landscape to solve a mystery left behind by an explorer.",colors:["#731e26","#d14c35"],symbol:"RH"},
 {id:5,name:"Small Town Stories",kind:"show",genre:"Documentary",year:"2025",access:"free",description:"A warm documentary series celebrating the people, places, and traditions that make a town unique.",colors:["#285342","#83a77a"],symbol:"ST"},
 {id:6,name:"After the Encore",kind:"movie",genre:"Music",year:"2026",access:"premium",description:"An aspiring band gets one unexpected chance to make its sound heard.",colors:["#3d234c","#9b5eaa"],symbol:"AE"}
];
let currentFilter="all", signupMode=false;
const grid=document.getElementById("titleGrid"), search=document.getElementById("search");
function render(){
 const q=search.value.trim().toLowerCase();
 const filtered=titles.filter(t=>(currentFilter==="all"||currentFilter===t.kind||currentFilter===t.access)&&(`${t.name} ${t.genre}`.toLowerCase().includes(q)));
 grid.innerHTML=filtered.map(t=>`<article class="title-card" data-id="${t.id}" tabindex="0" role="button" aria-label="View ${t.name}">
 <div class="poster" style="background:radial-gradient(circle at 75% 20%,${t.colors[1]},transparent 45%),linear-gradient(135deg,${t.colors[0]},#101010 90%)">
 <span class="poster-kicker">FREESTREAM ORIGINAL</span><span class="poster-symbol">${t.symbol}</span><strong class="poster-title">${t.name}</strong>
 <span class="access-tag ${t.access}">${t.access==="free"?"FREE":"PREMIUM"}</span></div>
 <div class="card-info"><div><h3>${t.name}</h3><p>${t.year} · ${t.genre}</p></div><span class="card-type">${t.kind.toUpperCase()}</span></div></article>`).join("");
 document.getElementById("emptyState").hidden=filtered.length>0;
 document.getElementById("resultCount").textContent=`${filtered.length} TITLE${filtered.length===1?"":"S"}`;
}
function setFilter(f){
 currentFilter=f;
 document.querySelectorAll("[data-filter]").forEach(b=>b.classList.toggle("active",b.classList.contains("nav-link")&&b.dataset.filter===f));
 document.querySelectorAll(".chip").forEach(b=>b.classList.toggle("selected",b.dataset.filter===f));
 document.getElementById("sectionTitle").textContent=f==="all"?"Featured for you":f==="free"?"Free to watch":f==="premium"?"Premium collection":f==="movie"?"Movies":"TV Shows";
 render();
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>setFilter(b.dataset.filter)));
search.addEventListener("input",render);
document.getElementById("exploreBtn").addEventListener("click",()=>document.getElementById("library").scrollIntoView({behavior:"smooth"}));
document.getElementById("year").textContent=new Date().getFullYear();
const accountDialog=document.getElementById("accountDialog");
function openAccount(signup=false){signupMode=signup;document.getElementById("dialogTitle").textContent=signup?"Create your account":"Sign in";document.getElementById("dialogSubmit").innerHTML=(signup?"Create account":"Sign in")+" <span>→</span>";document.getElementById("switchMode").innerHTML=signup?'Already have an account? <button type="button">Sign in</button>':'New to FreeStream? <button type="button">Create an account</button>';accountDialog.showModal();}
document.getElementById("accountBtn").onclick=()=>openAccount(false);
document.getElementById("joinBtn").onclick=()=>openAccount(true);
document.getElementById("switchMode").onclick=e=>{if(e.target.tagName==="BUTTON")openAccount(!signupMode)};
document.getElementById("accountForm").addEventListener("submit",e=>{e.preventDefault();alert("This is the visual starter only. Real account sign-in will be connected in the next setup step.");});
grid.addEventListener("click",e=>{const card=e.target.closest(".title-card");if(card)showTitle(Number(card.dataset.id));});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("title-card")){e.preventDefault();showTitle(Number(e.target.dataset.id));}});
function showTitle(id){const t=titles.find(x=>x.id===id);if(!t)return;document.getElementById("detailArt").style.background=`radial-gradient(circle at 70% 20%,${t.colors[1]},transparent 50%),linear-gradient(135deg,${t.colors[0]},#101010)`;document.getElementById("detailArt").textContent=t.symbol;document.getElementById("detailName").textContent=t.name;document.getElementById("detailType").textContent=`${t.kind.toUpperCase()} · ${t.access.toUpperCase()}`;document.getElementById("detailDescription").textContent=t.description;document.getElementById("detailMeta").textContent=`${t.year}  •  ${t.genre}  •  ${t.access==="free"?"Free to watch":"Premium access"}`;document.getElementById("watchNote").textContent="Sample catalog card. Add your own original or properly licensed video when video hosting is connected.";document.getElementById("watchBtn").onclick=()=>alert("Video playback will be connected after choosing a video host.");document.getElementById("titleDialog").showModal();}
render();