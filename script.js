
document.documentElement.classList.add("js");
// === EDIT THIS: country code 92, no spaces, no plus sign (e.g. "923001234567") ===
var WA_NUMBER = "920000000000";
function waLink(msg){return "https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(msg)}
var hello="Assalam o Alaikum! I would like to ask about products at Hanzala Tech Hub.";
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=waLink(hello)});

// menu
var burger=document.getElementById("burger"),menu=document.getElementById("menu");
function setMenu(o){menu.classList.toggle("open",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")}
burger.addEventListener("click",function(){setMenu(!menu.classList.contains("open"))});
menu.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setMenu(false)})});

// products
var S='fill="none" stroke="#e6e9f4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
function svg(b){return '<svg width="64" height="64" viewBox="0 0 48 48" '+S+' aria-hidden="true">'+b+'</svg>'}
var G='<circle cx="24" cy="24" r="0" />';
var IC={
 phone:svg('<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 9h6" stroke="#c9a24d"/><circle cx="24" cy="38" r="1.5" fill="#c9a24d"/>'),
 tablet:svg('<rect x="8" y="6" width="32" height="36" rx="4"/><circle cx="24" cy="37" r="1.5" fill="#c9a24d"/><path d="M16 14h16" stroke="#c9a24d"/>'),
 laptop:svg('<rect x="9" y="10" width="30" height="21" rx="2"/><path d="M4 38h40l-3-7H7z"/><path d="M16 17h10" stroke="#c9a24d"/>'),
 desktop:svg('<rect x="6" y="6" width="36" height="25" rx="3"/><path d="M18 42h12M24 31v11"/><path d="M13 14h12" stroke="#c9a24d"/>'),
 console:svg('<path d="M10 16h28a6 6 0 0 1 6 6l-2 12a4 4 0 0 1-7 2l-3-4H16l-3 4a4 4 0 0 1-7-2L4 22a6 6 0 0 1 6-6z"/><path d="M14 22v6M11 25h6" stroke="#c9a24d"/><circle cx="32" cy="23" r="1.5" fill="#c9a24d"/><circle cx="36" cy="27" r="1.5" fill="#c9a24d"/>'),
 pad:svg('<rect x="6" y="14" width="36" height="20" rx="10"/><path d="M15 20v8M11 24h8" stroke="#c9a24d"/><circle cx="31" cy="22" r="1.5" fill="#c9a24d"/><circle cx="35" cy="27" r="1.5" fill="#c9a24d"/>'),
 head:svg('<path d="M8 28V24a16 16 0 0 1 32 0v4"/><rect x="6" y="26" width="8" height="14" rx="3" stroke="#c9a24d"/><rect x="34" y="26" width="8" height="14" rx="3" stroke="#c9a24d"/>'),
 charger:svg('<rect x="12" y="14" width="24" height="26" rx="4"/><path d="M19 14V6M29 14V6"/><path d="M25 21l-4 7h6l-4 7" stroke="#c9a24d"/>')
};
var P=[
 ["Smartphones","Mobiles","phone","Android and iPhone models for every budget."],
 ["Tablets","Mobiles","tablet","Tablets for study, work and watching."],
 ["Laptops","Computers","laptop","Laptops for students, offices and creators."],
 ["Desktop PCs","Computers","desktop","Desktop computers and custom builds."],
 ["Gaming Consoles","Gaming","console","Consoles and games for family fun."],
 ["Game Controllers","Gaming","pad","Wireless and wired controllers for PC and console."],
 ["Headphones & Earbuds","Accessories","head","Clear sound for calls, music and gaming."],
 ["Chargers & Power Banks","Accessories","charger","Fast chargers, cables and power banks."]
];
var grid=document.getElementById("grid");
grid.innerHTML=P.map(function(p){return '<article class="card reveal" data-c="'+p[1]+'"><div class="ill">'+IC[p[2]]+'</div><span class="cat">'+p[1]+'</span><h3>'+p[0].replace("&","&amp;")+'</h3><p>'+p[3]+'</p><button class="btn sm" type="button" data-n="'+p[0].replace("&","&amp;")+'" data-k="'+p[1]+'">Order Now</button></article>'}).join("");
var tabs=document.querySelectorAll(".tab");
tabs.forEach(function(t){t.addEventListener("click",function(){
 tabs.forEach(function(x){x.setAttribute("aria-selected",x===t)});
 var n=0;grid.querySelectorAll(".card").forEach(function(c){var show=t.dataset.f==="All"||c.dataset.c===t.dataset.f;c.hidden=!show;if(show){c.classList.add("in","done");c.classList.remove("pop");void c.offsetWidth;c.style.setProperty("--pd",(n++*.07)+"s");c.classList.add("pop")}});
})});
grid.addEventListener("click",function(e){
 var b=e.target.closest("button[data-n]");if(!b)return;
 var d=document.createElement("div");d.innerHTML=b.dataset.n;
 document.getElementById("product").value=d.textContent;
 document.getElementById("category").value=b.dataset.k;
 document.getElementById("order").scrollIntoView({behavior:"smooth"});
 setTimeout(function(){document.getElementById("name").focus({preventScroll:true})},600);
});

