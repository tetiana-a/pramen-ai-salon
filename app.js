{
const $=i=>document.getElementById(i),root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mem=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}};
const fill=(s,o)=>s.replace(/\{(\w)\}/g,(_,k)=>o[k]??'');
let L=I18N.cs;
const nf=n=>n.toLocaleString(L.loc);

/* ---- vzhled ---- */
$('mode').onclick=()=>{const t=root.dataset.theme==='light'?'dark':'light';root.dataset.theme=t;mem('pramen-theme',t)};

/* ---- karty ---- */
const ic={
moon:'<path d="M72 12a50 50 0 1 0 38 70A44 44 0 0 1 72 12z" fill="#26140f"/><path d="m92 22 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fffaf5"/>',
len:'<path d="M20 14c10 14-8 26 2 44M40 14c12 20-10 34 2 62M62 14c12 26-10 44 2 80M84 14c12 26-10 52 4 94" stroke="#26140f" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M84 14c12 26-10 52 4 94" stroke="#a34f20" stroke-width="9" stroke-linecap="round" fill="none"/>',
photo:'<rect x="16" y="12" width="88" height="98" rx="8" fill="#fffaf5"/><rect x="24" y="20" width="72" height="66" rx="4" fill="#5b2f1c"/><path d="M44 86c-4-34 4-56 20-56s26 20 18 56z" fill="#f3d3a6"/><path d="M54 86c-2-22 2-38 9-46M66 86c-1-18 2-32 8-40" stroke="#a85a2e" stroke-width="3" fill="none"/>',
ok:'<rect x="8" y="36" width="104" height="52" rx="26" fill="#26140f"/><circle cx="84" cy="62" r="21" fill="#f3d3a6"/><path d="m75 62 7 7 12-14" stroke="#26140f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
bell:'<path d="M60 12c22 0 32 16 32 38 0 20 6 28 12 34H16c6-6 12-14 12-34 0-22 10-38 32-38z" fill="#26140f"/><path d="M46 92a14 14 0 0 0 28 0z" fill="#a34f20"/><path d="M42 40c2-10 8-14 14-15" stroke="#f3d3a6" stroke-width="5" stroke-linecap="round" fill="none"/>',
cal:'<rect x="12" y="20" width="96" height="88" rx="12" fill="#26140f"/><path d="M12 44h96" stroke="#a34f20" stroke-width="8"/><path d="M36 10v20M84 10v20" stroke="#fffaf5" stroke-width="7" stroke-linecap="round"/><g fill="#f3d3a6"><rect x="24" y="58" width="16" height="14" rx="3"/><rect x="52" y="58" width="16" height="14" rx="3"/><rect x="80" y="82" width="16" height="14" rx="3"/></g><rect x="52" y="82" width="16" height="14" rx="3" fill="#dc8d55"/>'};
const shape=[['moon','170px 170px 26px 26px'],['len','70px'],['photo','150px 26px 150px 26px'],['ok','26px 150px 26px 150px'],['bell','50%'],['cal','26px 26px 170px 170px']];
$('shapes').innerHTML=shape.map(([i,r])=>`<div class="sh" data-tilt="14" style="--r:${r}"><div class="sol">${[5,4,3,2,1].map(n=>`<i style="transform:translateZ(${-n*5}px)"></i>`).join('')}<div class="gl"></div><div class="face"><svg viewBox="0 0 120 120" aria-hidden="true">${ic[i]}</svg><h3></h3><p></p></div></div></div>`).join('');

/* ---- kalkulačka: návratnost počítá s cenou balíčku Salon a s polovinou převzatých zpráv ---- */
const SALON=11300,kc=n=>nf(n)+' Kč';
const calc=()=>{const q=+$('q').value,t=+$('t').value,h=Math.round(q*t*4.33/60);$('qo').textContent=nf(q);$('to').textContent=nf(t);$('hrs').textContent=nf(h);$('hrst').textContent=L.hours[new Intl.PluralRules(L.loc).select(h)];
 const r=+$('r').value,mo=q*t*4.33/60*r,w=Math.max(1,Math.round(SALON/(mo/2)*4.33));$('ro').textContent=kc(r);$('calcM').textContent=fill(L.calcM,{m:kc(Math.round(mo/100)*100)});
 $('calcB').textContent=w>52?L.calcX:fill(L.calcB,{w:new Intl.NumberFormat(L.loc,{style:'unit',unit:'week',unitDisplay:'long'}).format(w).replace('неделя','неделю')});
 for(const e of [$('q'),$('t'),$('r')])e.style.setProperty('--v',(e.value-e.min)/(e.max-e.min)*100+'%')};
$('q').oninput=$('t').oninput=$('r').oninput=calc;

