(function(){
 'use strict';
 const form=document.getElementById('heartMartisorOptions');if(!form)return;
 const select=document.getElementById('heartMartisorModel');
 select.addEventListener('change',()=>{if(select.value)window.location.assign(select.value);});
 form.addEventListener('submit',event=>event.preventDefault());
 const name=document.getElementById('heartMartisorName'),button=document.querySelector('[data-options-form="heartMartisorOptions"]');
 const personalize=document.getElementById('heartCardPersonalize');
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
