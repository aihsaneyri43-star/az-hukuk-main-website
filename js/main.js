// ---------- Tek merkezden faaliyet alanları ----------
const PRACTICE_AREAS=[
  {no:'01',slug:'askeri-ceza-hukuku.html',title:'Askeri Ceza Hukuku',desc:'Askeri suç isnatlarına ilişkin soruşturma ve kovuşturmalarda savunma ve hukuki temsil.',icon:'<path d="M12 3v18M8.5 21h7M5 7h14M5 7l-2.2 5h4.4L5 7ZM19 7l-2.2 5h4.4L19 7Z"/><circle cx="12" cy="4.5" r="1.4"/>',vb:'0 0 24 24'},
  {no:'02',slug:'askeri-disiplin-hukuku.html',title:'Askeri Disiplin Hukuku',desc:'Disiplin soruşturmaları, savunma hazırlığı ve disiplin cezalarına karşı başvuru yolları.',icon:'<path d="M12 3 4.5 6v6.2c0 4.6 3 7.4 7.5 8.8 4.5-1.4 7.5-4.2 7.5-8.8V6L12 3Z"/><path d="m8.7 12.2 2.3 2.3 4.3-4.6"/>',vb:'0 0 24 24'},
  {no:'03',slug:'idare-hukuku.html',title:'İdare Hukuku',desc:'İdari işlemlere karşı başvuru, iptal ve tam yargı davalarında danışmanlık ve temsil.',icon:'<path d="M12 3 4 6.8v5.4c0 4.4 3.2 7.4 8 8.8 4.8-1.4 8-4.4 8-8.8V6.8L12 3Z"/><path d="M8.5 10.5h7M8.5 14h7M9.5 17.2h5"/>',vb:'0 0 24 24'},
  {no:'04',slug:'askeri-idari-yargi.html',title:'Askeri İdari Yargı',desc:'Askeri Yüksek İdare Mahkemesi nezdinde açılan iptal ve tam yargı davalarında temsil.',icon:'<path d="M4 20h16M5.5 20V9.5M18.5 20V9.5M3 9.5h18M4.5 7 12 3l7.5 4H4.5Z"/><path d="M9.5 20v-5.5h5V20"/>',vb:'0 0 24 24'},
  {no:'05',slug:'terfi-sicil-ve-atama-uyusmazliklari.html',title:'Terfi, Sicil ve Atama Uyuşmazlıkları',desc:'Terfi, sicil notu, atama ve sözleşme feshine ilişkin idari işlemlere karşı başvuru ve dava süreçleri.',icon:'<path d="M4 20V12h4v8M10 20V7h4v13M16 20V4h4v16M2.5 20h19"/>',vb:'0 0 24 24'},
  {no:'06',slug:'saglik-kurulu-ve-malulluk-islemleri.html',title:'Sağlık Kurulu ve Malullük İşlemleri',desc:'Sağlık kurulu raporlarına itiraz, malullük ve vazife malullüğü tespiti süreçlerinde hukuki destek.',icon:'<path d="M12 20.5C6.5 16.8 3.5 13.2 3.5 9.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8.5 2.4c0 3.8-3 7.4-8.5 11.1Z"/><path d="M12 9v6M9 12h6"/>',vb:'0 0 24 24'},
];

function iconSvg(a){return `<svg viewBox="${a.vb}" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${a.icon}</svg>`;}

// Mega menü doldur
const megaList=document.getElementById('megaList');
const megaDesc=document.getElementById('megaDesc');
if(megaList){
  PRACTICE_AREAS.forEach((a,i)=>{
    const li=document.createElement('li');
    li.className=i===0?'active':'';
    const link=document.createElement('a');
    link.href=a.slug;
    link.textContent=a.title;
    li.appendChild(link);
    const show=()=>{
      megaList.querySelectorAll('li').forEach(x=>x.classList.remove('active'));
      li.classList.add('active');
      if(megaDesc && megaDesc.textContent!==a.desc){
        megaDesc.style.opacity='0';
        setTimeout(()=>{ megaDesc.textContent=a.desc; megaDesc.style.opacity='1'; },140);
      }
    };
    li.addEventListener('mouseenter',show);
    li.addEventListener('click',show);
    link.addEventListener('focus',show);
    megaList.appendChild(li);
  });
  if(megaDesc) megaDesc.textContent=PRACTICE_AREAS[0].desc;
}