/* ---- ukázka rezervace ---- */
const S=[[2400,2900,3400,3],[1600,1900,2300,2],[1900,2300,2700,2]];
const days=[];for(let d=new Date(),i=1;days.length<2;i++){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);if(x.getDay()%7&&x.getDay()!==6)days.push(x)}
const dn=d=>d.toLocaleDateString(L.loc,{weekday:'long',day:'numeric',month:'long'});
let st,run=0;
const say=(t,me)=>{const m=document.createElement('div');m.className='m'+(me?' me':'');m.textContent=t;$('log').append(m);$('log').scrollTop=1e6};
const keys=(o,f)=>{const my=run;$('keys').replaceChildren(...o.map((x,i)=>{const b=document.createElement('button');b.type='button';b.textContent=x;b.onclick=()=>{say(x,1);$('keys').replaceChildren();setTimeout(()=>{if(my===run)f(i)},calm?0:420)};return b}))};
const info=t=>{const p=document.createElement('p');p.textContent=t;$('keys').replaceChildren(p)};
const again=()=>{const b=document.createElement('button');b.type='button';b.textContent=L.d.again;b.onclick=()=>begin();$('keys').replaceChildren(b)};
const box=(h,p)=>{$('req').innerHTML=`<h3>${h}</h3><p style="margin-top:10px">${p}</p>`};
function rail(day,cls){const N=L.d.names,base=day===days[0]?[[9,2,N[0]],[15,2,N[1]]]:[[12,2,N[2]]];
 if(cls)base.push([st.h,S[st.s][3],N[3]+', '+L.d.sv[st.s].toLowerCase(),cls]);$('dayname').textContent=dn(day);
 $('rail').innerHTML=base.map(([h,l,t,c])=>`<div class="${c||''}" style="left:${(h-9)/9*100}%;width:${l/9*100}%">${h}:00<br>${t}</div>`).join('')}
function begin(first){const D=L.d,yn=[D.yes,D.no];run++;st={};$('log').replaceChildren();box(D.idleH,D.idleP);rail(days[0]);
 say(D.hi);if(first)say(D.me,1);say(D.opt);
 keys(D.sv,s=>{st.s=s;say(D.qLen);keys(D.len,l=>{st.l=l;say(D.qBl);keys(yn,b=>{st.b=!b;say(D.qDm);keys(yn,p=>{st.p=!p;time()})})})})}
function time(){const D=L.d;say(fill(D.price,{s:D.sv[st.s],l:D.len[st.l].toLowerCase(),c:kc(S[st.s][st.l])}));
 if(st.p)say(D.dmg);say(D.slots);
 const o=[[days[0],11],[days[1],9],[days[1],15]];
 keys(o.map(([d,h])=>fill(D.at,{d:d.toLocaleDateString(L.loc,{weekday:'short',day:'numeric',month:'numeric'}),h})),i=>{[st.d,st.h]=o[i];say(D.hold);info(D.turn);ask()})}
function ask(){const D=L.d,c=kc(S[st.s][st.l]),v=[D.names[3],`${D.sv[st.s]}, ${D.len[st.l].toLowerCase()}`,`${dn(st.d)}, ${st.h}:00`,fill(D.approx,{c}),`${st.b?D.bl:D.nbl}, ${st.p?D.dm:D.ndm}`];rail(st.d,'hold');
 $('req').innerHTML=`<h3>${st.p?D.dmH:D.newH}</h3><dl>${v.map((x,i)=>`<dt>${D.rows[i]}</dt><dd>${x}</dd>`).join('')}</dl><div class="cta"><button class="btn fill" type="button" id="yes">${D.ok}</button><button class="btn" type="button" id="no">${D.bad}</button></div>`;
 $('yes').onclick=()=>{rail(st.d,'new');box(D.okH,D.okP);say(fill(D.okM,{t:fill(D.at,{d:dn(st.d),h:st.h}),s:D.sv[st.s],c}));again()};
 $('no').onclick=()=>{rail(st.d);box(D.badH,D.badP);say(D.badM);again()}}

/* ---- náhled webu: jméno salonu a styl se hned propíšou do ukázky ---- */
const snimky=['19908487','6100174','7440131','27604284'];let styl=null,casy=[];
const jmeno=()=>$('w-jmeno').value.trim()||L.wPh;
function nahled(){const n=jmeno(),W=L.w,s=styl??0,slug=n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 $('nahled').dataset.s=s;for(const e of document.querySelectorAll('.w-n'))e.textContent=n;$('w-url').textContent=(slug||'salon')+'.cz';
 $('w-nav').textContent=W.nav.join('   ');$('w-tag').textContent=W.tag;$('w-book').textContent=W.book;if(!$('w-foto').src.includes(snimky[s]))$('w-foto').src=`foto/pexels-${snimky[s]}.jpg`;
 $('w-sv').innerHTML=W.sv.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 $('w-you').textContent=W.you;$('w-nt').textContent=W.nT;$('w-np').textContent=W.nP;$('w-ok').textContent=W.nB;$('w-ok').disabled=false;
 $('w-styly').innerHTML=L.styles.map((x,i)=>`<label><input type="radio" name="styl" value="${i}"${i===s?' checked':''}><i></i>${x}</label>`).join('')}
/* rozhovor se přehraje po zprávách, potom přijde oznámení kadeřnici */
function hraj(){casy.forEach(clearTimeout);const W=L.w,z=[[fill(W.hi,{n:jmeno()}),0],[W.q,1],[W.a,0]],o=$('nahled');o.classList.remove('nova');$('w-chat').replaceChildren();
 const add=([t,me])=>{const p=document.createElement('p');p.textContent=t;if(me)p.className='me';$('w-chat').append(p)};
 casy=z.map((m,i)=>setTimeout(add,calm?0:300+i*1100,m));casy.push(setTimeout(()=>o.classList.add('nova'),calm?0:3700))}
