'use strict';
const {MODELS}=require('./heart-martisor-catalog.js');
function modelFor(id){
  const base=String(id||'').replace(/-cartonas-personalizat$/,'');
  return MODELS.find(m=>m.id===base&&(m.id.startsWith('martisor-inima-')||m.materialOptions===true));
}
function isHeart(id){return Boolean(modelFor(id));}
function expandHeartMaterialVariants(product){
  const model=modelFor(product.id);if(!model)return [product];
  const card=product.id.endsWith('-cartonas-personalizat');
  return ['natur','mdf-alb'].map(material=>({
    ...product,
    id:model.id+(material==='mdf-alb'?'-mdf-alb':'')+(card?'-cartonas-personalizat':''),
    title:product.title+' — '+(material==='mdf-alb'?'MDF alb':'Lemn natur'),
    material:material==='mdf-alb'?'MDF alb':'Lemn natur',
    heart_material:material,
    card_personalized:card,
    images:[material==='mdf-alb'?model.whiteImage:model.image]
  }));
}
module.exports={isHeart,expandHeartMaterialVariants};
