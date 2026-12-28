(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BlankHearts=factory();})(globalThis,function(){
'use strict';
const ID="blank-inima-bujori-primavara";
const SLUG="blank-inima-bujori-martisor-lemn-mdf-o-primavara-frumoasa";
const SIZES=[{height:5,width:'5,8',price:4.99},{height:6,width:'7',price:5.99},{height:7,width:'8,1',price:6.99},{height:8,width:'9,3',price:7.99}];
const TULIP_ID="blank-inima-lalele-primavara";
const TULIP_SLUG="blank-inima-lalele-martisor-lemn-mdf-o-primavara-frumoasa";
const TULIP_SIZES=[{height:5,width:'5,5',price:3.49},{height:6,width:'6,6',price:3.99},{height:7,width:'7,7',price:4.49},{height:8,width:'8,8',price:4.99}];
function isBlankHeart(id){return id===ID||id===TULIP_ID;}
function slugFor(id){return id===TULIP_ID?TULIP_SLUG:SLUG;}
function sizesFor(id){return id===TULIP_ID?TULIP_SIZES:SIZES;}
const MATERIALS=[{key:'mdf-alb',label:'MDF alb',imageIndex:0},{key:'lemn-natur',label:'Lemn natur',imageIndex:1}];
function expandBlankVariants(product){
 if(!isBlankHeart(product.id))return [product];
 return MATERIALS.flatMap(m=>sizesFor(product.id).map(s=>({...product,id:product.id+'-'+m.key+'-'+s.height+'cm',title:product.title+' — '+m.label+' — '+s.width+' × '+s.height+' cm',price:s.price,material:m.label,blank_material:m.key,blank_height:s.height,blank_width:s.width,images:[product.images[m.imageIndex]||product.images[0]]})));
}
const BULK_TIERS=[{min:10,percent:5},{min:25,percent:10},{min:50,percent:15},{min:100,percent:20}];
function discountPercent(quantity){return BULK_TIERS.reduce((percent,tier)=>Number(quantity)>=tier.min?tier.percent:percent,0);}
function basePriceForVariant(id){
 const match=/^(blank-inima-(?:bujori|lalele)-primavara)-(?:mdf-alb|lemn-natur)-([5-8])cm$/.exec(String(id));
 return match?sizesFor(match[1]).find(s=>s.height===Number(match[2]))?.price:null;
}
function discountedPrice(base,quantity){return Math.round(Math.round(base*100)*(100-discountPercent(quantity))/100)/100;}
function priceForVariant(id,quantity,fallback){const base=basePriceForVariant(id);return base==null?fallback:discountedPrice(base,quantity);}
function repriceItem(item){const base=basePriceForVariant(item.id);return base==null?item:{...item,price:discountedPrice(base,item.quantity)};}
return {ID,SLUG,SIZES,MATERIALS,isBlankHeart,slugFor,sizesFor,expandBlankVariants,BULK_TIERS,discountPercent,basePriceForVariant,discountedPrice,priceForVariant,repriceItem};
});
