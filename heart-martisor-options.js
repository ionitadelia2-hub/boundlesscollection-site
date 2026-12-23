(function(){
 'use strict';
 const form=document.getElementById('heartMartisorOptions');if(!form)return;
 const select=document.getElementById('heartMartisorModel');
 select.addEventListener('change',()=>{if(select.value)window.location.assign(select.value);});
 form.addEventListener('submit',event=>event.preventDefault());
 const name=document.getElementById('heartMartisorName'),button=document.querySelector('[data-options-form="heartMartisorOptions"]');
 if(!name||!button)return;const baseTitle=button.dataset.title;
 function update(){const value=name.value.trim().replace(/\s+/g,' ');name.setCustomValidity(!value?'Scrie numele pentru gravură.':value.length>40||/[\u0000-\u001f\u007f]/.test(value)?'Scrie un nume valid, de maximum 40 de caractere.':'');button.dataset.personalization=value;button.dataset.title=baseTitle+(value?' — Nume: '+value:'');}
 form.addEventListener('input',update);window.addEventListener('pageshow',update);update();
})();
