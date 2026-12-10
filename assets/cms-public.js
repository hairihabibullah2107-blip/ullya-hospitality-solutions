(()=>{'use strict';
const el=(t,c,txt)=>{const n=document.createElement(t);if(c)n.className=c;if(txt!==undefined)n.textContent=txt;return n};
const img=(src,alt)=>{const n=el('img','cms-public-image');n.src=src;n.alt=alt||'';n.loading='lazy';n.style.cssText='width:100%;height:190px;object-fit:cover';return n};
const css=document.createElement('style');css.textContent='.cms-public-section{padding:72px max(22px,calc((100vw - 1180px)/2));background:#f3f0e7;color:#183a32}.cms-public-section:nth-of-type(even){background:#fffdf8}.cms-public-section .cms-kicker{font:700 10px Manrope,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#a88955}.cms-public-section h2{font:600 clamp(28px,4vw,42px) "Playfair Display",serif;margin:10px 0 24px}.cms-public-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}.cms-public-card{background:#fffdf9;border:1px solid #183a3220;padding:22px;min-width:0}.cms-public-card h3{font:700 17px Manrope,sans-serif;margin:12px 0 7px}.cms-public-card p{font:14px/1.7 "DM Sans",sans-serif;color:#64716a}.cms-public-card .cms-price{font:700 16px Manrope,sans-serif;color:#997b4c;margin-top:14px}.cms-public-card ul{padding-left:18px;color:#64716a;font-size:13px;line-height:1.8}.cms-public-image{width:100%;height:185px;object-fit:cover;margin:-22px -22px 15px;max-width:calc(100% + 44px)}.cms-client-section{background:#fffdf9!important}.cms-client-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;align-items:center}.cms-client-logo{min-height:112px;padding:18px;background:#fff;border:1px solid #183a3218;display:grid;place-items:center}.cms-client-logo img{width:100%;height:74px;object-fit:contain;display:block}.cms-client-logo span{font:700 10px Manrope,sans-serif;letter-spacing:.08em;color:#75817b;text-align:center;margin-top:8px}.cms-announcement{background:#c9ad7b;color:#102c27;padding:10px 16px;text-align:center;font:700 11px Manrope,sans-serif}@media(max-width:600px){.cms-public-section{padding:48px 20px}}';css.textContent += '.admin-lock,.cms-admin-shortcut{opacity:.14!important;border-color:rgba(255,255,255,.10)!important;color:rgba(201,173,123,.58)!important;box-shadow:none!important;transition:opacity .25s ease!important}.admin-lock:hover,.cms-admin-shortcut:hover{opacity:.32!important;transform:translateY(-1px)}';document.head.append(css);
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
const add=(types,kicker,title)=>{const rows=items.filter(x=>types.includes(x.type)&&x.status==='published').sort((a,b)=>(+a.sort_order)-(+b.sort_order));if(!rows.length)return;const sec=el('section','cms-public-section');sec.append(el('div','cms-kicker',kicker),el('h2','',title));const grid=el('div','cms-public-grid');rows.forEach(x=>{const card=el('article','cms-public-card');if(x.image_path)card.append(img(x.image_path,x.title));card.append(el('div','cms-kicker',x.category||kicker),el('h3','',x.title));if(x.summary)card.append(el('p','',x.summary));if(x.body){const ul=el('ul');x.body.split(/\r?\n/).filter(Boolean).forEach(line=>ul.append(el('li','',line)));card.append(ul)}if(x.price)card.append(el('div','cms-price','+(x.billing?' / '+x.billing:'')));grid.append(card)});sec.append(grid);sections.push(sec)};
if(['index.html','services.html'].includes(page))add(['service'],'ULLYA SERVICES',s.services_heading||'Solutions for your property');
if(['index.html','pricing.html'].includes(page))add(['price'],'INVESTMENT & PACKAGES',s.pricing_heading||'Clear service packages');
if(['index.html','portfolio.html'].includes(page))add(['portfolio'],'SELECTED WORK',s.portfolio_heading||'Portfolio & property highlights');
if(['index.html','academy.html'].includes(page))add(['product'],'ULLYA ACADEMY',s.academy_heading||'Learning & digital products');
if(['index.html','about.html','academy.html'].includes(page))add(['update'],'NEWS & INSIGHTS',s.updates_heading||'Latest from ULLYA');
const clients=items.filter(x=>x.type==='client'&&x.status==='published'&&x.image_path).sort((a,b)=>(+a.sort_order)-(+b.sort_order));
if(clients.length&&['index.html','about.html','portfolio.html'].includes(page)){
 const sec=el('section','cms-public-section cms-client-section');
 sec.append(el('div','cms-kicker','TRUSTED RELATIONSHIPS'),el('h2','','Selected Client & Brand Relationships'));
 const grid=el('div','cms-client-grid');
 clients.forEach(x=>{const card=el('div','cms-client-logo');const image=img(x.image_path,x.title);image.style.cssText='width:100%;height:74px;object-fit:contain;margin:0';card.append(image);if(x.title)card.append(el('span','',x.title));grid.append(card)});
 sec.append(grid);sections.push(sec);
}
const footer=document.querySelector('footer'),cta=document.querySelector('main .cta'),clientArea=document.querySelector('main .client-area');sections.forEach(sec=>{if(sec.classList.contains('cms-client-section')&&clientArea){clientArea.parentNode.insertBefore(sec,clientArea.nextSibling);return}if(cta){cta.parentNode.insertBefore(sec,cta);return}if(footer){footer.parentNode.insertBefore(sec,footer);return}document.body.append(sec)});if(footer&&!footer.querySelector('.cms-admin-shortcut,.admin-lock')){const link=el('a','cms-admin-shortcut','🔒');link.href='admin.html';link.title='Admin';link.setAttribute('aria-label','Admin dashboard');link.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-left:12px;border:1px solid currentColor;border-radius:50%;font-size:12px;opacity:.45';footer.append(link)}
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

/* ULLYA signature mini-emblem icon system */
(function(){
 const ns='http://www.w3.org/2000/svg';
 const paths={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7"/>',
  about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.1 3.4-6.2 8-6.2s7.3 2.1 8 6.2"/>',
  services:'<path d="M4 7.5h16v13H4zM8 7.5V5a4 4 0 0 1 8 0v2.5"/><path d="m8 14 2.5 2.5L16.5 11"/>',
  pricing:'<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 12h5M8 16h3"/><circle cx="17" cy="16" r="2"/>',
  portfolio:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-4 5 6"/>',
  academy:'<path d="m2.5 8 9.5-5 9.5 5-9.5 5z"/><path d="M6 10v5c3.8 3 8.2 3 12 0v-5M21.5 8v7"/>',
  contact:'<path d="M3 5h18v14H3z"/><path d="m4 7 8 6 8-6"/>',
  tech:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M10 7h4M7 10v2.5h5M17 10v2.5h-5V15"/>',
  arrow:'<path d="M5 19 19 5M7 5h12v12"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  property:'<path d="M3 20V9l9-6 9 6v11H3Z"/><path d="M8 20v-6h8v6M8 9h.01M16 9h.01"/>',
  distribution:'<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c2.2 2.3 3.3 5.1 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.1-3.3-8.5S9.8 5.8 12 3.5Z"/>',
  training:'<path d="M4 4.5h16v12H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
  marketing:'<path d="m3 11 17-6-5 15-4-6-8-3Z"/><path d="m11 14 4-4"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1"/>',
  guest:'<circle cx="12" cy="8" r="3"/><path d="M5 20c.7-3.6 3-5.5 7-5.5s6.3 1.9 7 5.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z"/>'
 };
 function svg(name,cls='ullya-emblem'){
  const el=document.createElementNS(ns,'svg');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');el.setAttribute('focusable','false');
  el.innerHTML=paths[name]||paths.services;return el;
 }
 const style=document.createElement('style');
 style.textContent=`
 .ullya-emblem{width:19px;height:19px;display:inline-block;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
 .navlinks a,.links a{display:inline-flex;align-items:center;gap:8px}.navlinks .ullya-emblem,.links .ullya-emblem{width:15px;height:15px;color:#a88955;opacity:.92;transition:transform .25s ease,color .25s ease}
 .navlinks a:hover .ullya-emblem,.links a:hover .ullya-emblem{transform:translateY(-2px) rotate(-5deg);color:#c9ad7b}
 .menu .ullya-emblem{width:23px;height:23px;transition:transform .3s ease}.menu[aria-expanded="true"] .ullya-emblem{transform:rotate(90deg)}
 .choice-icon{border-radius:11px!important;width:42px!important;height:42px!important;display:grid!important;place-items:center!important;background:linear-gradient(145deg,#f5f0e5,#e8e0cf)!important;border:1px solid #c9ad7b55!important;box-shadow:0 4px 12px #183a3210}
 .choice-icon .ullya-emblem{width:23px;height:23px;color:#997b4c;stroke-width:1.65}
 .ullya-card-emblem{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#f5f0e5,#e8e0cf);border:1px solid #c9ad7b55;color:#997b4c;margin-bottom:16px}
 .ullya-card-emblem .ullya-emblem{width:23px;height:23px}
 .admin-lock .ullya-emblem,.cms-admin-shortcut .ullya-emblem{width:14px;height:14px;opacity:.55}
 .ullya-icon-link{gap:8px}
 @media(max-width:700px){.navlinks a,.links a{gap:10px}.navlinks .ullya-emblem,.links .ullya-emblem{width:17px;height:17px}}
 `;
 document.head.append(style);
 const navMap=[['index.html','home'],['#solutions','services'],['#ecosystem','tech'],['#process','services'],['academy.html','academy'],['about.html','about'],['services.html','services'],['pricing.html','pricing'],['portfolio.html','portfolio'],['contact.html','contact']];
 document.querySelectorAll('.navlinks a,.links a').forEach(a=>{
  if(a.querySelector('.ullya-emblem'))return;
  const href=a.getAttribute('href')||'',label=(a.textContent||'').toLowerCase();
  let key=navMap.find(([h])=>href===h)?.[1];
  if(!key){if(/home/.test(label))key='home';else if(/solution|service/.test(label))key='services';else if(/technolog|ecosystem/.test(label))key='tech';else if(/process|how it works/.test(label))key='services';else if(/academy|learn/.test(label))key='academy';else if(/about/.test(label))key='about';else if(/price/.test(label))key='pricing';else if(/portfolio|demo/.test(label))key='portfolio';else if(/contact|consult/.test(label))key='contact'}
  if(key)a.prepend(svg(key));
 });
 document.querySelectorAll('button.menu').forEach(b=>{b.textContent='';b.append(svg('menu'));b.setAttribute('aria-label','Toggle navigation')});
 const choices=document.querySelectorAll('.choice-icon');
 choices.forEach((el,i)=>{const text=(el.parentElement?.textContent||'').toLowerCase();let key=/villa|hotel|property|accommodation/.test(text)?'property':/ota|channel|distribution|gds/.test(text)?'distribution':/pms|system|technology/.test(text)?'tech':/train|team|academy|skill/.test(text)?'training':/marketing|lead|digital|seo/.test(text)?'marketing':/reservation|operation|front office/.test(text)?'calendar':['property','distribution','tech','training','marketing'][i%5];el.textContent='';el.append(svg(key))});
 document.querySelectorAll('.admin-lock').forEach(el=>{el.textContent='';el.append(svg('lock'))});
 document.querySelectorAll('footer .cms-admin-shortcut').forEach(el=>{el.textContent='';el.append(svg('lock'))});
 const cards=document.querySelectorAll('main .card,main .service-card,main .feature-card,main .course-card,main .price-card');
 cards.forEach(card=>{
  if(card.querySelector('.ullya-card-emblem'))return;
  const h=card.querySelector('h2,h3,h4');if(!h)return;
  const t=(h.textContent||'').toLowerCase();let key=/ota|distribution|channel|gds/.test(t)?'distribution':/pms|technology|system/.test(t)?'tech':/train|academy|learning|course/.test(t)?'training':/marketing|lead|digital/.test(t)?'marketing':/price|investment|fee|cost/.test(t)?'pricing':/portfolio|project|work|case/.test(t)?'portfolio':/contact|message|consult/.test(t)?'contact':/property|hotel|villa|operation/.test(t)?'property':'services';
  const badge=document.createElement('span');badge.className='ullya-card-emblem';badge.append(svg(key));h.parentNode.insertBefore(badge,h);
 });
})();


/* Replace oversized letter watermarks with the official ULLYA symbol */
const watermarkStyle=document.createElement('style');
watermarkStyle.textContent=`
.hero:after{
 content:""!important;
 position:absolute!important;
 width:clamp(220px,28vw,390px)!important;
 height:clamp(260px,34vw,470px)!important;
 right:4%!important;
 top:-9%!important;
 bottom:auto!important;
 border:0!important;
 border-radius:0!important;
 box-shadow:none!important;
 background:url("assets/ullya-symbol.svg") center/contain no-repeat!important;
 filter:brightness(0) invert(1)!important;
 opacity:.043!important;
 pointer-events:none!important;
 z-index:0!important;
}
.planner-aside:after{
 content:""!important;
 position:absolute!important;
 width:clamp(190px,24vw,310px)!important;
 height:clamp(230px,29vw,380px)!important;
 right:-25px!important;
 bottom:-80px!important;
 background:url("assets/ullya-symbol.svg") center/contain no-repeat!important;
 filter:brightness(0) invert(1)!important;
 opacity:.04!important;
 pointer-events:none!important;
}
@media(max-width:700px){
 .hero:after{width:190px!important;height:230px!important;right:-25px!important;top:0!important;opacity:.035!important}
 .planner-aside:after{width:170px!important;height:205px!important;right:-32px!important;bottom:-58px!important}
}
@media(prefers-reduced-motion:reduce){.hero:after,.planner-aside:after{transition:none!important;animation:none!important}}
`;
document.head.append(watermarkStyle);
+x.price+(x.billing?' / '+x.billing:'')));grid.append(card)});sec.append(grid);sections.push(sec)};
if(['index.html','services.html'].includes(page))add(['service'],'ULLYA SERVICES',s.services_heading||'Solutions for your property');
if(['index.html','pricing.html'].includes(page))add(['price'],'INVESTMENT & PACKAGES',s.pricing_heading||'Clear service packages');
if(['index.html','portfolio.html'].includes(page))add(['portfolio'],'SELECTED WORK',s.portfolio_heading||'Portfolio & property highlights');
if(['index.html','academy.html'].includes(page))add(['product'],'ULLYA ACADEMY',s.academy_heading||'Learning & digital products');
if(['index.html','about.html','academy.html'].includes(page))add(['update'],'NEWS & INSIGHTS',s.updates_heading||'Latest from ULLYA');
const clients=items.filter(x=>x.type==='client'&&x.status==='published'&&x.image_path).sort((a,b)=>(+a.sort_order)-(+b.sort_order));
if(clients.length&&['index.html','about.html','portfolio.html'].includes(page)){
 const sec=el('section','cms-public-section cms-client-section');
 sec.append(el('div','cms-kicker','TRUSTED RELATIONSHIPS'),el('h2','','Selected Client & Brand Relationships'));
 const grid=el('div','cms-client-grid');
 clients.forEach(x=>{const card=el('div','cms-client-logo');const image=img(x.image_path,x.title);image.style.cssText='width:100%;height:74px;object-fit:contain;margin:0';card.append(image);if(x.title)card.append(el('span','',x.title));grid.append(card)});
 sec.append(grid);sections.push(sec);
}
const footer=document.querySelector('footer'),cta=document.querySelector('main .cta'),clientArea=document.querySelector('main .client-area');sections.forEach(sec=>{if(sec.classList.contains('cms-client-section')&&clientArea){clientArea.parentNode.insertBefore(sec,clientArea.nextSibling);return}if(cta){cta.parentNode.insertBefore(sec,cta);return}if(footer){footer.parentNode.insertBefore(sec,footer);return}document.body.append(sec)});if(footer&&!footer.querySelector('.cms-admin-shortcut,.admin-lock')){const link=el('a','cms-admin-shortcut','🔒');link.href='admin.html';link.title='Admin';link.setAttribute('aria-label','Admin dashboard');link.style.cssText='display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-left:12px;border:1px solid currentColor;border-radius:50%;font-size:12px;opacity:.45';footer.append(link)}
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

/* ULLYA signature mini-emblem icon system */
(function(){
 const ns='http://www.w3.org/2000/svg';
 const paths={
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7"/>',
  about:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.1 3.4-6.2 8-6.2s7.3 2.1 8 6.2"/>',
  services:'<path d="M4 7.5h16v13H4zM8 7.5V5a4 4 0 0 1 8 0v2.5"/><path d="m8 14 2.5 2.5L16.5 11"/>',
  pricing:'<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 12h5M8 16h3"/><circle cx="17" cy="16" r="2"/>',
  portfolio:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 3 3 3-4 5 6"/>',
  academy:'<path d="m2.5 8 9.5-5 9.5 5-9.5 5z"/><path d="M6 10v5c3.8 3 8.2 3 12 0v-5M21.5 8v7"/>',
  contact:'<path d="M3 5h18v14H3z"/><path d="m4 7 8 6 8-6"/>',
  tech:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M10 7h4M7 10v2.5h5M17 10v2.5h-5V15"/>',
  arrow:'<path d="M5 19 19 5M7 5h12v12"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  property:'<path d="M3 20V9l9-6 9 6v11H3Z"/><path d="M8 20v-6h8v6M8 9h.01M16 9h.01"/>',
  distribution:'<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c2.2 2.3 3.3 5.1 3.3 8.5s-1.1 6.2-3.3 8.5c-2.2-2.3-3.3-5.1-3.3-8.5S9.8 5.8 12 3.5Z"/>',
  training:'<path d="M4 4.5h16v12H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
  marketing:'<path d="m3 11 17-6-5 15-4-6-8-3Z"/><path d="m11 14 4-4"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1"/>',
  guest:'<circle cx="12" cy="8" r="3"/><path d="M5 20c.7-3.6 3-5.5 7-5.5s6.3 1.9 7 5.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z"/>'
 };
 function svg(name,cls='ullya-emblem'){
  const el=document.createElementNS(ns,'svg');el.setAttribute('viewBox','0 0 24 24');el.setAttribute('class',cls);el.setAttribute('aria-hidden','true');el.setAttribute('focusable','false');
  el.innerHTML=paths[name]||paths.services;return el;
 }
 const style=document.createElement('style');
 style.textContent=`
 .ullya-emblem{width:19px;height:19px;display:inline-block;flex:0 0 auto;fill:none;stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}
 .navlinks a,.links a{display:inline-flex;align-items:center;gap:8px}.navlinks .ullya-emblem,.links .ullya-emblem{width:15px;height:15px;color:#a88955;opacity:.92;transition:transform .25s ease,color .25s ease}
 .navlinks a:hover .ullya-emblem,.links a:hover .ullya-emblem{transform:translateY(-2px) rotate(-5deg);color:#c9ad7b}
 .menu .ullya-emblem{width:23px;height:23px;transition:transform .3s ease}.menu[aria-expanded="true"] .ullya-emblem{transform:rotate(90deg)}
 .choice-icon{border-radius:11px!important;width:42px!important;height:42px!important;display:grid!important;place-items:center!important;background:linear-gradient(145deg,#f5f0e5,#e8e0cf)!important;border:1px solid #c9ad7b55!important;box-shadow:0 4px 12px #183a3210}
 .choice-icon .ullya-emblem{width:23px;height:23px;color:#997b4c;stroke-width:1.65}
 .ullya-card-emblem{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;background:linear-gradient(145deg,#f5f0e5,#e8e0cf);border:1px solid #c9ad7b55;color:#997b4c;margin-bottom:16px}
 .ullya-card-emblem .ullya-emblem{width:23px;height:23px}
 .admin-lock .ullya-emblem,.cms-admin-shortcut .ullya-emblem{width:14px;height:14px;opacity:.55}
 .ullya-icon-link{gap:8px}
 @media(max-width:700px){.navlinks a,.links a{gap:10px}.navlinks .ullya-emblem,.links .ullya-emblem{width:17px;height:17px}}
 `;
 document.head.append(style);
 const navMap=[['index.html','home'],['#solutions','services'],['#ecosystem','tech'],['#process','services'],['academy.html','academy'],['about.html','about'],['services.html','services'],['pricing.html','pricing'],['portfolio.html','portfolio'],['contact.html','contact']];
 document.querySelectorAll('.navlinks a,.links a').forEach(a=>{
  if(a.querySelector('.ullya-emblem'))return;
  const href=a.getAttribute('href')||'',label=(a.textContent||'').toLowerCase();
  let key=navMap.find(([h])=>href===h)?.[1];
  if(!key){if(/home/.test(label))key='home';else if(/solution|service/.test(label))key='services';else if(/technolog|ecosystem/.test(label))key='tech';else if(/process|how it works/.test(label))key='services';else if(/academy|learn/.test(label))key='academy';else if(/about/.test(label))key='about';else if(/price/.test(label))key='pricing';else if(/portfolio|demo/.test(label))key='portfolio';else if(/contact|consult/.test(label))key='contact'}
  if(key)a.prepend(svg(key));
 });
 document.querySelectorAll('button.menu').forEach(b=>{b.textContent='';b.append(svg('menu'));b.setAttribute('aria-label','Toggle navigation')});
 const choices=document.querySelectorAll('.choice-icon');
 choices.forEach((el,i)=>{const text=(el.parentElement?.textContent||'').toLowerCase();let key=/villa|hotel|property|accommodation/.test(text)?'property':/ota|channel|distribution|gds/.test(text)?'distribution':/pms|system|technology/.test(text)?'tech':/train|team|academy|skill/.test(text)?'training':/marketing|lead|digital|seo/.test(text)?'marketing':/reservation|operation|front office/.test(text)?'calendar':['property','distribution','tech','training','marketing'][i%5];el.textContent='';el.append(svg(key))});
 document.querySelectorAll('.admin-lock').forEach(el=>{el.textContent='';el.append(svg('lock'))});
 document.querySelectorAll('footer .cms-admin-shortcut').forEach(el=>{el.textContent='';el.append(svg('lock'))});
 const cards=document.querySelectorAll('main .card,main .service-card,main .feature-card,main .course-card,main .price-card');
 cards.forEach(card=>{
  if(card.querySelector('.ullya-card-emblem'))return;
  const h=card.querySelector('h2,h3,h4');if(!h)return;
  const t=(h.textContent||'').toLowerCase();let key=/ota|distribution|channel|gds/.test(t)?'distribution':/pms|technology|system/.test(t)?'tech':/train|academy|learning|course/.test(t)?'training':/marketing|lead|digital/.test(t)?'marketing':/price|investment|fee|cost/.test(t)?'pricing':/portfolio|project|work|case/.test(t)?'portfolio':/contact|message|consult/.test(t)?'contact':/property|hotel|villa|operation/.test(t)?'property':'services';
  const badge=document.createElement('span');badge.className='ullya-card-emblem';badge.append(svg(key));h.parentNode.insertBefore(badge,h);
 });
})();


/* Replace oversized letter watermarks with the official ULLYA symbol */
const watermarkStyle=document.createElement('style');
watermarkStyle.textContent=`
.hero:after{
 content:""!important;
 position:absolute!important;
 width:clamp(220px,28vw,390px)!important;
 height:clamp(260px,34vw,470px)!important;
 right:4%!important;
 top:-9%!important;
 bottom:auto!important;
 border:0!important;
 border-radius:0!important;
 box-shadow:none!important;
 background:url("assets/ullya-symbol.svg") center/contain no-repeat!important;
 filter:brightness(0) invert(1)!important;
 opacity:.043!important;
 pointer-events:none!important;
 z-index:0!important;
}
.planner-aside:after{
 content:""!important;
 position:absolute!important;
 width:clamp(190px,24vw,310px)!important;
 height:clamp(230px,29vw,380px)!important;
 right:-25px!important;
 bottom:-80px!important;
 background:url("assets/ullya-symbol.svg") center/contain no-repeat!important;
 filter:brightness(0) invert(1)!important;
 opacity:.04!important;
 pointer-events:none!important;
}
@media(max-width:700px){
 .hero:after{width:190px!important;height:230px!important;right:-25px!important;top:0!important;opacity:.035!important}
 .planner-aside:after{width:170px!important;height:205px!important;right:-32px!important;bottom:-58px!important}
}
@media(prefers-reduced-motion:reduce){.hero:after,.planner-aside:after{transition:none!important;animation:none!important}}
`;
document.head.append(watermarkStyle);
