(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.PartySets=factory();})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const ID='set-aniversar-gabby-farfurii-pahare';
 const PACKS=[{guests:5,price:39.99},{guests:10,price:69.99},{guests:15,price:99.99},{guests:20,price:129.99}];
 const SIZES=[18,20,23];
 function validName(v){return typeof v==='string'&&v.trim().length>0&&v.trim().length<=60&&!/[|\u0000-\u001f\u007f]/.test(v);}
 function validAge(v){return /^\d{1,3}$/.test(String(v))&&Number(v)>=1&&Number(v)<=120;}
 function validNotes(v){return typeof v==='string'&&v.length<=200&&!/[|\u0000-\u001f\u007f]/.test(v);}
 function format(name,age,notes=''){
  if(!validName(name)||!validAge(age)||!validNotes(notes))return '';
  return 'Nume: '+name.trim().replace(/\s+/g,' ')+' | Vârstă: '+Number(age)+(Number(age)===1?' an':' ani')+(notes.trim()?' | Observații: '+notes.trim().replace(/\s+/g,' '):'');
 }
 function parse(value){
  if(typeof value!=='string')return null;
  const m=/^Nume: ([^|]+) \| Vârstă: (\d{1,3}) (?:an|ani)(?: \| Observații: (.*))?$/.exec(value);
  if(!m)return null;const text=format(m[1],m[2],m[3]||'');return text?{name:m[1].trim(),age:Number(m[2]),text}:null;
 }
 function expandPartySets(product){
  if(product.id!==ID)return [product];
  return PACKS.flatMap(pack=>SIZES.map(size=>({...product,id:ID+'-'+pack.guests+'-'+size,title:product.title+' — '+pack.guests+' farfurii + '+pack.guests+' pahare — farfurii '+size+' cm',price:pack.price,party_set:true,party_guests:pack.guests,party_plate_size:size,personalization_required:true,personalization_label:'Personalizare',personalization_max_length:320,images:[product.images[pack.guests===5?0:1]||product.images[0]]})));
 }
 return {ID,PACKS,SIZES,validName,validAge,validNotes,format,parse,expandPartySets};
});