// Mobil menü
const hamburgerBtn=document.getElementById('hamburgerBtn');
const mobileNav=document.getElementById('mobileNav');
if(hamburgerBtn&&mobileNav){
  const headerEl=document.querySelector('.navbar')||document.querySelector('header');
  const setMnavTop=()=>{
    if(!headerEl) return;
    const h=Math.round(headerEl.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--mnav-top',h+'px');
  };
  const closeMnav=()=>{
    hamburgerBtn.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded','false');
    document.body.classList.remove('mnav-open');
  };
  const openMnav=()=>{
    setMnavTop();
    hamburgerBtn.classList.add('open');
    mobileNav.classList.add('open');
    hamburgerBtn.setAttribute('aria-expanded','true');
    document.body.classList.add('mnav-open');
  };
  hamburgerBtn.setAttribute('aria-expanded','false');
  hamburgerBtn.addEventListener('click',()=>{
    mobileNav.classList.contains('open')?closeMnav():openMnav();
  });
  mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMnav));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMnav(); });
  window.addEventListener('resize',()=>{ setMnavTop(); if(window.innerWidth>1024) closeMnav(); });
  setMnavTop();
}

// Ana sayfa marquee (sağdan sola kayan kartlar)
const marquee=document.getElementById('practiceMarquee');
if(marquee){
  const makeCard=(a)=>`
    <a class="practice-card-link" href="${a.slug}">
    <article class="practice-card">
      <div class="card-top"><div class="icon-tile">${iconSvg(a)}</div></div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <hr class="finish">
    </article>
    </a>`;
  const track=document.createElement('div');
  track.className='marquee-track';
  track.innerHTML=PRACTICE_AREAS.map(makeCard).join('')+PRACTICE_AREAS.map(makeCard).join('');
  marquee.appendChild(track);
}

// Faaliyet Alanlarımız sayfası - interaktif liste (figma tasarımı)
const piList=document.getElementById('piList');
const piDesc=document.getElementById('piDesc');
if(piList){
  PRACTICE_AREAS.forEach((a,i)=>{
    const li=document.createElement('li');
    li.className=i===0?'active':'';
    li.innerHTML=`<a href="${a.slug}">${a.title}</a>`;
    const show=()=>{
      piList.querySelectorAll('li').forEach(x=>x.classList.remove('active'));
      li.classList.add('active');
      piDesc.textContent=a.desc;
    };
    li.addEventListener('mouseenter',show);
    li.addEventListener('click',show);
    piList.appendChild(li);
  });
  piDesc.textContent=PRACTICE_AREAS[0].desc;
}

// Faaliyet Alanlarımız sayfası - tüm kartlar
const fullGrid=document.getElementById('practiceFullGrid');
if(fullGrid){
  fullGrid.innerHTML=PRACTICE_AREAS.map(a=>`
    <a class="practice-card-link reveal" href="${a.slug}">
    <article class="practice-card">
      <div class="card-top"><div class="icon-tile">${iconSvg(a)}</div></div>
      <h3>${a.title}</h3>
      <p>${a.desc}</p>
      <hr class="finish">
    </article>
    </a>`).join('');
}

