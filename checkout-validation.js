document.addEventListener('DOMContentLoaded',()=>{
 'use strict';
 const form=document.getElementById('checkout-form');if(!form)return;form.noValidate=true;
 const alert=document.getElementById('checkout-error');
 const fields=Array.from(form.querySelectorAll('input,select,textarea')).filter(e=>e.id&&e.type!=='hidden'&&e.id!=='order-website');
 function message(field){
   if(field.disabled)return '';
   if(field.required&&typeof field.value==='string'&&!field.value.trim())return 'Completează acest câmp.';
   if(field.type==='email'&&field.validity.typeMismatch)return 'Scrie o adresă de email validă, de exemplu nume@exemplu.ro.';
   if(field.id==='phone'&&field.value.replace(/\D/g,'').length<7)return 'Verifică numărul de telefon.';
   if(field.validity.patternMismatch)return field.id==='postal-code'?'Codul poștal trebuie să conțină 6 cifre.':'Verifică formatul acestui câmp.';
   if(!field.validity.valid)return field.validationMessage||'Verifică valoarea introdusă.';
   return '';
 }
 function show(field,error){
   let note=document.getElementById(field.id+'-error');
   if(!note){note=document.createElement('p');note.id=field.id+'-error';note.className='field-error';field.closest('.form-group')?.append(note);const described=(field.getAttribute('aria-describedby')||'').split(' ').filter(Boolean);field.setAttribute('aria-describedby',[...new Set([...described,note.id])].join(' '));}
   note.textContent=error;note.hidden=!error;if(error)field.setAttribute('aria-invalid','true');else field.removeAttribute('aria-invalid');
 }
 fields.forEach(field=>{field.addEventListener('blur',()=>show(field,message(field)));for(const event of ['input','change'])field.addEventListener(event,()=>{if(field.hasAttribute('aria-invalid'))show(field,message(field));});});
 form.addEventListener('submit',event=>{
   const invalid=fields.filter(field=>{const error=message(field);show(field,error);return !!error;});
   const delivery=form.dataset.deliveryReady;
   if(form.dataset.checkoutReady==='ready'&&!invalid.length&&delivery!=='loading'&&delivery!=='error'){alert.hidden=true;return;}
   event.preventDefault();event.stopImmediatePropagation();
   alert.hidden=false;alert.textContent=form.dataset.checkoutReady!=='ready'?'Formularul nu s-a putut pregăti. Reîncarcă pagina înainte de trimitere.':delivery==='error'?'Lista localităților nu s-a putut încărca. Folosește „Reîncarcă localitățile” înainte de a trimite comanda.':delivery==='loading'?'Se încarcă lista localităților. Așteaptă câteva clipe înainte de a trimite comanda.':'Verifică câmpurile evidențiate de mai jos. Comanda nu a fost trimisă.';
   const first=invalid[0];if(first?.tomselect)first.tomselect.focus();else if(first)first.focus();else alert.focus();
 },true);
});
