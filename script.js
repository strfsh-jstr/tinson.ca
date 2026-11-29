{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* projects */
const PROJ=[
 ["p3","April 2024","MPP capstone, McMaster University","Protecting Academic AI Research Capacity","Canada’s AI governance frameworks rely on academic and civil society researchers to audit AI systems, yet these researchers lack the compute, data, models, and funding that industry commands. Many have turned to public-private partnerships, which favour private companies who can revoke access any time they object to the findings. This paper weighs interventions across the AI tech stack and recommends a strategic research focus, international model-transparency standards, and a larger, more diverse supply of AI talent.",[["Read the paper (PDF) ↗","media/capstone.pdf"]],"Summary of policy alternatives, from the paper."]
];
document.getElementById("plist").innerHTML=PROJ.map(([k,w,s,t,d,l,c])=>`<div class="row" style="padding-top:30px"><article class="main proj"><div class="st"><b>${esc(w)}</b> · ${esc(s)}</div><h3><a class="pt" href="${l[0][1]}" data-pop="${k}">${esc(t)}</a></h3><p>${esc(d)}</p><div class="lk">${l.map(([a,h])=>`<a href="${h}">${esc(a)}</a>`).join("")}</div></article><aside class="side" aria-label="Figure"><figure class="pop" id="pop-${k}" style="top:20px"><img src="media/alternatives.png" alt="Table summarising the policy alternatives for compute, data, models and supporting academics, rated on efficiency, cost, political acceptability and equity" style="display:block;width:240px;height:auto;background:#fff;border:1px solid var(--rule)"><figcaption class="cap">${esc(c)}</figcaption></figure></aside></div>`).join("");

/* link previews: a saved screenshot of each external page (media/previews/, captured once; re-capture when a site changes),
   shown as a pop-out on every link to that address. On touch screens the link just opens. Social profiles have no preview */
const PREV={
 "https://publicpolicy.mcmaster.ca/digital/":["mppds","McMaster Public Policy · Digital Society"],
 "https://artsci.mcmaster.ca/":["artsci","McMaster Arts & Science"],
 "https://aished.org/":["aished","AI Safety Hub Edinburgh"],
 "https://www.mcmasterai.ca/":["mcmasterai","McMaster AI Society"],
 "https://sassweb2020.wixsite.com/temp":["sass","Society of Arts & Science Students"],
  "media/capstone.pdf": ["paper","Protecting Academic AI Research Capacity"]};
document.querySelectorAll("a[href]").forEach(a=>{const v=PREV[a.getAttribute("href")];if(!v||a.dataset.pop)return;const k="lk-"+v[0];a.dataset.pop=k;
  if(document.getElementById("pop-"+k))return;const f=document.createElement("figure");f.className="pop";f.id="pop-"+k;
  f.innerHTML=`<img src="media/previews/${v[0]}.jpg" width="240" alt="Preview of ${esc(v[1])}" style="display:block;width:240px;height:auto;border:1px solid var(--rule)"><figcaption class="cap">${esc(v[1])}</figcaption>`;
  document.body.appendChild(f)});

/* Edinburgh clock: the time there (with ticking seconds, so it reads as live), its zone (GMT or BST), the day,
   and how far ahead or behind the visitor it is. Updates while open */
{const box=document.getElementById("pop-time");if(box){const TZ="Europe/London",q=c=>box.querySelector(c);
  const wall=(d,tz)=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(d).map(x=>[x.type,x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)};
  const tick=()=>{const d=new Date();
    {const p=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:TZ,hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(d).map(x=>[x.type,x.value]));
     q(".clk-h").textContent=p.hour;q(".clk-m").textContent=p.minute;
     q(".clk-s").textContent=":"+String(new Date(d.getTime()).getUTCSeconds()).padStart(2,"0")}
    q(".clk-z").textContent=(new Intl.DateTimeFormat("en-GB",{timeZone:TZ,timeZoneName:"short"}).formatToParts(d).find(x=>x.type==="timeZoneName")||{}).value||"";
    q(".clk-d").textContent=new Intl.DateTimeFormat("en-GB",{timeZone:TZ,weekday:"long",day:"numeric",month:"long"}).format(d)+", in Edinburgh";
    const h=Math.round((wall(d,TZ)-wall(d,Intl.DateTimeFormat().resolvedOptions().timeZone))/18e5)/2,a=Math.abs(h),u=a===1?"hour":"hours";
    q(".clk-rel").textContent=h===0?"Same time as you":a+" "+u+(h>0?" ahead of you":" behind you")};
  tick();setInterval(()=>{if(box.classList.contains("on"))tick()},1000)}}

/* pop-outs: shown only while hovered or focused; a tap toggles on touch screens */
const narrowQ=matchMedia("(max-width:1100px)");
/* where a pop-out opens depends on what opened it:
   - from the reading column (wide screens): into the nearer margin, left or right of the column, level with the link
   - from the map, or on narrow screens: as a card just under the thing that opened it
   - anything else (the header name): where its CSS puts it */
const place=(p,a)=>{placeAt(p,a);
  /* never past the footer: a pop-out that would run into the footer goes above its link if it was under it, otherwise lifts to end just above the footer */
  const ft=document.getElementById("foot").getBoundingClientRect().top,pr=p.getBoundingClientRect(),over=pr.bottom-(ft-12);if(over<=0)return;
  const top=parseFloat(getComputedStyle(p).top);
  if(p.classList.contains("below")){const r=a.getBoundingClientRect();p.style.top=(top-(pr.top-(r.top-8-pr.height)))+"px"}
  else p.style.top=(top-over)+"px"};
