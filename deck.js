{
/* Аппын хаяг: ЗӨВХӨН энд солино. Товч, бичвэр, QR код бүгд эндээс гарна. */
const APP="https://reland-smoky.vercel.app";
const short=APP.replace("https://","");
const D=window.RL,NS="http://www.w3.org/2000/svg",$id=i=>document.getElementById(i),svg=$id("map"),stage=$id("stage"),root=document.documentElement,tt=$id("tt"),ov=tt.querySelector("svg"),shade=$id("shade");
const $=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches,HOT="#ef6a4c";
const mem=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(_){return null}};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* ---------- language and theme ---------- */
let lang=mem("reland-deck-lang")==="en"?"en":"mn",theme=mem("reland-deck-mode")==="light"?"light":"dark",cur=-1;
const T=(mn,en)=>lang==="mn"?mn:en;
const EN={"Таван толгой":"Tavan Tolgoi","Оюу толгой":"Oyu Tolgoi","Нарийн сухайт":"Nariin Sukhait"};
const nm=n=>T(n,EN[n]||n.replace("Бүс","Area"));
/* The app's own mark (web/components/Logo.tsx): the terraces of an open pit from above. */
const LOGO=(c="",w=1.6)=>`<svg class="logo ${c}" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="${w}" aria-hidden="true"><circle cx="16" cy="16" r="14.4" stroke-opacity=".45"/><circle cx="16" cy="20.4" r="10" stroke-opacity=".75"/><circle cx="16" cy="24.6" r="5.8"/><circle cx="16" cy="27.2" r="3.2" fill="currentColor" stroke="none"/></svg>`;
const qr=()=>{const q=qrcode(0,"M");q.addData(APP);q.make();return q.createSvgTag({cellSize:8,margin:0,scalable:true}).replace(/black/g,"#17120d")};
function setTheme(t){theme=t;root.dataset.theme=t;mem("reland-deck-mode",t)}
setTheme(theme);

/* ---------- timers of the current slide ---------- */
let run=0;const timers=new Set();
const later=(f,ms)=>{const r=run,i=setTimeout(()=>{timers.delete(i);if(r===run)f()},RM?Math.min(ms,60):ms);timers.add(i)};
const loop=f=>{const r=run;const k=n=>{if(r!==run)return;f(n);requestAnimationFrame(k)};requestAnimationFrame(k)};
const sleep=ms=>new Promise(r=>later(r,ms));

/* ---------- province map ---------- */
const defs=$("defs",{},svg);
defs.insertAdjacentHTML("beforeend",`<radialGradient id="gl"><stop offset="0" stop-color="#fffaf2"/><stop offset=".12" stop-color="#fff0d8" stop-opacity=".9"/><stop offset=".3" stop-color="#ffdfb0" stop-opacity=".42"/><stop offset=".62" stop-color="#ffd59c" stop-opacity=".12"/><stop offset="1" stop-color="#ffd59c" stop-opacity="0"/></radialGradient>`);
const st=document.createElementNS(NS,"style");st.textContent=`#map *{transition:opacity .9s ease,r 1.3s cubic-bezier(.16,1,.3,1)}`;svg.appendChild(st);
const W={},op=(e,v)=>e.setAttribute("opacity",v);
const X=l=>72.50045383317617*l-6307.547015716017,Y=l=>-100.00026107047894*l+5250.00978490719;
const sat=(f,w,s,e,n,p)=>$("image",{href:`img/${f}.webp`,x:X(w),y:Y(n),width:X(e)-X(w),height:Y(s)-Y(n),preserveAspectRatio:"none"},p);
$("rect",{x:-9000,y:-9000,width:20000,height:20000,fill:"#120d08"},svg);sat("mn",62,33,130,58,svg);W.near=$("g",{},svg);sat("om",96,40,113,47,W.near);
const ALLP=Object.values(D.prov).join(""),OMN=D.prov["Ömnögovi"],BIG="M-2000-2000H5000V4000H-2000Z";
W.out=$("path",{d:BIG+ALLP,"fill-rule":"evenodd",fill:"#120d08","fill-opacity":.5},svg);
W.country=$("g",{},svg);for(const n in D.prov)$("path",{d:D.prov[n],fill:"none",stroke:"#fff","stroke-opacity":.28,"stroke-width":1,"stroke-linejoin":"round","vector-effect":"non-scaling-stroke"},W.country);
W.base=$("g",{opacity:0},svg);$("path",{d:BIG+OMN,"fill-rule":"evenodd",fill:"#0b0806","fill-opacity":.74},W.base);defs.insertAdjacentHTML("beforeend",`<clipPath id="oc"><path clip-rule="evenodd" d="${BIG+OMN}"/></clipPath>`);{const g=$("g",{"clip-path":"url(#oc)"},W.base);for(const w of [90,64,42,24,12])$("path",{d:OMN,fill:"none",stroke:"#000","stroke-opacity":.13,"stroke-width":w,"stroke-linejoin":"round","vector-effect":"non-scaling-stroke"},g)}
const [bx0,by0,bx1,by1]=D.base;
W.train=$("g",{opacity:0,},svg);
const SITES=[[520.8,593.1,5.2],[822.9,851.9,5.2],[835.0,809.3,5.2],[849.3,844.1,5.2],[886.2,794.0,5.2],[915.3,616.6,5.2],[918.7,620.2,5.0],[986.3,673.3,5.2],[1030.1,949.4,5.2],[1031.3,946.0,4.2],[1053.8,951.4,5.8],[1067.8,951.7,5.2],[1244.1,812.6,5.2],[1257.0,813.7,5.2],[1321.4,890.7,5.2],[1337.5,961.1,5.2],[1340.2,886.3,5.2],[1345.1,890.7,5.2],[1346.0,881.5,4.2],[1347.0,884.5,4.2],[1347.1,878.5,5.1],[1349.9,879.2,5.2],[1358.3,934.4,5.2],[1386.4,952.7,5.2],[1388.5,954.9,5.2],[1388.8,845.4,5.2],[1436.4,962.9,5.2],[1439.3,941.1,5.2],[1440.2,948.7,5.2],[1442.4,936.1,5.2],[1445.7,948.5,4.1],[1451.2,956.6,5.2],[1460.0,961.7,5.2],[1466.7,926.5,5.2],[1518.3,679.9,5.2],[1555.2,622.3,5.2],[1561.1,627.2,5.2],[1581.3,647.8,5.2],[1582.2,656.4,5.2],[1591.4,655.8,5.2],[1594.1,638.2,5.2],[1597.5,632.3,5.2],[1616.2,667.0,5.2],[1616.3,670.8,5.6],[1621.6,674.9,5.2],[1628.2,675.2,5.2],[1633.5,679.7,5.2],[1634.3,685.2,4.7],[1636.1,689.1,5.2],[1637.9,694.6,5.2],[1641.4,959.1,5.2],[1642.1,828.2,5.2],[1670.3,817.7,5.2],[1681.0,608.7,5.2],[1685.1,601.5,5.2],[1733.1,750.9,5.0]];
/* desert points touching a mine dot are not drawn, so the dots stay clean */
const clear=d=>d.split("M").filter(q=>{const [x,y]=q.split(/[ h]/).map(Number);return q&&!SITES.some(s=>Math.hypot(x-s[0],y-s[1])<s[2]+4.5)}).map(q=>"M"+q).join("");
const TR=D.train.filter(t=>!t[0]).map(([l,c,d])=>[l,c,clear(d)]).map(([l,c,d])=>$("path",{d,fill:"none",stroke:l?HOT:"#fff","stroke-width":l?7:2.8,"stroke-linecap":"round","vector-effect":"non-scaling-stroke",opacity:0,style:`transition-delay:${c*160}ms`},W.train));
const txt=(p,x,y,anchor)=>$("text",{x,y,"text-anchor":anchor||"middle",fill:"#fff","font-weight":800,style:"font-family:Manrope,sans-serif;paint-order:stroke;stroke:rgba(20,12,6,.62);stroke-linejoin:round"},p);
W.areas=$("g",{},svg);
W.labs=$("g",{style:"pointer-events:none"},svg);const AR=D.areas.map(a=>{const g=$("g",{opacity:0,style:"pointer-events:none"},W.areas);return {a,g,halo:$("circle",{cx:a.x,cy:a.y,r:0,fill:HOT,style:"filter:drop-shadow(0 0 2.5px rgba(255,196,160,.85)) drop-shadow(0 0 7px rgba(255,122,80,.6))"},g),dot:$("circle",{cx:a.x,cy:a.y,r:0,fill:"none"},g),lab:txt(W.labs,a.x,a.y),val:txt(W.labs,a.x,a.y)}});
const tip=$id("tip"),GROUP={growth:["Тэлсэн","Expanded"],unreliable:["Нүдээр шалгана","Needs a visual check"],unclear:["Тодорхой өөрчлөлтгүй","No clear change"],too_small:["Хэмжихэд хэт жижиг","Too small to measure"]};
AR.forEach(o=>{const mv=e=>{tip.style.left=Math.min(innerWidth-260,e.clientX+16)+"px";tip.style.top=e.clientY+16+"px"};o.g.addEventListener("pointerenter",e=>{tip.innerHTML=`<b>${esc(nm(o.a.n))}</b>${T(...GROUP[o.a.s])}`;tip.style.opacity=1;mv(e)});o.g.addEventListener("pointermove",mv);o.g.addEventListener("pointerleave",()=>tip.style.opacity=0)});
let cam=[1250,480,3000],raf=0;
/* The full-screen mine pictures have a real place on the map [west, south, east, north]. While docked, the picture is pinned to that place, so the camera flies straight into it. */
const GEO={change:[101.01968763,42.94134892,101.31667186,43.06365108],points:[105.19760937, 43.53438271, 105.66140126, 43.72322981]};
let dock=null,lag=0;
W.frame=$("rect",{fill:"none",stroke:"#fff","stroke-width":2.5,"vector-effect":"non-scaling-stroke",opacity:0,style:"transition:none"},svg);
const spot=id=>{const [w,so,e,n]=GEO[id];return [(X(w)+X(e))/2,(Y(so)+Y(n))/2,X(e)-X(w),Y(so)-Y(n)]};
const box=()=>[parseFloat(tt.style.left),parseFloat(tt.style.top),parseFloat(tt.style.width),parseFloat(tt.style.height)];
/* the camera at which the picture fills the screen exactly as its slide shows it */
const landCam=id=>{const [x,y,w]=spot(id),[l,t,bw,bh]=box(),k=w/bw;return [x+(innerWidth/2-l-bw/2)*k,y+(innerHeight/2-t-bh/2)*k,innerWidth*k]};
function pin(c){const [x,y,w]=spot(dock),[l,t,bw,bh]=box(),k=innerWidth/c[2],z=w*k/bw,g=Math.max(0,Math.min(1,(z-.07)/.3));
 tt.style.transform=`translate(${(x-c[0])*k+innerWidth/2-l-bw/2}px,${(y-c[1])*k+innerHeight/2-t-bh/2}px) scale(${z})`;tt.style.opacity=g*g*(3-2*g);op(W.frame,z<.6?.95:Math.max(0,.95-(z-.6)*3))}
