{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* projects */
const PROJ=[
 ["p3","April 2024","MPP capstone, McMaster University","Protecting Academic AI Research Capacity","Canada’s AI governance frameworks rely on academic and civil society researchers to audit AI systems, yet these researchers lack the compute, data, models, and funding that industry commands. Many have turned to public-private partnerships, which favour private companies who can revoke access any time they object to the findings. This paper weighs interventions across the AI tech stack and recommends a strategic research focus, international model-transparency standards, and a larger, more diverse supply of AI talent.",[["Read the paper (PDF) ↗","capstone.pdf"]],"Summary of policy alternatives, from the paper."]
];
document.getElementById("plist").innerHTML=PROJ.map(([k,w,s,t,d,l,c])=>`<div class="row" style="padding-top:30px"><article class="main proj"><div class="st"><b>${esc(w)}</b> · ${esc(s)}</div><h3><a class="pt" href="${l[0][1]}" data-pop="${k}">${esc(t)}</a></h3><p>${esc(d)}</p><div class="lk">${l.map(([a,h])=>`<a href="${h}">${esc(a)}</a>`).join("")}</div></article><aside class="side" aria-label="Figure"><figure class="pop" id="pop-${k}" style="top:20px"><img src="alternatives.png" alt="Table summarising the policy alternatives for compute, data, models and supporting academics, rated on efficiency, cost, political acceptability and equity" style="display:block;width:240px;height:auto;background:#fff;border:1px solid var(--rule)"><figcaption class="cap">${esc(c)}</figcaption></figure></aside></div>`).join("");

/* pop-outs: shown only while hovered or focused; a tap toggles on touch screens */
const narrowQ=matchMedia("(max-width:1100px)");
const place=(p,a)=>{if(p.dataset.top===undefined)p.dataset.top=p.style.top;
  if(!narrowQ.matches){p.style.top=p.dataset.top;p.style.left="";return}
  const op=(p.offsetParent||document.body).getBoundingClientRect(),r=a.getBoundingClientRect(),w=p.offsetWidth;
  const vx=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2));
  p.style.top=(r.bottom-op.top+8)+"px";p.style.left=(vx-op.left)+"px"};
const setPop=(k,on,a)=>{const p=document.getElementById("pop-"+k);if(!p)return;p.classList.toggle("on",on);
  if(on)place(p,a||document.querySelector(`[data-pop="${k}"]`));
  document.querySelectorAll(`[data-pop="${k}"]`).forEach(x=>x.classList.toggle("on",on))};
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-pop],.pop"))return;document.querySelectorAll(".pop.on").forEach(p=>setPop(p.id.slice(4),false))});
const top=document.getElementById("top");
const onScroll=()=>top.classList.toggle("scrolled",scrollY>8);addEventListener("scroll",onScroll,{passive:true});onScroll();
if("IntersectionObserver" in window){
  const fo=new IntersectionObserver(es=>top.classList.toggle("away",es[0].isIntersecting),{rootMargin:"0px 0px -40px 0px"});fo.observe(document.getElementById("foot"))}
const crow=document.getElementById("contact");
const ping=()=>{crow.classList.remove("ping");void crow.offsetWidth;crow.classList.add("ping");setTimeout(()=>crow.classList.remove("ping"),2400)};
document.querySelectorAll('a[href="#contact"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const RMq=matchMedia("(prefers-reduced-motion: reduce)").matches;
  crow.scrollIntoView({block:"center",behavior:RMq?"auto":"smooth"});let done=false;const go=()=>{if(done)return;done=true;ping()};
  if("onscrollend" in window)addEventListener("scrollend",go,{once:true});setTimeout(go,RMq?0:700)}));
