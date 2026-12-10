(function(){
"use strict";
const form=document.getElementById("topperPersonalization"),button=document.querySelector('[data-options-form="topperPersonalization"]'),helper=window.TopperPersonalization;
if(!form||!button||!helper)return;
const name=document.getElementById("topperName"),age=document.getElementById("topperAge"),preview=document.getElementById("topperPersonalizationPreview"),baseTitle=button.dataset.title;
function update(){
 name.setCustomValidity(!name.value.trim()?"Scrie numele care va apărea pe topper.":!helper.validName(name.value)?"Scrie un nume valid, de maximum 60 de caractere, fără simbolul |.":"");
 age.setCustomValidity(!helper.validAge(age.value)?"Completează vârsta în ani, cu un număr întreg între 1 și 120.":"");
 const text=helper.format(name.value,age.value);
 button.dataset.personalization=text;
 button.dataset.title=baseTitle+(text?" — "+text:"");
 preview.textContent=text?"Pe topper: "+text.replace(" | "," · "):"Completează numele și vârsta pentru personalizare.";
}
form.addEventListener("input",update);form.addEventListener("change",update);form.addEventListener("submit",e=>e.preventDefault());button.addEventListener("click",update);window.addEventListener("pageshow",update);update();})();
