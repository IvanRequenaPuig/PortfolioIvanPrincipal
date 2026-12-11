(()=>{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
gsap.registerPlugin(ScrollTrigger);
const fine=matchMedia('(pointer:fine)').matches, reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let lang='es';
const L=(es,en)=>lang==='en'?en:es;

/* ---------- ribbons / marquees ---------- */
const star='<span class="s">★</span>';
$$('.track[data-t]').forEach(t=>{const items=t.dataset.t.split('|').map(x=>`<span>${x}</span>${star}`).join('');t.innerHTML=items.repeat(4)});
const SK=[['html5','HTML5'],['css3','CSS3'],['javascript','JavaScript'],['laravel','Laravel'],['vuejs','Vue'],['php','PHP'],['postgresql','PostgreSQL'],['docker','Docker']];
const SK2=[['tailwindcss','Tailwind'],['bootstrap','Bootstrap'],['threejs','Three.js'],['astro','Astro'],['python','Python'],['typescript','TypeScript'],['nodejs','Node.js'],['git','Git']];
const sk=a=>a.map(([i,n])=>`<span class="sk"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${i}/${i}-original.svg" alt="" onerror="this.remove()">${n}</span>`).join('').repeat(2);
$('#sk1').innerHTML=sk(SK).repeat(2);$('#sk2').innerHTML=sk(SK2).repeat(2);

/* ---------- cursor + red trail ---------- */
if(fine){
  document.body.classList.add('has-cur');
  const cur=$('#cur'),cv=$('#trail'),cx=cv.getContext('2d');let pts=[],mx=innerWidth/2,my=innerHeight/2;
  const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs);
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;pts.push({x:mx,y:my,t:performance.now()})});
  gsap.ticker.add(()=>{
    cur.style.transform=`translate(${mx-3}px,${my-2}px)`;
    const n=performance.now();pts=pts.filter(p=>n-p.t<520);cx.clearRect(0,0,cv.width,cv.height);
    for(let i=1;i<pts.length;i++){const a=1-(n-pts[i].t)/520;cx.strokeStyle=`rgba(255,45,32,${a})`;cx.lineWidth=2+a*4;cx.lineCap='round';cx.beginPath();cx.moveTo(pts[i-1].x,pts[i-1].y);cx.lineTo(pts[i].x,pts[i].y);cx.stroke()}
  });
}

/* ---------- loader ---------- */
const pctEl=$('#pct'),o={v:0};
gsap.to('.loader-name span',{clipPath:'inset(0 0 0% 0)',duration:.9,stagger:.18,ease:'power3.out'});
gsap.to(o,{v:100,duration:2.2,ease:'power1.inOut',onUpdate:()=>pctEl.textContent=Math.round(o.v),onComplete:()=>{
  gsap.timeline()
   .to('#loader',{yPercent:-100,duration:.9,ease:'power4.inOut',delay:.25})
   .add(()=>{document.body.classList.remove('is-loading');$('#loader').remove();ScrollTrigger.refresh()},'-=.3')
   .to('#nav',{opacity:1,duration:.6},'-=.2')
   .from('.bgname span',{yPercent:60,opacity:0,duration:1,stagger:.12,ease:'power3.out'},'-=.8')
   .from('#phA',{y:120,opacity:0,duration:1,ease:'power3.out'},'-=.8')
   .from('.hero-left>*,.hero-right>*',{y:30,opacity:0,stagger:.08,duration:.7},'-=.5');
}});

/* ---------- hero: scroll turns the character ---------- */
const A=$('#phA'),B=$('#phB'),C=$('#phC');
gsap.set(B,{autoAlpha:0,rotationY:-80});gsap.set(C,{autoAlpha:0,rotationY:-80,scaleX:-1});
// If you add assets/img/ivanEspalda.png the back view uses the real photo; otherwise a dark silhouette is used.
const back=new Image();back.onload=()=>{C.src=back.src;C.classList.remove('sil');gsap.set(C,{scaleX:1})};back.src='assets/img/ivanEspalda.png';
if(!reduce){
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#hero',start:'top top',end:'+=420%',pin:true,scrub:.7}});
  tl.fromTo('.w1',{autoAlpha:0,y:90,scale:.85},{autoAlpha:1,y:0,scale:1,duration:.6},.4)
    .fromTo('.w2',{autoAlpha:0,y:90,scale:.85},{autoAlpha:1,y:0,scale:1,duration:.6},1.0)
    .fromTo('.w3',{autoAlpha:0,y:90,scale:.85},{autoAlpha:1,y:0,scale:1,duration:.6},1.6)
    .to('.words span',{autoAlpha:0,y:-60,duration:.5,stagger:.1},3.0)
    .to(A,{rotationY:75,autoAlpha:0,duration:1.1},2.6)
    .to(B,{rotationY:0,autoAlpha:1,duration:1.1},3.0)
    .to('.back',{xPercent:-8,duration:5},0).to('.front',{xPercent:6,duration:5},0)
    .to(B,{rotationY:80,autoAlpha:0,duration:1.1},5.0)
    .to(C,{rotationY:0,autoAlpha:1,duration:1.1},5.4)
    .to('.bgname .solid',{color:'#b7b4ad',duration:1},5.2)
    .to('.hero-left,.hero-right,.scroll-hint',{autoAlpha:0,duration:.6},.2)
    .to({},{duration:1.2},6.5);
}
const rot=['CODEADOR','CREADOR','ARREGLADOR','CONSTRUCTOR'],rotEn=['CODER','MAKER','FIXER','BUILDER'];let ri=0;
setInterval(()=>{ri=(ri+1)%4;$('#rot').textContent=(lang==='en'?rotEn:rot)[ri]},2200);

/* ---------- stats ---------- */
$$('[data-to]').forEach(el=>{const to=+el.dataset.to,s={v:0};
  ScrollTrigger.create({trigger:el,start:'top 85%',once:true,onEnter:()=>gsap.to(s,{v:to,duration:2,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(s.v)})})});

/* ---------- about: text fills as you scroll ---------- */
const ABOUT={es:'Soy Iván, desarrollador full stack con 5+ años creando webs, apps y videojuegos que funcionan y que se ven bien.',en:"I'm Iván, a full-stack developer with 5+ years building websites, apps and games that work and look good."};
const KEYS=/^(webs,|apps|videojuegos|websites,|games)/i;
function buildAbout(){const h=$('#aboutH');h.innerHTML=ABOUT[lang].split(' ').map(w=>`<span class="wd${/webs,|apps|videojuegos|websites,|games/i.test(w)?' kw':''}">${w}</span>`).join(' ');
  gsap.fromTo($$('.wd',h),{color:()=>getComputedStyle(document.documentElement).getPropertyValue('--ink')==='#0d0d0d'?'#c6c1b8':'#3a3a3a'},{color:(i,t)=>t.classList.contains('kw')?'#ff2d20':getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(),stagger:.12,ease:'none',scrollTrigger:{trigger:h,start:'top 78%',end:'bottom 45%',scrub:true}})}
buildAbout();