const placeAt=(p,a)=>{if(p.dataset.top===undefined)p.dataset.top=p.style.top;p.classList.remove("below","lside");
  const op=(p.offsetParent||document.body).getBoundingClientRect(),r=a.getBoundingClientRect();
  const under=()=>{p.classList.add("below");const w=p.offsetWidth,vx=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2));
    p.style.top=(r.bottom-op.top+8)+"px";p.style.left=(vx-op.left)+"px"};
  if(narrowQ.matches||a.closest("#g"))return under();
  const col=a.closest(".main");
  if(col){const m=col.getBoundingClientRect(),w=p.offsetWidth,toLeft=r.left+r.width/2<m.left+m.width/2,x=toLeft?m.left-48-w:m.right+48;
    if(x<12||x+w>innerWidth-12)return under();
    p.classList.toggle("lside",toLeft);p.style.top=(r.top-op.top)+"px";p.style.left=(x-op.left)+"px";return}
  p.style.top=p.dataset.top;p.style.left=""};
const setPop=(k,on,a)=>{const p=document.getElementById("pop-"+k);if(!p)return;p.classList.toggle("on",on);
  if(on)place(p,a||document.querySelector(`[data-pop="${k}"]`));
  document.querySelectorAll(`[data-pop="${k}"]:not(.n)`).forEach(x=>x.classList.toggle("on",on))};
document.addEventListener("pointerdown",e=>{if(e.target.closest("[data-pop],.pop"))return;document.querySelectorAll(".pop.on").forEach(p=>setPop(p.id.slice(4),false))});
const top=document.getElementById("top");
const onScroll=()=>top.classList.toggle("scrolled",scrollY>8);addEventListener("scroll",onScroll,{passive:true});onScroll();
if("IntersectionObserver" in window){
  const fo=new IntersectionObserver(es=>top.classList.toggle("away",es[0].isIntersecting),{rootMargin:"0px 0px -40px 0px"});fo.observe(document.getElementById("foot"))}
const crow=document.getElementById("contact");
const ping=()=>{crow.classList.remove("ping");void crow.offsetWidth;crow.classList.add("ping");setTimeout(()=>crow.classList.remove("ping"),1000)};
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
 ["Technology",["Cybernetics","Analog computing","Natural language processing"]],
 ["Language",["Semiotics","Cultural evolution","Ordinary language","Metaphor"]],
 ["Governance",["Power concentration","Digital society","Institutional capture","International cooperation"]],
 ["Foundations",["Analytic philosophy","Constructivism","Finitism","Formal logic"]],
 ["Culture",[]]
];
const nodes=[],edges=[],byId={};
/* node weights, heaviest at the centre: used by scrolling and by uncrossing (light nodes give way, heavy ones hold) */
const MASS={core:8,branch:4,leaf:2,proj:1};
const addN=(id,k,n)=>{const o={id,k,n,m:MASS[k],x:0,y:0,vx:0,vy:0};nodes.push(o);byId[id]=o;return o};
const addE=(a,b,t)=>edges.push({a,b,t,mx:0,my:0,mvx:0,mvy:0});
const core=addN("me","core","Tinson");
TREE.forEach(([b,ls],i)=>{const B=addN("b"+i,"branch",b);B.i=i;B.kids=[];addE(core,B,"b");ls.forEach((l,j)=>{const L=addN("b"+i+"l"+j,"leaf",l);L.p=B;L.ps=[B];L.off={};B.kids.push(L);addE(B,L,"l")})});
/* topics that belong to more than one field: [topic, extra field]. The topic shows when any of its fields is open */
const SHARED=[["Natural language processing","Language"]];
const byName=n=>nodes.find(o=>o.n===n);
SHARED.forEach(([l,b])=>{const L=byName(l),B=byName(b);L.ps.push(B);B.kids.push(L);addE(B,L,"l")});
/* projects: a third tier, hung off one or more topics: [label on the map, [topics]]. A project shows while any of its topics is open */
const MAPPROJ=[["Academic AI research",["Power concentration"]],["Multi-agent communication",["Natural language processing","Cultural evolution"]]];
nodes.forEach(o=>{if(o.k==="leaf")o.pj=[]});
MAPPROJ.forEach(([n,t],i)=>{const P=addN("pj"+i,"proj",n);P.ps=t.map(byName);P.p=P.ps[0];P.off={};P.ps.forEach(T=>{T.pj.push(P);addE(T,P,"p")})});
const nb={};nodes.forEach(o=>nb[o.id]=[]);edges.forEach((e,i)=>{nb[e.a.id].push(i);nb[e.b.id].push(i)});
const open=new Set();
const vis=o=>o.k==="proj"?o.ps.some(t=>vis(t)&&open.has(t.id)):o.k!=="leaf"||o.ps.some(p=>open.has(p.id));
/* a topic's thread to a field shows while that field is open, or (for a shared topic or project) while it is hovered, selected or pinned.
   The physics uses only these shown threads: a hidden thread neither pulls, pushes nor blocks anything */
