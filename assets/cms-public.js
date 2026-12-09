(function(){
'use strict';
const esc=s=>String(s||'');
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
const image=(src,alt)=>{if(!src)return null;const i=make('img');i.src=src;i.alt=alt||'';i.loading='lazy';return i;};
const published=(items,type)=>items.filter(x=>x.type===type&&x.status==='published').sort((a,b)=>(+a.sort_order)-(+b.sort_order));
function serviceCards(items){
 const list=published(items,'service');if(!list.length)return;
 const grid=document.querySelector('.servicegrid')||document.querySelector('main .content .wrap > .grid');
 if(!grid)return;grid.replaceChildren();
 list.forEach((x,n)=>{
  const card=make('article',grid.classList.contains('servicegrid')?'service':'card');
  if(n===0&&grid.classList.contains('servicegrid'))card.classList.add('featured');
  const tag=make('div','service-no');tag.textContent=(String(n+1).padStart(2,'0')+' / '+(x.category||'SERVICE').toUpperCase());card.append(tag);
  card.append(make('h3','',x.title),make('p','',x.summary||''));
  const lines=String(x.body||'').split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
  if(lines.length){const ul=make('ul');lines.forEach(v=>ul.append(make('li','',v)));card.append(ul);}
  const link=make('a','', 'Explore service ↗');link.href='contact.html';card.append(link);grid.append(card);
 });
}
function prices(items){
 const rows=published(items,'price');const tbody=document.querySelector('.tablewrap tbody');if(!tbody||!rows.length)return;
 tbody.replaceChildren();rows.forEach(x=>{const tr=make('tr');tr.append(make('td','',x.title),make('td','',(x.currency==='USD'?'$':x.currency==='IDR'?'Rp ':'')+x.price),make('td','',x.billing||'By quotation'));tbody.append(tr);});
}
function portfolio(items){
 const rows=published(items,'portfolio');const gallery=document.querySelector('#gallery');if(!gallery||!rows.length)return;
 gallery.replaceChildren();rows.forEach((x,n)=>{const card=make('article','project reveal');card.dataset.category=(x.category||'property').toLowerCase().replace(/[^a-z0-9]+/g,'-');const im=image(x.image_path,x.title);if(im)card.append(im);card.append(make('span','index',String(n+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0')));const copy=make('div','project-copy');copy.append(make('small','',x.category||'ULLYA Portfolio'),make('h3','',x.title),make('p','',x.summary||x.body||''));card.append(copy);gallery.append(card);});
}
function addUpdates(items){
 const rows=published(items,'update');if(!rows.length||document.querySelector('.cms-latest'))return;
 const section=make('section','cms-latest');section.style.cssText='padding:68px 0;background:#eee9dd';
 const wrap=make('div','wrap');const head=make('div','sectionhead');head.append(make('div','eyebrow','News & Insights'),make('h2','','Latest from ULLYA'),make('p','','Announcements, insights and recent updates from our team.'));wrap.append(head);
 const grid=make('div','cms-update-grid');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px';
 rows.slice(0,6).forEach(x=>{const card=make('article');card.style.cssText='background:#fffdf8;padding:22px;border:1px solid #183a3520';if(x.image_path){const im=image(x.image_path,x.title);im.style.cssText='width:100%;height:145px;object-fit:cover;margin-bottom:14px';card.append(im);}card.append(make('small','eyebrow',x.category||'UPDATE'),make('h3','',x.title),make('p','',x.summary||x.body||''));grid.append(card);});
 wrap.append(grid);section.append(wrap);const footer=document.querySelector('footer');if(footer)footer.parentNode.insertBefore(section,footer);else document.body.append(section);
}
function addProducts(items){
 const rows=published(items,'product');if(!rows.length||!document.querySelector('body'))return;
 const section=make('section','cms-products');section.style.cssText='padding:68px 0;background:#fffdf8';
 const wrap=make('div','wrap');wrap.append(make('div','eyebrow','ULLYA Academy & Products'),make('h2','', 'Explore learning programmes'),make('p','', 'Practical resources and learning options for hospitality professionals.'));
 const grid=make('div','cms-product-grid');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:25px';
 rows.forEach(x=>{const card=make('article');card.style.cssText='padding:22px;border:1px solid #183a3520;background:#f6f2e9';if(x.image_path){const im=image(x.image_path,x.title);im.style.cssText='width:100%;height:160px;object-fit:cover';card.append(im);}card.append(make('small','eyebrow',x.category||'PROGRAMME'),make('h3','',x.title),make('p','',x.summary||''));if(x.price)card.append(make('strong','',(x.currency==='IDR'?'Rp ':'$')+x.price+' '+(x.billing||'')));grid.append(card);});
 wrap.append(grid);section.append(wrap);const footer=document.querySelector('footer');if(footer)footer.parentNode.insertBefore(section,footer);else document.body.append(section);
}
function applySettings(settings){
 if(settings.hero_title){const h=document.querySelector('.hero h1');if(h)h.textContent=settings.hero_title;}
 if(settings.hero_description){const p=document.querySelector('.hero .hero-copy,.hero p');if(p)p.textContent=settings.hero_description;}
 if(settings.footer_description){const p=document.querySelector('.footer .footgrid > div p');if(p)p.textContent=settings.footer_description;}
 if(settings.announcement){const bar=make('div','cms-announcement',settings.announcement);bar.style.cssText='background:#c9ad7b;color:#102c27;padding:9px 18px;text-align:center;font:700 11px Manrope,sans-serif';const nav=document.querySelector('.nav');if(nav)nav.parentNode.insertBefore(bar,nav);}
 if(settings.contact_email){document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{a.href='mailto:'+settings.contact_email;a.textContent=settings.contact_email;});}
 if(settings.whatsapp){const number=settings.whatsapp.replace(/[^0-9]/g,'');document.querySelectorAll('a[href*="wa.me"],a[href*="api.whatsapp.com"]').forEach(a=>{a.href='https://wa.me/'+number;});}
}
fetch('api/content.php',{credentials:'same-origin',cache:'no-store'}).then(r=>r.ok?r.json():null).then(d=>{
 if(!d||!d.ok)return;const items=d.items||[];applySettings(d.settings||{});serviceCards(items);prices(items);portfolio(items);addProducts(items);addUpdates(items);
}).catch(()=>{/* GitHub Pages static preview: keep the original content until PHP CMS is hosted. */});
})();