$('w-jmeno').oninput=()=>{nahled();const p=$('w-chat').firstChild;if(p)p.textContent=fill(L.w.hi,{n:jmeno()})};
$('w-styly').onchange=e=>{styl=+e.target.value;nahled();$('w-styly').querySelector(':checked').focus();hraj()};
$('w-ok').onclick=()=>{$('w-ok').textContent=L.w.nOk;$('w-ok').disabled=true;const p=document.createElement('p');p.textContent=L.w.done;$('w-chat').append(p)};
$('w-chci').onclick=()=>{styl??=0;$('f-balicek').selectedIndex=3;$('f-studio').value=$('w-jmeno').value.trim()||$('f-studio').value;$('kontakt').scrollIntoView();$('f-studio').focus({preventScroll:true})};
new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){ob.disconnect();if(!$('w-chat').firstChild)hraj()}},{threshold:.35}).observe($('nahled'));
/* na telefonu drží výzvu dole, kromě úvodu a kontaktu */
{const v={};const ob=new IntersectionObserver(e=>{for(const x of e)v[x.target.id]=x.isIntersecting;$('lista').classList.toggle('je',!v.uvod&&!v.kontakt)});ob.observe($('uvod'));ob.observe($('kontakt'))}

/* ---- poptávka ---- */
const text=()=>fill(L.fText,{p:$('f-balicek').value+(styl!==null&&$('f-balicek').selectedIndex===3?' ('+L.wStyle+': '+L.styles[styl]+')':''),s:$('f-studio').value.trim(),k:$('f-kanal').value,t:$('f-text').value.trim()});
$('form').onsubmit=e=>{e.preventDefault();const t=encodeURIComponent(text()),v=e.submitter?.value||'wa';$('msg').textContent=L.fOk;
 if(v==='mail')location.href='mailto:tetiana.kotolup.global@gmail.com?subject='+encodeURIComponent(L.title)+'&body='+t;
 else open((v==='tg'?'https://t.me/tetiana_kotolup?text=':'https://wa.me/420608317700?text=')+t,'_blank','noopener')};
$('copy').onclick=()=>navigator.clipboard.writeText(text()).then(()=>$('msg').textContent=L.fCopied,()=>$('msg').textContent=L.fFail);

/* ---- 3D galerie ---- */
const F=['19908487','4066506','6100174','27604284','7440131'],sp=$('spin');
sp.innerHTML=[...Array(10)].map((_,i)=>`<img src="foto/pexels-${F[i%5]}.jpg" alt="" draggable="false" width="744" height="992" style="transform:rotateY(${i*36}deg) translateZ(var(--z))">`).join('');
{const im=[...sp.children];let a=-12,goal=null,vel=0,drag=null,vis=true,rf=0,last=0;
const paint=()=>{sp.style.transform=`translateZ(calc(var(--z)*-1)) rotateX(-5deg) rotateY(${a}deg)`;im.forEach((e,i)=>{const c=Math.cos((i*36+a)*Math.PI/180);e.style.filter=`brightness(${(.34+.66*Math.max(0,(c+.35)/1.35)).toFixed(2)})`})};
const tick=t=>{rf=0;const d=Math.min(50,t-last);last=t;if(goal!==null){a+=(goal-a)*.12;if(Math.abs(goal-a)<.1){a=goal;goal=null}}else if(drag===null){a+=vel;vel*=.95;if(!calm)a-=d*.007}paint();if(vis&&(!calm||goal!==null||Math.abs(vel)>.02))rf=requestAnimationFrame(tick)};
const go=()=>{if(!rf){last=performance.now();rf=requestAnimationFrame(tick)}};
const step=k=>{goal=Math.round(((goal??a)+k*36)/36)*36;vel=0;if(calm){a=goal;goal=null;paint()}else go()};
$('prev').onclick=()=>step(1);$('next').onclick=()=>step(-1);
$('ring').onpointerdown=e=>{drag=e.clientX;goal=null;vel=0;$('ring').setPointerCapture(e.pointerId)};
$('ring').onpointermove=e=>{if(drag===null)return;vel=(e.clientX-drag)*.22;a+=vel;drag=e.clientX;paint()};
$('ring').onpointerup=$('ring').onpointercancel=()=>{drag=null;go()};
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go()}).observe($('ring'));paint()}

