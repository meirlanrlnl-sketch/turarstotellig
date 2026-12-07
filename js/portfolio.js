'use strict';
(() => {
 const {escape:e,label}=UI, weeks=PORTFOLIO.weeks;
 const chapters=['Discovering Storytelling','Creating Digital Narratives','Bringing Stories to Life'];
 const categories=['All Works','Written Assignments','Digital Projects','Video Stories','Reflections','Presentations'];
 const list=document.querySelector('#project-list'),search=document.querySelector('#project-search');
 const params=new URLSearchParams(location.search);
 let category=categories.includes(params.get('category'))?params.get('category'):'All Works';
 let view=params.get('view')==='timeline'?'timeline':'grid';
 search.value=params.get('q')||'';
 document.querySelector('#completed-count').textContent=weeks.filter(w=>w.status==='completed').length;
 document.querySelector('#week-progress').innerHTML=weeks.map(w=>`<a href="week.html?week=${String(w.week).padStart(2,'0')}" class="${w.status==='completed'?'done':''}" aria-label="Week ${w.week}: ${e(w.title)} — ${e(label(w.status))}">${String(w.week).padStart(2,'0')}</a>`).join('');
 const pdfCount=weeks.reduce((total,w)=>total+(w.files||[]).filter(f=>f.type==='pdf').length,0);
 const resourceWeeks=weeks.filter(w=>(w.files||[]).length);
 const pending=weeks.filter(w=>!(w.files||[]).length).map(w=>String(w.week).padStart(2,'0'));
 if(pdfCount){const note=document.querySelector('#portfolio-notice p');note.innerHTML=`<strong>${pdfCount} assignment PDFs across ${resourceWeeks.length} weeks.</strong> PDF previews and original Word downloads are available. ${pending.length?'Weeks '+pending.join(', ')+' are awaiting materials. ':''}${resourceWeeks.some(w=>w.status==='in-progress')?'Documents with unfilled template fields are marked in progress.':''}`;}
 const filters=document.querySelector('#filters');filters.innerHTML=categories.map(c=>`<button data-category="${e(c)}" aria-pressed="${c===category}">${e(c)}</button>`).join('');
 function card(w){
  const number=String(w.week).padStart(2,'0'),types=[...new Set((w.files||[]).map(f=>(f.type||'file').toUpperCase()).concat(w.videos.length?['VIDEO']:[],w.audio.length?['AUDIO']:[],w.images.length?['IMAGES']:[]))];
  return `<article class="project-card"><a class="card-cover" href="week.html?week=${number}" tabindex="-1" aria-hidden="true"><img src="${e(UI.url(w.cover))}" alt="" loading="lazy" data-image-check><span class="card-week">WEEK ${number}</span></a><div class="card-body"><span class="card-category">${e(w.category)}</span><h3>${e(w.title)}</h3><p>${e(w.description)}</p><div class="card-meta"><span class="status ${w.status==='completed'?'completed':''}">${e(label(w.status))}</span><span>${e(types.join(' · ')||'Materials to come')}</span></div><a class="card-link" href="week.html?week=${number}" aria-label="View week ${number}: ${e(w.title)}">View Project <span aria-hidden="true">↗</span></a></div></article>`;
 }
 function render(sync=false){
  const query=search.value.trim().toLowerCase();
  const found=weeks.filter(w=>(category==='All Works'||w.category===category)&&(!query||[w.title,w.description,w.category,...w.skills,...w.tools,...(w.files||[]).map(f=>f.title),'week '+w.week,'week '+String(w.week).padStart(2,'0'),String(w.week).padStart(2,'0')].join(' ').toLowerCase().includes(query)));
  list.classList.toggle('timeline-view',view==='timeline');
  list.innerHTML=chapters.map((title,index)=>{const subset=found.filter(w=>Math.floor((w.week-1)/5)===index);return subset.length?`<section class="chapter-section" id="chapter-${index+1}"><div class="chapter-heading"><span class="eyebrow">CHAPTER ${['I','II','III'][index]}</span><h2>${title}</h2><span>WEEKS ${String(index*5+1).padStart(2,'0')}—${String(index*5+5).padStart(2,'0')}</span></div><div class="project-grid">${subset.map(card).join('')}</div></section>`:'';}).join('')||'<div class="empty-state"><h2>No stories found.</h2><p>Try another word, week number, or category.</p><button class="button outline" id="clear-search">Clear search and filters</button></div>';
  document.querySelector('#result-count').textContent=`${found.length} of 15 weeks${category!=='All Works'?' · '+category:''}`;
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)));
  document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
  document.querySelector('#clear-search')?.addEventListener('click',()=>{search.value='';category='All Works';render(true);search.focus();});
  UI.bindMedia(list);
  if(sync){const state=new URLSearchParams();if(query)state.set('q',search.value);if(category!=='All Works')state.set('category',category);if(view!=='grid')state.set('view',view);history.replaceState(null,'',location.pathname+(state.size?'?'+state:'')+location.hash);}
 }
 search.addEventListener('input',()=>render(true));filters.addEventListener('click',event=>{const b=event.target.closest('button');if(b){category=b.dataset.category;render(true);}});
 document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;render(true);}));render();
 if(location.hash.startsWith('#chapter-'))requestAnimationFrame(()=>document.querySelector(location.hash)?.scrollIntoView());
})();
