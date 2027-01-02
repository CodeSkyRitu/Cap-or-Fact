const role=$("#role"),ok=new Set();let signed=false;
function draw(){
 const f=$$("[data-f]");
 list($("#queue"),signed?QUEUE.filter(q=>f.every(s=>!s.value||q[s.dataset.f]===s.value)):[],q=>`<article><b>[${q.id} claim]</b><p>${q.status} · ${q.lang} · sensitive: ${q.sensitive} · spread: ${q.spread} · assigned: ${q.assigned}</p><a href="#bench" data-i>খুলুন|Open</a></article>`);
 $("#publish").disabled=!(signed&&$("#explain").value.trim()&&(!$("#sensitive").checked||ok.size===3));
 say($("#approvals"),`অনুমোদন ${ok.size}/3|Approvals ${ok.size}/3`);
}
const log=s=>{const li=document.createElement("li");li.textContent=`[Demo] ${role.value}: ${s}`;$("#history").prepend(li)};
$("#signin").onsubmit=e=>{e.preventDefault();signed=true;location.hash="queuev";draw()};
// UI illustration only: real permissions must be enforced by a server.
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-roles]");if(!b)return;const out=$("#access");
 if(!signed||!b.dataset.roles.split(" ").includes(role.value))return say(out,"প্রবেশাধিকার নেই।|Access denied: sign in with a permitted role.");
 say(out,"ডেমোতে সম্পন্ন।|Done in demo.");
 if(b.dataset.ok)ok.add(b.dataset.ok);
 log(b.textContent);draw();
});
$$("[data-f]").forEach(s=>s.onchange=draw);$("#sensitive").onchange=draw;
$("#explain").oninput=()=>{ok.clear();say($("#draft"),"");$("#draft").removeAttribute("data-i");$("#draft").textContent=$("#explain").value;draw()};
$("#verdictPick").onchange=e=>{ok.clear();say($("#draftVerdict"),VERDICTS[e.target.value]);draw()};
role.onchange=draw;translate();route();draw();