let selId=null,hoverL=null,BTN=null;
/* pinned: fields and topics clicked open (their children show). reveal: shared topics and projects clicked to keep their threads to all parents */
const pinned=new Set(),reveal=new Set();
const evis=e=>vis(e.a)&&vis(e.b)&&(e.t==="b"||open.has(e.a.id)||e.b===hoverL||e.b.id===selId||reveal.has(e.b.id));
/* each topic remembers where it sits relative to each of its fields */
const keepOff=l=>l.ps.forEach(p=>{l.off[p.id]={x:l.x-p.x,y:l.y-p.y}});
const putAt=(l,b)=>{l.x=b.x+l.off[b.id].x;l.y=b.y+l.off[b.id].y;l.pj.forEach(P=>{if(vis(P))return;P.x=l.x+P.off[l.id].x;P.y=l.y+P.off[l.id].y;P.vx=P.vy=0})};
const keepPo=l=>l.pj.forEach(P=>{P.off[l.id]={x:P.x-l.x,y:P.y-l.y}});
/* the topic a project currently hangs from: the hovered one if it is one of them, else the first open one */
const projTopic=P=>P.ps.includes(hoverP)?hoverP:P.ps.find(t=>vis(t)&&open.has(t.id))||P.p;
/* fields open onto topics and topics open onto projects, by the same rules */
const kidsOf=o=>o.k==="branch"?o.kids:o.k==="leaf"?o.pj:[];
const topicOf=o=>o.k==="proj"?projTopic(o):o.k==="leaf"&&o.pj.length?o:null;

/* free float: no home positions. Nodes are held only by their threads (springs) and push apart;
   once the layout is placed the threads soften and damping drops, so a tug or throw glides and settles where it lands */
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;let DAMP=RM?.7:.86,K=.02,REP=4200,COL=.06,LB=1,LL=1,SPD=40,LREP=1.2,LR=48,LRL=16,LE=30,LY=36,UNX=1.5,LCOL=.12,AMIN=.7,ANG=1.2,OWN=1.2,WEDGE=.06,WM=.06;
let seed=11,drag=null,B=null;const rnd=()=>(seed=seed*16807%2147483647)/2147483647-.5;
const hw=o=>o.mw?o.mw/2:o.n.length*3.9;
/* labels always sit centred below their node. lbox is the label's box; labPts samples it for the thread push */
const lbox=o=>{const w=hw(o);return{x0:o.x-w,x1:o.x+w,y0:o.y+LY-12,y1:o.y+LY+3}};
/* does the segment p-q pass through box b (grown by g)? (Liang-Barsky clip) */
const hitsBox=(px,py,qx,qy,b,g)=>{let t0=0,t1=1;const dx=qx-px,dy=qy-py;
  for(const[p,q]of[[-dx,px-(b.x0-g)],[dx,(b.x1+g)-px],[-dy,py-(b.y0-g)],[dy,(b.y1+g)-py]]){if(!p){if(q<0)return false;continue}const r=q/p;if(p<0){if(r>t1)return false;if(r>t0)t0=r}else{if(r<t0)return false;if(r<t1)t1=r}}return true};