/* ---------- projects fly-through ---------- */
const fly=$('#fly'),filt=$('#filters');let cur='all',list=[],cards=[],prog=0,mxn=0,myn=0,smx=0,smy=0;
const D=3000;
function renderCards(){
  fly.innerHTML='';list=PROJECTS.map((p,i)=>({p,i})).filter(({p})=>cur==='all'||p.fw.includes(cur)||(cur==='big'&&p.big));
  cards=list.map(({p,i},j)=>{const b=document.createElement('button');b.className='pcard';b.type='button';b.setAttribute('aria-label',p.t);
    b.innerHTML=`<img src="${p.imgs[0]}" alt="" loading="lazy"><div class="pf"><span>${p.t}</span><i class="bi bi-lightning-charge-fill"></i></div>`;
    b.onclick=()=>openModal(i,b);fly.appendChild(b);
    const a=j*2.4;return{el:b,x:Math.cos(a)*(.18+.2*((j*37)%5)/5),y:Math.sin(a*1.3)*(.16+.14*((j*53)%4)/4),r:((j*29)%9-4)*1.6,j}});
  $('#pcount').textContent=`${list.length} ${L('PROYECTOS','PROJECTS')}`;frame();
}
let auto=0,aspeed=0,hov=false,lastT=performance.now();
function frame(){
  const W=innerWidth,H=innerHeight,n=cards.length;
  // continuous loop: scroll pushes the projects towards you, and they keep coming on their own (faster while the mouse is over the section)
  const now=performance.now(),dt=Math.min(.1,(now-lastT)/1000);lastT=now;
  const open=document.getElementById('modal').classList.contains('open');
  const target=open?0:hov?.035:(fine?.01:.02);aspeed+=(target-aspeed)*.06;auto+=aspeed*dt;
  const cyc=prog*1.6+auto;
  smx+=(mxn-smx)*.06;smy+=(myn-smy)*.06;
  cards.forEach(c=>{
    const t=(((c.j/n+cyc)%1)+1)%1;const z=-D+t*(D+450);
    const fadeIn=Math.min(1,(t)/0.18),fadeOut=z>120?Math.max(0,1-(z-120)/300):1;const op=Math.max(0,Math.min(fadeIn,fadeOut));
    const par=1+(z+D)/D;
    c.el.style.opacity=op;c.el.style.pointerEvents=op>.5?'auto':'none';c.el.style.visibility=op<.01?'hidden':'visible';
    c.el.style.transform=`translate3d(calc(-50% + ${c.x*W+smx*40*par}px),calc(-50% + ${c.y*H+smy*30*par}px),${z}px) rotateZ(${c.r}deg) rotateY(${smx*-8}deg) rotateX(${smy*6}deg)`;
  });
}
gsap.ticker.add(frame);
$('#work').addEventListener('mouseenter',()=>hov=true);$('#work').addEventListener('mouseleave',()=>hov=false);
addEventListener('mousemove',e=>{mxn=e.clientX/innerWidth-.5;myn=e.clientY/innerHeight-.5});
ScrollTrigger.create({trigger:'#work',start:'top top',end:()=>'+='+Math.max(2200,list.length*340),pin:true,scrub:.6,invalidateOnRefresh:true,onUpdate:s=>prog=s.progress*0.98});
filt.innerHTML=FILTERS.map(([k,es,en],i)=>`<button data-k="${k}" class="${i?'':'on'}" data-es="${es}" data-en="${en}">${es}</button>`).join('');
filt.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',filt).forEach(x=>x.classList.toggle('on',x===b));cur=b.dataset.k;renderCards()};
renderCards();

/* ---------- modal with FLIP open/close ---------- */
const M=$('#modal'),P=$('.m-panel'),mainBox=$('#mMain');let idx=0,srcEl=null;
function fill(i){
  const p=PROJECTS[i];idx=i;
  $('#mTag').textContent=p.k[lang].toUpperCase();$('#mTitle').textContent=p.t;$('#mDesc').textContent=p.d[lang];
  $('#mFeat').innerHTML=p.f[lang].map(x=>`<li>${x}</li>`).join('');
  $('#mStack').innerHTML=p.tech.map(t=>`<span class="chip">${t}</span>`).join('');
  $('#mBtns').innerHTML=(p.demo?`<a class="btn-red" href="${p.demo}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> ${L('Ver web','Visit live site')}</a>`:`<span class="btn-ghost dis">${L('Próximamente','Coming soon')}</span>`)
   +(p.gh?`<a class="btn-ghost" href="${p.gh}" target="_blank" rel="noopener"><i class="bi bi-github"></i> ${L('Código','Code')}</a>`:'')
   +(p.video?`<button class="btn-ghost" id="vidBtn"><i class="bi bi-play-fill"></i> ${L('Ver vídeo','Watch video')}</button>`:'');
  const show=s=>{mainBox.innerHTML=`<img src="${s}" alt="${p.t}">`};show(p.imgs[0]);
  $('#mTh').innerHTML=p.imgs.length>1?p.imgs.map((s,k)=>`<button class="${k?'':'on'}" data-s="${s}"><img src="${s}" alt=""></button>`).join(''):'';
  $('#mTh').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#mTh button').forEach(x=>x.classList.toggle('on',x===b));show(b.dataset.s)};
  const vb=$('#vidBtn');if(vb)vb.onclick=()=>{mainBox.innerHTML=`<video src="${p.video}" controls autoplay playsinline></video>`};
  $('#mCount').textContent=`${String(i+1).padStart(2,'0')} / ${PROJECTS.length}`;
}
function openModal(i,el){
  srcEl=el;fill(i);M.classList.add('open');M.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  const r=el.getBoundingClientRect(),pr=P.getBoundingClientRect();
  gsap.fromTo('.m-bg',{opacity:0},{opacity:1,duration:.4});
  gsap.fromTo(P,{x:r.left+r.width/2-(pr.left+pr.width/2),y:r.top+r.height/2-(pr.top+pr.height/2),scaleX:r.width/pr.width,scaleY:r.height/pr.height,borderRadius:18,opacity:0},{x:0,y:0,scaleX:1,scaleY:1,borderRadius:36,opacity:1,duration:.7,ease:'expo.out'});
  gsap.from('.m-info>*,.m-th',{y:24,opacity:0,stagger:.05,duration:.5,delay:.25});
}
function closeModal(){
  const el=srcEl&&document.body.contains(srcEl)?srcEl:null,pr=P.getBoundingClientRect(),r=el?el.getBoundingClientRect():null;
  const done=()=>{M.classList.remove('open');M.setAttribute('aria-hidden','true');document.body.style.overflow='';mainBox.innerHTML='';gsap.set(P,{clearProps:'all'})};
  gsap.to('.m-bg',{opacity:0,duration:.4});
  if(r&&r.width&&r.bottom>0&&r.top<innerHeight)gsap.to(P,{x:r.left+r.width/2-(pr.left+pr.width/2),y:r.top+r.height/2-(pr.top+pr.height/2),scaleX:r.width/pr.width,scaleY:r.height/pr.height,borderRadius:18,opacity:0,duration:.55,ease:'expo.inOut',onComplete:done});
  else gsap.to(P,{scale:.9,opacity:0,duration:.35,onComplete:done});
}
const step=d=>{const n=(idx+d+PROJECTS.length)%PROJECTS.length;gsap.to('.m-grid',{opacity:0,x:-20*d,duration:.18,onComplete:()=>{fill(n);gsap.fromTo('.m-grid',{opacity:0,x:20*d},{opacity:1,x:0,duration:.3})}})};
$('#mx').onclick=closeModal;$('.m-bg').onclick=closeModal;$('#mPrev').onclick=()=>step(-1);$('#mNext').onclick=()=>step(1);
addEventListener('keydown',e=>{if(!M.classList.contains('open'))return;if(e.key==='Escape')closeModal();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});

