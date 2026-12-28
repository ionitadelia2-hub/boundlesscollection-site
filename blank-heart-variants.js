'use strict';
const ID="blank-inima-bujori-primavara";
const SLUG="blank-inima-bujori-martisor-lemn-mdf-o-primavara-frumoasa";
const SIZES=[{height:5,width:'5,8',price:4.99},{height:6,width:'7',price:6.99},{height:7,width:'8,1',price:7.99},{height:8,width:'9,3',price:8.99}];
const TULIP_ID="blank-inima-lalele-primavara";
const TULIP_SLUG="blank-inima-lalele-martisor-lemn-mdf-o-primavara-frumoasa";
const TULIP_SIZES=[{height:5,width:'5,5',price:3.99},{height:6,width:'6,6',price:4.99},{height:7,width:'7,7',price:5.99},{height:8,width:'8,8',price:6.99}];
function isBlankHeart(id){return id===ID||id===TULIP_ID;}
function slugFor(id){return id===TULIP_ID?TULIP_SLUG:SLUG;}
function sizesFor(id){return id===TULIP_ID?TULIP_SIZES:SIZES;}
const MATERIALS=[{key:'mdf-alb',label:'MDF alb',imageIndex:0},{key:'lemn-natur',label:'Lemn natur',imageIndex:1}];
function expandBlankVariants(product){
 if(!isBlankHeart(product.id))return [product];
 return MATERIALS.flatMap(m=>sizesFor(product.id).map(s=>({...product,id:product.id+'-'+m.key+'-'+s.height+'cm',title:product.title+' — '+m.label+' — '+s.width+' × '+s.height+' cm',price:s.price,material:m.label,blank_material:m.key,blank_height:s.height,blank_width:s.width,images:[product.images[m.imageIndex]||product.images[0]]})));
}
module.exports={ID,SLUG,SIZES,MATERIALS,isBlankHeart,slugFor,sizesFor,expandBlankVariants};
