(()=>{
const nav=document.querySelector('.nav nav'), menu=document.querySelector('.menu');if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close':'Menu'});nav.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'})}
const setProgress=()=>{const p=document.querySelector('.nav-progress');if(p)p.style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'};addEventListener('scroll',setProgress,{passive:true});setProgress();
for(const img of document.querySelectorAll('[data-brand-img]')){const fail=()=>img.closest('[data-brand]')?.setAttribute('data-failed','');img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()}
for(const img of document.querySelectorAll('.public-screen')){const parent=img.closest('.visual');const ok=()=>parent.classList.add('has-screen');const fail=()=>{parent.classList.remove('has-screen');img.hidden=true};img.addEventListener('load',ok);img.addEventListener('error',fail);if(img.complete)img.naturalWidth?ok():fail()}
const filters=document.querySelectorAll('[data-filter]');filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const f=b.dataset.filter;document.querySelectorAll('[data-category]').forEach(p=>p.hidden=f!=='all'&&!p.dataset.category.split(' ').includes(f));document.querySelectorAll('.feature-grid,.secondary-grid').forEach(g=>g.hidden=![...g.children].some(c=>!c.hidden))}));
const details={ingest:'API Gateway receives synthetic application events. An ingestion Lambda validates and writes events to DynamoDB.',storage:'DynamoDB stores application events and detected alerts in separate tables. The detection Lambda queries recent events.',detect:'EventBridge invokes the detection Lambda every minute. Deterministic rules identify patterns and deduplication prevents repeat alerts.',ai:'Gemini generates an explanation after a rule fires. If Gemini is unavailable, a templated explanation is used; alert creation continues.',read:'The read API returns alerts and volume data from DynamoDB. A Next.js static dashboard is hosted with S3 and CloudFront.'};document.querySelectorAll('[data-node]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-node]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('#node-detail').textContent=details[b.dataset.node]}));

})();

// Load official product imagery; a bundled, approved screenshot takes precedence when present.
for(const img of document.querySelectorAll('.real-product-image')){
 const wrap=img.closest('.showcase-image'); const good=()=>wrap.classList.add('image-ready'); const fail=()=>wrap.classList.remove('image-ready');
 img.addEventListener('load',good);img.addEventListener('error',fail);if(img.complete){img.naturalWidth?good():fail()}
 const local=new Image();local.onload=()=>{img.src=local.src};local.src=img.dataset.local;
}

// Pause/resume the company carousel, including keyboard and touch users.
const logoMotion=document.querySelector('.logo-motion');
if(logoMotion){const strip=logoMotion.closest('.companies');logoMotion.addEventListener('click',()=>{const paused=strip.toggleAttribute('data-paused');logoMotion.setAttribute('aria-pressed',String(paused));logoMotion.setAttribute('aria-label',paused?'Resume company logo carousel':'Pause company logo carousel');logoMotion.textContent=paused?'▶':'Ⅱ'})}

// Swipeable cards on small screens.
for (const controls of document.querySelectorAll('[data-rail-controls]')) {
 const rail=document.getElementById(controls.dataset.railControls);
 if(!rail)continue;
 const prev=controls.querySelector('[data-rail-prev]'),next=controls.querySelector('[data-rail-next]'),count=controls.querySelector('.rail-count');
 const mobile=matchMedia('(max-width:600px)');
 const cards=()=>[...rail.querySelectorAll('.showcase-card,.project,.mini-project')].filter(c=>c.getClientRects().length);
 const current=()=>{const items=cards(),left=rail.getBoundingClientRect().left;if(!items.length)return 0;if(rail.scrollLeft>0&&rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-3)return items.length-1;return items.reduce((best,c,i)=>Math.abs(c.getBoundingClientRect().left-left)<Math.abs(items[best].getBoundingClientRect().left-left)?i:best,0)};
 const update=()=>{const items=cards(),i=current();controls.hidden=!mobile.matches||items.length<2;count.textContent=(i+1)+' / '+items.length;prev.disabled=i===0;next.disabled=i>=items.length-1};
 const go=delta=>{const items=cards(),i=Math.max(0,Math.min(items.length-1,current()+delta));if(!items[i])return;rail.scrollTo({left:rail.scrollLeft+items[i].getBoundingClientRect().left-rail.getBoundingClientRect().left,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
 prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));rail.addEventListener('scroll',update,{passive:true});mobile.addEventListener('change',update);addEventListener('resize',update,{passive:true});
 if(rail.id==='work-rail')for(const filter of document.querySelectorAll('[data-filter]'))filter.addEventListener('click',()=>{rail.scrollLeft=0;update()});
 update();
}
const careerMore=document.querySelector('.career-more'),careerList=document.getElementById('career-list');
if(careerMore&&careerList){careerList.classList.add('is-compact');careerMore.hidden=false;careerMore.addEventListener('click',()=>{const open=careerList.classList.toggle('is-expanded');careerMore.setAttribute('aria-expanded',String(open));careerMore.textContent=open?'Show less ↑':'See earlier experience ↓'})}
