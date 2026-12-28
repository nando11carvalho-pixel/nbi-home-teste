const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The thread. One path: a knot in the hero, then a route through the .a markers in the page.
   Scrolling pulls the thread along that path, so the knot empties loop by loop and ends as a straight line. */
{
const page=$('.page'),svg=$('.thread'),path=$('path',svg),bead=$('circle',svg),knot=$('.knot'),stops=$$('.stop');
let K=0,L=0,pts=[],maxY=[],c,small,at=[],a=0,b=0,intro=calm?1:0,t0=0,tp=0,raf=0;const STEP=10;
const rel=e=>{const r=e.getBoundingClientRect(),p=page.getBoundingClientRect();return{x:r.left-p.left,y:r.top-p.top,w:r.width,h:r.height}};
const place=()=>{ // two markers depend on other elements
  const care=$('.care'),lev=$('.lev'),c0=$('.c0'),s0=$('.s0'),st=$('.start');
  small=innerWidth<=900;
  const cr=care.getBoundingClientRect();
  c0.style.top=small?lev.getBoundingClientRect().top-cr.top-30+'px':stops[0].getBoundingClientRect().top-cr.top+26+'px';c0.style.bottom='auto';$('.cx').style.top=lev.getBoundingClientRect().top-cr.top-78+'px';
  s0.style.top=$('.s1').getBoundingClientRect().top-st.getBoundingClientRect().top+'px';
  const pr=$('.people').getBoundingClientRect(),f=$('.people figure').getBoundingClientRect(),n=$('.who').getBoundingClientRect(),gx=small?10:(f.right+n.left)/2;
  for(const[s,y]of[['.p1',small?170:250],['.p2',pr.height-120],['.p9',pr.height+60]]){const e=$(s);e.style.left=gx+'px';e.style.top=y+'px';e.style.bottom='auto'}
};
const build=()=>{
  place();
  const W=page.clientWidth,H=page.scrollHeight;svg.setAttribute('width',W);svg.setAttribute('height',H);
  const k=rel(knot),R=k.w/2;c={x:k.x+R,y:k.y+R,R};
  const p=[],N=13,m=18;
  for(let i=0;i<=N*m;i++){const t=i/m,th=2*Math.PI*t,f=t*1.13+.25*Math.sin(t*2.1),q=.58+.3*Math.sin(t*1.7+.6),r=R*(.86+.13*Math.sin(t*2.9)),x=r*Math.cos(th),y=r*q*Math.sin(th);
    p.push([c.x+.05*R*Math.sin(t*1.9)+x*Math.cos(f)-y*Math.sin(f),c.y+.05*R*Math.cos(t*1.3)+x*Math.sin(f)+y*Math.cos(f)])}
  let e=p.length-1,best=-1e9;for(let i=p.length-2*m;i<p.length;i++){const dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1],s=(dy-Math.abs(dx)*.4)/Math.hypot(dx,dy)*R+p[i][1]-c.y+(p[i][0]-c.x)*.4;if(s>best){best=s;e=i}}
  p.length=e+1;
  let d=`M${p[0][0]} ${p[0][1]}`;
  for(let i=0;i<p.length-1;i++){const A=p[Math.max(i-1,0)],B=p[i],C=p[i+1],D=p[Math.min(i+2,p.length-1)];d+=`C${[B[0]+(C[0]-A[0])/6,B[1]+(C[1]-A[1])/6,C[0]-(D[0]-B[0])/6,C[1]-(D[1]-B[1])/6,C[0],C[1]].map(v=>v.toFixed(1)).join(' ')}`}
  path.setAttribute('d',d);K=path.getTotalLength();
  let [x,y]=p[e],g=Math.atan2(y-p[e-1][1],x-p[e-1][0]);at=[];
  for(const el of $$('.a',page)){if(!el.getClientRects().length)continue;const r=rel(el),h=+(small?el.dataset.m:el.dataset.d1)*Math.PI/180,q=Math.min(Math.hypot(r.x-x,r.y-y)*.42,+el.dataset.q||1e9);
    d+=`C${[x+Math.cos(g)*q,y+Math.sin(g)*q,r.x-Math.cos(h)*q,r.y-Math.sin(h)*q,r.x,r.y].map(v=>v.toFixed(1)).join(' ')}`;x=r.x;y=r.y;g=h;
    if(el.matches('.stop')){path.setAttribute('d',d);at.push([el,path.getTotalLength()])}}
  path.setAttribute('d',d);L=path.getTotalLength();
  pts=[];maxY=[];let my=-1e9;for(let s=K;s<=L+STEP;s+=STEP){const q=path.getPointAtLength(Math.min(s,L));my=Math.max(my,q.y);pts.push(q);maxY.push(my)}
  kick();
};
const lenAt=Y=>{let l=0,h=maxY.length-1;while(l<h){const m=(l+h+1)>>1;maxY[m]<=Y?l=m:h=m-1}return Math.min(L,K+l*STEP)};
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>v*v*(3-2*v);
const frame=t=>{
  raf=0;const dt=Math.min(120,t-tp||16);tp=t;const vh=innerHeight,sy=scrollY,end=sy+vh>=document.documentElement.scrollHeight-4;
  const u=Math.max(window.loose||0,clamp((sy-Math.max(0,c.y-vh*.55))/(vh*.62)));
  let ta=calm?0:K*ease(u),tb=calm?L:K+(end?L-K:(lenAt(sy+vh*.82)-K)*clamp(sy/(vh*.25)));
  if(intro<1){t0||=t;intro=clamp((t-t0)/2000);if(sy>vh)intro=1}
  const s=q=>calm?1:1-Math.exp(-dt/q);a+=(ta-a)*s(140);b+=(tb-b)*s(210);if(Math.abs(ta-a)<.5)a=ta;if(Math.abs(tb-b)<.5)b=tb;
  const hb=intro<1?K*ease(intro):Math.max(b,K);
  path.style.strokeDasharray=`${Math.max(0,hb-a)} ${L+9}`;path.style.strokeDashoffset=-a;
  const h=pts[Math.min(pts.length-1,Math.max(0,Math.round((hb-K)/STEP)))],v=calm?1:ease(clamp(a/K*2.6)),r0=c.R*.4,r1=small?8:13;
  const front=v>.98;if(front!==(svg.lastChild===bead))svg.append(front?bead:path);
  bead.setAttribute('cx',c.x+(h.x-c.x)*v);bead.setAttribute('cy',c.y+(h.y-c.y)*v);bead.setAttribute('r',(r0+(r1-r0)*Math.min(1,v*1.6))*(intro<1?ease(intro):1));
  for(const[e,l]of at)e.classList.toggle('on',hb>=l);
  if(intro<1||a!==ta||b!==tb)kick();
};
const kick=()=>{raf||=requestAnimationFrame(frame)};
addEventListener('scroll',kick,{passive:true});let last=0;new ResizeObserver(()=>{const k=page.scrollHeight+'x'+page.clientWidth;if(k!==last){last=k;build()}}).observe(page);
document.fonts?.ready.then(build);
}

