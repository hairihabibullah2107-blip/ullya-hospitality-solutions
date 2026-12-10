(()=>{'use strict';
const el=(t,c,txt)=>{const n=document.createElement(t);if(c)n.className=c;if(txt!==undefined)n.textContent=txt;return n};
const img=(src,alt)=>{const n=el('img');n.src=src;n.alt=alt||'';n.loading='lazy';n.style.cssText='width:100%;height:190px;object-fit:cover';return n};
const css=document.createElement('style');css.textContent='.cms-public-section{padding:72px max(22px,calc((100vw - 1180px)/2));background:#f3f0e7;color:#183a32}.cms-public-section:nth-of-type(even){background:#fffdf8}.cms-public-section .cms-kicker{font:700 10px Manrope,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#a88955}.cms-public-section h2{font:600 clamp(28px,4vw,42px) "Playfair Display",serif;margin:10px 0 24px}.cms-public-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.cms-public-card{background:#fffdf9;border:1px solid #183a3220;padding:22px;min-width:0}.cms-public-card h3{font:700 17px Manrope,sans-serif;margin:12px 0 7px}.cms-public-card p{font:14px/1.7 "DM Sans",sans-serif;color:#64716a}.cms-public-card .cms-price{font:700 16px Manrope,sans-serif;color:#997b4c;margin-top:14px}.cms-public-card ul{padding-left:18px;color:#64716a;font-size:13px;line-height:1.8}.cms-public-image{width:100%;height:185px;object-fit:cover;margin:-22px -22px 15px;max-width:calc(100% + 44px)}.cms-announcement{background:#c9ad7b;color:#102c27;padding:10px 16px;text-align:center;font:700 11px Manrope,sans-serif}@media(max-width:600px){.cms-public-section{padding:48px 20px}}';css.textContent += '.admin-lock,.cms-admin-shortcut{opacity:.14!important;border-color:rgba(255,255,255,.10)!important;color:rgba(201,173,123,.58)!important;box-shadow:none!important;transition:opacity .25s ease!important}.admin-lock:hover,.cms-admin-shortcut:hover{opacity:.32!important;transform:translateY(-1px)}';document.head.append(css);
/* Shared scroll motion system for every public page */
(function(){
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const style=document.createElement('style');
 style.textContent=`
 .ullya-scroll-progress{position:fixed;z-index:99999;top:0;left:0;width:100%;height:3px;pointer-events:none;background:transparent}
 .ullya-scroll-progress span{display:block;width:100%;height:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,#9d7b48,#dfc99d);will-change:transform}
 .ullya-motion-ready .ullya-reveal{opacity:0;transform:translate3d(0,34px,0);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1);transition-delay:var(--ullya-delay,0ms)}
 .ullya-motion-ready .ullya-reveal.ullya-from-left{transform:translate3d(-38px,0,0)}
 .ullya-motion-ready .ullya-reveal.ullya-from-right{transform:translate3d(38px,0,0)}
 .ullya-motion-ready .ullya-reveal.ullya-in{opacity:1;transform:translate3d(0,0,0)}
 .ullya-stagger>*:nth-child(2){--ullya-delay:90ms}.ullya-stagger>*:nth-child(3){--ullya-delay:160ms}.ullya-stagger>*:nth-child(4){--ullya-delay:230ms}.ullya-stagger>*:nth-child(5){--ullya-delay:300ms}.ullya-stagger>*:nth-child(6){--ullya-delay:370ms}
 .ullya-motion-card{transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease}
 @media(hover:hover) and (pointer:fine){.ullya-motion-card:hover{transform:translateY(-7px);box-shadow:0 18px 42px rgba(12,35,29,.12)}}
 body.ullya-scrolled .nav,body.ullya-scrolled .navin{box-shadow:0 8px 24px rgba(15,39,32,.08)}
 @media(prefers-reduced-motion:reduce){.ullya-scroll-progress{display:none!important}.ullya-motion-ready .ullya-reveal{opacity:1!important;transform:none!important;transition:none!important}.ullya-motion-card{transition:none!important}}
 `;
 document.head.append(style);
 const bar=document.querySelector('.scroll-progress')||document.createElement('div');
 if(!bar.classList.contains('scroll-progress')){bar.className='ullya-scroll-progress';bar.setAttribute('aria-hidden','true');bar.innerHTML='<span></span>';document.body.append(bar)}
 else {bar.style.zIndex='99999'}
 const fill=bar.querySelector('span')||bar.firstElementChild;
 let ticking=false;
 function update(){
  const root=document.documentElement,max=root.scrollHeight-window.innerHeight;
  if(fill)fill.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0)+')';
  document.body.classList.toggle('ullya-scrolled',window.scrollY>18);ticking=false;
 }
 window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});
 window.addEventListener('resize',update,{passive:true});update();
 if(reduce||!('IntersectionObserver'in window))return;
 const selectors='main section, main .project, main .service-card, main .price-card, main .course-card, main .feature-card, main .step-card, main .about-card, main .contact-card, main .client-box, main .intro, main .sample-note, main .cta, main .process-step, main .service-item';
 const targets=Array.from(document.querySelectorAll(selectors)).filter(el=>!el.classList.contains('hero')&&!el.classList.contains('ullya-reveal')&&!el.closest('footer'));
 if(!targets.length)return;
 targets.forEach((el,i)=>{
  el.classList.add('ullya-reveal');
  if(el.matches('.hero-visual,.project:nth-child(even)'))el.classList.add('ullya-from-right');
  else if(el.matches('.hero-copy,.project:nth-child(odd)'))el.classList.add('ullya-from-left');
  if(el.matches('.project,.service-card,.price-card,.course-card,.feature-card,.step-card,.about-card,.contact-card'))el.classList.add('ullya-motion-card');
 });
 document.querySelectorAll('main .grid,main .cards,main .projects,main .services-grid,main .price-grid,main .course-grid,main .features-grid,main .portfolio-grid').forEach(el=>el.classList.add('ullya-stagger'));
 document.documentElement.classList.add('ullya-motion-ready');
 const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ullya-in');obs.unobserve(entry.target)}}),{threshold:.10,rootMargin:'0px 0px -55px 0px'});
 targets.forEach(el=>observer.observe(el));
})();

