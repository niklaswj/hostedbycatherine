
const menuBtn=document.querySelector('.menu-btn'),nav=document.querySelector('.navlinks');
if(menuBtn){menuBtn.addEventListener('click',()=>{const o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o);});}
document.getElementById('year').textContent=new Date().getFullYear();
// Lightbox
const items=[...document.querySelectorAll('[data-full]')];
if(items.length){
 const lb=document.createElement('div');lb.className='lightbox';lb.setAttribute('role','dialog');lb.setAttribute('aria-label','Photo viewer');
 lb.innerHTML='<button class="lb-btn lb-close" aria-label="Close">&times;</button><button class="lb-btn lb-prev" aria-label="Previous photo">&#8249;</button><img alt=""><div class="cap"></div><button class="lb-btn lb-next" aria-label="Next photo">&#8250;</button>';
 document.body.appendChild(lb);
 const img=lb.querySelector('img'),cap=lb.querySelector('.cap');let i=0;
 const show=n=>{i=(n+items.length)%items.length;img.src=items[i].dataset.full;img.alt=items[i].dataset.cap||'';cap.textContent=(items[i].dataset.cap||'')+'  ('+(i+1)+' of '+items.length+')';};
 const open=n=>{show(n);lb.classList.add('open');document.body.style.overflow='hidden';};
 const close=()=>{lb.classList.remove('open');document.body.style.overflow='';img.src='';};
 items.forEach((el,n)=>el.addEventListener('click',()=>open(n)));
 lb.querySelector('.lb-close').onclick=close;
 lb.querySelector('.lb-prev').onclick=e=>{e.stopPropagation();show(i-1);};
 lb.querySelector('.lb-next').onclick=e=>{e.stopPropagation();show(i+1);};
 lb.addEventListener('click',e=>{if(e.target===lb)close();});
 document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
  if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
 let tx=null;
 lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
 lb.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;
  if(Math.abs(dx)>50)show(i+(dx<0?1:-1));tx=null;},{passive:true});
}
// Guide / FAQ live search
document.querySelectorAll('[data-filter]').forEach(input=>{
 const items=[...document.querySelectorAll(input.dataset.filter)];
 const count=document.querySelector('[data-filter-count]');
 const label=input.dataset.filter==='details'?'questions':'places';
 input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase();let shown=0;
  items.forEach(el=>{const hit=!q||el.textContent.toLowerCase().includes(q);
   el.style.display=hit?'':'none';if(hit)shown++;});
  document.querySelectorAll('section[id]').forEach(sec=>{
   const places=sec.querySelectorAll('.place');
   if(places.length)sec.style.display=[...places].some(p=>p.style.display!=='none')?'':'none';});
  if(count)count.textContent=q?shown+' of '+items.length+' '+label+' match “'+input.value.trim()+'”':'';
 });
});