/* ---------- reveal on skills/experience (single, subtle) ---------- */
gsap.from('.big,.huge',{y:60,opacity:0,duration:.9,ease:'power3.out',stagger:.1,scrollTrigger:{trigger:'#skills',start:'top 80%'}});

/* ---------- contact form ---------- */
const fm=$('#fm');fm.oninput=()=>$('#cnt').textContent=fm.value.length;
$('#form').onsubmit=e=>{e.preventDefault();let ok=true;
  [['fn',v=>v.trim()],['fe',v=>/^\S+@\S+\.\S+$/.test(v)],['fm',v=>v.trim()]].forEach(([id,f])=>{const el=$('#'+id);const g=f(el.value);el.closest('.fld').classList.toggle('bad',!g);if(!g)ok=false});
  const m=$('#fmsg');if(!ok){m.textContent=L('Revisa los campos marcados.','Please check the highlighted fields.');m.style.color='var(--red)';return}
  const body=`${fm.value}\n\n— ${$('#fn').value}\n${$('#fe').value}${$('#fp').value?'\n'+$('#fp').value:''}`;
  location.href=`mailto:ivanrequenapuig@gmail.com?subject=${encodeURIComponent('Contacto desde tu portfolio — '+$('#fn').value)}&body=${encodeURIComponent(body)}`;
  m.style.color='var(--ink)';m.textContent=L('Abriendo tu aplicación de correo…','Opening your email app…');};

/* ---------- letters game (Matter.js) ---------- */
function initGame(){
  const {Engine,Runner,Bodies,Composite,Mouse,MouseConstraint,Events}=Matter,box=$('#play');
  const W=box.clientWidth,H=box.clientHeight,eng=Engine.create();eng.gravity.y=1.1;
  const fs=Math.max(70,Math.min(150,W*.095));
  const letters='IVÁNREQUENAPUIG'.split(''),cls=['k','r','o'];
  const items=letters.map((ch,i)=>({t:ch,c:cls[(i*7+i%3)%3],f:fs}));
  [['VUE','pill k'],['LARAVEL','pill r'],['GSAP','pill o'],['TAILWIND','pill k'],['★','dot k'],['♥','dot r']].forEach(([t,c])=>items.push({t,c,f:fs*.4,raw:c}));
  items.sort(()=>Math.random()-.5);
  const walls=[Bodies.rectangle(W/2,H+30,W*3,60,{isStatic:true}),Bodies.rectangle(-30,H/2,60,H*6,{isStatic:true}),Bodies.rectangle(W+30,H/2,60,H*6,{isStatic:true})];
  Composite.add(eng.world,walls);const sync=[];
  items.forEach((it,i)=>{
    const el=document.createElement('div');el.className='pl '+(it.raw||it.c);el.textContent=it.t;if(!it.raw)el.style.fontSize=it.f+'px';
    if(it.raw&&it.raw.startsWith('dot')){el.style.width=el.style.height=fs*.5+'px'}
    box.appendChild(el);const w=el.offsetWidth,h=el.offsetHeight*(it.raw?1:.8);
    const b=it.raw&&it.raw.startsWith('dot')?Bodies.circle(0,0,w/2,{restitution:.5,friction:.3}):Bodies.rectangle(0,0,w,h,{restitution:.4,friction:.35,frictionAir:.01,chamfer:{radius:Math.min(w,h)*.15}});
    Matter.Body.setPosition(b,{x:60+Math.random()*(W-120),y:-120-i*110});Matter.Body.setAngle(b,Math.random()*Math.PI);
    Composite.add(eng.world,b);sync.push({b,el,w,h});el.style.width=w+'px';el.style.height=el.offsetHeight+'px';
  });
  const mouse=Mouse.create(box);['mousewheel','DOMMouseScroll','wheel'].forEach(n=>mouse.element.removeEventListener(n,mouse.mousewheel));
  const mc=MouseConstraint.create(eng,{mouse,constraint:{stiffness:.2,render:{visible:false}}});Composite.add(eng.world,mc);
  Events.on(eng,'afterUpdate',()=>{sync.forEach(({b,el,w})=>{const hh=el.offsetHeight;el.style.transform=`translate(${b.position.x-w/2}px,${b.position.y-hh/2}px) rotate(${b.angle}rad)`;
    if(b.position.y>H+400||b.position.x<-400||b.position.x>W+400)Matter.Body.setPosition(b,{x:W/2,y:-100})})});
  Runner.run(Runner.create(),eng);
}
ScrollTrigger.create({trigger:'#play',start:'top 85%',once:true,onEnter:initGame});

/* ---------- extra sections: library, services, experience, education, skills, languages, certificates ---------- */
const T=o=>typeof o==='string'?o:o[lang];
const LIB=[
 [{es:'Frontend',en:'Frontend'},['Angular|angularjs|#dd0031','Bootstrap|bootstrap|#7952b3','CSS3|css3|#2965f1','HTML5|html5|#e44d26','JavaScript|javascript|#f7df1e','Next.js|nextjs|#9a9a9a|m','React|react|#61dafb','Tailwind|tailwindcss|#38bdf8','TypeScript|typescript|#3178c6','Vite|vitejs|#bd34fe','Vue.js|vuejs|#42b883','Sass|sass|#cc6699','jQuery|jquery|#0769ad','Astro|astro|#ff5d01','Three.js|threejs|#9a9a9a|m']],
 [{es:'Backend y lenguajes',en:'Backend & languages'},['Express.js|express|#9a9a9a|m','Java|java|#ea2d2e','Kotlin|kotlin|#a97bff','Laravel|laravel|#ff2d20','NestJS|nestjs|#e0234e','Node.js|nodejs|#6cc24a','PHP|php|#777bb4','Spring Boot|spring|#6db33f','Python|python|#ffd43b','C#|csharp|#9b4f96','C|c|#5c6bc0','Bash|bash|#4eaa25|m']],
 [{es:'Bases de datos',en:'Databases'},['MongoDB|mongodb|#47a248','MySQL|mysql|#4479a1','PostgreSQL|postgresql|#336791','Sequelize|sequelize|#52b0e7','SQLite|sqlite|#44a4dd','Oracle|oracle|#f80000','Firebase|firebase|#ffca28']],
 [{es:'CMS y e-commerce',en:'CMS & e-commerce'},['WordPress|wordpress|#21759b','Drupal|drupal|#0678be','Shopify|si:shopify|#7ab55c','WooCommerce|si:woocommerce|#a46497','Adobe AEM|si:adobe|#fa0f00','Dolibarr|si:dolibarr|#5b8def']],
 [{es:'Cloud y DevOps',en:'Cloud & DevOps'},['AWS|amazonwebservices|#ff9900','Git|git|#f05032','GitHub|github|#9a9a9a|m','Google Cloud|googlecloud|#4285f4','Linux|linux|#fcc624','Docker|docker|#2496ed','Postman|postman|#ff6c37']],
 [{es:'Editores y herramientas',en:'Editors & tools'},['VS Code|vscode|#007acc','IntelliJ|intellij|#fe315d','NetBeans|netbeans|#1b6ac6','Eclipse|si:eclipseide|#9d7bff','Premiere|premierepro|#9999ff']],
 [{es:'Diseño y SEO',en:'Design & SEO'},['Photoshop|photoshop|#31a8ff','Illustrator|illustrator|#ff9a00','Figma|figma|#f24e1e','Search Console|si:googlesearchconsole|#4285f4','Analytics|si:googleanalytics|#e37400','Lighthouse|si:lighthouse|#f44b21']]
];
const VAR=['original','plain','original-wordmark','plain-wordmark'];
const dv=(s,v)=>`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${s}/${s}-${v}.svg`;
const mg=n=>`<b class="mg">${n.replace(/[^A-Za-z]/g,'').slice(0,2)}</b>`;
const tile=d=>{const [n,s,c,m]=d.split('|');const u=s.startsWith('si:')?`https://cdn.simpleicons.org/${s.slice(3)}/${c.slice(1)}`:dv(s,VAR[0]);
  return `<div class="tile${m?' mono':''}" style="--c:${c}" tabindex="0"><i><img src="${u}" data-s="${s}" data-n="0" alt="" loading="lazy"></i><span>${n}</span></div>`};
