(() => {
 const pages=[...document.querySelectorAll('.page')],index=document.getElementById('page-index');
 const count=document.getElementById('page-count'),bar=document.getElementById('progress-bar');
 const prev=document.getElementById('prevPage'),next=document.getElementById('nextPage');let current=0;
 if(!pages.length||!index||!prev||!next)return;
 pages.forEach((page,i)=>{const b=document.createElement('button');b.type='button';b.className='index-link';
 b.textContent=String(i+1).padStart(2,'0')+'  '+(page.dataset.title||'Page');b.addEventListener('click',()=>goTo(i));index.appendChild(b)});
 const links=[...index.querySelectorAll('.index-link')];
 function update(){count.textContent=String(current+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0');
 bar.style.width=((current+1)/pages.length*100)+'%';prev.disabled=current===0;next.disabled=current===pages.length-1;
 links.forEach((b,i)=>b.classList.toggle('active',i===current))}
 function goTo(i){current=Math.max(0,Math.min(pages.length-1,i));pages[current].scrollIntoView({behavior:'smooth',block:'start'});update()}
 prev.addEventListener('click',()=>goTo(current-1));next.addEventListener('click',()=>goTo(current+1));
 document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA'].includes(document.activeElement.tagName))return;
 if(e.key==='ArrowRight'||e.key.toLowerCase()==='s')goTo(current+1);
 if(e.key==='ArrowLeft'||e.key.toLowerCase()==='w')goTo(current-1)});
 const observer=new IntersectionObserver(entries=>{const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
 if(visible){const found=pages.indexOf(visible.target);if(found>=0&&found!==current){current=found;update()}}},{threshold:[.35,.55,.75]});
 pages.forEach(p=>observer.observe(p));
 const theme=document.getElementById('theme-toggle');if(theme)theme.addEventListener('click',()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark'});
 const fs=document.getElementById('fullscreen');if(fs)fs.addEventListener('click',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()});
 update();
})();