const deep=c=>{const v=c[2]<240?"hidden":"";W.areas.style.visibility=W.labs.style.visibility=W.train.style.visibility=v};
function view(c){if(dock)pin(c);deep(c);W.near.style.opacity=c[2]<1250?1:0;const w=c[2],h=w*innerHeight/innerWidth,k=w/innerWidth;svg.setAttribute("viewBox",`${c[0]-w/2} ${c[1]-h/2} ${w} ${h}`);
 const fs=Math.max(13,innerWidth*.0105);AR.forEach(({a,lab,val})=>{const left=a.id==="omn-04",r=+(lab.dataset.r||0);const dy=left?fs*.35*k:a.id==="omn-02"||a.id==="omn-03"?r+fs*(a.id==="omn-02"&&r<9?2.5:1.35)*k:-r-fs*(a.id==="omn-01"&&r<9?1.5:.6)*k,x=a.x-(left?r+fs*.6*k:0);
  for(const [t,s,d] of [[lab,1,0],[val,1.45,1.5]]){t.setAttribute("font-size",fs*s*k);t.style.strokeWidth=fs*.26*k+"px";t.setAttribute("x",x);t.setAttribute("y",a.y+dy+d*fs*k);t.setAttribute("text-anchor",left?"end":"middle")}});}
function path(p0,p1){const r=1.42,r2=r*r,r4=r2*r2,[x0,y0,w0]=p0,[x1,y1,w1]=p1,dx=x1-x0,dy=y1-y0,d2=dx*dx+dy*dy;
 if(d2<1e-9){const S=Math.log(w1/w0)/r,f=t=>[x0+t*dx,y0+t*dy,w0*Math.exp(r*t*S)];f.S=Math.abs(S);return f}
 const d1=Math.sqrt(d2),b0=(w1*w1-w0*w0+r4*d2)/(2*w0*r2*d1),b1=(w1*w1-w0*w0-r4*d2)/(2*w1*r2*d1),q0=Math.log(Math.sqrt(b0*b0+1)-b0),q1=Math.log(Math.sqrt(b1*b1+1)-b1),S=(q1-q0)/r;
 const f=t=>{const s=t*S,c=Math.cosh(q0),u=w0/(r2*d1)*(c*Math.tanh(r*s+q0)-Math.sinh(q0));return [x0+u*dx,y0+u*dy,w0*c/Math.cosh(r*s+q0)]};f.S=Math.abs(S);return f}
function fly(to,end){cancelAnimationFrame(raf);lag=0;if(RM){cam=to;view(cam);end&&end();return}const f=path(cam,to),ms=lag=Math.min(3600,Math.max(1900,f.S*1050)),t0=performance.now();const k=n=>{const t=Math.min(1,(n-t0)/ms);cam=f(ease(t));view(cam);if(t<1)raf=requestAnimationFrame(k);else end&&end()};raf=requestAnimationFrame(k)}
const fit=(b,pad=1.1,side=0)=>{const a=innerWidth/innerHeight,bw=b[2]-b[0],bh=b[3]-b[1],wide=innerWidth>900,s=wide?side:0;const w=Math.max(bw/(1-s*.92),bh*a)*pad;return [(b[0]+b[2])/2-w*s*.5,(b[1]+b[3])/2+(wide?0:w/a*.2),w]};
const MN=[0,40,2340,1100],OM=[bx0+40,by0+10,bx1-40,by1-30],TB=[500,560,1760,1110];
function areas(m,z=1){AR.forEach((o,i)=>{const a=o.a,g=a.s==="growth",show=m&&(m!=="grow"||g||true);op(o.g,show?1:0);o.g.style.pointerEvents=show?"auto":"none";
 const r=!m?0:m==="all"?(g?6.6:5)*z:g?(a.chk?9:Math.sqrt(a.c)*4.2):0;o.halo.style.transitionDelay=(m==="grow"&&g?300+a.rank*420:i*45)+"ms";o.halo.setAttribute("r",r);
 const L=g&&!!m;op(o.lab,L?1:0);op(o.val,0);o.lab.dataset.r=r;if(L){o.lab.textContent=nm(a.n);o.val.textContent=a.chk?"":`+${a.c.toFixed(1)} ${T("км²","km²")}`}});view(cam)}
SITES.forEach(([x,y,r],i)=>TR.push($("circle",{cx:x,cy:y,r,fill:HOT,opacity:0,style:`filter:drop-shadow(0 0 2.5px rgba(255,196,160,.85)) drop-shadow(0 0 7px rgba(255,122,80,.6));transition:opacity .6s;transition-delay:${i*35}ms`},W.train)));
const train=v=>{op(W.train,v?1:0);TR.forEach(p=>op(p,v?1:0))};