// if an icon variant is missing, try the next one and finally a monogram
document.addEventListener('error',e=>{const im=e.target;if(!im.matches||!im.matches('.tile img'))return;const s=im.dataset.s;
  if(s.startsWith('si:')){im.outerHTML=mg(im.closest('.tile').textContent);return}
  const n=+im.dataset.n+1;im.dataset.n=n;if(n<VAR.length)im.src=dv(s,VAR[n]);else im.outerHTML=mg(im.closest('.tile').textContent)},true);

const SERV=[
 ['bi-window-stack',{es:'Desarrollo web a medida',en:'Custom web development'},{es:'Webs y aplicaciones diseñadas desde cero, rápidas y fáciles de mantener.',en:'Websites and apps built from scratch, fast and easy to maintain.'}],
 ['bi-cart-fill',{es:'Tiendas online',en:'Online stores'},{es:'E-commerce con carrito, cuentas de usuario y gestión de productos.',en:'E-commerce with cart, user accounts and product management.'}],
 ['bi-database-fill',{es:'Aplicaciones y bases de datos',en:'Apps and databases'},{es:'APIs REST, bases de datos SQL y NoSQL y paneles de gestión.',en:'REST APIs, SQL and NoSQL databases and admin panels.'}],
 ['bi-phone-fill',{es:'Diseño responsive',en:'Responsive design'},{es:'Interfaces que se ven y funcionan bien en móvil, tablet y ordenador.',en:'Interfaces that look and work great on mobile, tablet and desktop.'}],
 ['bi-magic',{es:'Webs interactivas y 3D',en:'Interactive and 3D websites'},{es:'Animaciones y experiencias 3D con GSAP y Three.js para destacar.',en:'Animations and 3D experiences with GSAP and Three.js to stand out.'}],
 ['bi-rocket-takeoff-fill',{es:'Despliegue y mantenimiento',en:'Deployment and maintenance'},{es:'Publicación de tu web, mejoras y soporte continuo.',en:'Publishing your site, improvements and ongoing support.'}]
];
const EXP=[
 {d:{es:'MAR 2025 — JUL 2025',en:'MAR 2025 — JUL 2025'},r:{es:'Administrador de bases de datos',en:'Database administrator'},o:'Softmedia Planner',loc:'Valencia',x:{es:'Gestión de bases de datos garantizando integridad y disponibilidad, copias de seguridad, restauraciones y optimización de consultas.',en:'Managed databases ensuring integrity and availability, backups, restorations and query optimisation.'},tg:['SQL','Oracle','MySQL']},
 {d:{es:'ENE 2019 — OCT 2025',en:'JAN 2019 — OCT 2025'},r:{es:'Desarrollador web',en:'Web developer'},o:{es:'Autónomo',en:'Self-employed'},loc:'Valencia',x:{es:'Webs completas y optimizadas (WordPress y a medida), identidad visual, banners, mantenimiento, dominios, hosting y estrategia SEO.',en:'Complete, optimised websites (WordPress and custom), visual identity, banners, maintenance, domains, hosting and SEO strategy.'},tg:['WordPress','SEO','JavaScript']},
 {d:{es:'MAR 2022 — JUL 2022',en:'MAR 2022 — JUL 2022'},r:{es:'Técnico de soporte IT',en:'IT support technician'},o:'NT Informática',loc:'Valencia',x:{es:'Soporte técnico, mantenimiento de equipos y atención a clientes.',en:'Technical support, hardware maintenance and customer service.'},tg:['Soporte','Redes']}
];
const EDU=[
 {dn:{es:'2025 — AHORA',en:'2025 — NOW'},r:{es:'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',en:'Higher Technician in Web Application Development (DAW)'},o:'IES Abastos',loc:'Valencia',x:{es:'Frontend y backend, bases de datos y despliegue de aplicaciones.',en:'Frontend and backend, databases and application deployment.'},tg:['Angular','React','Vue','Docker']},
 {dn:'2023 — 2025',r:{es:'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',en:'Higher Technician in Cross-Platform Application Development (DAM)'},o:'AulaCampus',loc:'Burjassot',x:{es:'Programación, bases de datos, desarrollo web y de aplicaciones multiplataforma.',en:'Programming, databases, web and cross-platform application development.'},tg:['Java','Kotlin','SQL']},
 {dn:'2021 — 2023',r:{es:'Técnico en Sistemas Microinformáticos y Redes',en:'Technician in Microcomputer Systems and Networks'},o:'AulaCampus',loc:'',x:{es:'Montaje y mantenimiento de equipos, redes, sistemas operativos y aplicaciones.',en:'Hardware assembly and maintenance, networks, operating systems and applications.'},tg:['Linux','Redes']}
];
const CHIPS=[['bi-people-fill',{es:'Trabajo en equipo',en:'Teamwork'}],['bi-puzzle-fill',{es:'Resolución de problemas',en:'Problem-solving'}],['bi-book-fill',{es:'Aprendizaje continuo',en:'Continuous learning'}],['bi-chat-dots-fill',{es:'Comunicación efectiva',en:'Effective communication'}],['bi-hourglass-split',{es:'Paciencia y constancia',en:'Patience and perseverance'}],['bi-headset',{es:'Atención al cliente',en:'Customer service'}],['bi-cpu-fill',{es:'Pasión por la tecnología',en:'Passion for new technologies'}],['bi-shield-check',{es:'Responsabilidad y discreción',en:'Responsibility and discretion'}]];
const LANGS=[[{es:'Español',en:'Spanish'},{es:'Nativo',en:'Native'},100],[{es:'Inglés',en:'English'},{es:'Intermedio alto (B2)',en:'Upper-intermediate (B2)'},72],[{es:'Valenciano / Catalán',en:'Valencian / Catalan'},{es:'Avanzado',en:'Advanced'},85]];
const CERTS=[
 {t:'Scrum Foundations Professional (SFPC)',o:'CertiProf',f:'assets/certs/scrum-foundation-sfpc.jpg'},
 {t:'AWS Academy Graduate · Cloud Foundations',o:'Amazon Web Services (AWS)',y:'2026',f:'assets/certs/aws-academy-cloud-foundations.jpg'},
 {t:'Campeonato Nacional AWS',o:'Amazon Web Services (AWS)',y:{es:'nov. 2025',en:'Nov 2025'},f:'assets/certs/campeonato-nacional-aws.pdf'},
 {t:{es:'Carnet de manipulador de alimentos',en:'Food handler card'},o:{es:'Manipulador de alimentos',en:'Food handling'},y:{es:'oct. 2025',en:'Oct 2025'},f:'assets/certs/manipulador-alimentos.pdf'},
 {t:'Aumenta tu productividad con Visual Studio Code',o:'OpenWebinars'},{t:'Introducción a Docker',o:'OpenWebinars'},{t:'Prototipado de webs y apps con Figma',o:'OpenWebinars'},{t:'WordPress Developer',o:'OpenWebinars'},
 {t:'Java Foundations',o:'Oracle'},{t:'Java Fundamentals',o:'Oracle'},{t:'Database Foundations',o:'Oracle'},{t:{es:'Certificación Oracle Database Design',en:'Oracle Database Design Certification'},o:'Oracle'},
 {t:'Certified Scrum Developer® (CSD®)',o:'CertiProf'},{t:'Linux Essentials',o:'Cisco'},{t:'Linux Unhatched',o:'Cisco'}
];
const row=x=>`<div class="xrow"><span class="xd"><i class="bi bi-calendar3"></i> ${T(x.d||x.dn)}</span><div class="xm"><h3>${T(x.r)}</h3><p><i class="bi bi-building"></i> <b>${T(x.o)}</b>${x.loc?' · '+x.loc:''}</p></div><div class="xr"><p>${T(x.x)}</p>${x.tg.map(t=>`<span class="chip">${t}</span>`).join('')}</div></div>`;
const certH=c=>{const y=c.y?' · '+T(c.y):'',inner=`<i class="bi ${c.f?'bi-award-fill':'bi-patch-check-fill'}"></i><span><b>${T(c.t)}</b><small>${T(c.o)}${y}</small></span>${c.f?`<em><i class="bi bi-download"></i> ${c.f.split('.').pop().toUpperCase()}</em>`:''}`;
  return `<div class="col-md-6 col-xl-4">${c.f?`<a class="cert" href="${c.f}" download target="_blank" rel="noopener">${inner}</a>`:`<div class="cert nodl">${inner}</div>`}</div>`};