// form
var f=document.getElementById("form");
function chk(id,msg){var el=document.getElementById(id),er=document.getElementById("e-"+id),v=el.value.trim();
 var ok=id==="phone"?/^[+\d][\d\s\-]{6,}$/.test(v):v.length>0;
 el.classList.toggle("bad",!ok);er.textContent=ok?"":msg;if(!ok){var fd=el.closest(".field");fd.classList.remove("shake");void fd.offsetWidth;fd.classList.add("shake")}return ok}
f.addEventListener("submit",function(e){
 e.preventDefault();
 var a=chk("name","Please enter your name."),b=chk("phone","Please enter a valid phone number."),c=chk("product","Please enter the product or model.");
 if(!(a&&b&&c)){var first=f.querySelector(".bad");if(first)first.focus();return}
 var g=function(i){return document.getElementById(i).value.trim()};
 var msg="Assalam o Alaikum! I would like to enquire at Hanzala Tech Hub.\nName: "+g("name")+"\nPhone: "+g("phone")+"\nCategory: "+g("category")+"\nProduct: "+g("product")+"\nDetails: "+(g("details")||"None");
 window.open(waLink(msg),"_blank","noopener");
});

// animations
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var h1=document.querySelector(".hero h1");
h1.innerHTML=h1.textContent.trim().split(/\s+/).map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join(" ");
var tw=["Smartphones","Laptops","Desktop PCs","Gaming Consoles","Controllers","Headphones","Power Banks","Smart shop. Feel happy."].map(function(t){return "<span>"+t+"</span>"}).join("");
document.getElementById("tr").innerHTML=tw+tw+tw+tw;
var art=document.querySelector(".art"),hero=document.querySelector(".hero");
if(!RM&&matchMedia("(hover:hover)").matches){
 hero.addEventListener("pointermove",function(e){var r=hero.getBoundingClientRect();art.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*14+"deg");art.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*12+"deg")});
 hero.addEventListener("pointerleave",function(){art.style.setProperty("--rx","0deg");art.style.setProperty("--ry","0deg")});
}
var hd=document.querySelector("header"),prog=document.getElementById("prog"),links=document.querySelectorAll('nav a[href^="#"]:not(.btn)'),tick=false;
function onScroll(){
 var y=window.scrollY,max=document.documentElement.scrollHeight-innerHeight;
 hd.classList.toggle("scrolled",y>20);prog.style.width=(max>0?y/max*100:0)+"%";
 var cur="";["products","why","contact"].forEach(function(id){if(document.getElementById(id).getBoundingClientRect().top<=140)cur=id});
 links.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+cur)});tick=false;
}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

// reveal
document.querySelectorAll(".grid .card,.why .card").forEach(function(c,i){c.style.setProperty("--d",(i%4)*.12+"s")});
var ct=document.querySelectorAll(".contact>.reveal");ct[0].classList.add("l");ct[1].classList.add("r");
document.getElementById("form").classList.add("z");
var els=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window&&!RM){
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){var t=x.target;t.classList.add("in");setTimeout(function(){t.classList.add("done")},1600);io.unobserve(t)}})},{threshold:.12});
 els.forEach(function(el){io.observe(el)});
}else{els.forEach(function(el){el.classList.add("in","done")})}