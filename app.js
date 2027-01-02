const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
let lang=store.get("lang")||"bn";
const t=s=>s.split("|")[lang==="en"?1:0]||s;
function translate(root=document){
 root.querySelectorAll("[data-i]").forEach(e=>{e.dataset.src??=e.textContent;e.textContent=t(e.dataset.src)});
 document.documentElement.lang=lang;
}
function say(el,s){el.dataset.src=s;el.dataset.i="";el.textContent=t(s)}
const STATES={normal:"",loading:"লোড হচ্ছে…|Loading…",empty:"কিছু পাওয়া যায়নি।|Nothing here yet.",error:"সংযোগ ব্যর্থ। আবার চেষ্টা করুন।|Network error. Try again.",success:"সম্পন্ন (ডেমো)।|Done (demo)."};
function route(){
 const views=$$("main>section"),id=views.some(v=>v.id===location.hash.slice(1))?location.hash.slice(1):views[0].id;
 views.forEach(v=>v.hidden=v.id!==id);
 $$("#nav a").forEach(a=>a.getAttribute("href")==="#"+id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 const s=$("#demoState");s.value="normal";s.onchange();scrollTo(0,0);
}
function list(box,items,html){box.innerHTML=items.length?items.map(html).join(""):`<p data-i>${STATES.empty}</p>`;translate(box)}
const theme=$("#theme");theme.value=document.documentElement.dataset.theme=store.get("theme")||"warm";
theme.onchange=()=>{document.documentElement.dataset.theme=theme.value;store.set("theme",theme.value)};
$("#lang").onclick=()=>{lang=lang==="bn"?"en":"bn";store.set("lang",lang);translate()};
$("#demoState").onchange=()=>{
 const v=$("#demoState").value;say($("#stateMsg"),STATES[v]);
 const view=$("main>section:not([hidden])");view.setAttribute("aria-busy",v==="loading");
 view.querySelectorAll("button").forEach(b=>b.toggleAttribute("inert",v==="loading"));
};
addEventListener("hashchange",route);
