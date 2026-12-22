'use strict';
const BOW_MARTISOR_ID='martisor-fetita-doua-fundite-elastic';
const BOW_COLORS=[
 ['roz-pudrat','Roz pudrat'],['bleumarin','Bleumarin'],['rosu','Roșu'],['mov','Mov'],['portocaliu','Portocaliu'],['galben','Galben'],['roz-intens','Roz intens'],['verde-menta','Verde mentă'],['bleu','Bleu'],['roz-deschis','Roz deschis']
].map(([value,label])=>({value,label,image:'/images/martisoare-fundite/'+value+'.webp'}));
function expandBowMartisorVariants(product){
 if(product.id!==BOW_MARTISOR_ID)return [product];
 return BOW_COLORS.map(color=>({...product,id:product.id+'-'+color.value,title:product.title+' — '+color.label,bow_color:color.value,images:[color.image]}));
}
module.exports={BOW_MARTISOR_ID,BOW_COLORS,expandBowMartisorVariants};
