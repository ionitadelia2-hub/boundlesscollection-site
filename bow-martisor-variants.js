'use strict';
const BOW_MARTISOR_ID='martisor-fetita-doua-fundite-elastic';
const BOW_COLORS=[["roz-pudrat", "Roz pudrat"], ["bleumarin", "Bleumarin"], ["rosu", "Roșu"], ["mov", "Lila"], ["bleu", "Bleu deschis"], ["roz-deschis", "Roz deschis"], ["roz-coral", "Roz coral"], ["alb", "Alb"]].map(([value,label])=>({value,label,image:'/images/martisoare-fundite/'+value+'-clamita.webp',detailImage:'/images/martisoare-fundite/'+value+'-8cm-4-1g.webp'}));
function expandBowMartisorVariants(product){
 if(product.id!==BOW_MARTISOR_ID)return [product];
 return BOW_COLORS.map(color=>({...product,id:product.id+'-'+color.value,title:product.title+' — '+color.label,bow_color:color.value,images:[color.image,color.detailImage]}));
}
module.exports={BOW_MARTISOR_ID,BOW_COLORS,expandBowMartisorVariants};
