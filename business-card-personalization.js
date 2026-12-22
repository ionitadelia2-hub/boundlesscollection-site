(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BusinessCards=factory();})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const ID='carti-vizita-pliabile-personalizate-50',MAX_BYTES=1048576,TYPES=['image/png','image/jpeg','image/webp'];
 const clean=v=>String(v||'').trim().replace(/\s+/g,' ');
 function validPhone(v){return typeof v==='string'&&/^[+\d ()-]{6,30}$/.test(v.trim())&&v.replace(/\D/g,'').length>=6;}
 function validText(v){return typeof v==='string'&&clean(v).length>0&&clean(v).length<=800&&!/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v);}
 function format(phone,text){return validPhone(phone)&&validText(text)?'Telefon: '+clean(phone)+' | Text stânga: '+clean(text):'';}
 function parse(value){if(typeof value!=='string')return null;const m=/^Telefon: ([^|]+) \| Text stânga: (.+)$/.exec(value);if(!m)return null;const text=format(m[1],m[2]);return text?{phone:clean(m[1]),leftText:clean(m[2]),text}:null;}
 function validateUploads(uploads,products){
  if(!Array.isArray(uploads)||uploads.length>6)throw Error('Fișierele pentru cărțile de vizită sunt invalide.');
  const expected=products.map((p,i)=>p.id===ID?i:null).filter(i=>i!==null),seen=new Set();
  if(expected.length>3)throw Error('Maximum 3 modele diferite de cărți de vizită într-o comandă.');
  const attachments=uploads.map(file=>{
   if(!file||!expected.includes(file.productIndex)||!['logo','qr'].includes(file.kind)||seen.has(file.productIndex+':'+file.kind)||!TYPES.includes(file.contentType)||typeof file.content!=='string'||file.content.length>Math.ceil(MAX_BYTES/3)*4||!/^[A-Za-z0-9+/]+={0,2}$/.test(file.content))throw Error('Încarcă un logo și un cod QR valide pentru fiecare model.');
   const bytes=Buffer.from(file.content,'base64');
   const png=bytes.length>=24&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
   const jpg=bytes.length>=4&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255;
   const webp=bytes.length>=12&&bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';
   if(bytes.length>MAX_BYTES||!({'image/png':png,'image/jpeg':jpg,'image/webp':webp}[file.contentType]))throw Error('Fișierul logo sau QR nu este o imagine PNG, JPG ori WebP validă (maximum 1 MB).');
   seen.add(file.productIndex+':'+file.kind);
   return {filename:'carti-vizita-produs-'+(file.productIndex+1)+'-'+file.kind+({'image/png':'.png','image/jpeg':'.jpg','image/webp':'.webp'}[file.contentType]),content:file.content};
  });
  if(expected.some(i=>!seen.has(i+':logo')||!seen.has(i+':qr')))throw Error('Încarcă logoul și codul QR pentru fiecare model de cărți de vizită.');
  return attachments;
 }
 return {ID,MAX_BYTES,TYPES,validPhone,validText,format,parse,validateUploads};
});
