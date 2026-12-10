(function(){
'use strict';
var languages=[['en','English'],['id','Bahasa Indonesia'],['fr','Français'],['de','Deutsch'],['es','Español'],['it','Italiano'],['nl','Nederlands'],['pt','Português'],['pl','Polski'],['sv','Svenska'],['no','Norsk'],['da','Dansk'],['fi','Suomi'],['el','Ελληνικά'],['tr','Türkçe'],['ru','Русский'],['ja','日本語'],['ko','한국어'],['zh-CN','简体中文'],['zh-TW','繁體中文'],['th','ไทย'],['vi','Tiếng Việt'],['ms','Bahasa Melayu'],['tl','Filipino'],['hi','हिन्दी'],['ar','العربية']];
var countries=[['US','United States','en'],['GB','United Kingdom','en'],['CA','Canada','en'],['AU','Australia','en'],['NZ','New Zealand','en'],['ID','Indonesia','id'],['FR','France','fr'],['DE','Germany','de'],['ES','Spain','es'],['IT','Italy','it'],['NL','Netherlands','nl'],['PT','Portugal','pt'],['BR','Brazil','pt'],['PL','Poland','pl'],['SE','Sweden','sv'],['NO','Norway','no'],['DK','Denmark','da'],['FI','Finland','fi'],['GR','Greece','el'],['TR','Türkiye','tr'],['RU','Russia','ru'],['CH','Switzerland','de'],['AT','Austria','de'],['BE','Belgium','fr'],['JP','Japan','ja'],['KR','South Korea','ko'],['CN','China','zh-CN'],['TW','Taiwan','zh-TW'],['TH','Thailand','th'],['VN','Vietnam','vi'],['MY','Malaysia','ms'],['SG','Singapore','en'],['PH','Philippines','tl'],['IN','India','hi'],['AE','United Arab Emirates','ar'],['SA','Saudi Arabia','ar']];
var langCodes=languages.map(x=>x[0]).join(',');
var stored={};try{stored=JSON.parse(localStorage.getItem('ullya-language-preference')||'{}')||{}}catch(e){}
var browser=(navigator.language||'en').split('-'),browserLang=browser[0],browserRegion=(browser[1]||'').toUpperCase();
var regionMatch=countries.find(x=>x[0]===browserRegion),initialCountry=stored.country||(regionMatch?regionMatch[0]:''),initialLang=stored.language||(regionMatch?regionMatch[2]:(languages.some(x=>x[0]===browserLang)?browserLang:'en')),activeLang=initialLang;
function save(){try{localStorage.setItem('ullya-language-preference',JSON.stringify({country:country.value,language:language.value}))}catch(e){}}
function setTranslate(lang){activeLang=lang;if(lang==='en'){document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain='+location.hostname;location.reload();return}var combo=document.querySelector('.goog-te-combo');if(combo){combo.value=lang;combo.dispatchEvent(new Event('change'))}else{document.cookie='googtrans=/en/'+lang+';path=/';document.cookie='googtrans=/en/'+lang+';path=/;domain='+location.hostname;setTimeout(function(){var c=document.querySelector('.goog-te-combo');if(c){c.value=lang;c.dispatchEvent(new Event('change'))}},1200)}save()}
function bootTranslate(){if(window.__ullyaTranslateStarted)return;window.__ullyaTranslateStarted=true;new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:langCodes,autoDisplay:false,layout:google.translate.TranslateElement.InlineLayout.SIMPLE},'google_translate_element');setTimeout(function(){var c=document.querySelector('.goog-te-combo');if(c&&activeLang!=='en'){c.value=activeLang;c.dispatchEvent(new Event('change'))}},700)}
window.googleTranslateElementInit=bootTranslate;
var style=document.createElement('style');
style.textContent=".ullya-language-tools{display:flex;align-items:center;gap:7px;margin-left:10px;flex-shrink:0}.ullya-language-tools label{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.ullya-language-tools select{height:34px;max-width:145px;border:1px solid rgba(24,58,53,.18);border-radius:3px;background:#fffdf8;color:#183a35;padding:0 8px;font:600 11px/1.2 'DM Sans',Arial,sans-serif;cursor:pointer}.ullya-language-tools select:focus{outline:2px solid #c6a875;outline-offset:2px}.ullya-language-tools .ullya-lang-select{max-width:132px}#google_translate_element{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;left:-9999px!important;top:-9999px!important}.goog-te-banner-frame,.goog-te-balloon-frame,.goog-tooltip,.goog-tooltip:hover{display:none!important}body{top:0!important}.goog-text-highlight{background:transparent!important;box-shadow:none!important}@media(max-width:900px){.ullya-language-tools{margin:10px 0 0;justify-content:flex-start;flex-wrap:wrap}.ullya-language-tools select{height:38px;max-width:calc(50% - 5px);flex:1;min-width:135px}}";
document.head.appendChild(style);
var nav=document.querySelector('.navin');
if(nav&&!document.querySelector('.ullya-language-tools')){
 var tools=document.createElement('div');tools.className='ullya-language-tools';
 var countryWrap=document.createElement('div'),langWrap=document.createElement('div');
 var countryLabel=document.createElement('label');countryLabel.htmlFor='ullya-country';countryLabel.textContent='Choose country';
 var langLabel=document.createElement('label');langLabel.htmlFor='ullya-language';langLabel.textContent='Choose language';
 var country=document.createElement('select');country.id='ullya-country';country.setAttribute('aria-label','Choose your country');
 var language=document.createElement('select');language.id='ullya-language';language.className='ullya-lang-select';language.setAttribute('aria-label','Choose your language');
 country.add(new Option('🌍 Select country',''));countries.forEach(x=>country.add(new Option(x[1],x[0])));
 language.add(new Option('🌐 Language',''));languages.forEach(x=>language.add(new Option(x[1],x[0])));
 country.value=initialCountry;language.value=initialLang;
 countryWrap.append(countryLabel,country);langWrap.append(langLabel,language);tools.append(countryWrap,langWrap);
 var cta=nav.querySelector('.navcta');if(cta)nav.insertBefore(tools,cta);else nav.appendChild(tools);
 country.addEventListener('change',function(){var item=countries.find(x=>x[0]===country.value);if(!item)return;language.value=item[2];save();setTranslate(item[2])});
 language.addEventListener('change',function(){if(!language.value)return;save();setTranslate(language.value)});
 var googleHost=document.createElement('div');googleHost.id='google_translate_element';document.body.appendChild(googleHost);
 var script=document.createElement('script');script.src='https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';script.async=true;script.onerror=function(){tools.setAttribute('data-translation-status','unavailable')};document.head.appendChild(script);
 if(initialLang!=='en'){document.cookie='googtrans=/en/'+initialLang+';path=/';document.cookie='googtrans=/en/'+initialLang+';path=/;domain='+location.hostname}
}
})();