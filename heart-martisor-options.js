(function(){
 'use strict';
 const form=document.getElementById('heartMartisorOptions');if(!form)return;
 const select=document.getElementById('heartMartisorModel');
 select.addEventListener('change',()=>{if(select.value)window.location.assign(select.value+(document.getElementById('heartMartisorMaterial')?.value==='mdf-alb'?'?material=mdf-alb':''));});
 form.addEventListener('submit',event=>event.preventDefault());
 const name=document.getElementById('heartMartisorName'),button=document.querySelector('[data-options-form="heartMartisorOptions"]');
 const personalize=document.getElementById('heartCardPersonalize');
 const material=document.getElementById('heartMartisorMaterial');
 if(material&&button){
  const variants=JSON.parse(form.dataset.materialVariants),field=document.getElementById('heartCardText'),group=document.getElementById('heartCardTextGroup');
  const priceLabel=document.querySelector('.price-badge'),gallery=document.querySelector('[data-gallery]');
  const money=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
  if(new URLSearchParams(window.location.search).get('material')==='mdf-alb')material.value='mdf-alb';
  function updateMaterial(){
   const card=Boolean(personalize?.checked),variant=variants.find(v=>v.heart_material===material.value&&v.card_personalized===card);
   if(!variant)return;
   const input=name||(card?field:null),value=input?input.value.trim().replace(/\s+/g,' '):'';
   if(field){group.hidden=!card;field.disabled=!card;field.required=card;field.setCustomValidity(card&&(!value||value.length>80||/[\u0000-\u001f\u007f]/.test(value))?'Scrie numele sau clasa, maximum 80 de caractere.':'');}
   if(name)name.setCustomValidity(!value||value.length>40||/[\u0000-\u001f\u007f]/.test(value)?'Scrie un nume valid, de maximum 40 de caractere.':'');
   button.dataset.id=variant.id;button.dataset.price=variant.price.toFixed(2);button.dataset.image=variant.images[0];
   button.dataset.personalization=value;button.dataset.title=variant.title+(value?(name?' — Nume: ':' — Nume sau clasă: ')+value:'');
   if(priceLabel)priceLabel.textContent=money.format(variant.price)+' lei / buc.';
   const index=material.value==='mdf-alb'?1:0;
   if(gallery&&gallery.querySelector('.gallery-track')?.getAttribute('data-index')!==String(index))gallery.querySelector('.g-thumb[data-thumb="'+index+'"]')?.click();
  }
  gallery?.addEventListener('product-image-change',event=>{const value=event.detail.index===1?'mdf-alb':'natur';if(material.value!==value){material.value=value;updateMaterial();}});
  form.addEventListener('input',updateMaterial);form.addEventListener('change',updateMaterial);window.addEventListener('pageshow',updateMaterial);updateMaterial();return;
 }
 if(personalize&&button){
  const field=document.getElementById('heartCardText'),group=document.getElementById('heartCardTextGroup');
  const priceLabel=document.querySelector('.price-badge'),variants=JSON.parse(form.dataset.cardVariants);
  const money=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
  function updateCard(){
   const enabled=personalize.checked,variant=variants.find(item=>item.personalization_required===enabled);
   const value=enabled?field.value.trim().replace(/\s+/g,' '):'';
   group.hidden=!enabled;field.disabled=!enabled;field.required=enabled;
   field.setCustomValidity(enabled&&(!value||value.length>80||/[\u0000-\u001f\u007f]/.test(value))?'Scrie numele sau clasa, maximum 80 de caractere.':'');
   button.dataset.id=variant.id;button.dataset.price=variant.price.toFixed(2);
   button.dataset.personalization=value;button.dataset.title=variant.title+(value?' — Nume sau clasă: '+value:'');
   if(priceLabel)priceLabel.textContent=money.format(variant.price)+' lei / buc.';
  }
  form.addEventListener('input',updateCard);form.addEventListener('change',updateCard);window.addEventListener('pageshow',updateCard);updateCard();return;
 }
 if(!name||!button)return;const baseTitle=button.dataset.title;
 function update(){const value=name.value.trim().replace(/\s+/g,' ');name.setCustomValidity(!value?'Scrie numele pentru gravură.':value.length>40||/[\u0000-\u001f\u007f]/.test(value)?'Scrie un nume valid, de maximum 40 de caractere.':'');button.dataset.personalization=value;button.dataset.title=baseTitle+(value?' — Nume: '+value:'');}
 form.addEventListener('input',update);window.addEventListener('pageshow',update);update();
})();