/* ---------- Tavan Tolgoi, full screen ---------- */
const land=Land(tt),YRS=D.p01.years,PTS=D.p01.pts,CUT=D.p01.cut;
function place(){const w=Math.max(innerWidth,innerHeight*16/9),h=w*9/16;tt.style.width=w+"px";tt.style.height=h+"px";const f=innerWidth>900?.5:.645;tt.style.left=Math.min(0,Math.max(innerWidth-w,innerWidth/2-w*f))+"px";tt.style.top=(innerHeight-h)/2+"px"}
place();
ov.innerHTML=`<style>#tt circle{transition:opacity .5s,r .7s cubic-bezier(.16,1.5,.4,1)}</style><defs><filter id="so" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="2.4" flood-color="#000" flood-opacity=".7"/></filter><filter id="gb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="a"/><feMerge><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="dh"><stop offset="0" stop-color="#fff3e2"/><stop offset=".2" stop-color="#ffdcae"/><stop offset=".36" stop-color="#eda463" stop-opacity=".95"/><stop offset=".52" stop-color="#e79a58" stop-opacity=".3"/><stop offset="1" stop-color="#e79a58" stop-opacity="0"/></radialGradient><radialGradient id="dw"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity=".8"/><stop offset=".6" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="ln" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".12" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="gt" x="-40%" y="-60%" width="180%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="8" flood-color="#000" flood-opacity=".35"/><feDropShadow dx="0" dy="2" stdDeviation="5" flood-color="#000" flood-opacity=".6"/></filter><linearGradient id="lg"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="gw" x="-120%" y="-120%" width="340%" height="340%"><feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#000" flood-opacity=".25"/><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000" flood-opacity=".45"/></filter><linearGradient id="sc" x1="0" x2="1"><stop offset="0" stop-color="${HOT}" stop-opacity="0"/><stop offset="1" stop-color="${HOT}" stop-opacity=".55"/></linearGradient></defs>`;
const O={};
O.edge=$("path",{d:D.b01,fill:"none",stroke:"#fff","stroke-width":2.6,"stroke-linejoin":"round",opacity:0,filter:"url(#so)",pathLength:1,"stroke-dasharray":"1 1",style:"transition:opacity .8s,stroke-dashoffset 2.6s cubic-bezier(.6,0,.2,1)"},ov);
O.pings=$("g",{},ov);O.pts=$("g",{},ov);const dots=PTS.map(p=>$("circle",{cx:p[0],cy:p[1],r:0,fill:"#fff"},O.pts));
O.scan=$("rect",{x:0,y:0,width:260,height:1080,fill:"url(#sc)",opacity:0},ov);
O.grip=$("g",{opacity:0,style:"transition:opacity .8s"},ov);
O.grip.innerHTML=`<rect x="-1.1" y="0" width="2.2" height="1080" fill="url(#ln)"/>`;
const yl=(t,a)=>{const e=$("text",{x:a==="end"?-34:34,y:134,"text-anchor":a,"font-size":104,"font-weight":800,fill:"#fff","letter-spacing":-6,filter:"url(#gt)",style:"font-family:Manrope,sans-serif"},O.grip);e.textContent=t};yl("2019","end");yl("2025","start");
const mine=(i,y)=>PTS[i][3][y]>=CUT,count=y=>PTS.filter((_,i)=>mine(i,y)).length;
const edge=(v,draw,ns)=>{if(v)O.edge.setAttribute("d",ns?D.bn:D.b01);if(draw){O.edge.style.transition="none";O.edge.setAttribute("stroke-dashoffset",1);O.edge.getBoundingClientRect();O.edge.style.transition=""}op(O.edge,v);O.edge.setAttribute("stroke-dashoffset",v?0:1)};
const dot=(i,m)=>{const c=dots[i];c.setAttribute("fill",m?HOT:"#fff");c.setAttribute("r",m?7.6:3.2);op(c,m?1:.6)};
const paint=(y,from)=>dots.forEach((c,i)=>{const m=mine(i,y);dot(i,m);if(from!==undefined&&m&&!mine(i,from)&&!RM){const q=$("circle",{cx:PTS[i][0],cy:PTS[i][1],r:12,fill:"none",stroke:"#fff","stroke-width":4,style:"transition:none"},O.pings);q.animate([{r:"10px",opacity:1},{r:"62px",opacity:0}],{duration:1300,delay:(i%12)*35,easing:"cubic-bezier(.16,1,.3,1)",fill:"both"}).onfinish=()=>q.remove()}});
const noDots=()=>dots.forEach(c=>{c.style.transitionDelay="0ms";c.setAttribute("r",0)});
let sx=.62,grab=false,phase=0,back=0,lit=0;
function slider(){land.slide("n19","n25",sx,lit);O.grip.setAttribute("transform",`translate(${sx*1920} 0)`)}
tt.addEventListener("pointerdown",e=>{if(!STEPS[cur].drag)return;grab=true;tt.setPointerCapture(e.pointerId);mv(e)});
const mv=e=>{if(!grab)return;const r=tt.getBoundingClientRect();sx=Math.max(.02,Math.min(.98,(e.clientX-r.left)/r.width));if(RM)slider()};
tt.addEventListener("pointermove",mv);addEventListener("pointerup",()=>{if(grab){grab=false;back=performance.now()}});

/* ---------- small helpers ---------- */
const num=(n,d=0)=>`<span data-n="${n}" data-d="${d}">${RM?n:0}</span>`,fmt=(v,d)=>v.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});
function tween(el,from,to,ms=1700,d=0){if(!el)return;const r=run,t0=performance.now();if(RM){el.textContent=fmt(to,d);return}const k=n=>{if(r!==run)return;const t=Math.max(0,Math.min(1,(n-t0)/ms));el.textContent=fmt(from+(to-from)*(1-Math.pow(1-t,4)),d);if(t<1)requestAnimationFrame(k)};requestAnimationFrame(k)}
const field=n=>`<div class="field" aria-hidden="true">${Array.from({length:100},(_,i)=>`<i class="${(i*37+11)%100<n?"x":""}" style="--k:${i}"></i>`).join("")}</div>`;
const growth=D.areas.filter(a=>a.s==="growth").sort((a,b)=>a.rank-b.rank);
const ESRI=()=>T("Зураг: Esri, Vantor, Earthstar Geographics","Imagery: Esri, Vantor, Earthstar Geographics");
const EOX=()=>T("Зураг","Images")+": EOxCloudless by EOX, contains modified Copernicus Sentinel data (CC BY-NC-SA 4.0)";
const GB=()=>T("Газрын зураг","Map")+": geoBoundaries (CC BY 4.0)";
const KM=()=>T("км²","km²");

/* a drum of years that rolls like an odometer; the neighbours stay visible above and below */
const drum=(id,c="")=>`<div class="drum ${c}" id="${id}"><div>${YRS.map(y=>`<b>${y}</b>`).join("")}</div></div>`;
const roll=(id,i)=>{const e=$id(id);if(!e)return;e.style.setProperty("--y",i);e.querySelectorAll("b").forEach((b,j)=>b.className=j===i?"on":"")};

