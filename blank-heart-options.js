(function(){
 'use strict';
 const form=document.getElementById('blankHeartOptions'),button=document.querySelector('[data-options-form="blankHeartOptions"]');
 if(!form||!button)return;
 const material=document.getElementById('blankHeartMaterial'),size=document.getElementById('blankHeartSize'),summary=document.getElementById('blankHeartSummary'),price=document.querySelector('.price-badge');
 const variants=JSON.parse(form.dataset.variants),money=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
 const message=document.getElementById('blankHeartMessage');
 const quantity=document.getElementById('productQuantity');
 if(message){const requested=new URLSearchParams(window.location.search).get('mesaj');if(variants.some(v=>v.blank_message===requested))message.value=requested;}
 let lastMaterial;
 function update(){
  const v=variants.find(x=>x.blank_material===material.value&&x.blank_height===Number(size.value)&&(!message||x.blank_message===message.value));
  if(!v){button.disabled=true;return;}
  Object.assign(button.dataset,{id:v.id,title:v.title,price:v.price.toFixed(2),image:v.images[0],unit:'buc.'});
  const qty=Math.max(1,Math.min(10000,parseInt(quantity?.value,10)||1));
  const unit=BlankHearts.discountedPrice(v.price,qty,v.id);
  button.disabled=false;if(price)price.textContent=money.format(unit)+' lei / buc.';
  form.querySelectorAll('[data-bulk-min]').forEach(cell=>{cell.textContent=money.format(BlankHearts.discountedPrice(v.price,Number(cell.dataset.bulkMin),v.id))+' lei';});
  summary.textContent='Dimensiune: aprox. '+v.blank_width+' × '+v.blank_height+' cm (lățime × înălțime). '+(v.blank_material==='lemn-natur'?'Imaginea variantei din lemn natur este orientativă.':v.blank_luxury?'MDF alb. Imaginea este o prezentare digitală orientativă.':'Model realizat în atelier, pe MDF alb.');
  if(message){const img=document.querySelector('[data-gallery] .g-slide');if(img&&img.getAttribute('src')!==v.images[0]){img.src=v.images[0];img.alt=v.title;}summary.textContent+=' Mesaj: '+v.blank_message_label;}else if(lastMaterial!==material.value){document.querySelectorAll('.g-thumb')[material.value==='mdf-alb'?0:1]?.click();lastMaterial=material.value;}
 }
 quantity?.addEventListener('input',update);quantity?.addEventListener('change',update);document.querySelector('.quantity-minus')?.addEventListener('click',update);document.querySelector('.quantity-plus')?.addEventListener('click',update);
 form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());window.addEventListener('pageshow',update);update();
})();