/* ---- jazyky ---- */
function lang(l){L=I18N[l]||I18N.cs;l=I18N[l]?l:'cs';root.lang=l;mem('pramen-lang',l);document.title=L.title;
 document.querySelector('meta[name=description]').content=L.lead;
 for(const e of document.querySelectorAll('[data-i]'))e.textContent=L[e.dataset.i];
 for(const e of document.querySelectorAll('[data-ia]'))e.setAttribute('aria-label',L[e.dataset.ia]);
 for(const b of document.querySelectorAll('[data-l]'))b.setAttribute('aria-pressed',b.dataset.l===l);
 document.querySelectorAll('.face').forEach((e,i)=>{[e.querySelector('h3').textContent,e.querySelector('p').textContent]=L.cards[i]});
 $('steps').innerHTML=L.steps.map(([h,p],i)=>`<li><b>${i+1}</b><h3>${h}</h3><p>${p}</p></li>`).join('');
 $('safe').innerHTML=L.safe.map(([h,p])=>`<li><h3>${h}</h3><p>${p}</p></li>`).join('');
 $('faq').innerHTML=L.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
 $('vs').innerHTML=`<div class="hd"><b></b><span>${L.vsH[0]}</span><em>${L.vsH[1]}</em></div>`+L.vs.map(([a,b,c])=>`<div><b>${a}</b><span>${b}</span><em>${c}</em></div>`).join('');
 $('packs').innerHTML=L.packs.map(([n,w,p,e,li,b],i)=>`<article class="pack${i===2?' on':''}">${i===2?`<mark>${L.best}</mark>`:''}<h3>${n}</h3><p class="who">${w}</p><p class="cena">${p}</p><p class="eur">${e}${i<2?', '+L.once:''}</p><ul>${li.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn${i===2?' fill':''}" type="button">${b}</button></article>`).join('');
 const bal=Math.max(0,$('f-balicek').selectedIndex);$('f-balicek').replaceChildren(...[L.f0x,...L.packs.map(p=>p[0]+', '+p[2])].map(x=>new Option(x,x)));$('f-balicek').selectedIndex=bal;
 $('packs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{$('f-balicek').selectedIndex=i+1;$('kontakt').scrollIntoView();$('f-studio').focus({preventScroll:true})});
 const k=Math.max(0,$('f-kanal').selectedIndex);$('f-kanal').replaceChildren(...L.f2o.map(x=>new Option(x,x)));$('f-kanal').selectedIndex=k;
 $('w-jmeno').placeholder=L.wPh;nahled();if($('w-chat').firstChild)hraj();
 [...sp.children].forEach((e,i)=>e.alt=i<5?L.alts[i]:'');$('msg').textContent='';hudbaText();calc();begin(true)}
for(const b of document.querySelectorAll('[data-l]'))b.onclick=()=>lang(b.dataset.l);

/* ---- hudba: místní MP3 se začne načítat až po klepnutí ---- */
const track=$('skladba'),musicButton=$('hudba'),aura=$('aura'),notice=$('hudbaMsg');
let ctx,analyser,bins,frame=0,pulse=0,level=0,lastBeat=0,playing=false,failed=false;
function hudbaText(){
 const active=!track.paused&&!failed, label=active?L.musicOff:L.music;
 musicButton.querySelector('span').textContent=label;
 musicButton.setAttribute('aria-label',label);
 musicButton.title=label;
 musicButton.setAttribute('aria-pressed',String(active));
 musicButton.setAttribute('aria-busy',String(active&&!playing));
 notice.textContent=failed?L.musicError:'';
}
// Zvuk připojíme přímo na výstup. Analyzátor jen čte nízké frekvence.
function connectSound(){
 const AudioCtx=window.AudioContext||window.webkitAudioContext;
 if(calm||!AudioCtx)return;
 try{
  ctx??=new AudioCtx();
  const attach=()=>{
   if(analyser||ctx.state!=='running')return;
   const node=ctx.createAnalyser();
   node.fftSize=1024;
   node.smoothingTimeConstant=.4;
   node.maxDecibels=0;
   const source=ctx.createMediaElementSource(track);
   source.connect(ctx.destination);
   source.connect(node);
   bins=new Uint8Array(node.frequencyBinCount);
   analyser=node;
  };
  if(ctx.state==='running')attach();
  else ctx.resume().then(attach).catch(()=>{}); // Bez analyzátoru zůstane běžné přehrávání.
 }catch{} // Některé prohlížeče podporují jen HTML audio.
}
// Jeden odečet na snímek pro záři, tlačítko a všechna viditelná plátna.
function soundFrame(ms){
 const dt=Math.max(0,Math.min(100,ms-lastBeat));lastBeat=ms;
 let beat=.35+.25*Math.sin(track.currentTime*4);
 if(analyser&&ctx.state==='running'){
  analyser.getByteFrequencyData(bins);
  const end=Math.ceil(180*analyser.fftSize/ctx.sampleRate);
  let peak=0;
  for(let i=1;i<=end;i++)peak=Math.max(peak,bins[i]);
  beat=Math.max(0,(peak-115)/140)**2;
 }
 pulse+=(beat-pulse)*Math.min(1,dt/(beat>pulse?35:170));
 const value=pulse.toFixed(3);
 aura.style.setProperty('--puls',value);
 musicButton.style.setProperty('--puls',value);
 frame=requestAnimationFrame(soundFrame);
}
let lastFrame=0;
function takt(ms){
 const dt=Math.min(100,ms-lastFrame);
 if(dt>0){lastFrame=ms;level+=((playing&&!calm?1:0)-level)*Math.min(1,dt/550)}
 return [level,pulse];
}
function setPlaying(on){
 playing=on;
 const animate=playing&&!calm;
 root.classList.toggle('hraje',animate);
 if(animate&&!frame){lastBeat=performance.now();frame=requestAnimationFrame(soundFrame)}
 if(!animate){
  cancelAnimationFrame(frame);frame=0;pulse=0;
  aura.style.removeProperty('--puls');
  musicButton.style.removeProperty('--puls');
 }
 hudbaText();
}
function musicError(){failed=true;track.pause();setPlaying(false)}
track.addEventListener('playing',()=>{if(!track.paused)setPlaying(true)});
for(const type of ['pause','waiting','ended'])track.addEventListener(type,()=>setPlaying(false));
track.addEventListener('error',musicError);
musicButton.onclick=()=>{
 if(!track.paused){track.pause();setPlaying(false);return}
 failed=false;
 if(!track.src||track.error)track.src=track.dataset.src;
 connectSound();
 track.play().catch(err=>{if(err.name!=='AbortError')musicError()});
 hudbaText();
};
lang(new URLSearchParams(location.search).get('lang')||mem('pramen-lang')||'cs');

/* ---- lesk skla pod prstem ---- */
addEventListener('pointermove',e=>{const h=e.target.closest?.('.btn,.gl,.sh'),b=h?.matches('.sh')?h.querySelector('.gl'):h;if(!b)return;const r=h.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)/r.width*100+'%');b.style.setProperty('--my',(e.clientY-r.top)/r.height*100+'%')},{passive:true});