const page=location.pathname.split('/').pop()||'index.html';
const siteFooter=document.querySelector('footer');if(siteFooter&&!siteFooter.querySelector('.cms-admin-shortcut,.admin-lock')){const adminLink=el('a','cms-admin-shortcut','🔒');adminLink.href='admin.html';adminLink.title='Admin';adminLink.setAttribute('aria-label','Admin dashboard');adminLink.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-left:12px;border:1px solid currentColor;border-radius:50%;font-size:12px;opacity:.45';siteFooter.append(adminLink)}
fetch('api/content.php',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{if(!d?.ok)return;const items=d.items||[],s=d.settings||{};if(s.announcement){const n=el('div','cms-announcement',s.announcement);document.body.insertBefore(n,document.body.firstChild)}
const sections=[];
const add=(types,kicker,title)=>{const rows=items.filter(x=>types.includes(x.type)&&x.status==='published').sort((a,b)=>(+a.sort_order)-(+b.sort_order));if(!rows.length)return;const sec=el('section','cms-public-section');sec.append(el('div','cms-kicker',kicker),el('h2','',title));const grid=el('div','cms-public-grid');rows.forEach(x=>{const card=el('article','cms-public-card');if(x.image_path)card.append(img(x.image_path,x.title));card.append(el('div','cms-kicker',x.category||kicker),el('h3','',x.title));if(x.summary)card.append(el('p','',x.summary));if(x.body){const ul=el('ul');x.body.split(/\r?\n/).filter(Boolean).forEach(line=>ul.append(el('li','',line)));card.append(ul)}if(x.price)card.append(el('div','cms-price',(x.currency==='IDR'?'Rp ':x.currency==='USD'?'$':x.currency+' ')+x.price+(x.billing?' / '+x.billing:'')));grid.append(card)});sec.append(grid);sections.push(sec)};
if(['index.html','services.html'].includes(page))add(['service'],'ULLYA SERVICES',s.services_heading||'Solutions for your property');
if(['index.html','pricing.html'].includes(page))add(['price'],'INVESTMENT & PACKAGES',s.pricing_heading||'Clear service packages');
if(['index.html','portfolio.html'].includes(page))add(['portfolio'],'SELECTED WORK',s.portfolio_heading||'Portfolio & property highlights');
if(['index.html','academy.html'].includes(page))add(['product'],'ULLYA ACADEMY',s.academy_heading||'Learning & digital products');
if(['index.html','about.html','academy.html'].includes(page))add(['update'],'NEWS & INSIGHTS',s.updates_heading||'Latest from ULLYA');
const footer=document.querySelector('footer');sections.forEach(sec=>footer?footer.parentNode.insertBefore(sec,footer):document.body.append(sec));if(footer&&!footer.querySelector('.cms-admin-shortcut,.admin-lock')){const link=el('a','cms-admin-shortcut','🔒');link.href='admin.html';link.title='Admin';link.setAttribute('aria-label','Admin dashboard');link.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-left:12px;border:1px solid currentColor;border-radius:50%;font-size:12px;opacity:.45';footer.append(link)}
if(s.hero_title){const h=document.querySelector('.hero h1');if(h)h.textContent=s.hero_title}
if(s.hero_description){const p=document.querySelector('.hero .hero-copy,.hero p');if(p)p.textContent=s.hero_description}
if(s.hero_image_url){const hero=document.querySelector('.hero');if(hero){hero.style.backgroundImage='linear-gradient(90deg,rgba(10,35,29,.88),rgba(10,35,29,.48)),url('+JSON.stringify(s.hero_image_url)+')';hero.style.backgroundSize='cover';hero.style.backgroundPosition='center'}}
if(s.site_name){document.querySelectorAll('.footer-brand img').forEach(img=>img.alt=s.site_name);document.querySelectorAll('.footer-brand').forEach(a=>a.setAttribute('aria-label',s.site_name+' home'));document.title=document.title.replace(/ULLYA Hospitality Solutions/g,s.site_name)}
if(s.footer_description){const footer=document.querySelector('footer');const p=footer?.querySelector('.footgrid p, .foot p');if(p)p.textContent=s.footer_description}
if(s.address){document.querySelectorAll('[data-cms-address]').forEach(n=>n.textContent=s.address)}
if(s.contact_email)document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+s.contact_email;a.textContent=s.contact_email});
if(s.whatsapp){const n=s.whatsapp.replace(/\D/g,'');document.querySelectorAll('a[href*="wa.me"],a[href*="api.whatsapp.com"]').forEach(a=>a.href='https://wa.me/'+n)}
}).catch(()=>{});
})();