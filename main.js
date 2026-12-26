const btn=document.querySelector('[data-menu-toggle]');
const menu=document.querySelector('[data-mobile-menu]');
btn.addEventListener('click',()=>{
  const open=menu.hidden;
  menu.hidden=!open;
  btn.setAttribute('aria-expanded',String(open));
  btn.innerHTML=open?'<i class="bi bi-x-lg"></i>':'<i class="bi bi-list"></i>';
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu.hidden=true;btn.setAttribute('aria-expanded','false');
  btn.innerHTML='<i class="bi bi-list"></i>';
}));
// active nav highlight
const links=[...document.querySelectorAll('.main-nav a')];
const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const io=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting&&map.has(e.target.id)){
    links.forEach(a=>a.classList.remove('active'));
    map.get(e.target.id).classList.add('active');
  }});
},{rootMargin:'-40% 0px -55% 0px'});
map.forEach((_,id)=>{const s=document.getElementById(id);if(s)io.observe(s);});
// reveal on scroll
const ro=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});
},{threshold:.12});
document.querySelectorAll('.tile,.why-grid article,.branch,.steps li,.faq details,.gallery img').forEach(el=>{
  el.classList.add('reveal');ro.observe(el);
});