/* ---- naklánění ---- */
if(!calm&&matchMedia('(hover:hover)').matches)for(const e of document.querySelectorAll('[data-tilt]')){const o=e.querySelector('.sol')||e,k=+e.dataset.tilt;
 e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect();o.style.setProperty('--ry',((v.clientX-r.left)/r.width-.5)*2*k+'deg');o.style.setProperty('--rx',-((v.clientY-r.top)/r.height-.5)*2*k+'deg')});
 e.addEventListener('pointerleave',()=>{o.style.removeProperty('--ry');o.style.removeProperty('--rx')})}

/* ---- tempo: na slabším počítači sníží rozlišení pláten a vypne rozmazané sklo ---- */
let Q=1,ema=16,cnt=0,lastT=0;const resizers=[];
function pace(ms){const d=ms-lastT;lastT=ms;if(d<=0||d>250)return;ema+=(d-ema)*.08;if(++cnt>18&&ema>36&&Q>.5){Q=Q>.8?.72:.5;root.classList.add('lite');ema=16;cnt=0;resizers.forEach(f=>f())}}

/* ---- živé fotografie (WebGL): cv plátno, src fotka, frag barva bodu u, ax/ay ukotvení výřezu ---- */
const HEAD='precision highp float;varying vec2 v;uniform sampler2D I;uniform vec2 S,O,P,H;uniform float T;\nvec4 ladit(vec3 c,vec2 u){float g=smoothstep(.10,.45,c.r-c.b),s=u.x*2.2+u.y*1.4-T*.35;vec3 h=mix(mix(vec3(1.,.50,.62),vec3(.78,.52,1.),.5+.5*sin(s*3.1)),vec3(1.,.74,.42),.5+.5*sin(s*2.3+2.));return vec4(c*(1.+H.x*(.03+.12*H.y))+H.x*(c*g*(h-.62)*(.35+.35*H.y)+h*.022*(.5+H.y)),1.);}\n';
function foto(cv,src,frag,ax,ay,dust){
const gl=cv.getContext('webgl',{alpha:true,antialias:false});if(!gl)return cv.remove();
const mk=(v,f)=>{const p=gl.createProgram();for(const [t,c] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,c);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(src,gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);return p};
const A=mk('attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',HEAD+frag);
const B=dust&&mk(`attribute vec4 a;uniform vec2 P;uniform float T,D;varying float k;void main(){float z=a.z;vec2 p=vec2(mod(a.x+T*.010*(.3+z)+1.,2.)-1.,mod(a.y+T*.022*(.3+z)+1.,2.)-1.);p+=P*vec2(-1.,1.)*.10*z;k=(.35+.65*sin(T*(.6+a.w)+a.w*40.)*.5+.3)*z;gl_Position=vec4(p,0.,1.);gl_PointSize=D*(1.2+z*z*7.);}`,'precision mediump float;varying float k;void main(){float d=distance(gl_PointCoord,vec2(.5));float o=smoothstep(.5,.0,d)*k*.75;gl_FragColor=vec4(vec3(1.,.72,.42)*o,o);}');
const q=gl.createBuffer(),d=gl.createBuffer(),N=innerWidth<760?50:110;gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
gl.bindBuffer(gl.ARRAY_BUFFER,d);gl.bufferData(gl.ARRAY_BUFFER,Float32Array.from({length:N*4},(_,i)=>i%4<2?Math.random()*2-1:Math.random()),gl.STATIC_DRAW);
const loc=(p,s)=>Object.fromEntries([...s].map(n=>[n,gl.getUniformLocation(p,n)])),UA=loc(A,'SOPTH'),UB=B&&loc(B,'PTD'),aA=gl.getAttribLocation(A,'a'),aB=B?gl.getAttribLocation(B,'a'):0;
let on=true,rf=0,x=0,y=0,tx=0,ty=0,ready=false,dp=1,tt=0,t0=0;const im=new Image();
const size=()=>{const b=cv.getBoundingClientRect();dp=Math.min(devicePixelRatio||1,1.5)*Q;cv.width=Math.max(1,b.width*dp);cv.height=Math.max(1,b.height*dp);gl.viewport(0,0,cv.width,cv.height)};
const draw=t=>{rf=0;if(!ready)return;pace(t);const mu=takt(t);t/=1000;tt+=Math.min(.1,Math.max(0,t-t0))*(1+mu[0]*.55);t0=t;x+=(tx-x)*.06;y+=(ty-y)*.06;const r=cv.width/cv.height/(im.width/im.height),sx=Math.min(1,r),sy=Math.min(1,1/r);
 gl.disable(gl.BLEND);gl.useProgram(A);gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.enableVertexAttribArray(aA);gl.vertexAttribPointer(aA,2,gl.FLOAT,false,0,0);
 gl.uniform2f(UA.S,sx,sy);gl.uniform2f(UA.O,(1-sx)*ax,(1-sy)*ay);gl.uniform2f(UA.P,x,y);gl.uniform1f(UA.T,tt);gl.uniform2f(UA.H,...mu);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
 if(B){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(B);gl.bindBuffer(gl.ARRAY_BUFFER,d);gl.enableVertexAttribArray(aB);gl.vertexAttribPointer(aB,4,gl.FLOAT,false,0,0);gl.uniform2f(UB.P,x,y);gl.uniform1f(UB.T,t);gl.uniform1f(UB.D,dp);gl.drawArrays(gl.POINTS,0,N)}
 if(on&&!calm)rf=requestAnimationFrame(draw)};
const kick=()=>{if(!rf)rf=requestAnimationFrame(draw)};
im.onload=()=>{try{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);ready=true;size();kick()}catch{cv.remove()}};im.src=src;
resizers.push(size);new ResizeObserver(()=>{size();kick()}).observe(cv);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(cv);
cv.parentElement.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect();tx=(e.clientX-b.left)/b.width*2-1;ty=(e.clientY-b.top)/b.height*2-1;if(!calm){cv.parentElement.style.setProperty('--px',tx);cv.parentElement.style.setProperty('--py',ty)}});
cv.addEventListener('webglcontextlost',()=>cv.remove());
}
foto($('live'),'foto/hero.jpg',`vec3 pic(vec2 u){
 float w=smoothstep(.70,1.,u.x),l=smoothstep(.56,.49,u.x)*smoothstep(.2,.45,u.y)*smoothstep(.47,.49,u.x);
 u+=w*vec2(.007*sin(u.y*10.-T*1.15+u.x*7.),.013*sin(u.x*13.-T*1.5+u.y*4.))+l*.004*vec2(sin(T*1.3+u.y*16.),0.);
 vec3 c=texture2D(I,clamp(u,.001,.999)).rgb;
 float cu=smoothstep(.14,.40,c.r-c.b)*smoothstep(.62,.72,u.x),b=(u.x+u.y*.35-mod(T*.16,2.4)+.35)*7.;
 return c+c*cu*.75*exp(-b*b);}
void drop(inout vec3 c,vec2 u,vec2 o,float R,float k){
 o+=vec2(.008*sin(T*.5+k),.020*sin(T*.7+k*2.))-P*.02*k;vec2 d=(u-o)*vec2(1.78,1.);d.x*=1.+.05*sin(T*1.1+k);float q=length(d)/R;
 float sh=smoothstep(1.35,.9,length(d-vec2(.0,.02))/R);c*=1.-.35*sh;
 if(q<1.){vec2 n=d/R;float z=sqrt(1.-q*q);vec3 N=vec3(n,z);vec2 f=u-n*vec2(.56,1.)*R*(.35+1.5*pow(q,3.));
  vec3 g=vec3(pic(f+n*.004).r,pic(f).g,pic(f-n*.004).b)*1.12+.025;
  float fr=pow(1.-z,2.6),hi=pow(max(0.,dot(N,normalize(vec3(-.5,-.62,.6)))),46.),lo=pow(max(0.,dot(N,normalize(vec3(.55,.66,.35)))),9.);
  g+=vec3(1.,.86,.70)*(fr*.55+hi*1.1+lo*.38);c=mix(c,g,smoothstep(1.,.975,q));}}
void main(){vec2 u=v*S+O;
 float near=smoothstep(.42,.04,distance((u-vec2(.66,.5))*vec2(1.,.62),vec2(0.)));
 u+=P*(.004+.013*near);u=(u-.5)*.975+.5;
 vec3 c=pic(u);drop(c,u,vec2(.455,.235),.085,1.);drop(c,u,vec2(.835,.70),.115,1.7);drop(c,u,vec2(.945,.30),.062,2.6);drop(c,u,vec2(.500,.660),.040,.6);
 gl_FragColor=ladit(c,u);}`,.74,.3,true);

