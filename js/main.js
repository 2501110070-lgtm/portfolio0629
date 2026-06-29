const projects = [
  {
    num:'Project 01',title:'Baskin Robbins',
    role:'로고 리디자인',
    tools:'Adobe Illustrator, Photoshop',
    period:'2026.03 — 2026.04 (1개월)',
    result:'배스킨라빈스 로고 리디자인 및 브랜드 아이덴티티 구축',
    desc:'배스킨라빈스 로고를 새롭게 디자인함 아이스크림 위에 체리를 얹은 형태를 활용해 브랜드 특유의 귀엽고 발랄한 무드를 강조함 핑크 컬러를 포인트로 사용하여 기분 좋아지는 디자인을 완성함',
    bg:'linear-gradient(135deg,#fce4ec,#f8bbd9,#f48fb1)'
  },
  {
    num:'Project 02',title:'서울 레코드 페어 포스터',
    role:'포스터 디자인',
    tools:'Photoshop',
    period:'2026.03 — 2026.05 (2개월)',
    result:'공식 행사 포스터 디자인 및 비주얼 아이덴티티 구축',
    desc:'레코드 페어의 감성을 담아 포스터를 작업함 빈티지한 레코드판 질감과 현대적인 서체를 조합하여 힙하고 감각적인 분위기를 연출하는 데 집중함',
    bg:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)'
  },
  {
    num:'Project 03',title:'이디야 웹사이트',
    role:'웹사이트 UI/UX 디자인',
    tools:'Visual Studio',
    period:'2026.05 — 2026.06 (1개월)',
    result:'여름 스페셜 메뉴 프로모션 페이지 UI 디자인',
    desc:'이디야 여름 스페셜 메뉴를 위한 웹사이트 페이지를 기획함 더위를 잊게 만드는 시원한 컬러와 이미지를 활용하여 사용자가 메뉴를 직관적으로 확인하고 주문할 수 있도록 레이아웃을 구성함',
    bg:'linear-gradient(135deg,#e8f5e9,#c8e6c9,#a5d6a7)'
  },
  {
    num:'Project 04',title:'초콜릿 패키지 디자인',
    role:'패키지 디자인 일러스트레이션',
    tools:'Clip Studio Paint, Illustrator',
    period:'2026.03 — 2026.05 (2개월)',
    result:'3가지 맛 시리즈 패키지 디자인 및 일러스트 작업',
    desc:'초콜릿 원재료의 개성을 담아 패키지 일러스트를 제작함 초콜릿의 풍미와 식감을 떠올릴 수 있는 상징적인 이미지와 색감을 활용하여 시리즈별로 차별화된 매력을 강조함',
    bg:'linear-gradient(135deg,#3e2723,#4e342e,#5d4037)'
  },
  {
    num:'Project 05',title:'404 데이터 복구기록',
    role:'캐릭터 디자인',
    tools:'Clip Studio Paint, Photoshop',
    period:'2026.03 — 2026.06 (3개월)',
    result:'캐릭터 디자인 및 세계관 시각화',
    desc:'제츠와 파츠온 캐릭터를 통해 Center 404 세계관을 시각화함 각 캐릭터의 성격이 돋보일 수 있도록 외형 디테일을 살린 3면도를 제작하여 캐릭터의 완성도를 높임',
    bg:'linear-gradient(135deg,#0a0a0a,#1a1a1a,#0a0a0a)'
  }
];
const cursor = document.getElementById('cursor');
const cursorLabel = document.getElementById('cursor-label');
let mx=0,my=0,cx=0,cy=0;

document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  cursorLabel.style.left=mx+'px';
  cursorLabel.style.top=my+'px';
});

function animCursor(){
  cx+=(mx-cx)*.12; cy+=(my-cy)*.12;
  cursor.style.left=cx+'px'; cursor.style.top=cy+'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a,button,.work-item,.skill-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>cursor.classList.add('expanded'));
  el.addEventListener('mouseleave',()=>{
    cursor.classList.remove('expanded');
    cursor.classList.remove('view-mode');
  });
});
document.querySelectorAll('.work-item').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.classList.remove('expanded');cursor.classList.add('view-mode')});
  el.addEventListener('mouseleave',()=>cursor.classList.remove('view-mode'));
});

const prog = document.getElementById('scroll-progress');
window.addEventListener('scroll',()=>{
  const pct=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100;
  prog.style.width=pct+'%';
},{ passive:true });

