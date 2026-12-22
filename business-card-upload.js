(function(){
 'use strict';
 const helper=window.BusinessCards;
 async function store(mode,key,value){
  const db=await new Promise((resolve,reject)=>{const r=indexedDB.open('boundless-businesscard-uploads',1);r.onupgradeneeded=()=>r.result.createObjectStore('artwork');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(Error('Fișierele nu pot fi păstrate în acest browser.'));});
  try{return await new Promise((resolve,reject)=>{const tx=db.transaction('artwork',mode),request=mode==='readwrite'?tx.objectStore('artwork').put(value,key):tx.objectStore('artwork').get(key);let result;request.onsuccess=()=>result=request.result;tx.oncomplete=()=>resolve(result);tx.onerror=tx.onabort=()=>reject(Error('Fișierele nu au putut fi salvate.'));});}finally{db.close();}
 }
 async function read(file){
  if(!file||!helper.TYPES.includes(file.type)||file.size>helper.MAX_BYTES)throw Error('Alege o imagine PNG, JPG sau WebP de maximum 1 MB pentru fiecare fișier.');
  const content=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result).split(',')[1]);r.onerror=()=>reject(Error('Fișierul nu poate fi citit.'));r.readAsDataURL(file);});
  return {content,contentType:file.type};
 }
 function setupProduct(){
  const form=document.getElementById('businessCardOptions'),button=document.querySelector('[data-options-form="businessCardOptions"]');if(!form||!button)return;
  const phone=document.getElementById('businessPhone'),text=document.getElementById('businessText'),logo=document.getElementById('businessLogo'),qr=document.getElementById('businessQr'),status=document.getElementById('businessUploadStatus');let revision=0;
  function updateText(){phone.setCustomValidity(helper.validPhone(phone.value)?'':'Scrie un număr de telefon valid.');text.setCustomValidity(helper.validText(text.value)?'':'Completează textul pentru partea stângă, maximum 800 de caractere.');button.dataset.personalization=helper.format(phone.value,text.value);}
  async function updateFiles(){const current=++revision;button.disabled=true;delete button.dataset.photoUploadKey;if(!logo.files[0]||!qr.files[0]){status.textContent='Încarcă logoul și codul QR pentru a continua.';return;}
   try{status.textContent='Pregătim fișierele...';const [l,q]=await Promise.all([read(logo.files[0]),read(qr.files[0])]);if(current!==revision)return;const key=crypto.randomUUID();await store('readwrite',key,{logo:l,qr:q});if(current!==revision)return;button.dataset.photoUploadKey=key;button.disabled=false;status.textContent='Logo și cod QR pregătite. Fișierele originale vor însoți comanda.';}catch(error){if(current===revision)status.textContent=error.message;}
  }
  form.addEventListener('input',updateText);form.addEventListener('submit',e=>e.preventDefault());logo.addEventListener('change',updateFiles);qr.addEventListener('change',updateFiles);window.addEventListener('pageshow',updateText);updateText();
 }
 function setupCheckout(cart){
  const entries=cart.map((item,productIndex)=>({item,productIndex})).filter(e=>e.item.id===helper.ID);if(!entries.length)return async()=>[];
  const box=document.createElement('section');box.className='form-group full-width';const heading=document.createElement('h3');heading.textContent='Logo și cod QR pentru cărțile de vizită';box.append(heading);const hint=document.createElement('p');hint.textContent='Verifică fișierele fiecărui model. PNG, JPG sau WebP, maximum 1 MB fiecare. Pentru același model în mai multe seturi, modifică numărul de seturi din coș.';box.append(hint);
  const pending=entries.map(({item,productIndex})=>{
   let files;const row=document.createElement('div'),title=document.createElement('p'),status=document.createElement('p');title.textContent='Modelul '+(productIndex+1)+' — '+item.quantity+' set(uri) de 50';status.setAttribute('aria-live','polite');row.append(title);const inputs={};
   for(const kind of ['logo','qr']){const label=document.createElement('label'),input=document.createElement('input');label.textContent=kind==='logo'?'Logo':'Cod QR';input.id='business-file-'+productIndex+'-'+kind;label.htmlFor=input.id;input.type='file';input.accept=helper.TYPES.join(',');row.append(label,input);inputs[kind]=input;}
   row.append(status);box.append(row);
   let active=item.photoUploadKey?store('readonly',item.photoUploadKey).then(saved=>{files=saved;status.textContent=saved?'Logo și cod QR păstrate din pagina produsului. Le poți înlocui mai sus.':'Încarcă din nou logoul și codul QR.';}).catch(()=>{status.textContent='Încarcă din nou logoul și codul QR.';}):Promise.resolve();
   for(const kind of ['logo','qr'])inputs[kind].addEventListener('change',()=>{const file=inputs[kind].files[0];active=active.catch(()=>{}).then(async()=>{try{files={...files,[kind]:await read(file)};status.textContent='Fișier actualizat.';}catch(error){files={...files,[kind]:null};status.textContent=error.message;}});});
   return async()=>{await active;if(!files?.logo||!files?.qr){inputs[!files?.logo?'logo':'qr'].focus();throw Error('Încarcă logoul și codul QR pentru modelul '+(productIndex+1)+'.');}return ['logo','qr'].map(kind=>({...files[kind],kind,productIndex}));};
  });
  document.getElementById('caricature-upload-box').before(box);
  return async()=>{if(entries.length>3)throw Error('Maximum 3 modele diferite de cărți de vizită într-o comandă.');return (await Promise.all(pending.map(get=>get()))).flat();};
 }
 window.BusinessCardUploads={setupCheckout};document.addEventListener('DOMContentLoaded',setupProduct);
})();