/* vlasy se vlní, ustupují před kurzorem, přes ně jde lesk a vedle nich plynou tenké zlaté prameny */
foto($('vlasy'),'foto/vlasy.jpg',`
float nit(vec2 u,float k){float s=u.x*(3.1+k*.35)+T*(.16+k*.025)+k*2.1,y=.18+k*.085+.13*sin(s)+.035*sin(s*2.7-T*.3);
 float w=smoothstep(.27,.50,u.x)*smoothstep(1.,.62,u.x);return smoothstep(.0021,.0002,abs(u.y-y)/sqrt(1.+pow(.13*(3.1+k*.35)*cos(s),2.)))*w*(.35+.65*pow(.5+.5*sin(u.x*5.-T*.9+k*1.7),3.));}
void main(){vec2 u=v*S+O,m=(P*.5+.5)*S+O;u+=P*.006;u=(u-.5)*.97+.5;
 float w=smoothstep(.40,.72,u.x+(u.y-.5)*.12);
 vec2 q=u+w*vec2(.0085*sin(u.y*7.5-T*.85+u.x*5.)+.003*sin(u.y*19.-T*1.6),.006*sin(u.x*10.-T*.7+u.y*4.));
 vec2 d=(u-m)*vec2(1.78,1.);q-=d*vec2(.56,1.)*exp(-dot(d,d)*22.)*.10*w;
 vec3 c=texture2D(I,clamp(q,.001,.999)).rgb;
 float g=smoothstep(.12,.42,c.r-c.b),b=(q.x+q.y*.45-mod(T*.13,2.2)+.25)*6.;
 c+=c*g*(.38*exp(-b*b)+.20*exp(-dot(d,d)*7.))*(1.15-c.r);
 float n=0.;for(int i=0;i<8;i++)n+=nit(u,float(i));
 c+=vec3(1.,.74,.46)*n*.55*(1.-g*.7);gl_FragColor=ladit(c,u);}`,.88,.4,true);

