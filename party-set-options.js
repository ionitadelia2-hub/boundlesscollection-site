(function(){
 'use strict';
 const form=document.getElementById('partySetOptions'),button=document.querySelector('[data-options-form="partySetOptions"]'),helper=window.PartySets;
 if(!form||!button||!helper)return;
 const guests=document.getElementById('partyGuests'),size=document.getElementById('partyPlateSize'),name=document.getElementById('partyName'),age=document.getElementById('partyAge'),notes=document.getElementById('partyNotes'),summary=document.getElementById('partySetSummary');
 const variants=JSON.parse(form.dataset.variants),price=document.querySelector('.price-badge'),money=new Intl.NumberFormat('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
 let lastGuests;
 function update(){
  const variant=variants.find(v=>v.party_guests===Number(guests.value)&&v.party_plate_size===Number(size.value));
  if(!variant){button.disabled=true;return;}
  name.setCustomValidity(helper.validName(name.value)?'':'Scrie numele copilului, maximum 60 de caractere, fără simbolul |.');
  age.setCustomValidity(helper.validAge(age.value)?'':'Completează vârsta cu un număr întreg între 1 și 120.');
  notes.setCustomValidity(helper.validNotes(notes.value)?'':'Scrie maximum 200 de caractere, fără simbolul |.');
  const text=helper.format(name.value,age.value,notes.value);
  Object.assign(button.dataset,{id:variant.id,title:variant.title+(text?' — '+text:''),price:variant.price.toFixed(2),image:variant.images[0],personalization:text});
  button.disabled=false;price.textContent=money.format(variant.price)+' lei / set';
  summary.textContent=variant.party_guests+' farfurii de '+variant.party_plate_size+' cm + '+variant.party_guests+' pahare de 8 oz (aprox. 237 ml), '+(variant.party_guests*2)+' piese în total. Personalizarea este inclusă.';
  if(lastGuests!==guests.value){document.querySelectorAll('.g-thumb')[Number(guests.value)===5?0:1]?.click();lastGuests=guests.value;}
 }
 form.addEventListener('input',update);form.addEventListener('change',update);form.addEventListener('submit',e=>e.preventDefault());window.addEventListener('pageshow',update);update();
})();