/* ---------- pipeline drawing ---------- */
function tree(x,y,s,seed){let o="",r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;const go=(x,y,a,l,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;o+=`<path class="tr" d="M${x.toFixed(1)} ${y.toFixed(1)}L${X.toFixed(1)} ${Y.toFixed(1)}" stroke-width="${(d*.95).toFixed(1)}"/>`;if(d<=1){o+=`<circle class="leaf" cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${(s*.05).toFixed(1)}" opacity="${(.45+rnd()*.55).toFixed(2)}"/>`;return}go(X,Y,a-.3-rnd()*.28,l*.76,d-1);go(X,Y,a+.3+rnd()*.28,l*.76,d-1)};go(x,y,-Math.PI/2,s*.34,4);return o}
function pipe(){
 const wires=[["w1","M205 150C300 150 300 250 392 250",0],["w2","M205 290C300 290 300 262 392 262",0],["w3","M205 430C300 430 300 276 392 276",0],["w4","M470 250C540 250 540 160 600 160",0],["w5","M470 276C540 276 540 380 600 380",0],["w6","M830 160C890 160 880 262 938 262",1],["w7","M830 380C890 380 880 276 938 276",1],["w8","M1010 268H1086",1],["w9","M1226 268H1318",1],["w10","M1436 268H1512",1],["w11","M218 640H338",0],["w12","M560 640H690",0],["w13","M905 640H1010",1],["w14","M1270 640C1378 640 1378 560 1378 404",1]];
 const flow=wires.map(([id,d,h],i)=>`<path class="w" id="${id}" d="${d}"/>${RM?"":[0,1,2].map(k=>`<circle r="${h?5.5:4}" fill="${h?HOT:"var(--mut)"}"><animateMotion dur="${1.9+(i%3)*.25}s" begin="${-(k*.66+i*.21).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join("")}`).join("");
 const L=(x,y,t,s,a)=>`<text x="${x}" y="${y}"${a?` text-anchor="${a}"`:""}>${t}</text>`+[].concat(s||[]).map((q,i)=>`<text class="s" x="${x}" y="${y+25+i*23}"${a?` text-anchor="${a}"`:""}>${q}</text>`).join("");
 const grid=Array.from({length:49},(_,i)=>{const x=i%7,y=i/7|0,m=Math.hypot(x-2.6,y-3.2)<2.5;return `<rect x="${1092+x*18}" y="${206+y*18}" width="16" height="16" rx="3" fill="${m?HOT:"var(--faint)"}"/>`}).join("");
 const vec=Array.from({length:12},(_,i)=>`<rect x="396" y="${196+i*12}" width="${28+(i*29)%44}" height="8" rx="4" fill="${i<6?HOT:"var(--ink)"}" opacity="${.5+(i%4)*.16}"/>`).join("");
 return `<div class="pipew"><svg class="pipe" viewBox="0 0 1660 720" role="img" aria-label="${T("Өгөгдөл, feature, хоёр Random Forest, хэмжилт, апп, байцаагч; доод талд хууль, Law search, Gemini, Number check","Data, features, two Random Forests, measurement, app, inspector; below: laws, law search, Gemini, number check")}">
 ${flow}
 <g data-s="0">${L(0,143,"Sentinel-2",T("10 м, 2019–2025","10 m, 2019–2025"))}${L(0,283,"AlphaEarth","64-d embedding")}${L(0,423,"Maus et al. 2022",T("2019 оны хил, label","2019 borders, labels"))}</g>
 <g data-s="1">${vec}${L(396,384,"12 feature",["6 band, NDVI,","NDWI, BSI, texture"])}</g>
 <g data-s="2">${tree(650,222,118,7)}${tree(715,232,142,23)}${tree(785,222,118,91)}${L(715,272,"Random Forest 1","spectral + texture","middle")}${tree(650,440,118,41)}${tree(715,450,142,77)}${tree(785,440,118,133)}${L(715,490,"Random Forest 2","+ AlphaEarth","middle")}<circle cx="974" cy="268" r="36" fill="${HOT}"/><text x="974" y="277" text-anchor="middle" style="fill:#1c0c06;font-size:22px">≥ 0.5</text>${L(974,344,T("Дундаж","Average"),["5-fold CV","F1 0.687"],"middle")}</g>
 <g data-s="3">${grid}${L(1155,372,KM()+", 90% CI",[T("Бүсэд 450 цэг","450 points per area"),T("Алдааг засаж тооцно","Corrected for errors")],"middle")}</g>
 <g data-s="4"><rect x="1322" y="216" width="112" height="78" rx="12" fill="var(--ink)"/><rect x="1332" y="226" width="28" height="58" rx="5" fill="var(--bg)" opacity=".25"/><circle cx="1396" cy="254" r="17" fill="${HOT}"/><path d="M1350 306h56" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/>${L(1378,344,"ReLand",["Next.js, CesiumJS","FastAPI, Vercel"],"middle")}</g>
 <g data-s="4"><circle cx="1576" cy="234" r="23" fill="${HOT}"/><path d="M1530 306c4-32 22-46 46-46s42 14 46 46z" fill="${HOT}"/>${L(1576,344,T("Байцаагч","Inspector"),T("шийдвэр гаргана","makes the decision"),"middle")}</g>
 <g data-s="5">${L(0,634,T("7 хууль, 4 тушаал","7 laws, 4 orders"),T("эх бичвэр","full text"))}${L(352,634,"Law search","TF-IDF, char 3–5-gram")}${L(706,634,"Gemini",T("эх сурвалжтай тайлбар","answers with sources"))}${L(1026,634,"Number check",T("Эх сурвалжгүй тоог блоклоно","Blocks unsourced numbers"))}</g>
 </svg></div>`}

/* ---------- the real app, filmed. One film per feature and theme: vid/<id>-<theme>.mp4 ---------- */
const FILMS=()=>[["landing",T("Нүүр хуудас","Landing page"),T("Асуудал, арга, гол үр дүн","The problem, the method, the results")],["map",T("Газрын зураг","Map"),T("23 бүсийг шалгах дарааллаар эрэмбэлнэ","All 23 areas in inspection order")],["ai",T("AI илрүүлэлт","AI detection"),T("Уурхай гэж ангилсан цэг бүр","Every point classified as mine")],["change",T("Жил бүрийн өөрчлөлт","Year by year"),T("2019–2025, шинээр хөндөгдсөн газар","2019–2025, newly disturbed land")],["compare",T("2019 ба 2025","2019 and 2025"),T("Хоёр оныг чирж харьцуулна","Drag to compare two years")],["explain",T("AI тайлбар","AI explanation"),T("Юу өөрчлөгдсөн, юуг шалгах","What changed and what to check")],["hand","Hand control",T("Хулганагүйгээр, гараараа удирдана","Fly the map with your hand")],["areas",T("Шалгалтын хуудас","Inspection sheet"),T("Бүс бүрд хэвлэхэд бэлэн","Ready to print for every area")],["phone",T("Утас","Phone"),T("Гэрэл, харанхуй горимтой","Light and dark modes")]];
let filmI=0;
function film(i){const F=FILMS(),n=++film.n,box=stage.querySelector(".scr");if(!box)return;filmI=i=(i+F.length)%F.length;const id=F[i][0],old=box.querySelector(".on"),rail=[...stage.querySelectorAll(".rail button")];
 rail.forEach((b,j)=>{b.className=j===i?"on":j<i?"past":"";b.querySelector("i").style.transform=`scaleX(0)`});
 const bar=rail[i].querySelector("i"),nx=()=>{if(n===film.n&&cur>=0&&STEPS[cur].id==="demo")film(i+1)};let el;
 const show=()=>{if(n!==film.n){el.remove();return}el.classList.add("on");if(old&&old!==el){old.classList.remove("on");setTimeout(()=>old.remove(),700)}};
 const timed=ms=>{show();const t0=performance.now();loop(q=>{if(n===film.n)bar.style.transform=`scaleX(${Math.min(1,(q-t0)/ms)})`});setTimeout(nx,ms)};
 if(id==="phone"){el=document.createElement("div");el.className="phones";el.innerHTML=(theme==="light"?["light","dark"]:["dark","light"]).map(t=>`<img src="img/ph-${t}.webp" alt="">`).join("");box.append(el);requestAnimationFrame(()=>timed(5200));return}
 el=document.createElement("video");el.muted=true;el.playsInline=true;el.preload="auto";el.poster=`img/f-${id}-${theme}.webp`;el.src=`vid/${id}-${theme}.mp4`;box.append(el);
 let begun=false;el.onloadeddata=()=>{if(!begun){begun=true;show();el.playbackRate=1.15;el.play().catch(()=>{});loop(()=>{if(n===film.n&&el.duration)bar.style.transform=`scaleX(${el.currentTime/el.duration})`})}};el.onended=()=>later(nx,350);
 const still=()=>{if(begun||n!==film.n)return;begun=true;const m=new Image();m.src=el.poster;el.replaceWith(m);el=m;requestAnimationFrame(()=>timed(5000))};el.onerror=still;later(still,6000);
 const z=F[i+1];if(z&&z[0]!=="phone"){const l=document.createElement("video");l.preload="auto";l.muted=true;l.src=`vid/${z[0]}-${theme}.mp4`;film.next=l}}
film.n=0;

/* ---------- questions that ask themselves ---------- */
const QA=[["Ашигт малтмалын тухай хуулийн 39.3-т юу гэж заасан бэ?","Ашигт малтмалын тухай хуулийн 39.3-т байгаль орчныг нөхөн сэргээх арга хэмжээг бүрэн биелүүлээгүй тохиолдолд байгаль орчны асуудал эрхэлсэн төрийн захиргааны төв байгууллага нь тусгай зөвшөөрөл эзэмшигчийн хөрөнгөөр нөхөн сэргээх ажлыг мэргэшсэн байгууллагаар гүйцэтгүүлж, нэмж шаардагдах хөрөнгийг үл маргах журмаар гаргуулахаар заасан байна.","Ашигт малтмалын тухай хууль, 39 дүгээр зүйл","If the licence holder does not fully restore the land, the ministry has it done by a specialised organisation at the holder's cost."],
["Таван толгой 2019 оноос хойш хэр тэлсэн бэ?","Таван толгой бүс 2019–2025 онд 22.63 км² тэлсэн байна. Энэ нь урьдчилсан үр дүн бөгөөд газар дээр нь шалгах шаардлагатай.","Таван толгой, хэмжилтийн дүн","Tavan Tolgoi grew by 22.63 km² from 2019 to 2025. This is a provisional result and must be checked on site."]];
async function ask(i){const [q,a,s,en]=QA[i%QA.length],Q=stage.querySelector(".q"),F=stage.querySelector(".find"),A=stage.querySelector(".a"),S=stage.querySelector(".srcs");if(!Q)return;
 S.classList.remove("on");A.innerHTML="";F.innerHTML="";Q.textContent="";
 if(RM)Q.textContent=q;else for(let k=1;k<=q.length;k++){Q.textContent=q.slice(0,k);await sleep(26)}
 F.innerHTML=`<i></i>${T("7 хууль, 4 тушаал, 23 бүсийн хэмжилтээс хайж байна","Searching 7 laws, 4 orders and the results of 23 areas")}`;await sleep(1500);
 F.innerHTML=T("Код хариултын тоо бүрийг эх сурвалжтай тулгасан","Code checked every number against the source");
 A.innerHTML=a.split(" ").map(w=>`<s>${/\d/.test(w)?`<u>${w}</u>`:w}</s>`).join(" ");
 for(const w of A.querySelectorAll("s")){w.classList.add("in");await sleep(62)}
 S.innerHTML=`${T("Эх сурвалж","Source")}: <b class="acc">${s}</b>${lang==="en"?`<br>In English: ${en}`:""}`;S.classList.add("on");await sleep(5200);ask(i+1)}

/* ---------- reports ---------- */
const PAGES=()=>[["sheet",T("Газар дээрх шалгалтын хуудас","Field inspection sheet"),T("23 бүс бүрд бий. Хоёр оны зураг, GPS цэг, шалгах зүйлс. Хэвлээд газар дээр нь ашиглана.","One for each of the 23 areas: images of both years, GPS points and a checklist. Print it and use it on site.")],["rep1",T("Нөхөн сэргээлтийн жишээ тайлан","Sample rehabilitation report"),T("Компанийн мэдэгдлийг хиймэл дагуулын зурагтай тулгах арга. Таван толгойн 5 талбай.","A way to test a company's claim against satellite images. Five plots at Tavan Tolgoi.")],["rep2",T("Талбай бүрийн 8 жил","Eight years of every plot"),T("2019–2026 оны зураг, өөрчлөгдсөн хувь, ургамлын оноо.","2019–2026 images, share of land changed and a vegetation score.")],["rep3",T("Дүгнэлтийг дүрэм гаргана","Rules reach the verdict"),T("AI биш, урьдчилан тогтоосон дүрэм. Хэн ч давтан шалгаж болно.","Fixed rules, not AI. Anyone can repeat the check.")]];
let pgI=0;
/* only transform and opacity move, so the browser never lays the page out again. The front page slips off to the left and rejoins at the back; the others glide forward */
function pages(i,first){const P=PAGES(),L=P.length,pg=[...stage.querySelectorAll(".pg")];if(!pg.length)return;const was=pgI;pgI=i;const el=stage.querySelector(".deckp"),h=el.clientHeight,w=h*1100/1556,free=Math.max(0,el.clientWidth-w),MS=900,quiet=first||RM;
 const at=(d,dx=0)=>`translate3d(${(d*free/(L-1)*.92+dx).toFixed(1)}px,0,0) rotate(${(d*1.4).toFixed(2)}deg) scale(${(1-d*.09).toFixed(3)})`;
 pg.forEach((e,j)=>{const d=(j-i+L)%L,o=(j-was+L)%L,sh=e.lastElementChild;e.getAnimations().forEach(x=>x.cancel());clearTimeout(e._z);
  e.style.transition=quiet||d>o?"none":"";sh.style.transition=quiet?"none":"";e.style.transform=at(d);sh.style.opacity=d*.13;
  if(quiet||d<=o){e.style.zIndex=9-d;return}
  e.style.zIndex=12;e._z=setTimeout(()=>{e.style.zIndex=9-d},MS*.46);
  e.animate([{transform:at(o),opacity:1,easing:"cubic-bezier(.5,0,.75,.5)"},{transform:`translate3d(${(-w*.17).toFixed(1)}px,0,0) rotate(-3deg) scale(.985)`,opacity:0,offset:.44,easing:"steps(1,end)"},{transform:at(d,w*.09),opacity:0,offset:.48,easing:"cubic-bezier(.15,.6,.2,1)"},{transform:at(d),opacity:1}],{duration:MS})});
 const H=$id("rh"),R=$id("rp"),n=++pages.n,put=()=>{H.textContent=P[i][1];R.textContent=P[i][2]};
 if(quiet)put();else{const o={duration:240,easing:"ease-in",fill:"forwards"},A=[H,R].map(e=>e.animate([{opacity:1},{opacity:0}],o));later(()=>{if(n!==pages.n){A.forEach(x=>x.cancel());return}put();A.forEach(x=>x.cancel());[H,R].forEach((e,k)=>e.animate([{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:520,delay:k*70,fill:"backwards",easing:"cubic-bezier(.2,.7,.2,1)"}))},250)}
 later(()=>{if(n===pages.n)pages((i+1)%L)},2300)}
pages.n=0;

/* ---------- slides ---------- */
const side=()=>.36;
const STEPS=[
{id:"cover",cam:()=>fit(MN,1.3),shade:1,src:ESRI,html:()=>`<div class="glowbg"></div><div class="cover"><h1 class="sat">ReLand</h1><p class="lead rise" style="--i:5;font-size:clamp(19px,2.3vw,46px);font-weight:700">${T('Өмнөговийн уурхайн тэлэлтийг <span class="acc">сансраас хэмжинэ</span>','Measuring mine growth in Ömnögovi <span class="acc">from space</span>')}</p><p class="mut rise" style="--i:7;margin-top:.9em">AI Changemakers Capstone, ${T("Баг","Team")} 20</p></div>`},
{id:"team",over:1,cam:()=>fit(MN,1),shade:1,src:ESRI,html:()=>`<div class="strips">${[["Болормаа","Bolormaa",T("Багийн ахлагч<br>ML, full-stack","Team lead<br>ML, full-stack"),T("Dataset, Model<br>System Architecture<br>UI/UX, Backend","Dataset, Model<br>System Architecture<br>UI/UX, Backend")],["Шүрэнцэцэг","Shurentsetseg","Backend",T("FastAPI эхний сервер<br>Газрын зургийн ноорог прототип","First FastAPI server<br>Draft map prototype")],["Отгонбаяр","Otgonbayar","GenAI",T("Хуулийн мэдлэгийн сан<br>Law search","Law knowledge base<br>Law search")],["Отгонжаргал","Otgonjargal",T("Геотехникийн мэргэжилтэн","Geotechnical expert"),T("Уурхайн нэр, хил<br>Үр дүнгийн шалгалт","Mine names, borders<br>Result checks")],["Хувьтөгөлдөр","Khuvituguldur","GenAI",T("GenAI хариултын шалгалт","GenAI answer checks")]].map((p,i)=>`<div style="--k:${i}"><s></s><article class="rise" style="--i:${i*1.5+6}"><h2>${T(p[0],p[1])}</h2><b>${p[2]}</b><p>${p[3]}</p></article></div>`).join("")}</div>`},
{id:"problem",over:1,cam:()=>fit(MN,1.0,.34),src:()=>T("БОАЖЯ-ны 2020 оны улсын тооллого (mecc.gov.mn). Дэлхийн тоо: Maus et al. 2022. ","2020 national inventory, MECC (mecc.gov.mn). Global figure: Maus et al. 2022. ")+EOX(),run(){},
 html:()=>`<div class="glass big"><p class="k rise">${T("Асуудал","The problem")}</p><div class="num n1 acc glo rise" style="--i:1;font-size:clamp(64px,9.6vw,190px)">${num(28940)}<span class="u">${T("га","ha")}</span></div><h2 class="rise" style="--i:3;margin-top:.5em;font-size:clamp(26px,2.7vw,54px)">${T("Монголд уул уурхайн үйл ажиллагаанаас үүдэн эвдэрсэн газар","of land in Mongolia damaged by mining activity")}</h2><p class="lead mut rise gap" style="--i:5">${T("Дэлхийд 101,583 км² уурхайн талбай бүртгэгдсэн","Worldwide, mapped mining land covers 101,583 km²")}</p></div>`},
{id:"gobi",over:1,cam:()=>fit(OM,1.02,.42),src:()=>EOX()+T(". Нутгийн хэмжээ: FAO GAUL 2015",". Province size: FAO GAUL 2015"),run(){op(W.base,1);if(cam[2]>1500&&lag)later(()=>areas("all"),lag*.6);else areas("all")},
 html:()=>`<div class="glass"><p class="k rise">${T("Өмнөговь","Ömnögovi")}</p><div class="num n2 rise" style="--i:1">${num(165000)}<span class="u">${KM()}</span></div><p class="lead rise" style="--i:2;margin-top:.5em">${T("Уул уурхай хамгийн эрчимтэй явагддаг бүс нутгийн нэг","One of Mongolia's most intensive mining regions")}</p><div class="num n2 acc glo rise gap" style="--i:4">${num(23)}</div><p class="lead rise" style="--i:5;margin-top:.4em">${T("уурхайн бүс өргөн нутагт тархсан","mining areas spread across it")}</p></div>`},
{id:"user",over:1,cam:()=>innerWidth>900?[1235,950-.29*660*innerHeight/innerWidth,660]:fit(OM,.8),src:EOX,run(){op(W.base,1);areas("all",.62)},
 html:()=>`<div class="glass sheetb"><div><p class="k rise">${T("Хэрэглэгч","Our user")}</p><h2 class="rise" style="--i:1;font-size:clamp(28px,3vw,58px)">${T("Аймаг, сумын байгаль<br>орчны байцаагч","The local environmental inspector")}</h2></div><div class="rise" style="--i:3"><h3>${T("Өргөн нутаг","Vast territory")}</h3><p class="mut">${T("23 бүсийг жил бүр газар дээр нь хэмжихэд хэцүү.","Measuring 23 areas on site every year is hard.")}</p></div><div class="rise" style="--i:4"><h3>${T("Бие даасан хэмжилт дутмаг","Few independent measurements")}</h3><p class="mut">${T("Тэлэлтийн мэдээлэл ихэвчлэн компанийн тайлан дээр суурилдаг.","Growth data is often based on company reports.")}</p></div></div>`},
{id:"change",tt:1,drag:1,src:()=>T("Улбар шар газар: зургийн ялгаагаар зурсан дүрслэл. Тоо: ReLand, газар дээр шалгаагүй. ","Orange land: drawn from the difference between the two images. Growth figure: ReLand, not confirmed on site. ")+EOX(),
 run(){const N=growth.find(a=>a.id==="omn-03"),card=stage.querySelector(".glass");lit=0;sx=.999;back=0;slider();later(()=>edge(1,1,1),500+lag);roll("cy",0);
  const done=()=>{card.classList.add("lit");tween($id("cg"),0,N.c,1900,2)};
  if(RM){sx=.6;lit=1;slider();edge(1,0,1);op(O.grip,1);roll("cy",6);done();return}
  const t0=performance.now()+(lag?lag+1200:2600),io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;let y=0,f=0,q=0;
  loop(n=>{const a=(n-t0)/3000;if(a>0)op(O.grip,1);
   if(a<1&&!grab){const k=io(Math.max(0,a));sx=a<0?.985+Math.min(.5,-a*2):.985-k*.965;const j=Math.min(6,Math.round(k*6));if(j!==y){y=j;roll("cy",j)}}
   else{if(!f){f=n;roll("cy",6);done()}lit=Math.min(1,Math.max(0,(n-f-250)/3000));
    if(!grab&&n-f>5200&&(!back||n-back>1600)){if(!q)q=n;const want=(innerWidth>900?.64:.6)+Math.sin((n-q)/2300+3.6)*(innerWidth>900?.24:.09);sx+=(want-sx)*Math.min(.04,(n-q)/40000)}}
   slider()})},
 html:()=>`<div class="glass chg"><p class="k rise">${T("Нарийн сухайт","Nariin Sukhait")}</p><div class="rise" style="--i:1">${drum("cy")}</div><div class="more"><div><h3>${T("6 жилийн дараах өөрчлөлт","What changed in six years")}</h3><div class="num n2 acc glo">+<span id="cg">0.00</span><span class="u">${KM()}</span></div><p class="mut">${T("тэлсэн, 90% CI 5.79–13.13","growth, 90% CI 5.79–13.13")}</p></div></div></div>`},
{id:"today",hot:1,shade:1,cam:()=>fit(OM,.9),src:()=>"",html:()=>`<div class="vsx"><div class="old"><div><h2 class="rise" style="font-size:clamp(26px,2.7vw,54px)">${T("Уламжлалт арга","The traditional way")}</h2></div>${[[T("Газар дээр нь очих","Site visits"),T("Хол, зардал өндөр, давтамж бага","Far, costly and rare")],[T("Компанийн тайлан","Company reports"),T("Бие даасан эх сурвалж биш","Not an independent source")],[T("Зургаас гараар хэмжих","Measuring images by hand"),T("Удаан, жил бүр давтахад хэцүү","Slow and hard to repeat every year")]].map((r,i)=>`<div class="rise" style="--i:${i+1}"><h3>${r[0]}</h3><p class="mut">${r[1]}</p></div>`).join("")}</div>
 <div class="new"><div class="brand rise" style="--i:8">${LOGO("",1.5)}<b>ReLand</b></div><h2 class="rise" style="--i:10">${T("23 бүсийг жил\u00a0бүр, нэг\u00a0аргаар, сансраас хэмжинэ","Measures all 23 areas, every year, one way, from space")}</h2><div class="plus">${[[T("Хараат бус","Independent"),T("Тайлан биш, хиймэл дагуулын зураг","Satellite images, not reports")],[T("Тоогоор","In numbers"),T("Тэлэлт км²-ээр, 90% CI-тай","Growth in km² with a 90% CI")],[T("2019 оноос хойш","Since 2019"),T("7 жилийн өөрчлөлт нэг дор","Seven years of change in one place")],[T("Хуулийн үндэслэлтэй","Grounded in law"),T("7 хууль, 4 тушаалаас хариулна","Answers from 7 laws and 4 orders")]].map((r,i)=>`<div class="rise" style="--i:${i+13}"><h3>${r[0]}</h3><p>${r[1]}</p></div>`).join("")}</div></div></div>`},
{id:"data",over:1,cam:()=>fit(TB,.96,.36),src:()=>T("Copernicus Sentinel-2; уурхайн хил: Maus et al. 2022 (CC BY-SA 4.0). ","Copernicus Sentinel-2; mine borders: Maus et al. 2022 (CC BY-SA 4.0). ")+EOX(),run(){later(()=>train(1),500)},
 html:()=>`<div class="glass"><p class="k rise">${T("Сургалтын өгөгдөл","Training data")}</p><div class="num n2 rise" style="--i:1">${num(13099)}</div><p class="lead rise" style="--i:2;margin-top:.5em">${T("Говийн 54 уурхай ба эргэн тойрны цөлөөс авсан цэг","points from 54 Gobi mine sites and the desert around them")}</p><div class="io rise gap" style="--i:4"><b>${T("Зураг","Images")}</b><span>${T("Sentinel-2, 10 м","Sentinel-2, 10 m")}</span><b>Label</b><span>${T("2019 оны уурхайн хил","2019 mine borders")}</span><b>Feature</b><span>12 + AlphaEarth 64</span></div><div class="legend rise gap" style="--i:6"><span><i style="background:${HOT}"></i>${T("уурхай","mine")}</span><span><i style="background:#fff;box-shadow:0 0 0 1px var(--faint)"></i>${T("цөл","desert")}</span></div></div>`},
{id:"points",tt:1,src:()=>EOX()+T(". Цэг: ReLand",". Dots: ReLand"),run(){land.show(2019,.62);edge(1);const t0=performance.now()+700+lag;if(RM){paint(0);return}dots.forEach(c=>c.setAttribute("r",0));const seen=new Uint8Array(PTS.length);loop(n=>{const x=(n-t0)/3600*1500+560;op(O.scan,n>t0&&x<2150?1:0);O.scan.setAttribute("x",x-260);PTS.forEach((p,i)=>{if(!seen[i]&&p[0]<x&&n>t0){seen[i]=1;const m=mine(i,0);dot(i,m)}})})},
 html:()=>`<div class="glass"><p class="k rise">${T("Таван толгой, 2019","Tavan Tolgoi, 2019")}</p><h2 class="rise">${T("Уурхай мөн үү?","Is this a mine?")}</h2><p class="lead rise" style="--i:1;margin-top:.6em">${T("AI 10×10 м талбай бүрийг нягтална.","The AI examines every 10×10 m spot.")}</p><div class="io rise gap" style="--i:3"><b>Input</b><span>${T("Өнгө, индекс, гадаргын texture","Colour, indices, surface texture")}</span><b>Model</b><span>2 Random Forest</span><b>Output</b><span>p ≥ 0.5: ${T("уурхай","mine")}</span></div><div class="legend rise gap" style="--i:5"><span><i style="background:${HOT}"></i>${T("уурхай","mine")}</span><span><i style="background:#fff;box-shadow:0 0 0 1px var(--faint)"></i>${T("биш","not a mine")}</span></div></div>`},
{id:"years",over:1,shade:1,cam:()=>fit(OM,.8),src:()=>EOX()+T(". Цэг: ReLand",". Dots: ReLand"),run(){
  const P=[...stage.querySelectorAll(".yr")];let y=-1,auto=true;
  const set=i=>{y=i;P.forEach((e,j)=>{e.classList.toggle("on",j===i);if(j<=i)e.classList.add("seen")});tween(P[i].querySelector(".c"),i?count(i-1):0,count(i),1000)};
  P.forEach((e,i)=>e.onclick=()=>{auto=false;set(i)});
  if(RM){P.forEach(e=>e.classList.add("seen"));set(6);return}
  const nx=()=>later(()=>{if(auto&&y<6){set(y+1);nx()}},y<0?900:2100);nx()},
 html:()=>`<div class="seven">${YRS.map((yr,i)=>`<div class="yr" style="--i:${i}"><div class="im"><img src="${(window.TEX||{})[yr]||""}" alt=""><svg viewBox="0 0 1920 1080"><path d="${D.b01}"/>${PTS.map((p,k)=>mine(k,i)?`<circle cx="${p[0]}" cy="${p[1]}" r="7.6"${i&&!mine(k,i-1)?` class="nw" style="--k:${k%14}"`:""}/>`:"").join("")}</svg></div><div class="cap"><b>${yr}</b><p><span class="c">${count(i)}</span><span class="m">${T("цэгийг AI уурхай гэж ангилсан, нийт 450 цэгээс","of 450 points classified as mine")}</span></p></div></div>`).join("")}<h2>${T("Таван толгой","Tavan Tolgoi")}</h2></div>`},
{id:"pipeline",shade:1,cam:()=>fit(OM,.7),src:()=>"",run(){const g=()=>[...stage.querySelectorAll("[data-s]")];let k=0;const nx=()=>{g().forEach(e=>e.classList.toggle("on",k>5||+e.dataset.s<=k));if(k++<6)later(nx,1500)};later(nx,500)},
 html:()=>`<div class="wide"><h2 class="rise">${T("Нэг pixel-ээс км² хүртэл","From one pixel to km²")}</h2><p class="lead mut rise" style="--i:1;margin-top:.45em">${T("AI тооцоолж, хүн шийдвэр гаргана","The AI calculates, a person decides")}</p>${pipe()}</div>`},
{id:"demo",shade:1,cam:()=>fit(OM,.8),src:()=>short+T(", бодит аппын бичлэг, газрын зургийг бага зэрэг тодруулсан. Hand control: туршилтын гар. ",", filmed in the real app, map colours slightly sharpened. Hand control: test hand. ")+EOX(),run(){stage.querySelectorAll(".rail button").forEach((b,j)=>b.onclick=()=>film(j));film(0)},
 html:()=>`<div class="glowbg low"></div><div class="demo"><div class="scr rise"></div><div class="rail rise" style="--i:3">${FILMS().map(f=>`<button title="${f[2]}"><i></i><b>${f[1]}</b></button>`).join("")}</div></div>`},
{id:"ask",shade:1,cam:()=>fit(OM,.8),src:()=>short+T("/ask, аппын бодит хариулт. Хуулийн зөвлөгөө биш","/ask, real answers from the app. Not legal advice"),run(){later(()=>ask(0),900)},
 html:()=>`<div class="askx"><div class="chat"><div class="q"></div><div><div class="find"></div><div class="a gap"></div><div class="srcs gap"></div></div></div><div class="facts"><h2 class="rise" style="font-size:clamp(28px,3.1vw,60px)">${T("Хуулиас асуу","Ask the law")}</h2><p class="lead mut rise" style="--i:1">${T("Монголоор асууна. Хариулт бүр эх сурвалжтай.","Ask in Mongolian. Every answer names its source.")}</p><div class="rise" style="--i:3"><div class="num n3 acc">28<span class="u">/ 29</span></div><p class="mut" style="margin-top:.5em">${T("тест асуултад 3 удаа дараалан зөв хариулсан","test questions right in all three runs")}</p></div></div></div>`},
{id:"reports",shade:1,cam:()=>fit(OM,.8),src:()=>T("Тэлсэн гэдэг нь зөрчил гаргасан гэсэн үг биш. ","Growth does not mean a violation. ")+EOX(),run(){pages.n++;stage.querySelectorAll(".pg").forEach((e,j)=>e.onclick=()=>{if(j!==pgI)pages(j)});pages(0,1)},
 html:()=>`<div class="rep"><div><p class="k rise">${T("Хэвлэхэд бэлэн","Ready to print")}</p><h2 class="rise" id="rh" style="--i:1;font-size:clamp(28px,3.2vw,62px)"></h2><p class="lead mut rise gap" id="rp" style="--i:2"></p></div><div class="deckp rise" style="--i:2">${PAGES().map(p=>`<div class="pg"><img src="img/${p[0]}.webp" alt="${p[1]}"><i></i></div>`).join("")}</div></div>`},
{id:"growth",over:1,cam:()=>fit(OM,1.02,.44),src:()=>T("Урьдчилсан үр дүн, газар дээр шалгаагүй. ","Provisional, not confirmed on site. ")+EOX(),run(){op(W.base,1);areas("grow")},
 html:()=>`<div class="glass"><h2 class="rise">${T("4 бүс тэлсэн","Four areas grew")}</h2><p class="mut rise" style="--i:1;margin-top:.5em">${T("2019–2025 он, AI тооцоо","2019–2025, AI estimate")}</p><div class="gl gap">${growth.map((a,i)=>`<div class="rise" style="--i:${i*3+3}"><b>${nm(a.n)}</b>${a.chk?`<b class="acc glo">${T("Хэмжээг шалгана","Size to check")}</b>`:`<span class="num n3 acc glo">+${num(a.c,2)}<span class="u">${KM()}</span></span><small>90% CI: ${a.r[0].toFixed(2)}–${a.r[1].toFixed(2)}</small>`}</div>`).join("")}</div></div>`},
{id:"metrics",shade:1,cam:()=>fit(OM,.75),src:()=>T("Сургалтад ороогүй 23 бүс дээр, 5-fold CV. F1: LogReg 0.668, XGBoost 0.673, RF 0.675. Бусад 20 бүсэд «уурхай» хариултын 22% нь зөв. GenAI эхний тест 17/20, ижил асуултаар зассан","On 23 areas the model never saw, 5-fold CV. F1: LogReg 0.668, XGBoost 0.673, RF 0.675. In the other 20 areas 22% of mine answers are right. First GenAI run 17/20, fixed with the same questions"),
 html:()=>`<div class="wide"><h2 class="rise">${T("Хуурамч дохио 3 дахин цөөрсөн","Three times fewer false alarms")}</h2><div class="fields"><div class="rise" style="--i:1">${field(25)}<div class="num n3 gap">${num(25.3,1)}%</div><p class="mut" style="margin-top:.4em">${T("Энгийн босго","Simple threshold")}</p></div><div class="ok rise" style="--i:2">${field(8)}<div class="num n3 acc gap">${num(8.4,1)}%</div><p class="mut" style="margin-top:.4em">ReLand</p></div></div><div class="row3">${[[num(.687,3),T("F1. Энгийн босго 0.630","F1. Simple threshold 0.630")],[num(92)+"%",T("том 3 уурхайн цэгийг олсон. Бусад 20 бүсэд 51%","of points found at the 3 largest mines. 51% in the other 20 areas")],[num(28)+`<span class="u">/ 29</span>`,T("GenAI тестийн зөв хариулт","GenAI test answers right")]].map((r,i)=>`<div class="rise" style="--i:${i+4}"><div class="num n3">${r[0]}</div><p class="mut" style="margin-top:.5em">${r[1]}</p></div>`).join("")}</div></div>`},
{id:"lessons",shade:1,cam:()=>fit(OM,.7),src:()=>T("0.81 ба 0.57: загварын 2 дахь хувилбарын F1. 41% ба 65%: Таван толгойн 2019 оны уурхайн цэгийг олсон хувь","0.81 and 0.57: F1 of the second model version. 41% and 65%: share of 2019 mine points found at Tavan Tolgoi"),
 html:()=>`<div class="wide"><h2 class="rise">${T("Юу сурсан бэ?","What did we learn?")}</h2><div class="less">${[["0.81","0.57",T("Танил газрын оноо төөрөгдүүлдэг","Scores on familiar places mislead"),T("Загварыг хараагүй газар дээр нь шалгана.","Test the model where it has never been.")],["41%","65%",T("Шинэ загвараас шинэ өгөгдөл дээр","Better data beats a new model"),T("AlphaEarth нэмснээр Таван толгойг илүү сайн танина.","AlphaEarth helped the model recognise Tavan Tolgoi.")],["17","19<span class='u'>/ 20</span>",T("GenAI-г тестгүй ашиглахгүй","Never ship GenAI untested"),T("Тест алдааг илрүүлж, код тоог шалгадаг болсон.","Tests exposed the errors; code now checks the numbers.")]].map((r,i)=>`<div class="rise" style="--i:${i*2+2}"><div class="num n2" style="font-size:clamp(56px,7.4vw,146px)"><span class="from">${r[0]} →</span><span class="acc">${r[1]}</span></div><h3 class="gap">${r[2]}</h3><p class="mut" style="margin-top:.5em">${r[3]}</p></div>`).join("")}</div></div>`},
{id:"next",cam:()=>fit(MN,1.02),shade:1,src:()=>"",
 html:()=>`<div class="wide half">${[[T("Дараагийн алхам","What comes next"),[[T("Байцаагчдад туршуулна","Pilot with inspectors"),T("Санал авч, аппаа сайжруулна","Collect feedback and improve the app")],[T("4 бүсийг газар дээр нь шалгуулна","Check the 4 areas on site"),T("Хэмжилтээ баталгаажуулна","Confirm our measurements")],[T("Жижиг уурхайг сайн танина","Recognise small mines better"),T("Одоо 20 бүсэд цэгийн 51%-ийг олдог","Today it finds 51% of points in 20 areas")]]],[T("Хариуцлагатай AI","Responsible AI"),[[T("Буруутгахгүй","It does not accuse"),T("Тэлэлт бол шалгах шалтгаан, зөрчлийн нотолгоо биш","Growth is a reason to check, not proof of a violation")],[T("Мэдэхгүйгээ хэлнэ","It admits its limits"),T("Хэмжиж чадаагүй бүсийг хүн нүдээр шалгана","People check the areas it cannot measure")],[T("Хувийн мэдээлэл шаардахгүй","No personal data needed"),T("Нээлттэй хиймэл дагуулын зураг ашиглана","It works from open satellite images")]]]].map((c,j)=>`<div><h2 class="rise ${j?"":"acc"}" style="--i:${j*2};font-size:clamp(28px,3.4vw,66px)">${c[0]}</h2><div class="list">${c[1].map((r,i)=>`<div class="rise" style="--i:${j*2+i+1}"><h3>${r[0]}</h3><p class="mut">${r[1]}</p></div>`).join("")}</div></div>`).join("")}</div>`},
{id:"close",shade:1,cam:()=>fit(MN,1.05),src:()=>"",html:()=>`<div class="end"><div><h1 class="rise">${T(`ReLand-ийг<br><span class="acc">туршаад үзээрэй</span>`,`Try<br><span class="acc">ReLand</span>`)}</h1><p class="lead mut rise gap" style="--i:2">${T("Утсаараа уншуулаад, Өмнөговийн 23 бүсийг өөрөө нээж үзээрэй.","Scan with your phone and explore the 23 areas yourself.")}</p><a class="go rise" style="--i:3" href="${APP}" target="_blank" rel="noopener">${short}</a></div><div class="qr rise" style="--i:2">${qr()}</div></div>`}
];
const IDS=STEPS.map(s=>s.id);

/* ---------- navigation ---------- */
function reset(){run++;timers.forEach(clearTimeout);timers.clear();land.stop();op(W.base,0);areas(null);train(0);edge(0);noDots();op(O.grip,0);op(O.scan,0);tip.style.opacity=0;O.pings.innerHTML="";film.n++;stage.querySelectorAll("video").forEach(v=>v.pause());grab=false}
/* map -> mine picture and back are one flight; every other change is a fade */
function move(s,id,into,drift){dock=null;tt.classList.remove("drift");op(W.frame,0);
 if(!id){cancelAnimationFrame(raf);lag=0;tt.style.transition="";tt.style.opacity=s.tt?1:0;if(s.tt){tt.style.transform="";cam=landCam(s.id);view(cam);drift()}else if(s.cam)fly(s.cam());return}
 const [x,y,w,h]=spot(id);for(const [k,v] of Object.entries({x:x-w/2,y:y-h/2,width:w,height:h}))W.frame.setAttribute(k,v);
 dock=id;tt.style.transition="none";view(cam);
 fly(into?landCam(id):s.cam(),()=>{dock=null;op(W.frame,0);tt.style.transform="";tt.style.opacity=into?1:0;if(into)drift();tt.getBoundingClientRect();tt.style.transition=""});
 if(into)[...stage.children].forEach(e=>e.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],{duration:lag}))}