/* kolo trezoru se otáčí po 60° (šest ramen, proto se smyčka nepozná), po kovu běží světlo, hedvábí se vlní */
foto($('trezor'),'foto/trezor.jpg',`
const vec2 Z=vec2(1672.,941.),C=vec2(465.,417.);
vec3 tx(vec2 p){return texture2D(I,clamp(p/Z,.001,.999)).rgb;}
vec3 kolo(vec2 p,float a){float s=sin(a),c=cos(a);return tx(C+mat2(c,-s,s,c)*(p-C));}
void main(){vec2 u=v*S+O;u+=P*.005;u=(u-.5)*.985+.5;vec2 p=u*Z;float r=length(p-C),R=length(p-vec2(465.,420.));
 float si=smoothstep(352.,385.,R)*smoothstep(.25,.12,u.x)*smoothstep(.88,.76,u.y),po=smoothstep(.845,.90,u.y);
 vec2 q=p+si*vec2(9.*sin(p.y*.012-T*.8+p.x*.01),6.*sin(p.x*.02-T*.6))+po*vec2(2.4*sin(p.y*.35+T*1.4),0.);
 vec3 c=tx(q);
 float f=fract(T/7.),e=smoothstep(.0,.62,f);e=e*e*(3.-2.*e);float th=e*1.0471976;
 float in1=smoothstep(249.,245.,r)*smoothstep(100.5,103.5,r);
 if(in1>0.)c=mix(c,mix(kolo(p,th),kolo(p,th-1.0471976),e),in1);
 float ko=smoothstep(.10,.38,c.r-c.b)*step(R,348.),a=atan(p.y-C.y,p.x-C.x);
 float l1=pow(max(0.,cos((a-T*.55)*.5)),70.),l2=pow(max(0.,cos((a-T*.55-3.14159)*.5)),120.),mm=pow(max(0.,cos((a-atan(P.y,P.x+.55))*.5)),26.);
 c+=c*ko*(1.15*l1+.6*l2+.45*mm*min(1.,length(P)*2.))*smoothstep(90.,250.,r);
 float kl=smoothstep(.16,.05,c.r)*smoothstep(50.,38.,r);c+=vec3(1.,.66,.30)*kl*(.26+.18*sin(T*1.3));
 c+=vec3(1.,.60,.28)*exp(-r*r/5200.)*.10*(.6+.4*sin(T*1.3));
 gl_FragColor=ladit(c,u);}`,.02,.45,true);