const labPts=o=>{const b=lbox(o),y=(b.y0+b.y1)/2;return[[b.x0,y,LRL],[o.x,y,LRL],[b.x1,y,LRL]]};
const step=()=>{
  const V=nodes.filter(vis);
  /* the reset button (while showing) is a fixed obstacle: nodes, and their labels, are pushed away from it */
  if(BTN)for(const o of V){if(o===drag)continue;for(const[px,py]of[[o.x,o.y],...labPts(o)]){const dx=px-BTN.x,dy=py-BTN.y,d=Math.hypot(dx,dy)||.01;if(d>=BTN.r)continue;
    const f=LREP*2*(BTN.r-d)/BTN.r;o.vx+=dx/d*f;o.vy+=dy/d*f}}
  for(let i=0;i<V.length;i++){const a=V[i];for(let j=i+1;j<V.length;j++){const b=V[j];let dx=a.x-b.x,dy=a.y-b.y;const d2=dx*dx+dy*dy+.01;if(d2>160000)continue;const d=Math.sqrt(d2),f=REP/d2;dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f}}
  /* labels are wide and short: where two would overlap, ease them apart, mostly up and down */
  for(let i=0;i<V.length;i++){const a=V[i];for(let j=i+1;j<V.length;j++){const b=V[j];const ox=hw(a)+hw(b)+10-Math.abs(a.x-b.x),oy=30-Math.abs(a.y-b.y);if(ox<=0||oy<=0)continue;const sy=Math.sign(a.y-b.y)||1,sx=Math.sign(a.x-b.x)||1,f=Math.min(oy,ox)*COL;a.vy+=sy*f;b.vy-=sy*f;a.vx+=sx*f*.3;b.vx-=sx*f*.3}}
  /* threads push nodes aside: a node within LR of a thread (other than its own ends) is pushed off it, and the thread's ends give way */
  /* threads repel: a node, or any part of its label, that comes near a thread (other than its own) is pushed off it and the thread gives way;
     and two threads that don't share a node push apart where they come close, so lines neither cross labels nor run along each other */
  const E=LREP>0?edges.filter(evis):[];
  const off=(px,py,e)=>{const ax=e.a.x,ay=e.a.y,ex=e.b.x-ax,ey=e.b.y-ay,l2=ex*ex+ey*ey||1,t=Math.max(0,Math.min(1,((px-ax)*ex+(py-ay)*ey)/l2));
    let dx=px-(ax+t*ex),dy=py-(ay+t*ey);const d=Math.hypot(dx,dy);if(d<.01){const n=Math.hypot(ex,ey)||1;dx=-ey/n;dy=ex/n}else{dx/=d;dy/=d}return{d,dx,dy,t}};
  const shove=(e,t,dx,dy,f)=>{e.a.vx-=dx*f*(1-t);e.a.vy-=dy*f*(1-t);e.b.vx-=dx*f*t;e.b.vy-=dy*f*t};
  /* labels don't overlap: where two label boxes meet, their nodes are eased apart along the shorter overlap */
  for(let i=0;i<V.length;i++){const a=V[i],A=lbox(a);for(let j=i+1;j<V.length;j++){const b=V[j],Bx=lbox(b);
    const ox=Math.min(A.x1,Bx.x1)-Math.max(A.x0,Bx.x0)+8,oy=Math.min(A.y1,Bx.y1)-Math.max(A.y0,Bx.y0)+4;if(ox<=0||oy<=0)continue;
    if(oy<ox){const sg=Math.sign((A.y0+A.y1)-(Bx.y0+Bx.y1))||1,f=oy*LCOL;a.vy+=sg*f;b.vy-=sg*f}else{const sg=Math.sign((A.x0+A.x1)-(Bx.x0+Bx.x1))||1,f=ox*LCOL;a.vx+=sg*f;b.vx-=sg*f}}}
  for(const e of E){
    for(const o of V){if(o===e.b)continue;const own=o===e.a,lp=labPts(o);
      /* a node's own threads to its children are pushed off its label too (only the child gives way) */
      for(const[px,py,R]of own?lp:[[o.x,o.y,LR],...lp]){const q=off(px,py,e);if(q.d>=R)continue;
        const f=LREP*(R-q.d)/R;if(own){e.b.vx-=q.dx*f;e.b.vy-=q.dy*f}else{o.vx+=q.dx*f;o.vy+=q.dy*f;shove(e,q.t,q.dx,q.dy,f*.5)}}}}
  /* fan out: threads leaving the same node keep at least AMIN apart, so a child's thread never folds back onto its parent's own thread
     or onto a sibling's. Only child ends give way (swung round their parent); the parent and anything above it stay put */
  for(const o of V){const T=nb[o.id].map(i=>edges[i]).filter(evis).map(e=>{const p=e.a===o?e.b:e.a;return{p,kid:e.a===o,t:Math.atan2(p.y-o.y,p.x-o.x)}});
    for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const A=T[i],C=T[j];let d=A.t-C.t;d=Math.atan2(Math.sin(d),Math.cos(d));const ad=Math.abs(d);if(ad>=AMIN)continue;
      const f=ANG*(AMIN-ad)/AMIN,sg=Math.sign(d)||1;
      for(const[q,s1]of[[A,sg],[C,-sg]]){if(!q.kid||q.p===drag)continue;q.p.vx+=-Math.sin(q.t)*f*s1;q.p.vy+=Math.cos(q.t)*f*s1}}}
  /* keep a node's own label clear of the thread to its parent: labels sit below, so a node right above its parent would have that
     thread running up through its name. Such a topic or project is swung sideways round its parent until the thread clears the label. Fields are left alone, so the map keeps its shape */
  for(const o of V){const par=o.k==="proj"?o.ps.find(t=>vis(t)&&open.has(t.id)):o.k==="leaf"?o.ps.find(p=>open.has(p.id)):null;if(!par||o===drag)continue;
    const L=lbox(o);if(!hitsBox(o.x,o.y,par.x,par.y,L,4))continue;const rx=o.x-par.x,ry=o.y-par.y,r=Math.hypot(rx,ry)||1,sg=Math.sign(rx)||1;
    o.vx+=-ry/r*OWN*sg;o.vy+=rx/r*OWN*sg}
  /* uncross: where two threads (with no node in common) actually cross, each thread's outer end is pushed back
     to the side of the other thread that its own inner end is on, harder the lighter it is (2/mass): a project dragged over a main thread
     is sent back across it, rather than the heavy field at the thread's end being shoved aside. Covers every thread */
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const a=E[i],b=E[j];if(a.a===b.a||a.a===b.b||a.b===b.a||a.b===b.b)continue;
    const sd=(e,x,y)=>(e.b.x-e.a.x)*(y-e.a.y)-(e.b.y-e.a.y)*(x-e.a.x);
    const a1=sd(b,a.a.x,a.a.y),a2=sd(b,a.b.x,a.b.y),b1=sd(a,b.a.x,b.a.y),b2=sd(a,b.b.x,b.b.y);if(a1*a2>=0||b1*b2>=0)continue;
    for(const[e,o,s0]of[[a,b,a1],[b,a,b1]]){const nx=-(o.b.y-o.a.y),ny=o.b.x-o.a.x,n=Math.hypot(nx,ny)||1,sg=Math.sign(s0);const k=UNX*2/e.b.m;e.b.vx+=nx/n*sg*k;e.b.vy+=ny/n*sg*k}}
  for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++){if(i===j)continue;const a=E[i],b=E[j];if(a.a===b.a||a.a===b.b||a.b===b.a||a.b===b.b)continue;
    const q=off((a.a.x+a.b.x)/2,(a.a.y+a.b.y)/2,b);if(q.d>=LE)continue;const f=LREP*.5*(LE-q.d)/LE;
    a.a.vx+=q.dx*f*.5;a.a.vy+=q.dy*f*.5;a.b.vx+=q.dx*f*.5;a.b.vy+=q.dy*f*.5;shove(b,q.t,q.dx,q.dy,f)}
  /* no crossings: each field owns a slice of the circle around the centre, split halfway to its neighbouring fields
     (at most just under a half-circle, so the slice is convex). A topic kept inside its field's slice means no two threads can cross */
  if(WEDGE>0&&NB.length>1){const TAU=2*Math.PI,pos=x=>((x%TAU)+TAU)%TAU,wrap=x=>x-TAU*Math.round(x/TAU);
    const S=NB.map(b=>({b,t:Math.atan2(b.y-core.y,b.x-core.x)})).sort((p,q)=>p.t-q.t),n=S.length;
    S.forEach((p,i)=>{const nx=S[(i+1)%n],pv=S[(i-1+n)%n];p.hi=Math.max(.05,Math.min(pos(nx.t-p.t)/2-WM,1.5));p.lo=Math.max(.05,Math.min(pos(p.t-pv.t)/2-WM,1.5))});
    for(const p of S){if(!open.has(p.b.id))continue;for(const l of p.b.kids.flatMap(k=>[k,...k.pj])){if(l===drag||(l.k==="proj"?l.ps.length>1||l.p.ps.length>1:l.ps.length>1))continue;const rx=l.x-core.x,ry=l.y-core.y,r=Math.hypot(rx,ry)||1,ph=Math.atan2(ry,rx),d=wrap(ph-p.t);
      const v=d>p.hi?p.hi-d:d<-p.lo?-p.lo-d:0;if(!v)continue;const f=WEDGE*v*r;l.vx+=-ry/r*f;l.vy+=rx/r*f}}}
  for(const e of edges){if(!evis(e))continue;const L=(e.L||(e.t==="b"?220:e.t==="p"?80:115))*(e.t==="b"?LB:LL),k=K;let dx=e.b.x-e.a.x,dy=e.b.y-e.a.y;const d=Math.hypot(dx,dy)||1,f=(d-L)*k;dx/=d;dy/=d;e.a.vx+=dx*f;e.a.vy+=dy*f;e.b.vx-=dx*f;e.b.vy-=dy*f}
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
nodes.forEach(o=>o.fixed=o.k==="core"||o.k==="branch");
NB.forEach(br=>{if(!br.kids.length)return;const a0=Math.atan2(br.y,br.x);
  const own=br.kids.filter(l=>l.ps.length===1);
  own.forEach((l,j)=>{const a=a0+(j-(own.length-1)/2)*.85;l.x=br.x+Math.cos(a)*125;l.y=br.y+Math.sin(a)*100;l.vx=l.vy=0});
  /* a shared topic starts out beyond the gap between its fields */
  br.kids.forEach(l=>{if(l.ps.length<2)return;l.x=l.ps.reduce((s,p)=>s+p.x,0)/l.ps.length*1.45;l.y=l.ps.reduce((s,p)=>s+p.y,0)/l.ps.length*1.45;l.vx=l.vy=0});
  /* projects start a little further out from the centre than their topic */
  br.kids.forEach(l=>l.pj.forEach((P,j)=>{const d=Math.hypot(l.x,l.y)||1,a=Math.atan2(l.y,l.x)+(j-(l.pj.length-1)/2)*.5;P.x=l.x+Math.cos(a)*85;P.y=l.y+Math.sin(a)*70;P.vx=P.vy=0}));
  const tp=br.kids.filter(l=>l.pj.length);open.add(br.id);tp.forEach(l=>open.add(l.id));for(let i=0;i<400;i++)step();open.delete(br.id);tp.forEach(l=>open.delete(l.id));
  br.kids.forEach(l=>{keepOff(l);keepPo(l)})});