function renderMore(){
  const lg=([t,a])=>`<div class="lg-grp"><h4>${T(t)}</h4><div class="tiles">${a.map(tile).join('')}</div></div>`;$('#lib').innerHTML=LIB.slice(0,2).map(lg).join('');$('#libMore').innerHTML=LIB.slice(2).map(lg).join('');libLabel();
  $('#serv').innerHTML=SERV.map(([i,t,d],k)=>`<div class="col-md-6 col-xl-4"><article class="card-s${k===0?' on':''}"><i class="bi ${i}"></i><h3>${T(t)}</h3><p>${T(d)}</p></article></div>`).join('');
  $('#expRows').innerHTML=EXP.map(row).join('');$('#eduRows').innerHTML=EDU.map(row).join('');
  $('#chips').innerHTML=CHIPS.map(([i,n])=>`<span class="chipS"><i class="bi ${i}"></i>${T(n)}</span>`).join('');
  $('#langs').innerHTML=LANGS.map(([n,l,p])=>`<div class="lng"><div class="d-flex justify-content-between"><b>${T(n)}</b><span>${T(l)}</span></div><div class="bar"><i data-p="${p}"></i></div></div>`).join('');
  $$('.bar i').forEach(b=>ScrollTrigger.create({trigger:b,start:'top 92%',once:true,onEnter:()=>gsap.to(b,{width:b.dataset.p+'%',duration:1.2,ease:'power3.out'})}));
  $('#certList').innerHTML=CERTS.filter(c=>c.f).map(certH).join('');
  const rest=CERTS.filter(c=>!c.f);$('#certMore').innerHTML=rest.map(certH).join('');certLabel();
}
const certLabel=()=>{const o=$('#certMoreWrap').classList.contains('open'),n=CERTS.filter(c=>!c.f).length;$('#certToggle').textContent=o?L('Ver menos ↑','See less ↑'):L(`Ver más (${n}) ↓`,`See more (${n}) ↓`)};
const libLabel=()=>{const o=$('#libMoreWrap').classList.contains('open'),n=LIB.slice(2).reduce((a,g)=>a+g[1].length,0);$('#libToggle').textContent=o?L('Ocultar biblioteca ↑','Hide library ↑'):L(`Ver biblioteca stack completa (+${n}) ↓`,`See the full stack library (+${n}) ↓`)};
const tgl=(w,l)=>{$(w).classList.toggle('open');l();setTimeout(()=>ScrollTrigger.refresh(),650)};
$('#certToggle').onclick=()=>tgl('#certMoreWrap',certLabel);$('#libToggle').onclick=()=>tgl('#libMoreWrap',libLabel);
renderMore();

/* ---------- six extra sections: clients, process, arcade, GitHub live, terminal, FAQ ---------- */
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const CLIENTS=[['Agronut','agronut.png','#3fae49','#ffffff'],['THC Nutrients','thc-nutrients.jpg','#d4a73a','#111111'],['Autos Trinitario','autos-trinitario.jpg','#2f7cff','#002333'],['Pizza Roma','pizza-roma.jpg','#dc1a22','#dc1a22'],['Serrano','serrano.png','#e5262d','#ffffff'],['Sheila Valero','sheila-valero.jpg','#2bb5a8','#ffffff']];
const STEPS=[
 [{es:'Idea y briefing',en:'Idea & briefing'},{es:'Hablamos de tu objetivo, tu público y lo que necesitas. Salimos con alcance, plazos y presupuesto claros.',en:'We talk about your goal, your audience and what you need. We leave with a clear scope, timeline and budget.'},{es:'1–2 días',en:'1–2 days'}],
 [{es:'Diseño',en:'Design'},{es:'Estructura, estilo y prototipo de las pantallas clave para que veas el resultado antes de programarlo.',en:'Structure, style and a prototype of the key screens so you see the result before it is coded.'},{es:'3–5 días',en:'3–5 days'}],
 [{es:'Desarrollo',en:'Development'},{es:'Programo la web o la app, con revisiones intermedias para que puedas opinar sobre la marcha.',en:'I build the site or app, with check-ins along the way so you can give feedback as it grows.'},{es:'1–3 semanas',en:'1–3 weeks'}],
 [{es:'Entrega y soporte',en:'Launch & support'},{es:'Pruebas, publicación y formación básica. Después sigo disponible para mejoras y mantenimiento.',en:'Testing, deployment and basic training. Afterwards I stay available for improvements and maintenance.'},{es:'1–2 días + soporte',en:'1–2 days + support'}]
];
const GAMES=[
 {t:'Aleteo',u:'https://aleteo.netlify.app/',img:'assets/projects/aleteo-1.webp',h:{es:'Pulsa o toca para aletear y esquiva los tubos.',en:'Click or tap to flap and dodge the pipes.'}},
 {t:'Neon Stack',u:'https://neonstackjuego.netlify.app/',img:'assets/projects/neonstack-1.webp',h:{es:'Teclado o pantalla táctil. Los controles están en el menú del juego.',en:'Keyboard or touch. Controls are in the game menu.'}}
];
const FAQ=[
 [{es:'¿Cuánto tarda un proyecto?',en:'How long does a project take?'},{es:'Una web de presentación suele estar lista en 1–3 semanas. Una tienda o una app con base de datos lleva más. En la primera conversación te doy un plazo cerrado.',en:'A presentation site is usually ready in 1–3 weeks. A store or an app with a database takes longer. In our first chat I give you a fixed deadline.'}],
 [{es:'¿Qué necesito para empezar?',en:'What do I need to get started?'},{es:'Una idea clara de lo que quieres conseguir, tus textos e imágenes si ya los tienes y algunas webs de referencia. Si no tienes algo de eso, te ayudo a prepararlo.',en:'A clear idea of what you want to achieve, your texts and images if you have them and a few reference sites. If you are missing any of that, I help you prepare it.'}],
 [{es:'¿Con qué tecnologías trabajas?',en:'Which technologies do you use?'},{es:'WordPress, Shopify y WooCommerce cuando conviene, y desarrollo a medida con HTML, CSS, JavaScript, React, Vue, Laravel, Node y bases de datos SQL y NoSQL.',en:'WordPress, Shopify and WooCommerce when it fits, and custom development with HTML, CSS, JavaScript, React, Vue, Laravel, Node and SQL and NoSQL databases.'}],
 [{es:'¿Mi web se verá bien en el móvil?',en:'Will my site look good on mobile?'},{es:'Sí. Todo lo que hago es responsive y lo pruebo en móvil, tablet y ordenador antes de entregarlo.',en:'Yes. Everything I build is responsive and I test it on mobile, tablet and desktop before delivery.'}],
 [{es:'¿Haces mantenimiento después de entregar?',en:'Do you offer maintenance after launch?'},{es:'Sí. Puedo encargarme de cambios, mejoras, copias de seguridad y soporte cuando lo necesites.',en:'Yes. I can handle changes, improvements, backups and support whenever you need it.'}],
 [{es:'¿Trabajas en remoto o en persona?',en:'Do you work remotely or in person?'},{es:'Vivo en Valencia: puedo trabajar en persona, en remoto o en formato híbrido con clientes de cualquier parte.',en:'I live in Valencia: I can work in person, remotely or hybrid with clients anywhere.'}],
 [{es:'¿Cómo pido un presupuesto?',en:'How do I ask for a quote?'},{es:'Escríbeme con el formulario de contacto o por WhatsApp contándome tu idea. Te respondo con una propuesta y un presupuesto.',en:'Write to me through the contact form or WhatsApp and tell me your idea. I reply with a proposal and a quote.'}]
];
let ghData=null;
const ago=d=>{const s=(Date.now()-new Date(d))/1000,f=new Intl.RelativeTimeFormat(lang,{numeric:'auto'});
  for(const [u,n] of [['year',31536000],['month',2592000],['day',86400],['hour',3600],['minute',60]])if(s>=n)return f.format(-Math.floor(s/n),u);return f.format(0,'second')};
