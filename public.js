$$("form[data-check]").forEach(f=>f.onsubmit=e=>{
 e.preventDefault();const out=f.querySelector("[role=status]"),[text,url]=[f.elements.text,f.elements.url];
 if(!text.value.trim()){say(out,"লেখা আবশ্যক।|Text is required.");return text.focus()}
 if(url&&!url.validity.valid){say(out,"সঠিক লিংক দিন।|Enter a valid link.");return url.focus()}
 say(out,"খোঁজা হচ্ছে…|Searching…");
 setTimeout(()=>{say(out,"ডেমো: কিছু পাঠানো বা সংরক্ষণ করা হয়নি।|Demo: nothing was sent or stored.");
  if(f.dataset.check==="appeal")return f.reset();
  if(f.dataset.check==="chat"){say($("#mine"),text.value);$("#mine").removeAttribute("data-i");$("#mine").textContent=text.value;$("#thread").hidden=false}
  else location.hash="pending";
  f.reset()},700);
});
$("#showResult").onclick=()=>{const c=$("#chatResult");c.innerHTML=$("#resultCard").innerHTML;c.hidden=false;c.querySelector("select").remove();bind(c)};
function bind(root){
 root.querySelector(".share").onclick=async()=>{const o=root.querySelector("[role=status]");
  try{await navigator.clipboard.writeText(location.href.split("#")[0]+"#result");say(o,"কপি হয়েছে|Copied")}catch{say(o,"কপি ব্যর্থ|Copy failed")}};
 root.querySelector(".listen").onclick=()=>{const o=root.querySelector("[role=status]");
  const voice=window.speechSynthesis?.getVoices().find(v=>v.lang.startsWith(lang));
  if(!voice)return say(o,"কণ্ঠ পাওয়া যায়নি; লেখা পড়ুন।|Voice unavailable; read the text.");
  const u=new SpeechSynthesisUtterance(t("এটি ডেমো ফলাফল|This is a demo result"));u.voice=voice;speechSynthesis.speak(u);say(o,"বাজছে…|Playing…")};
}
$("#preview").onchange=e=>say($("#verdict"),VERDICTS[e.target.value]);
const trends=d=>list($("#trends"),TRENDS.filter(x=>x.days<=d),x=>`<article><b data-i>${VERDICTS[x.v]}</b> · DEMO<p>[${x.id}]</p><a href="#result" data-i>নমুনা দেখুন|Open sample</a></article>`);
$$("[data-days]").forEach(b=>b.onclick=()=>trends(+b.dataset.days));
const lite=$("#lite");lite.checked=!!navigator.connection?.saveData;
(lite.onchange=()=>document.body.classList.toggle("lite",lite.checked))();
bind($("#resultCard"));trends(1);translate();route();