edges.forEach(e=>{if(e.t==="l"){const o=e.b.off[e.a.id];e.L=Math.hypot(o.x,o.y)}else if(e.t==="p"){const o=e.b.off[e.a.id];e.L=Math.hypot(o.x,o.y)}});
nodes.forEach(o=>o.fixed=false);still();
/* settled feel (tuned): soft threads, quick settle, shorter threads; then let everything, topics included, settle once under these settings */
K=.01;DAMP=.5;REP=3000;COL=.04;LB=.6;LL=.6;SPD=50;
{const opn=NB.filter(b=>b.kids.length),tps=nodes.filter(o=>o.k==="leaf"&&o.pj.length);opn.forEach(b=>{b.kids.forEach(l=>putAt(l,b));open.add(b.id)});tps.forEach(l=>open.add(l.id));
 for(let i=0;i<600;i++)step();
 opn.forEach(b=>{b.kids.forEach(l=>{keepOff(l);keepPo(l)});open.delete(b.id)});tps.forEach(l=>open.delete(l.id));still()}
B={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9};
const restAt=o=>o.k==="leaf"?[o.p.x+o.off[o.p.id].x,o.p.y+o.off[o.p.id].y]:o.k==="proj"?(([x,y])=>[x+o.off[o.p.id].x,y+o.off[o.p.id].y])(restAt(o.p)):[o.x,o.y];
nodes.forEach(o=>{const[x,y]=restAt(o),hw=o.n.length*4.4+20;B.x0=Math.min(B.x0,x-hw);B.x1=Math.max(B.x1,x+hw);B.y0=Math.min(B.y0,y-50);B.y1=Math.max(B.y1,y+46)});
nodes.forEach((o,i)=>o.ph=i*1.7);