function go(n,same){n=Math.max(0,Math.min(STEPS.length-1,n));if(n===cur&&!same)return;const s=STEPS[n],was=cur;
 document.querySelectorAll(".sat.go").forEach(e=>e.remove());
 if(was===0&&n===1&&!RM){const h=document.createElement("h1");h.className="sat go";h.textContent="ReLand";document.body.appendChild(h);setTimeout(()=>h.remove(),1300)}
 cur=n;reset();document.body.className=s.hot?"hotc":s.tt||s.over?"over":"";document.body.dataset.s=s.id;const step=was>=0&&Math.abs(n-was)===1,old=STEPS[was],open=q=>q&&!q.tt&&!q.shade&&q.cam,into=!RM&&step&&s.tt&&open(old),out=!RM&&step&&open(s)&&old.tt,drift=()=>tt.classList.toggle("drift",!!s.tt&&!s.drag&&!s.nodrift);move(s,into?s.id:out?old.id:null,!!into,drift);tt.style.pointerEvents=s.tt?"auto":"none";tt.style.cursor=s.drag?"ew-resize":"";shade.style.opacity=s.shade||0;
 stage.innerHTML=s.html();if(s.run)s.run();
 stage.querySelectorAll("[data-n]").forEach(e=>later(()=>tween(e,0,+e.dataset.n,2000,+e.dataset.d),350));
 $id("src").textContent=s.src?s.src():"";$id("pg").textContent=`${n+1} / ${STEPS.length}`;$id("bar").style.width=(n+1)/STEPS.length*100+"%";$id("lang").textContent=lang==="mn"?"EN":"MN";
 if(location.hash!=="#"+s.id)history.replaceState(null,"","#"+s.id)}
