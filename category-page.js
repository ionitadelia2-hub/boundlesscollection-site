'use strict';
const {normalize}=require('./category-catalog.js');
const categoryCopy=require('./content/category-copy.json');
const esc=value=>String(value||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=html=>html.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').replace(/\s+([,.;:!?])/g,'$1').trim();
// Balanced blocks preserve existing editorial markup, lists and links.
function block(html,start){
  const opening=/^<([a-z][\w-]*)\b[^>]*>/i.exec(html.slice(start));if(!opening)return null;
  const tag=opening[1],tokens=new RegExp('</?'+tag+'\\b[^>]*>','gi');tokens.lastIndex=start;let depth=0,token;
  while((token=tokens.exec(html))){depth+=token[0][1]==='/'?-1:1;if(!depth)return {start,end:tokens.lastIndex,html:html.slice(start,tokens.lastIndex)};}
  return null;
}
function collection(products,category,filename){
 const match=p=>{
   const key=normalize(p.category),tags=(p.tags||[]).map(normalize);
   if(filename==='globuri-din-lemn.html')return key==='craciun'&&/glob.*lemn|ornament.*lemn/i.test(p.title);
   if(category==='invitatii')return key.startsWith('invitatii');
   if(category==='marturii')return key.startsWith('marturii');
   if(category==='plicuri')return key.startsWith('plicuri');
   if(category==='tricouri personalizate'||category==='tricouri')return /^(tricouri|body bebelusi)/.test(key);
   if(category==='tricouri scolare')return ['tricouri scolare','tricouri elevi','tricouri profesori'].includes(key);
   return key===category||tags.includes(category);
 };
 return products.filter(match).filter(p=>!p.paper_weight||p.paper_weight===200);
}
function enhance(html,filename,products){
 const categoryMatch=/window\.PAGE_CATEGORY\s*=\s*['"]([^'"]+)['"]/.exec(html);
 if(!categoryMatch||filename==='index.html'||!/<div\b[^>]*id=["']grid["']/.test(html)||html.includes('id="categoryTools"'))return html;
 const category=normalize(categoryMatch[1]),h1=/<h1\b[^>]*>[\s\S]*?<\/h1>/i.exec(html);if(!h1)return html;
 const title=text(h1[0]),items=collection(products,category,filename),copy=categoryCopy[filename];
 let moved=[];
 // Keep the first introduction concise; preserve its full content below the catalog.
 const after=html.slice(h1.index+h1[0].length),introMatch=/^\s*(?:<!--[\s\S]*?-->\s*)*<(p|div)\b[^>]*class=["'][^"']*(?:section-sub|category-intro|category-description)[^"']*["'][^>]*>/i.exec(after);
 let intro='',consume=h1[0].length;
 if(introMatch){
   const start=h1.index+h1[0].length+introMatch[0].lastIndexOf('<'+introMatch[1]),introBlock=block(html,start);
   if(introBlock){
     const first=/<p\b[^>]*>[\s\S]*?<\/p>/i.exec(introBlock.html);
     const raw=first?first[0]:introBlock.html;
     const allText=text(raw),sentences=allText.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ„])/u);
     const short=sentences[0]&&sentences[0].length<340?sentences[0]:allText;
     intro='<p class="category-hero-description">'+esc(short)+'</p>';
     if(copy){
       if(introMatch[1].toLowerCase()==='div'&&first){const remainder=introBlock.html.replace(first[0],'');if(text(remainder))moved.push('<div class="category-editorial-copy">'+remainder+'</div>');}
     }else if(text(introBlock.html)!==short||/<a\b/i.test(introBlock.html))moved.push('<div class="category-editorial-copy">'+introBlock.html+'</div>');
     consume=introBlock.end-h1.index;
   }
 }
 if(copy){intro='<p class="category-hero-description">'+esc(copy[1])+'</p>';moved.push('<div class="category-editorial-copy"><h2>Cum alegi modelul potrivit</h2><p>'+esc(copy[2])+'</p></div>');}
 const chosen=(category==='martisor'?items.find(p=>p.id==='martisor-margareta-variat-001'):null)||items.find(p=>p.images&&p.images.length);
 const photo=chosen&&chosen.images&&chosen.images[0];
 const crumb=/aria-label=["'](?:Fir de navigare|Breadcrumb)["']/i.test(html)?'':'<nav class="category-breadcrumb" aria-label="Fir de navigare"><a href="/">Acasă</a><span aria-hidden="true"> / </span><span aria-current="page">'+esc(title)+'</span></nav>';
 const hero=crumb+'<div class="category-hero'+(photo?'':' category-hero-text-only')+'"><div class="category-hero-copy"><p class="category-eyebrow">Colecția Boundless</p>'+h1[0]+intro+'<a class="category-browse-link" href="#categoryTools">Explorează produsele <span aria-hidden="true">↓</span></a></div>'+(photo?'<a class="category-hero-photo" href="/p/'+esc(chosen.slug)+'.html" aria-label="Descoperă '+esc(chosen.title)+'"><img src="'+esc(photo)+'" alt="'+esc(chosen.title)+'" width="440" height="440" decoding="async" fetchpriority="high"><span>Descoperă modelul <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 18 18 6M6 6h12v12"/></svg></span></a>':'')+'</div>';
 html=html.slice(0,h1.index)+hero+html.slice(h1.index+consume);
 // Move supporting benefits and long notes after the products, retaining their HTML.
 let gridStart=html.search(/<div\b[^>]*id=["']grid["']/);
 const removable=/<(?:section|div|p)\b[^>]*class=["'][^"']*(?:benefits-section|category-summary|section-note)[^"']*["'][^>]*>/i;
 let prefix=html.slice(0,gridStart),match;
 while((match=removable.exec(prefix))){const item=block(prefix,match.index);if(!item)break;moved.push(item.html);prefix=prefix.slice(0,item.start)+prefix.slice(item.end);}
 html=prefix+html.slice(gridStart);
 html=html.replace(/<body\b([^>]*)>/i,(_,attrs)=>'<body'+attrs+' data-category-layout="refined">');
 const tools='<div class="category-tools" id="categoryTools"><div class="category-toolbar"><p id="categoryCount" role="status" aria-live="polite">Se încarcă produsele…</p><div class="category-toolbar-fields"><div class="category-field category-search-label"><label for="categorySearch">Caută în colecție</label><input id="categorySearch" type="search" placeholder="Nume, tematică sau model" aria-controls="grid"></div><div class="category-field"><label for="categorySort">Sortează după</label><select id="categorySort" aria-controls="grid"><option value="recommended">Ordinea colecției</option><option value="price-asc">Preț crescător</option><option value="price-desc">Preț descrescător</option><option value="name">Denumire A–Z</option></select></div></div></div><div class="category-pills" id="categoryPills" role="group" aria-label="Filtrează colecția" hidden></div></div>';
 html=html.replace(/(<div\b[^>]*id=["']grid["'][^>]*>)/,tools+'$1');
 gridStart=html.search(/<div\b[^>]*id=["']grid["']/);const grid=block(html,gridStart);
 if(grid&&moved.length)html=html.slice(0,grid.end)+'<section class="category-editorial" aria-label="Ghidul colecției">'+moved.join('')+'</section>'+html.slice(grid.end);
 if(!/<summary\b/i.test(html)&&items.length){
   const faq='<section class="category-common-faq" aria-labelledby="categoryFaqTitle"><p class="category-eyebrow">Te ajutăm să alegi</p><h2 id="categoryFaqTitle">Întrebări frecvente</h2>'+[
     ['Cum aleg modelul potrivit din colecție?','Compară fotografiile și deschide pagina modelului care îți place. Acolo găsești descrierea produsului, caracteristicile și opțiunile disponibile pentru comandă.'],
     ...(category==='toppere tort'?[['Cum aleg numele și vârsta pentru topper?','La seturile cu personalizare, completează numele și vârsta în câmpurile de pe pagina produsului înainte de adăugarea în coș. Pentru personalizări diferite, adaugă fiecare set separat.']]:[['Unde verific dimensiunile și conținutul produsului?','Consultă descrierea și caracteristicile modelului ales. Pentru un detaliu care nu este precizat, contactează-ne pe WhatsApp înainte de comandă.']]),
     ['Pot cere detalii înainte de comandă?','Da. Trimite-ne pe WhatsApp linkul modelului și întrebările tale. Pentru cerințe speciale sau o anumită dată de oferire, cere confirmarea înainte de a plasa comanda.']
   ].map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</section>';
   const currentGridStart=html.search(/<div\b[^>]*id=["']grid["']/),sections=/<section\b[^>]*>/gi;let section,container;
   while((section=sections.exec(html))&&section.index<currentGridStart){const candidate=block(html,section.index);if(candidate&&candidate.end>currentGridStart)container=candidate;}
   const insert=container?container.end-'</section>'.length:block(html,currentGridStart).end;
   html=html.slice(0,insert)+faq+html.slice(insert);
 }
 html=html.replace('</head>','<link rel="stylesheet" href="/category-page.css">\n<script defer src="/category-catalog.js"></script>\n</head>');
 if(copy){
   let hasDescription=false;
   html=html.replace(/<meta\b[^>]*>/gi,tag=>{
     if(!/(?:name|property)=["'](?:description|og:description|twitter:description)["']/i.test(tag))return tag;
     if(/name=["']description["']/i.test(tag))hasDescription=true;
     return /content=["'][^"']*["']/i.test(tag)?tag.replace(/content=(["'])([\s\S]*?)\1/i,'content="'+esc(copy[0])+'"'):tag;
   });
   if(!hasDescription)html=html.replace('</head>','<meta name="description" content="'+esc(copy[0])+'">\n</head>');
   html=html.replace(/(<script\b[^>]*type=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi,(full,open,json,close)=>{
     try{const data=JSON.parse(json);function visit(value){if(!value||typeof value!=='object')return;if(['CollectionPage','WebPage'].includes(value['@type']))value.description=copy[0];Object.values(value).forEach(item=>{if(typeof item==='object')visit(item);});}visit(data);return open+JSON.stringify(data).replace(/</g,'\\u003c')+close;}catch{return full;}
   });
 }
 return html;
}
module.exports={enhance,collection};
