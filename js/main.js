'use strict';
// No dependency is needed for navigation, content, or media playback.
window.UI = (() => {
 const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const url = value => {
  if (!value || /^(?:javascript|data|vbscript):/i.test(String(value).trim())) return '';
  try { const parsed = new URL(value, location.href); return ['http:', 'https:', 'file:'].includes(parsed.protocol) ? String(value) : ''; } catch { return ''; }
 };
 const label = status => ({placeholder:'Example topic', 'in-progress':'In progress', completed:'Completed'}[status] || 'Example topic');
 const notify = message => {const box=document.querySelector('.toast');box.textContent=message;box.classList.add('show');clearTimeout(box.timer);box.timer=setTimeout(()=>box.classList.remove('show'),4500);};
 const section = (title, content, id='') => content ? `<section class="content-section" ${id ? `id="${escape(id)}"` : ''}><h2>${escape(title)}</h2>${content}</section>` : '';
 const text = value => value ? `<p>${escape(value)}</p>` : '';
 const list = items => Array.isArray(items) && items.length ? `<ul>${items.map(x=>`<li>${escape(x)}</li>`).join('')}</ul>` : '';
 const chips = items => Array.isArray(items) && items.length ? `<div class="chips">${items.map(x=>`<span>${escape(x)}</span>`).join('')}</div>` : '';
 const missing = name => `<div class="media-unavailable">${escape(name || 'This resource')} is not available yet. Please check back after the file has been added.</div>`;
 const files = (items=[]) => items.map(file => {
  const src=url(file.src), preview=url(file.preview), type=String(file.type || (file.src||'').split('.').pop() || 'file').toLowerCase();
  if(!src) return missing(file.title);
  const pdf=type==='pdf'?src:preview;
  return `<div class="file-resource"><div class="resource"><span class="file-icon">${escape(type.toUpperCase())}</span><div class="resource-info"><strong>${escape(file.title||'Project document')}</strong><span>${escape(type.toUpperCase())} document</span></div>${pdf?`<a href="${escape(pdf)}" target="_blank" rel="noopener noreferrer">Open PDF</a>`:''}<a href="${escape(src)}" download data-file-check>Download</a></div>${pdf?`<iframe class="media-embed pdf-embed" src="${escape(pdf)}" title="${escape(file.title||'PDF preview')}" loading="lazy" data-check-media></iframe><p class="small-note">Preview unavailable in your browser? Use the download link above.</p>`:''}</div>`;
 }).join('');
 const videos = (items=[]) => items.map(item=>{
  const id=String(item.youtube||'');
  if(id) return /^[\w-]{11}$/.test(id) ? `<figure><iframe class="media-embed" src="https://www.youtube-nocookie.com/embed/${id}" title="${escape(item.title||'YouTube video')}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><figcaption>${escape(item.title||'Video story')}</figcaption></figure>` : missing(item.title||'YouTube video');
  const src=url(item.src);return src?`<figure><video controls preload="metadata" playsinline data-check-media src="${escape(src)}"></video><figcaption>${escape(item.title||'Video story')}</figcaption></figure>`:missing(item.title);
 }).join('');
 const images = (items=[]) => items.length?`<div class="gallery">${items.map(item=>url(item.src)?`<button data-lightbox="${escape(url(item.src))}" aria-label="Enlarge: ${escape(item.alt||'Project image')}"><img src="${escape(url(item.src))}" alt="${escape(item.alt||'Project image')}" loading="lazy" data-image-check></button>`:missing('Project image')).join('')}</div>`:'';
 const audio = (items=[]) => items.map(item=>url(item.src)?`<figure><figcaption>${escape(item.title||'Audio narration')}</figcaption><audio controls preload="metadata" data-check-media src="${escape(url(item.src))}"></audio></figure>`:missing(item.title)).join('');
 const links = (items=[]) => items.map(item=>url(item.url)?`<a class="button outline" href="${escape(url(item.url))}" target="_blank" rel="noopener noreferrer">${escape(item.title||'Open external project')} <span aria-hidden="true">↗</span></a>`:missing(item.title)).join('');
 const localExists = async src => {
  if(location.protocol==='file:') return true;
  try {const target=new URL(src,location.href); if(target.origin!==location.origin) return true; const result=await fetch(target.href,{method:'HEAD'}); return result.ok;} catch{return false;}
 };
 const bindMedia = async (root=document) => {
  root.querySelectorAll('[data-image-check]').forEach(img=>{img.addEventListener('error',()=>{const box=img.closest('button')||img;box.outerHTML=missing(img.alt);},{once:true});});
  root.querySelectorAll('video,audio').forEach(el=>{el.addEventListener('error',()=>{el.outerHTML=missing('Media file');},{once:true});});
  root.querySelectorAll('[data-file-check]').forEach(async link=>{
   link.addEventListener('click',async event=>{if(link.dataset.unavailable){event.preventDefault();notify('This file has not been added yet.');return;} if(location.protocol!=='file:'){event.preventDefault();if(await localExists(link.getAttribute('href'))){const a=document.createElement('a');a.href=link.href;a.download='';a.click();}else notify('This file is currently unavailable.');}});
   if(!await localExists(link.getAttribute('href'))){link.dataset.unavailable='true';link.textContent='Unavailable';link.setAttribute('aria-disabled','true');link.closest('.resource').querySelector('.resource-info span').textContent='File not available yet';}
  });
  root.querySelectorAll('[data-check-media]').forEach(async el=>{if(!await localExists(el.getAttribute('src')))el.outerHTML=missing(el.title||'Media file');});
 };
 return {escape,url,label,notify,section,text,list,chips,files,videos,images,audio,links,bindMedia};
})();
(() => {
 const {escape:e,text,section,list,images,videos,files,links,bindMedia}=UI;
 if(window.lucide) window.lucide.createIcons();
 if(window.gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray('.intro-row,.production-notes').forEach(el=>gsap.from(el,{y:24,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
 }
 const data=window.PORTFOLIO;
 if(!data) return;
 document.querySelectorAll('[data-profile]').forEach(el=>{el.textContent=data.profile[el.dataset.profile]||'';});
 document.querySelectorAll('.brand>span').forEach(el=>el.textContent=data.profile.monogram);
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#site-nav');
 const closeMenu=()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');nav.classList.remove('open');};
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
 nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
 document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
 matchMedia('(min-width:801px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
 const progress=document.querySelector('.reading-progress'),back=document.querySelector('.back-top');
 let queued=false;
 const updateScroll=()=>{const height=document.documentElement.scrollHeight-innerHeight;progress.style.width=(height>0?scrollY/height*100:0)+'%';back.classList.toggle('visible',scrollY>500);queued=false;};
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScroll);}},{passive:true});addEventListener('resize',updateScroll);updateScroll();
 back.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
 const dialog=document.querySelector('#lightbox');
 document.addEventListener('click',event=>{const trigger=event.target.closest('[data-lightbox]');if(!trigger)return;const image=dialog.querySelector('img');image.src=trigger.dataset.lightbox;image.alt=trigger.querySelector('img')?.alt||'Project image';dialog.showModal();});
 dialog.querySelector('button').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target||link.hasAttribute('download')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const target=new URL(link.href,location.href);if(target.origin===location.origin&&/\.html$/.test(target.pathname)&&target.pathname!==location.pathname){event.preventDefault();document.body.classList.add('page-leaving');setTimeout(()=>location.href=link.href,170);}
 });
 addEventListener('pageshow',()=>document.body.classList.remove('page-leaving'));
 const skillGrid=document.querySelector('#skill-grid');if(skillGrid)skillGrid.innerHTML=data.profile.skills.map((skill,i)=>`<div><span aria-hidden="true">${['✧','⌁','◈','▱'][i%4]}</span>${e(skill)}</div>`).join('');
 if(data.profile.photo&&document.querySelector('#profile-photo')){const img=document.createElement('img');img.src=UI.url(data.profile.photo);img.alt=data.profile.name;img.decoding='async';const frame=document.querySelector('#profile-photo');img.onload=()=>frame.classList.add('has-photo');img.onerror=()=>{img.remove();frame.classList.remove('has-photo');};frame.append(img);}
 const journal=document.querySelector('#reflection-journal');if(journal)journal.innerHTML=data.reflections.map(item=>`<article class="reflection-entry"><h2>${e(item.title)}</h2>${item.text?text(item.text):'<p class="draft-note">A space for my personal reflection. This entry will be added after completing the related work.</p>'}</article>`).join('');
 const final=document.querySelector('#final-content');if(final){
  const f=data.finalProject;
  if(f.title)document.querySelector('#final-title').textContent=f.title;
  if(f.description)document.querySelector('#final-description').textContent=f.description;
  const hasFinalVideo=f.videos.length>0;
  if(hasFinalVideo){const frame=document.querySelector('.cinema-frame');frame.classList.add('has-video');frame.id='final-video';frame.innerHTML=videos(f.videos);}
  const details=[['Target learners',f.targetLearners],['CEFR level',f.cefrLevel],['Target language',f.targetLanguage],['Selected platform',f.platform],['Team responsibilities',f.responsibilities]].filter(x=>x[1]);
  final.innerHTML=section('Project overview',details.map(([k,v])=>`<h3>${e(k)}</h3>${text(v)}`).join(''))+section('Learning objectives',list(f.objectives))+section('Final script',text(f.script))+section('Project documentation',files(f.files),'final-documentation')+section('Storyboard',images(f.storyboard),'final-storyboard')+section('Interactive project',links(f.externalLinks))+section('Final reflection',text(f.reflection));
  [['watch-final',f.videos,'final-video'],['view-docs',f.files,'final-documentation'],['view-storyboard',f.storyboard,'final-storyboard']].forEach(([id,items,target])=>{if(items?.length){const button=document.getElementById(id);button.disabled=false;button.addEventListener('click',()=>{document.getElementById(target).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});document.querySelector('#'+target+' video')?.play().catch(()=>{});});}});
  if(f.title||f.videos.length||f.files.length){const tag=document.querySelector('.cinema-frame>.tag');if(tag)tag.textContent='PROJECT MATERIALS';document.querySelector('#final-notice').textContent='Available project materials are presented below.';}
 }
 bindMedia();
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target);}});},{threshold:.08});document.querySelectorAll('.chapter-teasers>a,.skill-grid>div,.reflection-entry,.closing-panel').forEach(el=>observer.observe(el));}
})();
