(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.TopperPersonalization=factory();})(typeof window==="undefined"?globalThis:window,function(){
"use strict";
function isPersonalizedTopper(p){if(!p||!String(p.id||"").startsWith("set-toppere-tort-"))return false;const t=(p.title+" "+p.desc).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();return t.includes("personalizat")&&t.includes("nume")&&t.includes("varsta");}
function validName(v){return typeof v==="string"&&v.trim().length>0&&v.trim().replace(/\s+/g," ").length<=60&&!/[|\u0000-\u001f\u007f]/.test(v);}
function validAge(v){return /^\d{1,3}$/.test(String(v).trim())&&Number(v)>=1&&Number(v)<=120;}
function format(n,a){if(!validName(n)||!validAge(a))return "";const v=Number(a);return "Nume: "+n.trim().replace(/\s+/g," ")+" | Vârstă: "+v+(v===1?" an":" ani");}
function parse(v){if(typeof v!=="string")return null;const m=/^Nume: (.+) \| Vârstă: (\d{1,3}) (?:an|ani)$/.exec(v);if(!m)return null;const text=format(m[1],m[2]);return text?{name:m[1].trim().replace(/\s+/g," "),age:Number(m[2]),text}:null;}
function settings(p){return isPersonalizedTopper(p)?{personalization_required:true,personalization_label:"Personalizare",personalization_max_length:100}:{};}
return {isPersonalizedTopper,validName,validAge,format,parse,settings};});