function renderGH(){
  const st=$('#ghStats');if(!ghData){return}
  if(ghData.err){st.innerHTML=`<p class="note">${L('No se han podido cargar los datos de GitHub ahora mismo. Puedes verlos en mi perfil.','GitHub data could not be loaded right now. You can see it on my profile.')}</p>`;return}
  const {u,repos}=ghData,own=repos.filter(r=>!r.fork),stars=own.reduce((a,r)=>a+r.stargazers_count,0);
  st.innerHTML=[[u.public_repos,L('repositorios','repositories')],[u.followers,L('seguidores','followers')],[stars,L('estrellas','stars')]].map(([n,l])=>`<div class="gh-n"><b>${n}</b><span>${l}</span></div>`).join('');
  const lc={};own.forEach(r=>r.language&&(lc[r.language]=(lc[r.language]||0)+1));const tot=Object.values(lc).reduce((a,b)=>a+b,0)||1;
  $('#ghLangs').innerHTML=Object.entries(lc).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([n,c])=>`<div class="lng"><div class="d-flex justify-content-between"><b>${n}</b><span>${Math.round(c/tot*100)}%</span></div><div class="bar"><i style="width:${c/tot*100}%"></i></div></div>`).join('');
  $('#ghRepos').innerHTML=[...own].sort((a,b)=>new Date(b.pushed_at)-new Date(a.pushed_at)).slice(0,5).map(r=>`<a class="repo" href="${r.html_url}" target="_blank" rel="noopener"><span><b>${r.name}</b><small>${esc(r.description||'')}</small></span>${r.language?`<em class="chip">${r.language}</em>`:''}<time>${ago(r.pushed_at)}</time></a>`).join('');
}
async function loadGH(){
  try{const [u,r]=await Promise.all([fetch('https://api.github.com/users/IvanRequenaPuig').then(x=>x.ok?x.json():Promise.reject()),fetch('https://api.github.com/users/IvanRequenaPuig/repos?per_page=100&sort=pushed').then(x=>x.ok?x.json():Promise.reject())]);ghData={u,repos:r}}
  catch(e){ghData={err:1}}renderGH();
}