if(location.hash==="#contact")setTimeout(ping,300);
document.querySelectorAll('a[href="#top"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});if(location.hash)history.replaceState(null,"",location.pathname+location.search)}));
document.querySelectorAll("[data-pop]").forEach(a=>{const k=a.dataset.pop;
  a.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")setPop(k,true,a)});
  a.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")setPop(k,false)});
  a.addEventListener("focus",()=>{if(a.matches(":focus-visible"))setPop(k,true,a)});
  a.addEventListener("blur",()=>setPop(k,false));
  a.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse"&&!(a.tagName==="A"&&a.getAttribute("href")!=="#")){const p=document.getElementById("pop-"+k);setPop(k,!p.classList.contains("on"),a)}})});
document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener("click",e=>e.preventDefault()));

/* the map: interests, after "What persists, persists". Topics stay hidden until their field is clicked */
const TREE=[
 ["Technology",["Cybernetics","Analog computing","Natural language processing","Multi-agent communication"]],
 ["Language",["Semiotics","Cultural evolution","Ordinary language","Metaphor"]],
 ["Governance",["Power concentration","Digital society","Institutional capture","International cooperation"]],
 ["Foundations",["Analytic philosophy","Constructivism","Finitism","Formal logic"]],
 ["Food",[]]
];
const nodes=[],edges=[],byId={};
const addN=(id,k,n)=>{const o={id,k,n,x:0,y:0,vx:0,vy:0};nodes.push(o);byId[id]=o;return o};
const addE=(a,b,t)=>edges.push({a,b,t,mx:0,my:0,mvx:0,mvy:0});
const core=addN("me","core","Tinson");
TREE.forEach(([b,ls],i)=>{const B=addN("b"+i,"branch",b);B.i=i;B.kids=[];addE(core,B,"b");ls.forEach((l,j)=>{const L=addN("b"+i+"l"+j,"leaf",l);L.p=B;L.j=j;L.n2=ls.length;B.kids.push(L);addE(B,L,"l")})});
const nb={};nodes.forEach(o=>nb[o.id]=[]);edges.forEach((e,i)=>{nb[e.a.id].push(i);nb[e.b.id].push(i)});
const open=new Set();
const vis=o=>o.k!=="leaf"||open.has(o.p.id);

/* free float: no home positions. Nodes are held only by their threads (springs) and push apart;
   once the layout is placed the threads soften and damping drops, so a tug or throw glides and settles where it lands */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;let DAMP=RM?.7:.86,K=.02,REP=4200,COL=.06,LB=1,LL=1,SPD=40,LREP=1.2,LR=44,WEDGE=.06,WM=.06;
let seed=11,drag=null,B=null;const rnd=()=>(seed=seed*16807%2147483647)/2147483647-.5;
const hw=o=>o.mw?o.mw/2:o.n.length*(o.k==="leaf"?3.7:4.2);
const step=()=>{
  const V=nodes.filter(vis);
  for(let i=0;i<V.length;i++){const a=V[i];for(let j=i+1;j<V.length;j++){const b=V[j];let dx=a.x-b.x,dy=a.y-b.y;const d2=dx*dx+dy*dy+.01;if(d2>160000)continue;const d=Math.sqrt(d2),f=REP/d2;dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f}}
  /* labels are wide and short: where two would overlap, ease them apart, mostly up and down */
  for(let i=0;i<V.length;i++){const a=V[i];for(let j=i+1;j<V.length;j++){const b=V[j];const ox=hw(a)+hw(b)+10-Math.abs(a.x-b.x),oy=30-Math.abs(a.y-b.y);if(ox<=0||oy<=0)continue;const sy=Math.sign(a.y-b.y)||1,sx=Math.sign(a.x-b.x)||1,f=Math.min(oy,ox)*COL;a.vy+=sy*f;b.vy-=sy*f;a.vx+=sx*f*.3;b.vx-=sx*f*.3}}
  /* threads push nodes aside: a node within LR of a thread (other than its own ends) is pushed off it, and the thread's ends give way */
  if(LREP>0)for(const e of edges){if(!vis(e.a)||!vis(e.b))continue;const ax=e.a.x,ay=e.a.y,ex=e.b.x-ax,ey=e.b.y-ay,l2=ex*ex+ey*ey;if(l2<1)continue;
    for(const o of V){if(o===e.a||o===e.b)continue;const t=Math.max(0,Math.min(1,((o.x-ax)*ex+(o.y-ay)*ey)/l2));let dx=o.x-(ax+t*ex),dy=o.y-(ay+t*ey);const d=Math.hypot(dx,dy);if(d>=LR)continue;
      if(d<.01){dx=-ey;dy=ex;const n=Math.hypot(dx,dy);dx/=n;dy/=n}else{dx/=d;dy/=d}const f=LREP*(LR-d)/LR;
      o.vx+=dx*f;o.vy+=dy*f;e.a.vx-=dx*f*(1-t)*.5;e.a.vy-=dy*f*(1-t)*.5;e.b.vx-=dx*f*t*.5;e.b.vy-=dy*f*t*.5}}
  /* no crossings: each field owns a slice of the circle around the centre, split halfway to its neighbouring fields
     (at most just under a half-circle, so the slice is convex). A topic kept inside its field's slice means no two threads can cross */
  if(WEDGE>0&&NB.length>1){const TAU=2*Math.PI,pos=x=>((x%TAU)+TAU)%TAU,wrap=x=>x-TAU*Math.round(x/TAU);
    const S=NB.map(b=>({b,t:Math.atan2(b.y-core.y,b.x-core.x)})).sort((p,q)=>p.t-q.t),n=S.length;
    S.forEach((p,i)=>{const nx=S[(i+1)%n],pv=S[(i-1+n)%n];p.hi=Math.max(.05,Math.min(pos(nx.t-p.t)/2-WM,1.5));p.lo=Math.max(.05,Math.min(pos(p.t-pv.t)/2-WM,1.5))});
    for(const p of S){if(!open.has(p.b.id))continue;for(const l of p.b.kids){if(l===drag)continue;const rx=l.x-core.x,ry=l.y-core.y,r=Math.hypot(rx,ry)||1,ph=Math.atan2(ry,rx),d=wrap(ph-p.t);
      const v=d>p.hi?p.hi-d:d<-p.lo?-p.lo-d:0;if(!v)continue;const f=WEDGE*v*r;l.vx+=-ry/r*f;l.vy+=rx/r*f}}}
  for(const e of edges){if(!vis(e.a)||!vis(e.b))continue;const L=(e.L||(e.t==="b"?220:115))*(e.t==="b"?LB:LL),k=K;let dx=e.b.x-e.a.x,dy=e.b.y-e.a.y;const d=Math.hypot(dx,dy)||1,f=(d-L)*k;dx/=d;dy/=d;e.a.vx+=dx*f;e.a.vy+=dy*f;e.b.vx-=dx*f;e.b.vy-=dy*f}
  let en=0;
  for(const o of V){if(o===drag||o.fixed){o.vx=o.vy=0;continue}o.vx*=DAMP;o.vy*=DAMP;const sp=Math.hypot(o.vx,o.vy);if(sp>SPD){o.vx*=SPD/sp;o.vy*=SPD/sp}o.x+=o.vx;o.y+=o.vy;
    if(B){const hw=o.n.length*4.4+16;o.x=Math.max(B.x0+hw,Math.min(B.x1-hw,o.x));o.y=Math.max(B.y0+20,Math.min(B.y1-36,o.y))}
    en+=o.vx*o.vx+o.vy*o.vy}
  for(const e of edges){const tx=(e.a.x+e.b.x)/2,ty=(e.a.y+e.b.y)/2;e.mvx=(e.mvx+(tx-e.mx)*.07)*(RM?.6:.84);e.mvy=(e.mvy+(ty-e.my)*.07)*(RM?.6:.84);e.mx+=e.mvx;e.my+=e.mvy;en+=e.mvx*e.mvx+e.mvy*e.mvy}
  return en};
const still=()=>{nodes.forEach(o=>{o.vx=o.vy=0});edges.forEach(e=>{e.mx=(e.a.x+e.b.x)/2;e.my=(e.a.y+e.b.y)/2;e.mvx=e.mvy=0})};
/* fields sit evenly round Me; each field's topics are placed once, with everything else held still */
core.x=core.y=core.hx=core.hy=0;
const NB=nodes.filter(o=>o.k==="branch");
NB.forEach((o,i)=>{const a=-Math.PI/2+i*2*Math.PI/NB.length;o.x=o.hx=Math.cos(a)*380;o.y=o.hy=Math.sin(a)*210});
edges.forEach(e=>{if(e.t==="b")e.L=Math.hypot(e.b.hx-e.a.hx,e.b.hy-e.a.hy)});
nodes.forEach(o=>o.fixed=o.k!=="leaf");
NB.forEach(br=>{if(!br.kids.length)return;const a0=Math.atan2(br.y,br.x);
  br.kids.forEach((l,j)=>{const a=a0+(j-(br.kids.length-1)/2)*.85;l.x=br.x+Math.cos(a)*125;l.y=br.y+Math.sin(a)*100;l.vx=l.vy=0});
  open.add(br.id);for(let i=0;i<400;i++)step();open.delete(br.id);
  br.kids.forEach(l=>{l.ox=l.x-br.x;l.oy=l.y-br.y})});
edges.forEach(e=>{if(e.t==="l")e.L=Math.hypot(e.b.ox,e.b.oy)});
nodes.forEach(o=>o.fixed=false);still();
/* settled feel (tuned): soft threads, quick settle, shorter threads; then let everything, topics included, settle once under these settings */
K=.01;DAMP=.5;REP=3000;COL=.04;LB=.6;LL=.6;SPD=50;
{const opn=NB.filter(b=>b.kids.length);opn.forEach(b=>{b.kids.forEach(l=>{l.x=b.x+l.ox;l.y=b.y+l.oy});open.add(b.id)});
 for(let i=0;i<600;i++)step();
 opn.forEach(b=>{b.kids.forEach(l=>{l.ox=l.x-b.x;l.oy=l.y-b.y});open.delete(b.id)});still()}
B={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};
nodes.forEach(o=>{const x=o.k==="leaf"?o.p.x+o.ox:o.x,y=o.k==="leaf"?o.p.y+o.oy:o.y,hw=o.n.length*4.4+20;B.x0=Math.min(B.x0,x-hw);B.x1=Math.max(B.x1,x+hw);B.y0=Math.min(B.y0,y-30);B.y1=Math.max(B.y1,y+46)});
nodes.forEach((o,i)=>o.ph=i*1.7);

const svg=document.getElementById("g"),gE=document.getElementById("edges"),gN=document.getElementById("nodes");
svg.setAttribute("viewBox",`${B.x0.toFixed(0)} ${B.y0.toFixed(0)} ${(B.x1-B.x0).toFixed(0)} ${(B.y1-B.y0).toFixed(0)}`);
svg.setAttribute("preserveAspectRatio","xMidYMid meet");

const star=r=>{let p="";for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?r*.62:r;p+=(i?"L":"M")+(q*Math.cos(a)).toFixed(1)+" "+(q*Math.sin(a)).toFixed(1)}return p+"Z"};
const hex=r=>{let p="";for(let i=0;i<6;i++){const a=i*Math.PI/3;p+=(i?"L":"M")+(r*Math.cos(a)).toFixed(1)+" "+(r*Math.sin(a)).toFixed(1)}return p+"Z"};
const shape=o=>o.k==="core"?`<path class="sh" d="${star(17)}"/>`:o.k==="branch"?`<circle class="sh" r="${o.kids.length?11:8}"/>`:`<rect class="sh" x="-6" y="-6" width="12" height="12"/>`;
gE.innerHTML=edges.map((e,i)=>`<path class="e t-${e.t}" id="e${i}"/>`).join("");
nodes.forEach(o=>o.ly=o.k==="core"?38:o.k==="branch"?32:25);
gN.innerHTML=nodes.map(o=>{const has=o.k==="branch"&&o.kids.length;
  return `<g class="n k-${o.k}${has?" has":""}" data-id="${o.id}"${o.k==="core"?' data-pop="portrait"':""} tabindex="0" role="button" aria-label="${esc(o.k==="core"?"Tinson: highlight fields":o.n+(has?": show topics":""))}"${has?' aria-expanded="false"':""}><g class="rot">${shape(o)}</g><text class="lb" y="${o.ly}">${esc(o.n)}</text><line class="ul" y1="${o.ly+4}" y2="${o.ly+4}"/></g>`}).join("");
const eP=edges.map((e,i)=>document.getElementById("e"+i));
const nG=nodes.map(o=>{const g=gN.querySelector(`[data-id="${o.id}"]`);return[g,g.querySelector(".rot"),g.querySelector(".mk"),g.querySelector(".lb"),g.querySelector(".ul")]});
let FA=RM?0:2,FS=1;let T=0;
const fx=o=>FA*Math.sin(T*.0006*FS+o.ph),fy=o=>FA*Math.cos(T*.00047*FS+o.ph*1.3);
const render=()=>{
  edges.forEach((e,i)=>{const h=!vis(e.a)||!vis(e.b);eP[i].classList.toggle("hid",h);if(h)return;const ax=e.a.x+fx(e.a),ay=e.a.y+fy(e.a),bx=e.b.x+fx(e.b),by=e.b.y+fy(e.b);const cx=2*e.mx-(e.a.x+e.b.x)/2+(fx(e.a)+fx(e.b))/2,cy=2*e.my-(e.a.y+e.b.y)/2+(fy(e.a)+fy(e.b))/2;eP[i].setAttribute("d",`M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`)});
  nodes.forEach((o,i)=>{nG[i][0].classList.toggle("hid",!vis(o));if(!o.mw&&vis(o)){const w=nG[i][3].getComputedTextLength();if(w){o.mw=w;nG[i][4].setAttribute("x1",(-w/2).toFixed(1));nG[i][4].setAttribute("x2",(w/2).toFixed(1))}}const r=Math.max(-12,Math.min(12,o.vx*1.5));nG[i][0].setAttribute("transform",`translate(${(o.x+fx(o)).toFixed(1)} ${(o.y+fy(o)).toFixed(1)})`);nG[i][1].setAttribute("transform",`rotate(${r.toFixed(1)})`)})};
let running=false;
const loop=()=>{const en=step();render();if(en<.004*nodes.length&&!drag){running=false;return}requestAnimationFrame(loop)};
const kick=()=>{if(!running){running=true;requestAnimationFrame(loop)}};

const setOpen=(br,on)=>{if(!br.kids.length||open.has(br.id)===on)return;
  if(on){br.kids.forEach(l=>{l.x=br.x+l.ox;l.y=br.y+l.oy;l.vx=l.vy=0});
    edges.forEach(e=>{if(e.a===br&&e.b.k==="leaf"){e.mx=(e.a.x+e.b.x)/2;e.my=(e.a.y+e.b.y)/2;e.mvx=e.mvy=0}});open.add(br.id)}
  else{br.kids.forEach(l=>{l.ox=l.x-br.x;l.oy=l.y-br.y});open.delete(br.id)}
  const i=nodes.indexOf(br);nG[i][0].setAttribute("aria-expanded",on);nG[i][0].setAttribute("aria-label",br.n+(on?": hide topics":": show topics"));
};
let selId=null;
const select=id=>{selId=id;const on=new Set(),eon=new Set();
  if(id){on.add(id);nb[id].forEach(i=>{const e=edges[i];if(!vis(e.a)||!vis(e.b))return;eon.add(i);on.add(e.a.id);on.add(e.b.id)})}
  svg.classList.toggle("focus",!!id);
  nodes.forEach((o,i)=>{nG[i][0].classList.toggle("on",on.has(o.id));nG[i][0].classList.toggle("sel",o.id===id)});
  edges.forEach((e,i)=>eP[i].classList.toggle("on",eon.has(i)))};
const pinned=new Set();let hoverB=null,hoverT=null;
const sync=()=>{nodes.forEach((o,i)=>{if(o.k!=="branch")return;if(o.kids.length)setOpen(o,pinned.has(o.id)||hoverB===o);nG[i][0].classList.toggle("hov",hoverB===o);nG[i][0].classList.toggle("open",pinned.has(o.id))});
  nodes.forEach((o,i)=>{if(o.k!=="leaf")return;const g=!pinned.has(o.p.id);nG[i][0].classList.toggle("ghost",g)});
  edges.forEach((e,i)=>{if(e.t==="l")eP[i].classList.toggle("ghost",!pinned.has(e.a.id))});
  render()};
const groupOf=o=>o.k==="branch"?o:o.k==="leaf"?o.p:null;
gN.addEventListener("pointerover",ev=>{if(ev.pointerType!=="mouse")return;const g=ev.target.closest(".n");if(!g)return;if(g.dataset.id==="me")setPop("portrait",true,g);const b=groupOf(byId[g.dataset.id]);clearTimeout(hoverT);if(b&&hoverB!==b){hoverB=b;sync()}});
gN.addEventListener("pointerout",ev=>{if(ev.pointerType!=="mouse")return;const to=ev.relatedTarget&&ev.relatedTarget.closest?ev.relatedTarget.closest(".n"):null;
  const from=ev.target.closest(".n");if(from&&from.dataset.id==="me"&&to!==from)setPop("portrait",false);if(to&&hoverB&&groupOf(byId[to.dataset.id])===hoverB)return;if(drag)return;hoverB=null;sync()});
const coreEl=nG[nodes.indexOf(core)][0];
coreEl.addEventListener("focus",()=>{if(coreEl.matches(":focus-visible"))setPop("portrait",true,coreEl)});
coreEl.addEventListener("blur",()=>setPop("portrait",false));
/* clicking highlights without moving anything. A closed field opens; an open field closes only if it is already the highlighted node */
const activate=o=>{
  let moved=false;
  if(o.k==="branch"&&o.kids.length){if(!pinned.has(o.id)){moved=!open.has(o.id);pinned.add(o.id)}else if(selId===o.id){pinned.delete(o.id);if(hoverB===o)hoverB=null;moved=true}sync()}
  render();select(o.k==="core"&&selId==="me"?null:o.id);if(moved)kick()};
const toW=(cx,cy)=>{const m=svg.getScreenCTM();if(!m)return[0,0];const p=new DOMPoint(cx,cy).matrixTransform(m.inverse());return[p.x,p.y]};
let P=null;
svg.addEventListener("pointerdown",ev=>{const g=ev.target.closest(".n");if(!g){select(null);return}const o=byId[g.dataset.id];const[wx,wy]=toW(ev.clientX,ev.clientY);
  P={x:ev.clientX,y:ev.clientY,moved:false,node:o,ox:o.x-wx,oy:o.y-wy};try{svg.setPointerCapture(ev.pointerId)}catch(_){}});
svg.addEventListener("pointermove",ev=>{if(!P)return;if(Math.hypot(ev.clientX-P.x,ev.clientY-P.y)>4)P.moved=true;if(!P.moved)return;
  drag=P.node;const[wx,wy]=toW(ev.clientX,ev.clientY);const nx=wx+P.ox,ny=wy+P.oy;drag.vx=nx-drag.x;drag.vy=ny-drag.y;drag.x=nx;drag.y=ny;kick()});
const up=ev=>{if(!P)return;if(!P.moved){if(P.node.k==="core"&&ev.pointerType!=="mouse"){const p=document.getElementById("pop-portrait");setPop("portrait",!p.classList.contains("on"),nG[nodes.indexOf(core)][0])}activate(P.node)}
  if(drag){drag=null;kick();
    /* a drag can end away from the field it started on: close that field's hover preview right away */
    const el=ev&&ev.pointerType==="mouse"?document.elementFromPoint(ev.clientX,ev.clientY):null,g=el&&el.closest?el.closest(".n"):null;
    if(hoverB&&(!g||groupOf(byId[g.dataset.id])!==hoverB)){hoverB=null;sync()}}
  P=null};
svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
addEventListener("keydown",ev=>{if(ev.key==="Escape")select(null)});
gN.addEventListener("keydown",ev=>{const g=ev.target.closest(".n");if(g&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();activate(byId[g.dataset.id])}});

render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{nodes.forEach(o=>o.mw=0);render()});
const fig=document.querySelector(".fig");if(fig.scrollWidth>fig.clientWidth)fig.scrollLeft=(fig.scrollWidth-fig.clientWidth)/2;
let onScreen=true;
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{onScreen=es[0].isIntersecting});io.observe(svg)}
const drift=t=>{T=t;if(onScreen&&!running&&FA)render();requestAnimationFrame(drift)};
requestAnimationFrame(drift);
}