(function(){
 'use strict';
 const form=document.getElementById('bowMartisorOptions'),button=document.querySelector('[data-options-form="bowMartisorOptions"]');
 if(!form||!button)return;
 const select=document.getElementById('bowMartisorColor'),variants=JSON.parse(form.dataset.variants);
 function update(showImage){
  const variant=variants.find(v=>v.bow_color===select.value);if(!variant){button.disabled=true;return;}
  button.disabled=false;Object.assign(button.dataset,{id:variant.id,title:variant.title,price:variant.price.toFixed(2),image:variant.images[0]});
  const price=document.querySelector('.price-badge');if(price)price.textContent=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2}).format(variant.price)+' lei / set';
  const slides=Array.from(document.querySelectorAll('.g-slide')),index=slides.findIndex(image=>image.getAttribute('src')===variant.images[0]);
  if(showImage&&index>=0)document.querySelectorAll('.g-thumb')[index]?.click();
 }
 select.addEventListener('change',()=>update(true));form.addEventListener('submit',event=>event.preventDefault());window.addEventListener('pageshow',()=>update(true));
 const track=document.querySelector('.gallery-track');
 if(track)new MutationObserver(()=>{const active=document.querySelector('.g-slide.is-active'),variant=variants.find(v=>v.images.includes(active?.getAttribute('src')));if(variant){select.value=variant.bow_color;update(false);}}).observe(track,{subtree:true,attributes:true,attributeFilter:['class']});
 update(false);
})();