/* arcade */
let gi=0,played=false;
function renderArcade(){
  const g=GAMES[gi];$('#awTabs').innerHTML=GAMES.map((x,i)=>`<button type="button" class="${i===gi?'on':''}" data-i="${i}">${x.t}</button>`).join('');
  $('#awUrl').textContent=g.u.replace('https://','');$('#awOpen').href=g.u;$('#awHint').textContent=g.h[lang];
  if(!played)$('#awScreen').innerHTML=`<img src="${g.img}" alt="${g.t}"><button type="button" class="aw-play" id="awPlay"><i class="bi bi-play-fill"></i> ${L('JUGAR','PLAY')}</button>`,$('#awPlay').onclick=playGame;
}
function playGame(){played=true;const g=GAMES[gi];$('#awScreen').innerHTML=`<iframe src="${g.u}" title="${g.t}" allow="fullscreen; autoplay; gamepad" loading="lazy"></iframe>`;$('#awScreen iframe').onload=e=>e.target.focus()}
$('#awTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;gi=+b.dataset.i;played=false;renderArcade()};
$('#awFs').onclick=()=>{const s=$('#awScreen');(s.requestFullscreen||s.webkitRequestFullscreen||(()=>{})).call(s)};

/* terminal */
const tOut=$('#tOut'),tIn=$('#tIn');let hist=[],hi=0;
const pr=(h,c='')=>{const d=document.createElement('div');d.className='tl '+c;d.innerHTML=h;tOut.appendChild(d);tOut.scrollTop=tOut.scrollHeight};
const kv=(k,v)=>`<span class="t-k">${k}</span> ${v}`;
const sections={about:'about',skills:'skills',servicios:'services',services:'services',experiencia:'experience',experience:'experience',proyectos:'work',projects:'work',clientes:'clients',clients:'clients',proceso:'process',process:'process',arcade:'arcade',certificados:'certs',certs:'certs',faq:'faq',contacto:'contact',contact:'contact',inicio:'hero',home:'hero'};
const goTo=id=>{const t=document.getElementById(id);if(!t)return;const st=ScrollTrigger.getAll().find(s=>s.trigger===t&&s.pin);window.scrollTo({top:st?st.start:t.getBoundingClientRect().top+scrollY,behavior:'smooth'})};
const CMDS={
 help:()=>[L('Comandos disponibles:','Available commands:'),
  ...[['about',L('quién soy','who I am')],['skills',L('mi stack','my stack')],['projects',L('lista de proyectos','project list')],['project &lt;n&gt;',L('detalle de un proyecto','project details')],['services',L('qué puedo hacer por ti','what I can do for you')],['experience',L('experiencia y formación','experience & education')],['certs',L('certificaciones','certifications')],['github',L('mi perfil de GitHub','my GitHub profile')],['cv',L('descargar mi CV','download my CV')],['contact',L('cómo escribirme','how to reach me')],['go &lt;sección&gt;',L('ir a una sección','jump to a section')],['theme',L('cambiar claro/oscuro','toggle light/dark')],['lang &lt;es|en|fr…&gt;',L('cambiar idioma','change language')],['clear',L('limpiar pantalla','clear screen')]].map(([c,d])=>`  <span class="t-g">${c}</span><span class="t-m"> — ${d}</span>`)],
 about:()=>[kv('name','Iván Requena Puig'),kv('role','Full Stack Developer'),kv('location','Valencia, España'),kv('stack','HTML · CSS · JS · React · Vue · Laravel · Bootstrap · Tailwind'),L('Convierto ideas en productos digitales que funcionan bien y se ven mejor.','I turn ideas into digital products that work well and look even better.')],
 whoami:()=>CMDS.about(),
 skills:()=>LIB.map(([t,a])=>`<span class="t-r">${T(t)}</span>: ${a.map(x=>x.split('|')[0]).join(', ')}`),
 projects:()=>PROJECTS.map((p,i)=>`<span class="t-m">${String(i+1).padStart(2,'0')}</span> <span class="t-g">${esc(p.t)}</span> <span class="t-m">— ${p.tech.slice(0,4).join(', ')}</span>`).concat([L('Escribe <span class="t-g">project &lt;n&gt;</span> para ver el detalle.','Type <span class="t-g">project &lt;n&gt;</span> for details.')]),
 services:()=>SERV.map(([,t,d])=>`<span class="t-g">${T(t)}</span><span class="t-m"> — ${T(d)}</span>`),
 experience:()=>[...EXP,...EDU].map(x=>`<span class="t-r">${T(x.d||x.dn)}</span> ${T(x.r)} <span class="t-m">@ ${T(x.o)}</span>`),
 certs:()=>CERTS.map(c=>`<span class="t-g">✔</span> ${T(c.t)} <span class="t-m">· ${T(c.o)}</span>`),
 github:()=>[kv('profile','<a href="https://github.com/IvanRequenaPuig" target="_blank" rel="noopener">github.com/IvanRequenaPuig</a>')],
 cv:()=>[L('CV disponibles:','Available CVs:'),'  <a href="assets/cv-ivan-requena.pdf" download>CV (ES)</a>  ·  <a href="assets/cv-ivan-requena-en.pdf" download>CV (EN)</a>'],
 contact:()=>[kv('email','<a href="mailto:ivanrequenapuig@gmail.com">ivanrequenapuig@gmail.com</a>'),kv('whatsapp','<a href="https://wa.me/34654916176" target="_blank" rel="noopener">+34 654 916 176</a>'),kv('linkedin','<a href="https://www.linkedin.com/in/iván-requena-puig/" target="_blank" rel="noopener">iván-requena-puig</a>'),kv('location','Valencia, España')],
 ls:()=>[[...new Set(Object.values(sections))].join('   ')],
 date:()=>[new Date().toLocaleString(lang==='en'?'en-GB':'es-ES')],
 theme:()=>{$('#theme').click();return[L('Tema cambiado.','Theme toggled.')]},
 clear:()=>{tOut.innerHTML='';return[]}
};
function run(raw){
  const line=raw.trim();if(!line)return;pr(`<span class="t-p">ivan@portfolio:~$</span> ${esc(line)}`);hist.push(line);hi=hist.length;
  const [c,...a]=line.split(/\s+/),arg=a.join(' ').toLowerCase();
  if(c==='project'||c==='proyecto'){const p=PROJECTS[+arg-1];if(!p)return pr(L('Uso: project &lt;n&gt; (1–'+PROJECTS.length+')','Usage: project &lt;n&gt; (1–'+PROJECTS.length+')'),'t-r');
    [kv('name',esc(p.t)),kv('type',p.k[lang]),p.d[lang],kv('stack',p.tech.join(', ')),...(p.demo?[kv('live',`<a href="${p.demo}" target="_blank" rel="noopener">${p.demo}</a>`)]:[]),...(p.gh?[kv('code',`<a href="${p.gh}" target="_blank" rel="noopener">${p.gh}</a>`)]:[])].forEach(x=>pr(x));return}
  if(c==='go'||c==='cd'||c==='open'){const id=sections[arg];if(!id)return pr(L('Sección no encontrada. Prueba: ','Section not found. Try: ')+[...new Set(Object.keys(sections))].slice(0,10).join(', '),'t-r');pr(L('Yendo a ','Going to ')+id+'…','t-g');goTo(id);return}
  if(c==='lang'||c==='idioma'){const l=LANGS_UI.find(x=>x[0].toLowerCase()===arg||x[1].toLowerCase()===arg);if(!l)return pr(L('Uso: lang es | en | de | fr | it | pt …','Usage: lang es | en | de | fr | it | pt …'),'t-r');pr('→ '+l[1],'t-g');choose(l[0]);return}
  if(c==='sudo'&&/hire/.test(arg)){pr(L('Permiso concedido. Abriendo el contacto… ✔','Permission granted. Opening contact… ✔'),'t-g');setTimeout(()=>goTo('contact'),600);return}
  const f=CMDS[c.toLowerCase()];if(!f)return pr(L(`comando no encontrado: ${esc(c)}. Escribe <span class="t-g">help</span>.`,`command not found: ${esc(c)}. Type <span class="t-g">help</span>.`),'t-r');
  f().forEach(x=>pr(x));
}
tIn.addEventListener('keydown',e=>{
  if(e.key==='Enter'){run(tIn.value);tIn.value=''}
  else if(e.key==='ArrowUp'){e.preventDefault();if(hi>0)tIn.value=hist[--hi]||''}
  else if(e.key==='ArrowDown'){e.preventDefault();tIn.value=hist[++hi]||'';if(hi>hist.length)hi=hist.length}
  else if(e.key==='Tab'){e.preventDefault();const m=Object.keys(CMDS).concat(['project','go','lang']).filter(c=>c.startsWith(tIn.value.toLowerCase()));if(m.length===1)tIn.value=m[0]}
  else if(e.key==='l'&&e.ctrlKey){e.preventDefault();tOut.innerHTML=''}
});
$('.term').addEventListener('click',e=>{if(!e.target.closest('a,button'))tIn.focus({preventScroll:true})});
$('#tChips').innerHTML=['help','about','skills','projects','contact'].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('');
$('#tChips').onclick=e=>{const b=e.target.closest('button');if(b)run(b.dataset.c)};
let welcomed=false;
ScrollTrigger.create({trigger:'#terminal',start:'top 80%',once:true,onEnter:()=>{welcomed=true;pr(L('Bienvenido. Escribe <span class="t-g">help</span> para ver los comandos.','Welcome. Type <span class="t-g">help</span> to see the commands.'),'t-m')}});

function renderExtra(){
  $('#clogos').innerHTML=[...CLIENTS,...CLIENTS,...CLIENTS,...CLIENTS].map(([n,f,c,b])=>`<div class="cl" style="--c:${c};--b:${b}"><img src="assets/logos/${f}" alt="${n}" loading="lazy"><span>${n}</span></div>`).join('');
  $('#steps').innerHTML=STEPS.map(([t,d,w],i)=>`<div class="col-md-6 col-xl-3"><article class="step"><b class="sn">${String(i+1).padStart(2,'0')}</b><h3>${T(t)}</h3><p>${T(d)}</p><span class="chip"><i class="bi bi-clock"></i> ${T(w)}</span></article></div>`).join('');
  $('#faqList').innerHTML=FAQ.map(([q,a],i)=>`<div class="fq${$('#faqList .fq.open')&&false?'':''}"><button type="button" class="fq-q" aria-expanded="false"><span>${T(q)}</span><i class="bi bi-plus-lg"></i></button><div class="fq-a"><div><p>${T(a)}</p></div></div></div>`).join('');
  $$('.fq-q').forEach(b=>b.onclick=()=>{const it=b.parentElement,o=!it.classList.contains('open');$$('.fq.open').forEach(x=>{x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false')});if(o){it.classList.add('open');b.setAttribute('aria-expanded','true')}setTimeout(()=>ScrollTrigger.refresh(),600)});
  renderArcade();renderGH();
}
renderExtra();

/* ---------- language picker: ES/EN written by hand, the rest via Google Translate ---------- */
const LANGS_UI=[['es','Español','es'],['en','English','gb'],['de','Deutsch','de'],['fr','Français','fr'],['it','Italiano','it'],['pt','Português','pt'],['ca','Valencià · Català','assets/img/bandera-valencia.png'],['nl','Nederlands','nl'],['pl','Polski','pl'],['ro','Română','ro'],['ru','Русский','ru'],['uk','Українська','ua'],['tr','Türkçe','tr'],['ar','العربية','sa'],['hi','हिन्दी','in'],['zh-CN','中文','cn'],['ja','日本語','jp'],['ko','한국어','kr']];
let current='es';
$('#lmGrid').innerHTML=LANGS_UI.map(([c,n,f])=>`<button type="button" class="lm-b" data-c="${c}"><img src="${f.includes('/')?f:`https://flagcdn.com/w80/${f}.png`}" alt="" onerror="this.style.visibility='hidden'"><span>${n}</span><i class="bi bi-check-lg"></i></button>`).join('');
const markLang=()=>{$$('.lm-b').forEach(b=>b.classList.toggle('on',b.dataset.c===current));$('#globe').classList.toggle('on',current!=='es'&&current!=='en')};
function gtLoad(cb){if(window.google&&google.translate&&$('.goog-te-combo'))return cb();
  window.gtInit=()=>{new google.translate.TranslateElement({pageLanguage:'es',autoDisplay:false},'gt');cb()};
  if(!$('#gts')){const s=document.createElement('script');s.id='gts';s.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.appendChild(s)}}
function gtSet(code){let n=0;const t=setInterval(()=>{const c=$('.goog-te-combo');if(c||++n>60){clearInterval(t);if(c){c.value=code;c.dispatchEvent(new Event('change'))}}},150)}
function gtOff(){['','; domain='+location.hostname,'; domain=.'+location.hostname].forEach(d=>document.cookie='googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/'+d)}
const wasGT=()=>/googtrans=\/es\/(?!es)/.test(document.cookie);
function choose(code){
  try{localStorage.setItem('lang',code)}catch(e){}
  if(code==='es'||code==='en'){current=code;markLang();if(wasGT()){gtOff();location.reload();return}setLang(code);closeLang();return}
  current=code;markLang();if(lang!=='es')setLang('es');closeLang();gtLoad(()=>gtSet(code));
}
const LM=$('#langModal');
function openLang(){const r=$('#globe').getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;LM.classList.add('open');LM.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';markLang();
  gsap.fromTo(LM,{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(innerWidth,innerHeight)+50}px at ${x}px ${y}px)`,duration:.9,ease:'power3.inOut'});
  gsap.from('.lm-h span,.lm-eb,.lm-sub',{y:60,opacity:0,stagger:.07,duration:.7,delay:.35,ease:'power3.out'});
  gsap.from('.lm-b',{y:30,opacity:0,stagger:.025,duration:.5,delay:.45})}
function closeLang(){if(!LM.classList.contains('open'))return;gsap.to(LM,{clipPath:'circle(0px at 50% 0%)',duration:.6,ease:'power3.inOut',onComplete:()=>{LM.classList.remove('open');LM.setAttribute('aria-hidden','true');document.body.style.overflow='';gsap.set(LM,{clearProps:'clipPath'})}})}
$('#globe').onclick=openLang;$('#lmx').onclick=closeLang;$$('.lm-b').forEach(b=>b.onclick=()=>choose(b.dataset.c));
addEventListener('keydown',e=>{if(e.key==='Escape')closeLang()});
/* ---------- nav links, active state, theme, lang ---------- */
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();
  const id=a.getAttribute('href');const y=id==='#hero'?0:t.getBoundingClientRect().top+scrollY-(id==='#work'?0:0);
  bootstrap.Collapse.getInstance($('#menu'))?.hide();
  // pinned sections shift layout: scroll to the section's trigger start
  const st=ScrollTrigger.getAll().find(s=>s.trigger===t&&s.pin);window.scrollTo({top:st?st.start:y,behavior:'smooth'})}));
$$('.nav-pill .nav-link').forEach(l=>{const t=$(l.getAttribute('href'));ScrollTrigger.create({trigger:t,start:'top 55%',end:'bottom 55%',onToggle:s=>l.classList.toggle('act',s.isActive)})});
$('#theme').onclick=()=>{const d=document.documentElement;d.dataset.theme=d.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',d.dataset.theme)}catch(e){}buildAbout()};
function setLang(l){lang=l;document.documentElement.lang=l;$$('#lang button[data-l]').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  $$('[data-en]').forEach(el=>{if(el.dataset.es===undefined)el.dataset.es=el.innerHTML;el.innerHTML=l==='en'?el.dataset.en:el.dataset.es});
  $('#fn').placeholder=L('Tu nombre completo','Your full name');fm.placeholder=L('Cuéntame sobre tu proyecto…','Tell me about your project…');
  buildAbout();renderCards();renderMore();renderExtra();ScrollTrigger.refresh()}
$$('#lang button[data-l]').forEach(b=>b.onclick=()=>choose(b.dataset.l));
try{const t=localStorage.getItem('theme');if(t){document.documentElement.dataset.theme=t;buildAbout()}const l=localStorage.getItem('lang')||'es';if(l==='en')setLang('en');else if(l!=='es'){current=l;markLang();gtLoad(()=>gtSet(l))}}catch(e){}
addEventListener('load',()=>ScrollTrigger.refresh());

/* ---------- nav: sliding red indicator (text always stays on top and visible) ---------- */
(()=>{const pill=$('.nav-pill'),ind=document.createElement('li');ind.className='nav-ind';ind.setAttribute('aria-hidden','true');pill.prepend(ind);
  const links=$$('.nav-link',pill);let shown=false;
  const go=l=>{links.forEach(k=>k.classList.toggle('hov',k===l));const li=l.parentElement;
    if(!shown){gsap.set(ind,{x:li.offsetLeft,width:li.offsetWidth});shown=true}
    gsap.to(ind,{x:li.offsetLeft,width:li.offsetWidth,opacity:1,duration:.45,ease:'power3.out',overwrite:true})};
  links.forEach(l=>{l.addEventListener('mouseenter',()=>go(l));l.addEventListener('focus',()=>go(l))});
  const off=()=>{links.forEach(k=>k.classList.remove('hov'));gsap.to(ind,{opacity:0,duration:.25,overwrite:true,onComplete:()=>shown=false})};
  pill.addEventListener('mouseleave',off);pill.addEventListener('focusout',off);
  addEventListener('scroll',()=>$('#nav').classList.toggle('scrolled',scrollY>40),{passive:true});
})();
})();
