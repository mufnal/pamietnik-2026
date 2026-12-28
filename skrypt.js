{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const MIES=['','stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia'];
const MN=['Bez daty','Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
const data=id=>{const d=FOTO[id]?.[2];return d?+d.slice(3)+' '+MIES[+d.slice(0,2)]:''};

/* kafelek zdjęcia lub filmu */
function tile(id,cap='',small){
  const film=id.startsWith('film:'),n=id.replace('film:',''),f=film?[9,16]:FOTO[n];
  if(!f){console.error('brak zdjęcia',n);return''}
  const mw=Math.round(f[0]*Math.min(1,640/Math.max(f[0],f[1]))),alt=cap||(film?'Film':'Zdjęcie, '+(data(n)||'2026'));
  const src=film?`src="film/${n}.jpg"`:small?`src="mini/${n}.jpg"`:`src="foto/${n}.jpg" srcset="mini/${n}.jpg ${mw}w,foto/${n}.jpg ${f[0]}w" sizes="(max-width:760px) 50vw,33vw"`;
  return `<figure style="--a:${(f[0]/f[1]).toFixed(3)}"><button class="ph ${film?'film':f[3]?'live':''}" data-id="${id}" data-cap="${cap}" style="aspect-ratio:${f[0]}/${f[1]}" aria-label="Otwórz: ${alt}"><img loading="lazy" ${src} alt="${alt}"></button>${cap?`<figcaption>${cap}</figcaption>`:''}</figure>`;
}
for(const r of $$('[data-r]'))r.innerHTML=r.dataset.r.split(';').map(x=>tile(...x.split('|'))).join('');

/* piernikowe foremki: kształt, zdjęcie, lukrowe kropki */
const SH={heart:['M400 700C160 540 40 400 40 240C40 110 140 30 240 30C320 30 375 75 400 130C425 75 480 30 560 30C660 30 760 110 760 240C760 400 640 540 400 700Z',800,720],
 round:['M400 30A370 370 0 1 1 399 30Z',800,800],arch:['M60 400C60 180 200 40 360 40S660 180 660 400V880C660 905 645 920 620 920H100C75 920 60 905 60 880Z',720,950],plane:['M60 330C60 130 170 40 340 40S620 130 620 330V610C620 810 510 900 340 900S60 810 60 610Z',680,940]};
let uid=0;
for(const c of $$('[data-c]')){const[s,id,cap]=c.dataset.c.split('|'),[d,w,h]=SH[s],f=FOTO[id],k='f'+uid++,T=(q)=>`translate(${w/2*(1-q)} ${h/2*(1-q)}) scale(${q})`;
 c.innerHTML=`<figure><button class="ph" data-id="${id}" data-cap="${cap}" aria-label="Otwórz: ${cap}"><svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="#5a230c" transform="translate(5 14)"/><path d="${d}" fill="#b8692f"/><clipPath id="${k}"><path d="${d}" transform="${T(.86)}"/></clipPath><g clip-path="url(#${k})"><image class="cl" href="foto/${id}.jpg" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/></g><path d="${d}" transform="${T(.86)}" fill="none" stroke="#fff6ea" stroke-width="13"/><path class="dots" d="${d}" transform="${T(.94)}" fill="none" stroke="#fff6ea" stroke-width="16" stroke-linecap="round"/></svg></button><figcaption>${cap}</figcaption></figure>`;
 const p=$('.dots',c),L=p.getTotalLength(),n=Math.round(L/30);p.style.strokeDasharray='0 '+L/n}
/* dachówki z lukru */
{let o='';for(let r=0;r<5;r++){const y=88+r*44,half=(y-40)*1.75;for(let x=500-half;x<=500+half-30;x+=52)o+=`<path d="M${x} ${y}a26 24 0 0 0 52 0" />`}$('#dach').innerHTML='<g fill="none" stroke="#fff6ea" stroke-width="7" stroke-linecap="round">'+o+'</g><path d="M22 282L500 28L978 282" fill="none" stroke="#fff6ea" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>'}

/* żywe zdjęcia po najechaniu */
if(matchMedia('(hover:hover)').matches&&!calm){let t;
  document.addEventListener('pointerover',e=>{const b=e.target.closest?.('.ph.live');if(!b||$('video',b))return;clearTimeout(t);
    t=setTimeout(()=>{const v=document.createElement('video');v.muted=v.playsInline=true;v.src=`live/${b.dataset.id}.mp4`;v.style.opacity=0;v.onplaying=()=>v.style.opacity=1;v.onended=()=>v.remove();b.append(v);v.play().catch(()=>v.remove());
      b.addEventListener('pointerleave',()=>v.remove(),{once:true})},180);
    b.addEventListener('pointerleave',()=>clearTimeout(t),{once:true})})}

/* podgląd */
const lb=$('#lb'),stage=$('.stage',lb),snd=$('.snd',lb);let list=[],i=0;
function show(k){i=(k+list.length)%list.length;const b=list[i],id=b.dataset.id,film=id.startsWith('film:'),n=id.replace('film:',''),live=!film&&FOTO[n]?.[3];
  stage.replaceChildren();
  if(film){const v=document.createElement('video');v.controls=v.playsInline=true;v.poster=`film/${n}.jpg`;v.src=`film/${n}.mp4`;stage.append(v);v.play().catch(()=>{})}
  else{const m=new Image;m.src=`foto/${n}.jpg`;m.alt=b.getAttribute('aria-label').replace('Otwórz: ','');stage.append(m);if(live&&!calm)play(n,true)}
  snd.hidden=!live;snd.onclick=()=>play(n,false);
  $('.cap',lb).textContent=[b.dataset.cap,film?'':data(n)].filter(Boolean).join(' · ')}
function play(n,muted){$('video',stage)?.remove();const v=document.createElement('video');v.muted=muted;v.playsInline=true;v.src=`live/${n}.mp4`;v.style.opacity=0;v.onplaying=()=>v.style.opacity=1;v.onended=()=>v.remove();stage.append(v);v.play().catch(()=>v.remove())}
document.addEventListener('click',e=>{const b=e.target.closest?.('.ph');if(!b)return;const g=b.closest('#grid');list=g?$$('.ph',g):$$('main .ph').filter(x=>!x.closest('#grid'));lb.showModal();show(list.indexOf(b))});
$('.x',lb).onclick=()=>lb.close();$('.p',lb).onclick=()=>show(i-1);$('.n',lb).onclick=()=>show(i+1);
lb.addEventListener('close',()=>stage.replaceChildren());
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)});
let sx=0;stage.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});
stage.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(i+(d<0?1:-1))});