const svg=document.getElementById("g"),gE=document.getElementById("edges"),gN=document.getElementById("nodes");
svg.setAttribute("viewBox",`${B.x0.toFixed(0)} ${B.y0.toFixed(0)} ${(B.x1-B.x0).toFixed(0)} ${(B.y1-B.y0).toFixed(0)}`);
svg.setAttribute("preserveAspectRatio","xMidYMid meet");

const star=r=>{let p="";for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?r*.62:r;p+=(i?"L":"M")+(q*Math.cos(a)).toFixed(1)+" "+(q*Math.sin(a)).toFixed(1)}return p+"Z"};
const hex=r=>{let p="";for(let i=0;i<6;i++){const a=i*Math.PI/3;p+=(i?"L":"M")+(r*Math.cos(a)).toFixed(1)+" "+(r*Math.sin(a)).toFixed(1)}return p+"Z"};
/* every node is the same optical size (about 26 units across); all are outlines; kind shows by shape and colour */
const shape=o=>o.k==="core"?`<path class="sh" d="${star(18)}"/>`:o.k==="branch"?`<circle class="sh" r="13"/>`:o.k==="proj"?`<path class="sh" d="M0 -15L13.5 9L-13.5 9Z"/>`:`<rect class="sh" x="-11" y="-11" width="22" height="22"/>`;
gE.innerHTML=edges.map((e,i)=>`<path class="e t-${e.t}" id="e${i}"/>`).join("");
nodes.forEach(o=>o.ly=LY);
/* map nodes with a pop-out: node name -> pop-out key (the figure lives in the intro row's margin, id "pop-<key>") */
const NPOP={"Tinson":"me","Ordinary language":"wit","Multi-agent communication":"babel","Technology":"flag"};
gN.innerHTML=nodes.map(o=>{const has=kidsOf(o).length>0,pk=NPOP[o.n];
  return `<g class="n k-${o.k}${has?" has":""}${o.ps&&o.ps.length>1?" shared":""}" data-id="${o.id}"${pk?` data-pop="${pk}"`:""} tabindex="0" role="button" aria-label="${esc(o.k==="core"?"Tinson: highlight fields":o.n+(has?(o.k==="branch"?": show topics":": show projects"):o.k==="proj"?" (project)":""))}"${has?' aria-expanded="false"':""}><g class="rot">${shape(o)}</g><text class="lb" y="${o.ly}">${esc(o.n)}</text><line class="ul" y1="${o.ly+4}" y2="${o.ly+4}"/></g>`}).join("");
const eP=edges.map((e,i)=>document.getElementById("e"+i));
const nG=nodes.map(o=>{const g=gN.querySelector(`[data-id="${o.id}"]`);return[g,g.querySelector(".rot"),g.querySelector(".mk"),g.querySelector(".lb"),g.querySelector(".ul")]});
let FA=RM?0:2,FS=1;let T=performance.now();
/* the map loads mid-wiggle: it starts at the wiggle's widest point and shakes down to rest over about a second and a half */
let W0=T;const WA=RM?0:9;
const wig=(o,k)=>{if(W0===null||!WA)return 0;const t=(T-W0)/1000;if(t<0||t>1.6)return 0;return WA*Math.exp(-t*2.6)*Math.cos(t*18+o.ph*(1+k*.6)+k)};
/* scrolling nudges the map for real: each scroll step pushes the visible nodes along with it, lighter ones further (push / mass),
   and they settle wherever the threads let them, as after a drag. Nothing springs back to where it was.
   The push is balanced by mass (no net momentum): light outer nodes go with the scroll and the heavy centre gives a little the other way,
   so the map bends rather than sliding off down the page. Only while the map is on screen */
const PUSH=.22;
let lastY=scrollY;
const sway=()=>{const dy=Math.max(-60,Math.min(60,scrollY-lastY));lastY=scrollY;if(RM||!dy||drag||!onScreen)return;
  const V=nodes.filter(vis),avg=V.length/V.reduce((s,o)=>s+o.m,0),p=dy*(B.x1-B.x0)/(svg.clientWidth||1)*PUSH;
  V.forEach(o=>{o.vy+=p*(1/o.m-avg)});kick()};
const fx=o=>FA*Math.sin(T*.0006*FS+o.ph)+wig(o,0),fy=o=>FA*Math.cos(T*.00047*FS+o.ph*1.3)+wig(o,1);
const placeLab=(i,o)=>{const w=o.mw||0,u=nG[i][4];u.setAttribute("x1",(-w/2).toFixed(1));u.setAttribute("x2",(w/2).toFixed(1))};
const render=()=>{
  edges.forEach((e,i)=>{const h=!evis(e);eP[i].classList.toggle("hid",h);if(h)return;const ax=e.a.x+fx(e.a),ay=e.a.y+fy(e.a),bx=e.b.x+fx(e.b),by=e.b.y+fy(e.b);const cx=2*e.mx-(e.a.x+e.b.x)/2+(fx(e.a)+fx(e.b))/2,cy=2*e.my-(e.a.y+e.b.y)/2+(fy(e.a)+fy(e.b))/2;eP[i].setAttribute("d",`M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`)});
  nodes.forEach((o,i)=>{nG[i][0].classList.toggle("hid",!vis(o));if(!o.mw&&vis(o)){const w=nG[i][3].getComputedTextLength();if(w){o.mw=w;placeLab(i,o)}}const r=Math.max(-12,Math.min(12,o.vx*1.5))+wig(o,2)*1.2;nG[i][0].setAttribute("transform",`translate(${(o.x+fx(o)).toFixed(1)} ${(o.y+fy(o)).toFixed(1)})`);nG[i][1].setAttribute("transform",`rotate(${r.toFixed(1)})`)})};