/* ---- tenké linie v závěru: tři stuhy vlasových čar, které se kroutí a uhýbají kurzoru (polohu počítá grafická karta) ---- */
{const cv=$('linie'),gl=cv.getContext('webgl',{alpha:true,antialias:true});
if(!gl)cv.remove();else{
const p=gl.createProgram();for(const [t,c] of [[gl.VERTEX_SHADER,`attribute vec2 a;uniform vec2 R,m;uniform float T,ex;uniform vec2 H;uniform vec4 b;uniform vec3 c0,c1,c2;varying vec4 k;
void main(){float s=a.x,o=a.y,ph=b.w,f=b.z,tw=cos(s*5.*f+T*.22+ph);
 float y=R.y*b.x+R.y*b.y*sin(s*4.2*f+T*.16+ph)+o*tw*R.y*.17+o*o*60.*sin(s*9.+T*.3+ph),x=s*R.x;
 vec2 d=vec2(x,y)-m;y+=d.y/sqrt(d.y*d.y+2500.)*46.*ex*exp(-dot(d,d)/15000.);
 vec3 c=s<.5?mix(c0,c1,smoothstep(.12,.5,s)):mix(c1,c2,smoothstep(.5,.88,s));
 y+=H.x*(5.+15.*H.y)*sin(s*26.-T*2.2+o*7.)*smoothstep(0.,.3,s);c=mix(c,.62+.38*cos(6.2832*(s*1.1+o*.6-T*.05+vec3(0.,.33,.67))),H.x*.6);
 float al=(.55+.30*H.x)*(1.-abs(o)*1.3)*smoothstep(0.,.18,s)*smoothstep(1.,.82,s);k=vec4(c*al,al);
 gl_Position=vec4(x/R.x*2.-1.,1.-y/R.y*2.,0.,1.);}`],[gl.FRAGMENT_SHADER,'precision mediump float;varying vec4 k;void main(){gl_FragColor=k;}']]){const h=gl.createShader(t);gl.shaderSource(h,c);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
gl.linkProgram(p);gl.useProgram(p);
const K=innerWidth<760?16:30,M=140,v=[];for(let i=0;i<K;i++)for(let j=0;j<M;j++)v.push(j/(M-1),i/(K-1)-.5);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const u=Object.fromEntries(['R','m','T','ex','H','b','c0','c1','c2'].map(n=>[n,gl.getUniformLocation(p,n)])),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const S=[[[.20,.10,.9,0],['#dc8d55','#f3d3a6','#b0563f']],[[.55,.16,1.2,2.1],['#8e5bd0','#ecb27f','#e27a8f']],[[.86,.09,.8,4.2],['#4fb0b5','#f3d3a6','#dc8d55']]].map(([b,c])=>[b,c.map(rgb)]);
let w=1,h=1,on=false,rf=0,mx=-999,my=-999,ex=0;
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5)*Math.max(.72,Q);w=r.width||1;h=r.height||1;cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height)};
const draw=ms=>{rf=0;pace(ms);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(u.R,w,h);gl.uniform2f(u.m,mx,my);gl.uniform1f(u.T,ms/1000);gl.uniform1f(u.ex,ex);gl.uniform2f(u.H,...takt(ms));
 const dark=root.dataset.theme!=='light';
 for(const [b,c] of S){gl.uniform4fv(u.b,b);c.forEach((x,i)=>gl.uniform3fv(u['c'+i],dark?x:x.map(q=>q*.80)));for(let i=0;i<K;i++)gl.drawArrays(gl.LINE_STRIP,i*M,M)}
 ex*=.985;if(on&&!calm)rf=requestAnimationFrame(draw)};
const kick=()=>{if(!rf)rf=requestAnimationFrame(draw)};
resizers.push(size);new ResizeObserver(()=>{size();kick()}).observe(cv);new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)kick()}).observe(cv);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;ex=Math.min(1,ex+.08)});
cv.addEventListener('webglcontextlost',()=>cv.remove());if(calm)$('mode').addEventListener('click',kick)}}

/* ---- barevná stopa myši: svazek tenkých nití ---- */
if(!calm&&matchMedia('(hover:hover) and (pointer:fine)').matches){const cv=$('mys'),c=cv.getContext('2d'),N=16,M=34;let x=0,y=0,rf=0,seen=-1e9,hue=0,w,h;
const T=[...Array(N)].map((_,i)=>({k:.30+i*.011,f:.50+i*.008,v:[0,0],p:[]}));
const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
const draw=ms=>{rf=0;c.clearRect(0,0,w,h);const a=Math.max(0,1-Math.max(0,ms-seen-160)/1100),light=root.dataset.theme==='light';hue=(hue+1.1)%360;
 c.globalCompositeOperation=light?'source-over':'lighter';c.lineCap='round';c.lineWidth=.55;
 T.forEach((t,i)=>{const p=t.p,a0=i/N*6.283+ms*.002;t.v[0]=(t.v[0]+(x+Math.cos(a0)*11-p[0][0])*t.k)*t.f;t.v[1]=(t.v[1]+(y+Math.sin(a0)*11-p[0][1])*t.k)*t.f;p[0][0]+=t.v[0];p[0][1]+=t.v[1];
  for(let j=1;j<M;j++){p[j][0]+=(p[j-1][0]-p[j][0])*(.54-i*.009);p[j][1]+=(p[j-1][1]-p[j][1])*(.54-i*.009)}
  if(!a)return;const g=c.createLinearGradient(...p[0],...p[M-1]),H=hue+i*14;g.addColorStop(0,`hsl(${H} 90% ${light?46:72}% / ${(light?.55:.42)*a})`);g.addColorStop(1,`hsl(${H+90} 85% ${light?52:66}% / 0)`);c.strokeStyle=g;
  c.beginPath();c.moveTo(...p[0]);for(let j=1;j<M-1;j++)c.quadraticCurveTo(...p[j],(p[j][0]+p[j+1][0])/2,(p[j][1]+p[j+1][1])/2);c.stroke()});
 if(a)rf=requestAnimationFrame(draw)};
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const cold=performance.now()-seen>1250;x=e.clientX;y=e.clientY;seen=performance.now();if(cold)for(const t of T){t.p=[...Array(M)].map(()=>[x,y]);t.v=[0,0]}if(!rf)rf=requestAnimationFrame(draw)},{passive:true})}
}
