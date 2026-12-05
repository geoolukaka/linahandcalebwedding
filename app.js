(function(){
var W=window.WEDDING,$=function(i){return document.getElementById(i)},E=encodeURIComponent;
var pair=W.bride+" & "+W.groom;
document.title=pair+" | Wedding Invitation";
$("pair").innerHTML=W.bride+" <i>&amp;</i> "+W.groom;
$("full").textContent=W.brideFull+" · "+W.groomFull;
$("date").textContent=W.dateText;$("place").textContent=W.place;
$("mono").textContent=W.bride[0]+" & "+W.groom[0];
$("foot").textContent=pair;$("foot2").textContent=W.dateText.replace(/^\w+, /,"")+" · "+W.place.split(",")[0];

// ---- Maps ----
function pin(o){return o.map||"https://www.google.com/maps/search/?api=1&query="+E(o.place)}
function dir(q){return "https://www.google.com/maps/dir/?api=1&travelmode=driving&destination="+E(q)}
function card(id,o,label){var h="<div>"+W.dateText+"</div>";
 if(o.venue||o.time){h+=(o.time?"<div>"+o.time+"</div>":"")+(o.venue?"<div><strong>"+o.venue+"</strong></div>":"")}
 else h+="<div>"+W.place.split(",")[0]+"</div><span class='tbc'>"+label+" to be confirmed</span>";
 if(o.place||o.map)h+="<div class='row'><a class='btn' target='_blank' rel='noopener' href='"+pin(o)+"'>📍 Pin</a>"+(o.place?"<a class='btn ghost' target='_blank' rel='noopener' href='"+dir(o.place)+"'>Directions</a>":"")+"</div>";
 $(id).innerHTML=h}
card("c1",W.ceremony,"Church & time");card("c2",W.reception,"Venue & time");

var main=W.ceremony.place?W.ceremony:(W.reception.place?W.reception:null);
var q=main?main.place:W.place;
$("mapf").src="https://www.google.com/maps?q="+E(q)+"&output=embed";
$("mapcap").textContent=main?(main.venue||main.place):"Exact church & reception pins will be added once confirmed.";
$("mapPin").href=main?pin(main):"https://www.google.com/maps/search/?api=1&query="+E(q);
$("mapDir").href=dir(q);

// ---- Countdown ----
var T=new Date(W.dateISO);function p(n){return String(n).padStart(2,"0")}
function tick(){var s=Math.floor(Math.max(0,T-new Date())/1000);
 $("d").textContent=p(Math.floor(s/86400));$("h").textContent=p(Math.floor(s%86400/3600));
 $("m").textContent=p(Math.floor(s%3600/60));$("s").textContent=p(s%60)}
tick();setInterval(tick,1000);

// ---- Light / dark toggle (remembers the choice) ----
var root=document.documentElement,tm=document.querySelector('meta[name="theme-color"]');
function eff(){return root.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light")}
function paint(){var d=eff()==="dark";$("theme").textContent=d?"☀":"☾";tm.content=d?"#0d1230":"#1f3fc4"}
$("theme").onclick=function(){var n=eff()==="dark"?"light":"dark";root.setAttribute("data-theme",n);try{localStorage.setItem("theme",n)}catch(e){}paint()};
paint();

// ---- Add to calendar ----
var day=W.dateISO.slice(0,10).replace(/-/g,""),end=new Date(T.getTime()+864e5).toISOString().slice(0,10).replace(/-/g,"");
var title="Wedding of "+pair,loc=(W.ceremony.place||W.place);
var note="You are invited to the wedding of "+pair+". Details: "+location.href;
$("calbtn").onclick=function(e){e.stopPropagation();$("calmenu").hidden=!$("calmenu").hidden};
document.addEventListener("click",function(){$("calmenu").hidden=true});
$("gcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+E(title)+"&dates="+day+"/"+end+"&details="+E(note)+"&location="+E(loc);
$("ocal").href="https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&allday=true&subject="+E(title)+"&startdt="+W.dateISO.slice(0,10)+"&enddt="+new Date(T.getTime()+864e5).toISOString().slice(0,10)+"&body="+E(note)+"&location="+E(loc);
$("ics").onclick=function(){
 function al(t){return["BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+title,"TRIGGER:"+t,"END:VALARM"]}
 var L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//GoTech Solutions//Wedding//EN","BEGIN:VEVENT","UID:wedding-"+day+"@invitation","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","SUMMARY:"+title,"DTSTART;VALUE=DATE:"+day,"DTEND;VALUE=DATE:"+end,"LOCATION:"+loc.replace(/,/g,"\\,"),"DESCRIPTION:"+note.replace(/,/g,"\\,")]
  .concat(al("-P7D"),al("-P1D"),["END:VEVENT","END:VCALENDAR"]);
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([L.join("\r\n")],{type:"text/calendar"}));a.download="wedding.ics";a.click()};

// ---- Story gallery (scroll both ways, animated) ----
(function(){
var G=W.gallery||[],track=$("gtrack");if(!G.length){$("gallery").hidden=true;return}
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
track.innerHTML=G.map(function(g,i){
 var m=g.src?'<img src="'+esc(g.src)+'" alt="'+esc(g.alt)+'" loading="lazy" draggable="false">':'<div class="ph" role="img" aria-label="'+esc(g.alt)+'"><span>📷</span><small>Photo placeholder</small></div>';
 return '<figure class="slide"><div class="frame">'+m+'<em>'+(i+1)+'</em></div><figcaption><small>'+esc(g.date)+'</small><h3>'+esc(g.title)+'</h3><p>'+esc(g.caption)+'</p></figcaption></figure>'}).join("");
var slides=[].slice.call(track.children),gap=22,rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
function step(){return slides[0].offsetWidth+gap}
function upd(){var r=track.getBoundingClientRect(),c=r.left+r.width/2,sw=step();
 slides.forEach(function(s){var b=s.getBoundingClientRect(),o=b.left+b.width/2-c,d=Math.min(1,Math.abs(o)/sw);
  s.style.setProperty("--d",d.toFixed(3));var im=s.querySelector(".frame>:first-child");if(im&&!rm)im.style.transform="translateX("+(-o*.06).toFixed(1)+"px) scale(1.12)"});
 var m=track.scrollWidth-track.clientWidth;$("gfill").style.width=(m>0?track.scrollLeft/m*100:0)+"%"}
var tk=false;function req(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;upd()})}}
track.addEventListener("scroll",req,{passive:true});window.addEventListener("resize",req);upd();
function go(n){track.scrollBy({left:n*step(),behavior:rm?"auto":"smooth"})}
$("gprev").onclick=function(){go(-1)};$("gnext").onclick=function(){go(1)};
track.addEventListener("keydown",function(e){if(e.key==="ArrowRight"){e.preventDefault();go(1)}if(e.key==="ArrowLeft"){e.preventDefault();go(-1)}});
// mouse drag (touch uses native swipe)
var down=false,sx=0,sl=0;
track.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;down=true;sx=e.clientX;sl=track.scrollLeft;track.classList.add("drag")});
window.addEventListener("pointermove",function(e){if(down)track.scrollLeft=sl-(e.clientX-sx)});
window.addEventListener("pointerup",function(){if(!down)return;down=false;track.classList.remove("drag");track.scrollTo({left:Math.round(track.scrollLeft/step())*step(),behavior:"smooth"})});
})();

// ---- Wedding photos (Google Photos link) ----
if(W.photos){$("photos").hidden=false;$("navPhotos").hidden=false;$("photoBtn").href=W.photos;
 window.addEventListener("load",function(){try{new QRCode($("qr"),{text:W.photos,width:168,height:168,colorDark:"#14204d",colorLight:"#ffffff"});$("qrbox").hidden=false}catch(e){}})}

// ---- Share ----
$("share").onclick=function(){var d={title:pair+" | Wedding",text:"You are invited to the wedding of "+pair+" on "+W.dateText+".",url:location.href};
 if(navigator.share){navigator.share(d).catch(function(){})}
 else window.open("https://wa.me/?text="+E(d.text+" "+d.url),"_blank")};

// ---- RSVP via WhatsApp ----
if(W.whatsapp){var r=$("rsvp");r.hidden=false;
 r.href="https://wa.me/"+W.whatsapp+"?text="+E("Hello! I will be attending the wedding of "+pair+" on "+W.dateText+". Name: ")}

var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)x.target.classList.add("in")})},{threshold:.05});
document.querySelectorAll(".fade").forEach(function(el){io.observe(el)});
})();