let running=false;
const loop=()=>{const en=step();render();if(en<.004*nodes.length&&!drag){running=false;return}requestAnimationFrame(loop)};
const kick=()=>{if(!running){running=true;requestAnimationFrame(loop)}};

const setOpen=(br,on)=>{if(!kidsOf(br).length||open.has(br.id)===on)return;
  if(br.k==="leaf"){if(on){br.pj.forEach(P=>{if(vis(P))return;P.x=br.x+P.off[br.id].x;P.y=br.y+P.off[br.id].y;P.vx=P.vy=0});
      edges.forEach(e=>{if(e.a===br&&e.t==="p"){e.mx=(e.a.x+e.b.x)/2;e.my=(e.a.y+e.b.y)/2;e.mvx=e.mvy=0}});open.add(br.id)}
    else{keepPo(br);open.delete(br.id)}}
  else if(on){br.kids.forEach(l=>{if(vis(l))return;putAt(l,br);l.vx=l.vy=0});
    edges.forEach(e=>{if(e.t==="p"&&br.kids.includes(e.a)){e.mx=(e.a.x+e.b.x)/2;e.my=(e.a.y+e.b.y)/2;e.mvx=e.mvy=0}});
    edges.forEach(e=>{if(e.a===br&&e.b.k==="leaf"){e.mx=(e.a.x+e.b.x)/2;e.my=(e.a.y+e.b.y)/2;e.mvx=e.mvy=0}});open.add(br.id)}
  else{br.kids.forEach(l=>{keepOff(l);if(open.has(l.id))keepPo(l)});open.delete(br.id)}
  const i=nodes.indexOf(br),what=br.k==="branch"?"topics":"projects";nG[i][0].setAttribute("aria-expanded",on);nG[i][0].setAttribute("aria-label",br.n+(on?": hide ":": show ")+what);
};
const select=id=>{selId=id;const on=new Set(),eon=new Set();
  if(id){on.add(id);nb[id].forEach(i=>{const e=edges[i];if(!evis(e))return;eon.add(i);on.add(e.a.id);on.add(e.b.id)})}
  svg.classList.toggle("focus",!!id);
  nodes.forEach((o,i)=>{nG[i][0].classList.toggle("on",on.has(o.id));nG[i][0].classList.toggle("sel",o.id===id)});
  edges.forEach((e,i)=>eP[i].classList.toggle("on",eon.has(i)));sync();kick()};
let hoverB=null,hoverP=null,hoverT=null;
const sync=()=>{nodes.forEach((o,i)=>{if(o.k!=="branch"&&o.k!=="leaf")return;/* a hovered child keeps its parent's preview open, but the parent itself shows no hover effect */
  const hv=hoverB===o||hoverP===o;if(kidsOf(o).length)setOpen(o,pinned.has(o.id)||hv);nG[i][0].classList.toggle("open",pinned.has(o.id))});
  /* anything only previewed (its field or topic not clicked open) is drawn faint */
  const ghost=l=>!l.ps.some(p=>pinned.has(p.id)),pghost=P=>!P.ps.some(t=>vis(t)&&pinned.has(t.id)&&!ghost(t));
  nodes.forEach((o,i)=>{if(o.k==="leaf"||o.k==="proj")nG[i][0].classList.toggle("ghost",o.k==="proj"?pghost(o):ghost(o))});
  {const was=resetBtn.classList.contains("on"),on=pinned.size+reveal.size>0;resetBtn.classList.toggle("on",on);if(on!==was)placeBtn()}
  edges.forEach((e,i)=>{if(e.t==="l")eP[i].classList.toggle("ghost",!pinned.has(e.a.id)&&e.b.id!==selId&&!reveal.has(e.b.id));else if(e.t==="p")eP[i].classList.toggle("ghost",(ghost(e.a)||!pinned.has(e.a.id))&&e.b.id!==selId&&!reveal.has(e.b.id))});
  render()};
/* reset: shown while anything is pinned open; closes every field, topic and shared-thread pin. Nothing is moved, so fields stay where they are */
const resetBtn=document.getElementById("mapreset");
resetBtn.addEventListener("click",()=>{pinned.clear();reveal.clear();hoverB=hoverP=hoverL=null;select(null)});
/* where the button sits in map coordinates (its centre, and a reach of its own half-width plus a node's), refreshed when it shows or the page resizes */
const placeBtn=()=>{const on=resetBtn.classList.contains("on");if(!on){BTN=null;return}const r=resetBtn.getBoundingClientRect(),m=svg.getScreenCTM();if(!m||!r.width){BTN=null;return}
  const [x,y]=toW(r.left+r.width/2,r.top+r.height/2),[x2]=toW(r.right,r.top);BTN={x,y,r:(x2-x)+26};kick()};