const next=()=>go(cur+1),prev=()=>go(cur-1),setLang=()=>{lang=lang==="mn"?"en":"mn";root.lang=lang;mem("reland-deck-lang",lang);go(cur,true)},flip=()=>{setTheme(theme==="dark"?"light":"dark");if(cur>=0&&STEPS[cur].id==="demo")film(filmI)};
root.lang=lang;$id("next").onclick=next;$id("prev").onclick=prev;$id("theme").onclick=flip;$id("lang").onclick=setLang;
addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=e.key.toLowerCase(),on=e.target.closest&&e.target.closest("button,a");
 if((k===" "||k==="enter")&&on)return;if(["arrowright","pagedown"," ","enter"].includes(k)){e.preventDefault();next()}else if(["arrowleft","pageup","backspace"].includes(k)){e.preventDefault();prev()}
 else if(k==="home")go(0);else if(k==="end")go(STEPS.length-1);else if(k==="t"||k==="е")flip();else if(k==="e"||k==="у")setLang();
 else if(k==="f"||k==="ф"){try{document.fullscreenElement?document.exitFullscreen():root.requestFullscreen().catch(()=>{})}catch(_){}}});
let tx=null;addEventListener("touchstart",e=>tx=e.touches[0].clientX,{passive:true});addEventListener("touchend",e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(d)>60&&!STEPS[cur].drag)(d<0?next:prev)()});
addEventListener("resize",()=>{place();cancelAnimationFrame(raf);if(cur>=0){const s=STEPS[cur];if(dock){dock=null;op(W.frame,0);tt.style.transform="";tt.style.opacity=s.tt?1:0}if(s.tt)cam=landCam(s.id);else if(s.cam)cam=s.cam()}view(cam);if(cur>=0&&IDS[cur]==="reports")pages(pgI,1)});
addEventListener("hashchange",()=>{const i=IDS.indexOf(location.hash.slice(1));if(i>=0)go(i)});