const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>80);
},{ passive:true });

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href');
    if(id==='#') return;
    const el=document.querySelector(id);
    if(!el) return;
    e.preventDefault();
    el.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

const loader=document.getElementById('loader');
const loaderName=document.getElementById('loader-name');
setTimeout(()=>loaderName.classList.add('visible'),200);
setTimeout(()=>{
  loader.classList.add('hidden');
  startHero();
},1800);

function startHero(){
  document.getElementById('hero-name').classList.add('visible');
  document.querySelector('.hero-sub').classList.add('visible');
  document.querySelector('.hero-tags').classList.add('visible');
  document.querySelector('.scroll-indicator').classList.add('visible');
  document.querySelector('.nav-logo').classList.add('visible');
  document.querySelector('.nav-links').classList.add('visible');
}

const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      if(e.target.classList.contains('skill-card')){
        const bar=e.target.querySelector('.skill-bar');
        const pct=e.target.dataset.pct;
        setTimeout(()=>bar.style.width=pct+'%',100);
        const pctEl=e.target.querySelector('.skill-pct');
        let cur=0; const target=parseInt(pct);
        const step=()=>{
          if(cur<target){cur=Math.min(cur+2,target);pctEl.textContent=cur+'%';requestAnimationFrame(step);}
        };
        setTimeout(step,100);
      }
      if(e.target.classList.contains('about-left')){
        e.target.querySelector('.about-line').classList.add('visible');
      }
    }
  });
},{threshold:0.15,rootMargin:'0px 0px -60px 0px'});

document.querySelectorAll('.reveal,.work-item,.skill-card').forEach(el=>io.observe(el));

const aboutLeft=document.querySelector('.about-left');
if(aboutLeft) io.observe(aboutLeft);

const splitLines=document.querySelectorAll('.split-line');
const lineIO=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      splitLines.forEach((l,idx)=>{
        setTimeout(()=>l.style.cssText='opacity:1;transform:translateY(0);display:block;transition:opacity .7s cubic-bezier(0.16,1,.3,1),transform .7s cubic-bezier(0.16,1,.3,1);',idx*120);
      });
    }
  });
},{threshold:.2});
splitLines.forEach(l=>{
  l.style.cssText='display:block;opacity:0;transform:translateY(30px);transition:opacity .7s cubic-bezier(0.16,1,.3,1),transform .7s cubic-bezier(0.16,1,.3,1);';
  lineIO.observe(l);
});

const overlay=document.getElementById('modal-overlay');
function openModal(idx){
  const p=projects[idx];
  document.getElementById('modal-num').textContent=p.num;
  document.getElementById('modal-title').textContent=p.title;
  document.getElementById('modal-role').textContent=p.role;
  document.getElementById('modal-tools').textContent=p.tools;
  document.getElementById('modal-period').textContent=p.period;
  document.getElementById('modal-result').textContent=p.result;
  document.getElementById('modal-desc').textContent=p.desc;
  document.getElementById('modal-img-inner').style.cssText=`background:${p.bg};width:100%;height:100%;min-height:320px;display:flex;align-items:center;justify-content:center;`;
  document.getElementById('modal-img-inner').innerHTML=`<span style="font-family:var(--font-serif);font-size:48px;opacity:.25;letter-spacing:-.03em;color:#fff">${p.title.split(' ')[0]}</span>`;
  overlay.classList.add('active');
  document.body.style.overflow='hidden';
}
function closeModal(){
  overlay.classList.remove('active');
  document.body.style.overflow='';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
overlay.addEventListener('click',e=>{if(e.target===overlay)closeModal();});

document.querySelectorAll('.magnetic').forEach(el=>{
  el.addEventListener('mousemove',e=>{
    const r=el.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*.3;
    const y=(e.clientY-r.top-r.height/2)*.3;
    el.style.transform=`translate(${x}px,${y}px)`;
  });
  el.addEventListener('mouseleave',()=>{
    el.style.transition='transform .5s cubic-bezier(0.25,1,0.5,1)';
    el.style.transform='translate(0,0)';
    setTimeout(()=>el.style.transition='',500);
  });
});

window.addEventListener('scroll',()=>{
  document.querySelectorAll('.work-img-placeholder').forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.top<window.innerHeight&&r.bottom>0){
      const progress=(window.innerHeight-r.top)/(window.innerHeight+r.height);
      const offset=(progress-.5)*30;
      el.querySelector('.work-img-inner').style.transform=`translateY(${offset}px)`;
    }
  });
},{passive:true});