addEventListener("resize",()=>{if(BTN)placeBtn()});
const groupOf=o=>o.k==="proj"?groupOf(projTopic(o)):o.k==="branch"?o:o.k==="leaf"?(o.ps.includes(hoverB)?hoverB:o.ps.find(p=>pinned.has(p.id))||o.p):null;
gN.addEventListener("pointerover",ev=>{if(ev.pointerType!=="mouse")return;const g=ev.target.closest(".n");if(!g)return;if(g.dataset.pop)setPop(g.dataset.pop,true,g);const lo=byId[g.dataset.id];if((lo.k==="leaf"||lo.k==="proj")&&lo.ps.length>1&&hoverL!==lo){hoverL=lo;render();kick()}const b=groupOf(lo),tp=topicOf(lo);clearTimeout(hoverT);if((b&&hoverB!==b)||tp!==hoverP){if(b)hoverB=b;hoverP=tp;sync()}});
gN.addEventListener("pointerout",ev=>{if(ev.pointerType!=="mouse")return;const to=ev.relatedTarget&&ev.relatedTarget.closest?ev.relatedTarget.closest(".n"):null;
  const from=ev.target.closest(".n");if(from&&from.dataset.pop&&to!==from)setPop(from.dataset.pop,false);if(hoverL&&from&&from.dataset.id===hoverL.id&&to!==from){hoverL=null;render();kick()}if(to&&hoverB&&groupOf(byId[to.dataset.id])===hoverB)return;if(drag)return;hoverB=null;hoverP=null;sync()});
gN.querySelectorAll("[data-pop]").forEach(el=>{const k=el.dataset.pop;
  el.addEventListener("focus",()=>{if(el.matches(":focus-visible"))setPop(k,true,el)});
  el.addEventListener("blur",()=>setPop(k,false))});
/* clicking highlights without moving anything. A closed field opens; an open field closes only if it is already the highlighted node */
const activate=o=>{
  let moved=false;
  /* every node with something to reveal behaves the same: the first click pins it (a field or topic opens its children; a shared topic
     or project keeps its threads to all its parents showing), clicking it again while it's selected unpins it.
     Unpinning a node also drops its shared children's thread pins, so nothing stays hanging off a closed node */
  const kids=kidsOf(o).length>0,shared=!!o.ps&&o.ps.length>1,on=kids?pinned.has(o.id):reveal.has(o.id);
  if(kids||shared){if(!on){if(kids){moved=!open.has(o.id);pinned.add(o.id)}if(shared)reveal.add(o.id)}
    else if(selId===o.id){pinned.delete(o.id);reveal.delete(o.id);kidsOf(o).forEach(k=>{if(k.ps.length>1)reveal.delete(k.id)});
      if(hoverB===o)hoverB=null;if(hoverP===o)hoverP=null;moved=kids}
    sync()}
  render();select(o.k==="core"&&selId==="me"?null:o.id);if(moved)kick()};
const toW=(cx,cy)=>{const m=svg.getScreenCTM();if(!m)return[0,0];const p=new DOMPoint(cx,cy).matrixTransform(m.inverse());return[p.x,p.y]};
let P=null;
svg.addEventListener("pointerdown",ev=>{const g=ev.target.closest(".n");if(!g){select(null);return}const o=byId[g.dataset.id];const[wx,wy]=toW(ev.clientX,ev.clientY);
  P={x:ev.clientX,y:ev.clientY,moved:false,node:o,ox:o.x-wx,oy:o.y-wy};try{svg.setPointerCapture(ev.pointerId)}catch(_){}});
svg.addEventListener("pointermove",ev=>{if(!P)return;if(Math.hypot(ev.clientX-P.x,ev.clientY-P.y)>4)P.moved=true;if(!P.moved)return;
  drag=P.node;svg.classList.add("dragging");const[wx,wy]=toW(ev.clientX,ev.clientY);const nx=wx+P.ox,ny=wy+P.oy;drag.vx=nx-drag.x;drag.vy=ny-drag.y;drag.x=nx;drag.y=ny;kick()});
const up=ev=>{if(!P)return;if(!P.moved){const el=nG[nodes.indexOf(P.node)][0],k=el.dataset.pop;if(k&&ev.pointerType!=="mouse"){const p=document.getElementById("pop-"+k);setPop(k,!p.classList.contains("on"),el)}activate(P.node)}
  if(drag){drag=null;svg.classList.remove("dragging");kick();
    /* a drag can end away from the field it started on: close that field's hover preview right away */
    const el=ev&&ev.pointerType==="mouse"?document.elementFromPoint(ev.clientX,ev.clientY):null,g=el&&el.closest?el.closest(".n"):null;
    const go=g?byId[g.dataset.id]:null;
    if((hoverB&&(!go||groupOf(go)!==hoverB))||(hoverP&&(!go||topicOf(go)!==hoverP))){if(!go||groupOf(go)!==hoverB)hoverB=null;if(!go||topicOf(go)!==hoverP)hoverP=null;sync()}}
  P=null};
svg.addEventListener("pointerup",up);svg.addEventListener("pointercancel",up);
addEventListener("keydown",ev=>{if(ev.key==="Escape")select(null)});
gN.addEventListener("keydown",ev=>{const g=ev.target.closest(".n");if(g&&(ev.key==="Enter"||ev.key===" ")){ev.preventDefault();activate(byId[g.dataset.id])}});

render();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{nodes.forEach(o=>o.mw=0);render()});
const fig=document.querySelector(".fig");if(fig.scrollWidth>fig.clientWidth)fig.scrollLeft=(fig.scrollWidth-fig.clientWidth)/2;
let onScreen=true;
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>{onScreen=es[0].isIntersecting});io.observe(svg)}
const drift=t=>{T=t;sway();if(onScreen&&!running&&(FA||WA))render();requestAnimationFrame(drift)};
requestAnimationFrame(drift);
}