/* ---------- start ---------- */
const pics=["mn.webp","om.webp","hd-ot.webp","hd-ns.webp","ph-light.webp","ph-dark.webp","sheet.webp","rep1.webp","rep2.webp","rep3.webp"].map(f=>"img/"+f);let got=0;const L=$id("load");
const start=()=>{if(cur>=0)return;L.style.opacity=0;setTimeout(()=>L.remove(),900);view(cam);const i=IDS.indexOf(location.hash.slice(1));go(i>=0?i:0)};
/* Show the cover as soon as its map and the fonts are ready; everything else keeps loading behind it. */
const pic=s=>new Promise(r=>{const m=new Image();m.onload=m.onerror=()=>{got++;L.textContent=Math.round(got/pics.length*100)+"%";r()};m.src=s});
const loads=pics.map(pic);
Promise.all([loads[0],document.fonts?document.fonts.ready:0]).then(start);
setTimeout(start,15000);
/* The satellite years (tex.js) come last, so they never hold up the first slide. */
const texJs=document.createElement("script");texJs.src="tex.js";texJs.async=true;
texJs.onload=()=>land.load(window.TEX).then(()=>{if(cur>=0&&["change","points","years"].includes(IDS[cur]))go(cur,true)});
document.body.appendChild(texJs);
}