/* album */
const by={};for(const id in FOTO)(by[+(FOTO[id][2]||'0').slice(0,2)]??=[]).push(id);
const months=[1,2,3,4,5,6,7,8,9,10,11,12,0].filter(m=>by[m]);
const month=m=>{$('#grid').innerHTML=by[m].map(x=>tile(x,'',true)).join('');$$('#chips button').forEach(b=>b.classList.toggle('on',+b.dataset.m===m))};
$('#chips').innerHTML=months.map(m=>`<button data-m="${m}">${MN[m]} ${by[m].length}</button>`).join('');
$('#chips').onclick=e=>{const b=e.target.closest('button');if(b)month(+b.dataset.m)};month(1);

/* mapa: położenie miast jest prawdziwe */
const H=[53.12,18.0],C=[['Rzym',41.9,12.48,'rzym','IMG_6722','l'],['Sztokholm',59.33,18.07,'sztokholm','wm0E7HuI','r'],['Budapeszt',47.5,19.04,'budapeszt','4b61b98b'],['Londyn',51.5,-.13,'londyn','9cda1d48'],['Praga',50.08,14.43,'praga','IMG_0133','l'],['Wilno',54.69,25.28,'wilno','IMG_0765']];
const rad=Math.PI/180,dist=(a,b)=>6371*2*Math.asin(Math.sqrt(Math.sin((b[0]-a[0])*rad/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin((b[1]-a[1])*rad/2)**2));
$('#km').textContent=(Math.round(C.reduce((s,c)=>s+2*dist(H,[c[1],c[2]]),0)/100)*100).toLocaleString('pl',{useGrouping:'always'});
const mp=$('#mapa');
function drawMap(){const W=mp.clientWidth,h=mp.clientHeight,R=Math.min(44,W/15.5),y=l=>Math.log(Math.tan(Math.PI/4+l*rad/2)),sx=(W-2*R-24)/25.41,sy=(h-2*R-50)/(y(59.33)-y(41.9)),k=Math.min(sx/rad,sy*1.0),ox=(W-25.41*rad*k)/2,P=(la,lo)=>[ox+(lo+.13)*rad*k,R+12+(y(59.33)-y(la))*k],[hx,hy]=P(...H);
 mp.innerHTML=C.map(c=>{const[x,Y]=P(c[1],c[2]);return`<path class="r" d="M${hx} ${hy}Q${(x+hx)/2+(Y-hy)*.14} ${(Y+hy)/2-Math.abs(x-hx)*.14} ${x} ${Y}"/>`}).join('')+
 C.map((c,n)=>{const[x,Y]=P(c[1],c[2]);return`<a href="#${c[3]}"><circle cx="${x}" cy="${Y+4}" r="${R+7}" fill="#5a230c"/><circle cx="${x}" cy="${Y}" r="${R+7}" fill="#8c3f1b"/><clipPath id="m${n}"><circle cx="${x}" cy="${Y}" r="${R}"/></clipPath><image href="mini/${c[4]}.jpg" x="${x-R}" y="${Y-R}" width="${2*R}" height="${2*R}" preserveAspectRatio="xMidYMid slice" clip-path="url(#m${n})"/><circle cx="${x}" cy="${Y}" r="${R}" fill="none" stroke="#fff6ea" stroke-width="5"/><text x="${x+(c[5]==='l'?-R-15:c[5]==='r'?R+15:0)}" y="${c[5]?Y+6:Y+R+28}" text-anchor="${c[5]==='l'?'end':c[5]==='r'?'start':'middle'}">${c[0]}</text></a>`}).join('')+
 `<path transform="translate(${hx-24} ${hy-22}) scale(.06)" d="${SH.heart[0]}" fill="#c9182b" stroke="#fff6ea" stroke-width="80" paint-order="stroke"/><text x="${hx-30}" y="${hy+24}" text-anchor="end">Dom</text>`}
const ro=new ResizeObserver(drawMap);ro.observe(mp);

/* lukrowa droga przez cały rok */
const main=$('#droga'),NS='http://www.w3.org/2000/svg',road=document.createElementNS(NS,'svg');road.id='road';road.setAttribute('aria-hidden','true');main.append(road);
let segs=[],trav;
function lay(){const W=main.clientWidth,small=W<=800,g=small?11:Math.max(26,parseFloat(getComputedStyle($('.band')).paddingLeft)*.42),dy=small?84:108,A=small?9:20,S=$$('[data-stop]'),m=main.getBoundingClientRect().top;
 const ys=S.map((s,n)=>{const b=s.getBoundingClientRect();return n?b.top-m+dy:b.bottom-m-(small?52:64)});let side=0;const ds=[],cs=[];
 ys.forEach((y0,n)=>{const last=n===ys.length-1,a=n?(side?W-g:g):-20,b=last?W/2:(side?g:W-g),q=(b-a)/4;
  let d=`M${a} ${y0}C${a+q*.5} ${y0-A} ${a+q*.6} ${y0-A} ${a+q} ${y0}S${a+q*1.6} ${y0+A} ${a+q*2} ${y0}S${a+q*2.6} ${y0-A} ${a+q*3} ${y0}`;
  if(last)d+=`S${b-q*.4} ${y0+A} ${b} ${y0}`;else{const y1=ys[n+1],r=30,w=small?3:12,dir=Math.sign(q);d+=`S${b-dir*r*.2} ${y0+2} ${b} ${y0+r+14}`;const N=Math.max(1,Math.round((y1-y0-r-14)/420)),st=(y1-y0-r-14)/N;for(let i=0;i<N;i++){const yy=y0+r+14+i*st,sw=i%2?-w:w;d+=`C${b+sw} ${yy+st*.33} ${b+sw} ${yy+st*.66} ${b} ${yy+st}`}side=side?0:1;if(!n)side=1}
  ds.push([d,y0]);cs.push(...(n?[a+q*2]:[a+q,a+q*2,a+q*3]).map((x,i)=>`<circle class="candy ${(n+i)%2?'green-c':''}" cx="${x}" cy="${y0}" r="${small?9:17}"/>`))});
 road.innerHTML=ds.map(d=>`<path class="groove" d="${d[0]}"/>`).join('')+ds.map(d=>`<path class="ice" d="${d[0]}"/>`).join('')+cs.join('')+`<path id="trav" d="${SH.heart[0]}" fill="#c9182b" stroke="#fff6ea" stroke-width="90" paint-order="stroke"/>`;
 trav=$('#trav');segs=$$('.ice',road).map((p,i)=>({p,L:p.getTotalLength(),y0:ds[i][1],y1:ds[i+1]?.[1]??ds[i][1]+260,v:-1}));go()}
function go(){if(!segs.length)return;const y=innerHeight*.62-main.getBoundingClientRect().top,sc=main.clientWidth<=800?.034:.056;let pt;
 for(const s of segs){/* poprzeczny odcinek rysuje się przez pierwsze 260 px przewijania, potem droga schodzi razem z ekranem */
  const cross=Math.min(s.L,s.L-(s.y1-s.y0)),H=s.y1-s.y0,cl=Math.min(260,H*.5),t=s===segs[0]?Math.max(cl,y-s.y0+130):y-s.y0+130;let l=calm?s.L:t<=0?0:t<cl?cross*t/cl:Math.min(s.L,cross+H*(t-cl)/Math.max(1,H-cl));
  if(s===segs[segs.length-1]&&!calm)l=Math.min(s.L,Math.max(0,s.L*t/260));
  if(l!==s.v){s.v=l;s.p.style.strokeDasharray=l+' '+(s.L+50);s.p.style.visibility=l?'':'hidden'}
  if(l>0)pt=s.p.getPointAtLength(l)}
 pt??={x:20,y:segs[0].y0};trav.setAttribute('transform',`translate(${pt.x-400*sc} ${pt.y-360*sc}) scale(${sc})`)}
let raf=0;addEventListener('scroll',()=>raf||=requestAnimationFrame(()=>{raf=0;go()}),{passive:true});
let lh=0;const rr=new ResizeObserver(()=>{const k=main.clientWidth+'x'+main.clientHeight;if(k!==lh){lh=k;lay()}});rr.observe(main);

/* dziękuję */
const Z=['to, że jesteś. Od tego wszystko się zaczyna.','to, jak się śmiejesz, kiedy myślisz, że nikt nie patrzy.','nasz dom, który jest domem, bo jesteś w nim Ty.','każde „chodź, zrobimy zdjęcie” w windzie.','cierpliwość w dni, kiedy było trudniej.','to, że przy Tobie cisza nigdy nie jest niezręczna.','rękę, którą zawsze mogę złapać.','to, że kucasz przy każdej wiewiórce i każdej nutrii.','zwykłe poranki, których nie oddam za żaden wyjazd.','to, że zostałaś.','każdą podróż i każdy powrót.','to, że dzięki Tobie chce mi się bardziej.','rok 2026. I za wszystkie, które przed nami.'];
let z=0;$('#next').onclick=()=>$('#za').textContent=Z[z=(z+1)%Z.length];

/* plany */
const T=['Zjeść pad thai prosto z ulicznego wózka','Popłynąć długą łodzią między skałami','Zobaczyć wschód słońca przy świątyni','Zrobić obowiązkowe selfie w windzie','Znaleźć hamak numer trzy','Wypuścić telefon z rąk na cały dzień'];
let S={};try{S=JSON.parse(localStorage.plan2027||'{}')}catch{}
$('#plan').innerHTML=T.map((t,n)=>`<li><label><input type="checkbox" id="t${n}" ${S[n]?'checked':''}><span>${t}</span></label></li>`).join('');
$('#plan').onchange=e=>{S[e.target.id.slice(1)]=e.target.checked;try{localStorage.plan2027=JSON.stringify(S)}catch{}};

/* aktywny rozdział */
const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){$$('nav a').forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on){const n=$('nav');n.scrollLeft=a.offsetLeft-n.clientWidth/2}})}},{rootMargin:'-45% 0px -50% 0px'});
$$('nav a').forEach(a=>io.observe($(a.hash)));
}