/* header: hides going down, returns going up */
{const t=$('.top');let y=scrollY;addEventListener('scroll',()=>{const n=scrollY;t.classList.toggle('solid',n>40);if(Math.abs(n-y)>6){t.classList.toggle('away',n>y&&n>200);y=n}},{passive:true})}

/* what's going on? navigation only, never a diagnosis */
{const f=$('.ask'),q=$('#q'),box=$('.res'),items=$$('.res li'),none=$('.none'),now=$('.now'),st=$('#qs');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g,'').trim();
const urgent=/suicid|kill (my|him|her)|self ?harm|hurt(ing)? myself|want to die|end my life|overdose/;
const hero=$('.hero'),ul=$('ul',box);items.forEach((l,i)=>l.style.setProperty('--n',i));
const loosen=v=>{window.loose=v;dispatchEvent(new Event('scroll'))}; // the closer the match, the looser the knot
const find=()=>{const v=norm(q.value),w=v.split(' ').filter(x=>x.length>1&&!/^(my|the|is|am|im|to|and|of|have|has|with|cant|not|in|it|he|she|we|they|feel|feeling|always)$/.test(x));
  const u=urgent.test(v);now.hidden=!u;ul.hidden=u;
  const sc=items.map(li=>{const l=li.firstChild,name=norm(l.textContent),k=norm(l.dataset.k);if(!v)return[li,0];let s=(name.includes(v)?6:0)+(k.includes(v)?5:0);for(const x of w)s+=(name.split(' ').some(y=>y.startsWith(x))?3:0)+(k.split(' ').some(y=>y.startsWith(x)||x.length>4&&y.length>4&&x.startsWith(y))?1:0);return[li,s]});
  sc.sort((x,y)=>y[1]-x[1]);const n=sc.filter(x=>x[1]).length,from=new Map(items.map(l=>[l,l.getBoundingClientRect()]));
  sc.forEach(([li,s],i)=>{li.classList.toggle('off',!!v&&!s);li.classList.toggle('best',!!n&&!i);if(ul.children[i]!==li)ul.insertBefore(li,ul.children[i])});
  if(!calm&&!box.hidden)for(const l of items){const a=from.get(l),b=l.getBoundingClientRect(),x=a.left-b.left,y=a.top-b.top;if(a.width&&(x||y))l.animate([{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})}
  none.hidden=!v||!!n||u;st.textContent=v&&!u?(n?`${n} match${n>1?'es':''}. First: ${sc[0][0].textContent}`:'No page found'):'';
  loosen(u||!n?0:.25+.5/n)};
const open=()=>{if(!hero.classList.contains('asking')){hero.style.setProperty('--up',$('h1',hero).offsetTop-f.offsetTop+'px');hero.classList.add('asking')}find();box.hidden=false};
const shut=()=>{box.hidden=true;hero.classList.remove('asking');loosen(0)};
q.addEventListener('focus',open);q.addEventListener('input',open);
f.addEventListener('focusout',e=>{if(!f.contains(e.relatedTarget)&&document.hasFocus())shut()});
$('.shut').addEventListener('click',()=>{q.value='';q.blur();document.activeElement.blur();shut()});
f.addEventListener('submit',e=>{e.preventDefault();const l=$('.res .best a');if(l&&now.hidden)location.href=l.href;else open()});
f.addEventListener('keydown',e=>{const l=$$('.res li:not(.off) a'),i=l.indexOf(document.activeElement);if(e.key==='Escape'){q.blur();document.activeElement.blur();shut()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(box.hidden)open();const n=i+(e.key==='ArrowDown'?1:-1);n<0?q.focus():l[Math.min(n,l.length-1)]?.focus()}});
box.addEventListener('mousedown',e=>e.preventDefault())}

/* people */
{const im=$('.people figure img'),[n,r,f]=['b','span','em'].map(s=>$('.people figcaption '+s)),B=$$('.who button');let w;
const show=b=>{if(b.getAttribute('aria-pressed')==='true')return;B.forEach(x=>x.setAttribute('aria-pressed',x===b));im.src=`img/${b.dataset.i}.webp`;n.textContent=b.textContent;r.textContent=b.dataset.r;const s=document.createElement('span');s.dataset.d='';s.textContent=b.dataset.f;f.replaceChildren(s)};
for(const b of B){b.addEventListener('click',()=>show(b));b.addEventListener('focus',()=>b.matches(':focus-visible')&&show(b));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(w);w=setTimeout(show,90,b)}});b.addEventListener('pointerleave',()=>clearTimeout(w))}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();B.forEach(b=>new Image().src=`img/${b.dataset.i}.webp`)}},{rootMargin:'600px'}).observe($('.people'))}

/* draft tools */
$('.write').addEventListener('submit',e=>{e.preventDefault();$('.msg').textContent='Draft page: this form does not send yet. Please call 954-217-1757.'});
$('.draft').addEventListener('click',e=>{const on=document.body.classList.toggle('show-draft');e.target.setAttribute('aria-pressed',on)});
