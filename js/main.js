(function(){
var S=[
["Core Engineering","Custom Software Development","Tailored software solutions engineered to automate business workflows, improve operational efficiency, and scale your digital products.",["Bespoke Architecture","Microservices &amp; APIs","Workflow Automation"],["Custom Solutions","Workflow Automation","API Integration"],"34,197,94","75%","40%"],
["Full-Stack Web","Web Application Development","High-performance, scalable web applications, business portals, SaaS platforms, and enterprise dashboards built with modern frameworks.",["Instant Edge SSR","SaaS Multi-Tenant","Interactive Portals"],["React JS","Next.js","Node.js","SaaS"],"59,130,246","25%","60%"],
["iOS &amp; Android","Mobile App Development","Native and cross-platform mobile apps for iOS and Android delivering seamless user experience and robust performance.",["Native &amp; Cross-Platform","Fluid 60FPS Experience","Biometric Security"],["Swift","Kotlin","React Native","Flutter"],"236,72,153","80%","30%"],
["Enterprise Systems","Enterprise Software Solutions","Mission-critical enterprise software, ERP integrations, microservices, and secure digital infrastructure for growing companies.",["Mission-Critical Security","ERP &amp; CRM Integration","Legacy Modernization"],["Java",".NET","PostgreSQL","Microservices"],"245,158,11","30%","35%"],
["Engineering Pods","Dedicated Development Teams","Elite pre-vetted developers and dedicated engineering squads working seamlessly as an extension of your company.",["Top 3% Vetted Engineers","Timezone Aligned","Rapid Scale &lt; 7 Days"],["Staff Augmentation","Remote Talent","Agile Pods"],"20,184,166","50%","45%"],
["IT Academy &amp; Placement","IT Training & Internships","Comprehensive, hands-on IT courses led by industry experts, featuring real-world project evaluations, skill gap analysis, and guaranteed internship and job placement pathways.",["Quality Industry-Led Instruction","Real-World Project Evaluations","Skill Gap Analysis & Corrective Action","Internship & Placement Facilities"],["Full-Stack","QA Testing","DevOps","UI/UX","Python"],"139,92,246","70%","55%"]];
var st=document.getElementById("top"),dots=document.getElementById("dots"),h="";
S.forEach(function(s,i){var n="0"+(i+1);
h+='<section class="panel svc" id="s'+(i+1)+'" style="--c:rgba('+s[5]+',.22);--x:'+s[6]+';--y:'+s[7]+'"><div class="bg"></div><div class="big">'+n+'</div><div class="wrap"><div class="tag">'+s[0]+'<span>Service '+n+'</span></div><h2>'+s[1]+'</h2><p>'+s[2]+'</p><ul class="pts">'+s[3].map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul><div class="chips">STACK: '+s[4].map(function(x){return"<b>"+x+"</b>"}).join("")+'</div><a class="btn p" href="services.html?tab='+i+'">Explore Service →</a> <a class="btn" href="contact.html">Consult an Expert</a></div></section>';
dots.insertAdjacentHTML("beforeend",'<a href="#s'+(i+1)+'" aria-label="Service '+n+'"></a>')});
st.insertAdjacentHTML("beforeend",h);
var P=[].slice.call(st.querySelectorAll(".panel")),D=dots.children,bar=document.getElementById("bar"),cnt=document.getElementById("cnt");
function clamp(v){return Math.max(0,Math.min(1,v))}
function tick(){var vh=innerHeight,act=-1;
P.forEach(function(p,i){var nx=P[i+1];
if(nx){var t=clamp(1-nx.getBoundingClientRect().top/vh);p.style.transform="scale("+(1-t*.07)+")";p.style.filter="brightness("+(1-t*.65)+")"}
if(i>0&&p.getBoundingClientRect().top<vh*.5)act=i-1});
var r=st.getBoundingClientRect(),inside=r.bottom>vh*.6&&act>=0;
bar.classList.toggle("on",inside);dots.classList.toggle("on",inside);
if(act>=0)cnt.innerHTML="<em>"+("0"+(act+1))+"</em> / 06 &nbsp; "+S[act][0];
[].forEach.call(D,function(d,i){d.classList.toggle("a",i===act)});

var tl = document.getElementById("processTl");
var prog = document.getElementById("tlProgress");
if(tl && prog) {
  var rect = tl.getBoundingClientRect();
  var windowHeight = window.innerHeight;
  var totalHeight = tl.offsetHeight;
  var scrollDistance = totalHeight;
  var currentScroll = windowHeight - rect.top - 150;
  var percentage = clamp(currentScroll / scrollDistance) * 100;
  prog.style.height = percentage + "%";

  var steps = tl.querySelectorAll(".st");
  steps.forEach(function(step) {
    var stepRect = step.getBoundingClientRect();
    if(stepRect.top < windowHeight * 0.65) {
      step.classList.add("active-step");
    } else {
      step.classList.remove("active-step");
    }
  });
}
}
addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);tick();

var rt=document.documentElement,nv=document.getElementById("nv");
document.getElementById("th").onclick=function(){rt.dataset.theme=rt.dataset.theme==="dark"?"light":"dark"};
document.getElementById("bg").onclick=function(){nv.classList.toggle("open")};
nv.onclick=function(){nv.classList.remove("open")};
document.getElementById("up").onclick=function(){scrollTo({top:0,behavior:"smooth"})};

var sl=document.querySelectorAll(".slide"),dt=document.getElementById("dt"),ci=0;
sl.forEach(function(_,i){var d=document.createElement("s");d.onclick=function(){go(i)};dt.appendChild(d)});
function go(i){ci=(i+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle("on",k===ci);dt.children[k].classList.toggle("on",k===ci)})}
document.getElementById("pv").onclick=function(){go(ci-1)};document.getElementById("nx").onclick=function(){go(ci+1)};go(0);
setInterval(function(){go(ci+1)},7000);

var cv=document.getElementById("net"),cx=cv.getContext("2d"),pts=[],W,H;
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;pts=[];for(var i=0;i<Math.min(70,W/14);i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
function dr(){cx.clearRect(0,0,W,H);for(var i=0;i<pts.length;i++){var a=pts[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1;
cx.fillStyle="rgba(34,197,94,.7)";cx.beginPath();cx.arc(a.x,a.y,2,0,6.3);cx.fill();
for(var j=i+1;j<pts.length;j++){var b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){cx.strokeStyle="rgba(34,197,94,"+(.28*(1-d/130))+")";cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}}
requestAnimationFrame(dr)}
rs();dr();addEventListener("resize",rs);
})();