// ---------- Scroll reveal ----------
// Ekranin ilk gorunumunde olan bolumler animasyonsuz acilir (yanip kaybolma hatasi olmaz).
const revealEls=document.querySelectorAll('.reveal, section');
const io=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
  });
},{threshold:.15, rootMargin:'0px 0px -10% 0px'});
const showNow=(el)=>{
  el.classList.remove('reveal');
  el.classList.add('in-view');
};
revealEls.forEach(el=>{
  const r=el.getBoundingClientRect();
  if(r.top < window.innerHeight * .92 && r.bottom > 0){
    showNow(el);            // acilistta ekranda: beklemeden goster
  }else{
    el.classList.add('reveal'); io.observe(el);
  }
});
// Guvenlik agi: gorunur alana giren her bolum kesin acilir (kaybolma olmaz)
setTimeout(()=>{
  document.querySelectorAll('.reveal').forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.top < window.innerHeight && r.bottom > 0) showNow(el);
  });
},600);
// fullGrid cards are created after this observer runs on faaliyet page; observe them too
if(fullGrid){
  setTimeout(()=>{fullGrid.querySelectorAll('.practice-card').forEach(el=>io.observe(el));},0);
}

// Header yüksekliğini mega-menünün başlangıcı için canlı hesapla
function syncHeaderHeight(){
  const header=document.querySelector('header.navbar');
  if(header) document.documentElement.style.setProperty('--header-h', header.offsetHeight+'px');
}
syncHeaderHeight();
window.addEventListener('resize',syncHeaderHeight);
window.addEventListener('load',syncHeaderHeight);

// Mega menü - mouse ile pencereye ulaşılabilsin diye gecikmeli aç/kapat
document.querySelectorAll('.nav-item.has-mega').forEach(item=>{
  const menu=item.querySelector('.mega-menu');
  let closeTimer=null;
  const open=()=>{ clearTimeout(closeTimer); menu.classList.add('force-open'); };
  // Iceri girince liste her zaman en ustteki maddeyle acilir, aciklama da ona eslik eder
  item.addEventListener('mouseenter',()=>{
    const first=megaList?megaList.querySelector('li'):null;
    if(!first) return;
    megaList.querySelectorAll('li').forEach(x=>x.classList.remove('active'));
    first.classList.add('active');
    if(megaDesc){
      const firstArea=PRACTICE_AREAS[0];
      if(firstArea && megaDesc.textContent!==firstArea.desc) megaDesc.textContent=firstArea.desc;
    }
  });
  const scheduleClose=()=>{ clearTimeout(closeTimer); closeTimer=setTimeout(()=>menu.classList.remove('force-open'),260); };
  item.addEventListener('mouseenter',open);
  item.addEventListener('mouseleave',scheduleClose);
  menu.addEventListener('mouseenter',open);
  menu.addEventListener('mouseleave',scheduleClose);
});

// Modal
const modalOverlay=document.getElementById('modalOverlay');
const closeBtn=document.getElementById('closeModalBtn');
const confirmOverlay=document.getElementById('confirmOverlay');
const backBtn=document.getElementById('backBtn');
const form=document.getElementById('consultForm');

if(modalOverlay){
  document.querySelectorAll('#openModalBtn,#openModalBtn2,#openModalBtn3,#openModalBtnMobile').forEach(b=>{
    b.onclick=()=>modalOverlay.classList.add('open');
  });
  if(closeBtn) closeBtn.onclick=()=>modalOverlay.classList.remove('open');
  modalOverlay.onclick=(e)=>{if(e.target===modalOverlay)modalOverlay.classList.remove('open');};
  if(form) form.onsubmit=(e)=>{
    e.preventDefault();
    modalOverlay.classList.remove('open');
    if(confirmOverlay) confirmOverlay.classList.add('open');
  };
  if(backBtn) backBtn.onclick=()=>{ if(confirmOverlay) confirmOverlay.classList.remove('open'); };
}

const contactPageForm=document.getElementById('contactPageForm');
if(contactPageForm){
  contactPageForm.onsubmit=(e)=>{ e.preventDefault(); confirmOverlay.classList.add('open'); };
}

