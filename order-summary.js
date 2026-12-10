(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.OrderSummary=factory();})(globalThis,function(){
 'use strict';
 const DIGITAL=new Set(['invitatie-digitala-nunta-muzica-animatii-whatsapp','caricatura-personalizata-digital']);
 const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=value=>new Intl.NumberFormat('ro-RO',{style:'currency',currency:'RON'}).format(Number(value)||0);
 function totals(items){const subtotalCents=items.reduce((sum,p)=>sum+Math.round(Number(p.price)*100)*Number(p.quantity),0),physical=items.some(p=>!DIGITAL.has(p.id)),shipping=physical?30:0;return {subtotal:subtotalCents/100,shipping,total:(subtotalCents+shipping*100)/100,physical};}
 function details(item){
  const rows=[];if(item.personalization)rows.push(...String(item.personalization).split(/\s*\|\s*/).filter(Boolean).map(s=>s.includes(':')?s:'Personalizare: '+s));
  if(item.theme)rows.push('Tematică: '+item.theme);
  const title=String(item.title||'');const aroma=/—\s*Aromă:\s*(.+?)(?=\s+—|$)/i.exec(title);if(aroma)rows.push('Aromă: '+aroma[1]);else if(item.scent)rows.push('Aromă: '+String(item.scent).replace(/-/g,' '));
  const color=/—\s*((?:mijloc|culoare)\s*:?\s*.+?)(?=\s+—|$)/i.exec(title);if(color)rows.push(color[1][0].toUpperCase()+color[1].slice(1));
  if(item.photoUploadKey)rows.push('Fotografie: verifică imaginea la finalizarea comenzii');
  return [...new Set(rows)];
 }
 function title(item){let value=String(item.title||'');if(item.personalization){const at=value.indexOf(' — ');if(at>=0&&value.slice(at).includes(String(item.personalization)))value=value.slice(0,at);}return value.replace(/\s+—\s+(?:Aromă:|mijloc\b|culoare\b)[\s\S]*$/i,'');}
 function safeImage(value){try{const u=new URL(String(value||''),'https://boundlesscollection.ro');return /^https?:$/.test(u.protocol)?u.href:'';}catch{return '';}}
 function itemHtml(item){const rows=details(item);return '<div class="order-product"><div class="order-product-heading">'+esc(title(item))+'</div>'+(rows.length?'<ul class="order-details">'+rows.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>':'')+'<div class="order-product-amount"><span>'+esc(item.quantity)+' buc. × '+esc(money(item.price))+'</span><strong>'+esc(money(Math.round(Number(item.price)*100)*Number(item.quantity)/100))+'</strong></div></div>';}
 return {esc,money,totals,details,title,safeImage,itemHtml};
});