// Ataturk eyes blink - fallback canvas, only runs if no real GIF present
const canvas=document.getElementById('ataturkCanvas');
if(canvas){
const ctx=canvas.getContext('2d');
function resize(){
  canvas.width=canvas.offsetWidth;
  canvas.height=canvas.offsetHeight;
}
window.addEventListener('resize',resize);
resize();

let blink=0, dir=1;
function drawFace(){
  const w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);
  const cx=w/2, cy=h/2;
  ctx.strokeStyle='#9addd0';
  ctx.lineWidth=2;
  // simple face oval
  ctx.beginPath();
  ctx.ellipse(cx,cy,180,220,0,0,Math.PI*2);
  ctx.stroke();
  // eyes - open amount controlled by blink (0 = closed line, 1 = open ellipse)
  const eyeOpen = Math.max(0.05, blink);
  [-70,70].forEach(dx=>{
    ctx.beginPath();
    ctx.ellipse(cx+dx,cy-20,30,30*eyeOpen,0,0,Math.PI*2);
    ctx.stroke();
  });
  blink += 0.015*dir;
  if(blink>1){blink=1;dir=-1;}
  if(blink<0.05){blink=0.05;dir=1;}
  requestAnimationFrame(drawFace);
}
drawFace();
}

/* ===== EVLENME SORUSU / KONFETI (siteye ilk giris) ===== */
(function(){
  const overlay=document.getElementById('marryOverlay');
  const canvas=document.getElementById('marryConfetti');
  if(!overlay||!canvas) return;
  /* Her sayfa yuklenisinde (yenilemede) tekrar calisir; kalicilik yok. */
  document.body.style.overflow='hidden';
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden','false');

  const ctx=canvas.getContext('2d');
  let W=0,H=0,parts=[],raf=null,started=0;
  const COLORS=['#9addd0','#00ced1','#ffffff','#f4efe6','#d9b978','#4fb3d9','#ffd9e8'];

  function resize(){
    W=canvas.width=Math.round(overlay.clientWidth*Math.min(2,window.devicePixelRatio||1));
    H=canvas.height=Math.round(overlay.clientHeight*Math.min(2,window.devicePixelRatio||1));
    canvas.style.width='100%'; canvas.style.height='100%';
  }
  resize();
  window.addEventListener('resize',resize);

  function burst(fromLeft,n){
    for(let i=0;i<n;i++){
      const edge=fromLeft?0:W;
      const dir=fromLeft?1:-1;
      parts.push({
        x:edge, y:H*0.15+Math.random()*H*0.7,
        vx:dir*(4+Math.random()*9), vy:-(2+Math.random()*7),
        w:6+Math.random()*8, h:8+Math.random()*10,
        rot:Math.random()*Math.PI*2, vr:(Math.random()-.5)*.28,
        c:COLORS[(Math.random()*COLORS.length)|0], life:0
      });
    }
  }
  burst(true,90); burst(false,90);

  function tick(t){
    if(!started) started=t;
    const el=t-started;
    ctx.clearRect(0,0,W,H);
    for(let i=parts.length-1;i>=0;i--){
      const p=parts[i];
      p.vy+=0.16; p.x+=p.vx; p.y+=p.vy; p.vx*=0.992; p.rot+=p.vr; p.life++;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
      ctx.fillStyle=p.c; ctx.globalAlpha=Math.max(0,1-p.life/260);
      ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
      ctx.restore();
      if(p.y>H+80||p.life>260) parts.splice(i,1);
    }
    if(el<2600&&Math.random()<0.5){ if(Math.random()<0.5) burst(true,3); else burst(false,3); }
    if(el>4200&&parts.length===0){
      overlay.classList.remove('show');
      overlay.setAttribute('aria-hidden','true');
      document.body.style.overflow='';
      window.removeEventListener('resize',resize);
      setTimeout(()=>{ if(overlay.parentNode) overlay.parentNode.removeChild(overlay); },600);
      return;
    }
    raf=requestAnimationFrame(tick);
  }
  raf=requestAnimationFrame(tick);

  // kullanici dokunur/ tiklar ise erken kapat
  overlay.addEventListener('click',function(){
    if(raf) cancelAnimationFrame(raf);
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden','true');
    document.body.style.overflow='';
    setTimeout(()=>{ if(overlay.parentNode) overlay.parentNode.removeChild(overlay); },600);
  });
})();
