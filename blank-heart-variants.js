(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BlankHearts=factory();})(globalThis,function(){
'use strict';
const ID="blank-inima-bujori-primavara";
const SLUG="blank-inima-bujori-martisor-lemn-mdf-o-primavara-frumoasa";
const SIZES=[{height:5,width:'5,8',price:3.49},{height:6,width:'7',price:4.49},{height:7,width:'8,1',price:5.49},{height:8,width:'9,3',price:6.49}];
const TULIP_ID="blank-inima-lalele-primavara";
const TULIP_SLUG="blank-inima-lalele-martisor-lemn-mdf-o-primavara-frumoasa";
const TULIP_SIZES=[{height:5,width:'5,5',price:2.99},{height:6,width:'6,6',price:3.49},{height:7,width:'7,7',price:3.99},{height:8,width:'8,8',price:4.49}];
const LUXURY={
 "blank-luxury-inima-mama": {
  "slug": "blank-luxury-inima-mama-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-inima-bunica": {
  "slug": "blank-luxury-inima-bunica-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-inima-educatoare": {
  "slug": "blank-luxury-inima-educatoare-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-inima-invatatoare": {
  "slug": "blank-luxury-inima-invatatoare-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-inima-profesoara": {
  "slug": "blank-luxury-inima-profesoara-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-inima-8-martie": {
  "slug": "blank-luxury-inima-8-martie-martisor-mdf-alb",
  "widths": [
   "5,5",
   "6,6",
   "7,7",
   "8,8"
  ]
 },
 "blank-luxury-fluture-primavara": {
  "slug": "blank-luxury-fluture-primavara-martisor-mdf-alb",
  "widths": [
   "7,2",
   "8,6",
   "10",
   "11,5"
  ]
 },
 "blank-luxury-cerc-invatatoare": {
  "slug": "blank-luxury-cerc-invatatoare-martisor-mdf-alb",
  "widths": [
   "5",
   "6",
   "7",
   "8"
  ]
 },
 "blank-luxury-floare-director": {
  "slug": "blank-luxury-floare-director-martisor-mdf-alb",
  "widths": [
   "5,7",
   "6,9",
   "8",
   "9,2"
  ]
 },
 "blank-luxury-cosulet-primavara": {
  "slug": "blank-luxury-cosulet-primavara-martisor-mdf-alb",
  "widths": [
   "3,8",
   "4,5",
   "5,3",
   "6"
  ]
 }
};
const BUTTERFLY_ID="blank-luxury-fluture-primavara";
const BUTTERFLY_MESSAGES=[
  {
    "key": "primavara",
    "label": "O primăvară frumoasă!",
    "image": "/images/blankuri/luxury-fluture-primavara-mdf-alb.webp"
  },
  {
    "key": "mama",
    "label": "Cea mai bună mamă!",
    "image": "/images/blankuri/luxury-fluture-mama-mdf-alb.webp"
  },
  {
    "key": "bunica",
    "label": "Cea mai bună bunică!",
    "image": "/images/blankuri/luxury-fluture-bunica-mdf-alb.webp"
  },
  {
    "key": "invatatoare",
    "label": "Cea mai bună învățătoare!",
    "image": "/images/blankuri/luxury-fluture-invatatoare-mdf-alb.webp"
  },
  {
    "key": "educatoare",
    "label": "Cea mai bună educatoare!",
    "image": "/images/blankuri/luxury-fluture-educatoare-mdf-alb.webp"
  },
  {
    "key": "profesoara",
    "label": "Cea mai bună profesoară!",
    "image": "/images/blankuri/luxury-fluture-profesoara-mdf-alb.webp"
  },
  {
    "key": "diriginta",
    "label": "Cea mai bună dirigintă!",
    "image": "/images/blankuri/luxury-fluture-diriginta-mdf-alb.webp"
  },
  {
    "key": "directoare",
    "label": "Cea mai bună directoare!",
    "image": "/images/blankuri/luxury-fluture-directoare-mdf-alb.webp"
  },
  {
    "key": "director",
    "label": "Cel mai bun director!",
    "image": "/images/blankuri/luxury-fluture-director-mdf-alb.webp"
  },
  {
    "key": "sora",
    "label": "Cea mai bună soră!",
    "image": "/images/blankuri/luxury-fluture-sora-mdf-alb.webp"
  },
  {
    "key": "matusa",
    "label": "Cea mai bună mătușă!",
    "image": "/images/blankuri/luxury-fluture-matusa-mdf-alb.webp"
  },
  {
    "key": "nasa",
    "label": "Cea mai bună nașă!",
    "image": "/images/blankuri/luxury-fluture-nasa-mdf-alb.webp"
  },
  {
    "key": "prietena",
    "label": "Cea mai bună prietenă!",
    "image": "/images/blankuri/luxury-fluture-prietena-mdf-alb.webp"
  },
  {
    "key": "colega",
    "label": "Cea mai bună colegă!",
    "image": "/images/blankuri/luxury-fluture-colega-mdf-alb.webp"
  },
  {
    "key": "8-martie",
    "label": "La mulți ani de 8 Martie!",
    "image": "/images/blankuri/luxury-fluture-8-martie-mdf-alb.webp"
  },
  {
    "key": "1-martie",
    "label": "Cu drag, de 1 Martie!",
    "image": "/images/blankuri/luxury-fluture-1-martie-mdf-alb.webp"
  }
];
const CIRCLE_ID="blank-luxury-cerc-invatatoare";
const CIRCLE_MESSAGES=[
  {
    "key": "invatatoare",
    "label": "Cea mai bună învățătoare!",
    "image": "/images/blankuri/luxury-cerc-invatatoare-mdf-alb.webp"
  },
  {
    "key": "primavara",
    "label": "O primăvară frumoasă!",
    "image": "/images/blankuri/luxury-cerc-primavara-mdf-alb.webp"
  },
  {
    "key": "mama",
    "label": "Cea mai bună mamă!",
    "image": "/images/blankuri/luxury-cerc-mama-mdf-alb.webp"
  },
  {
    "key": "bunica",
    "label": "Cea mai bună bunică!",
    "image": "/images/blankuri/luxury-cerc-bunica-mdf-alb.webp"
  },
  {
    "key": "educatoare",
    "label": "Cea mai bună educatoare!",
    "image": "/images/blankuri/luxury-cerc-educatoare-mdf-alb.webp"
  },
  {
    "key": "profesoara",
    "label": "Cea mai bună profesoară!",
    "image": "/images/blankuri/luxury-cerc-profesoara-mdf-alb.webp"
  },
  {
    "key": "diriginta",
    "label": "Cea mai bună dirigintă!",
    "image": "/images/blankuri/luxury-cerc-diriginta-mdf-alb.webp"
  },
  {
    "key": "directoare",
    "label": "Cea mai bună directoare!",
    "image": "/images/blankuri/luxury-cerc-directoare-mdf-alb.webp"
  },
  {
    "key": "director",
    "label": "Cel mai bun director!",
    "image": "/images/blankuri/luxury-cerc-director-mdf-alb.webp"
  },
  {
    "key": "sora",
    "label": "Cea mai bună soră!",
    "image": "/images/blankuri/luxury-cerc-sora-mdf-alb.webp"
  },
  {
    "key": "matusa",
    "label": "Cea mai bună mătușă!",
    "image": "/images/blankuri/luxury-cerc-matusa-mdf-alb.webp"
  },
  {
    "key": "nasa",
    "label": "Cea mai bună nașă!",
    "image": "/images/blankuri/luxury-cerc-nasa-mdf-alb.webp"
  },
  {
    "key": "prietena",
    "label": "Cea mai bună prietenă!",
    "image": "/images/blankuri/luxury-cerc-prietena-mdf-alb.webp"
  },
  {
    "key": "colega",
    "label": "Cea mai bună colegă!",
    "image": "/images/blankuri/luxury-cerc-colega-mdf-alb.webp"
  },
  {
    "key": "8-martie",
    "label": "La mulți ani de 8 Martie!",
    "image": "/images/blankuri/luxury-cerc-8-martie-mdf-alb.webp"
  },
  {
    "key": "1-martie",
    "label": "Cu drag, de 1 Martie!",
    "image": "/images/blankuri/luxury-cerc-1-martie-mdf-alb.webp"
  }
];
const FLOWER_ID="blank-luxury-floare-director";
const FLOWER_MESSAGES=[
  {
    "key": "director",
    "label": "Cel mai bun director!",
    "image": "/images/blankuri/luxury-floare-director-mdf-alb.webp"
  },
  {
    "key": "invatatoare",
    "label": "Cea mai bună învățătoare!",
    "image": "/images/blankuri/luxury-floare-invatatoare-mdf-alb.webp"
  },
  {
    "key": "primavara",
    "label": "O primăvară frumoasă!",
    "image": "/images/blankuri/luxury-floare-primavara-mdf-alb.webp"
  },
  {
    "key": "mama",
    "label": "Cea mai bună mamă!",
    "image": "/images/blankuri/luxury-floare-mama-mdf-alb.webp"
  },
  {
    "key": "bunica",
    "label": "Cea mai bună bunică!",
    "image": "/images/blankuri/luxury-floare-bunica-mdf-alb.webp"
  },
  {
    "key": "educatoare",
    "label": "Cea mai bună educatoare!",
    "image": "/images/blankuri/luxury-floare-educatoare-mdf-alb.webp"
  },
  {
    "key": "profesoara",
    "label": "Cea mai bună profesoară!",
    "image": "/images/blankuri/luxury-floare-profesoara-mdf-alb.webp"
  },
  {
    "key": "diriginta",
    "label": "Cea mai bună dirigintă!",
    "image": "/images/blankuri/luxury-floare-diriginta-mdf-alb.webp"
  },
  {
    "key": "directoare",
    "label": "Cea mai bună directoare!",
    "image": "/images/blankuri/luxury-floare-directoare-mdf-alb.webp"
  },
  {
    "key": "sora",
    "label": "Cea mai bună soră!",
    "image": "/images/blankuri/luxury-floare-sora-mdf-alb.webp"
  },
  {
    "key": "matusa",
    "label": "Cea mai bună mătușă!",
    "image": "/images/blankuri/luxury-floare-matusa-mdf-alb.webp"
  },
  {
    "key": "nasa",
    "label": "Cea mai bună nașă!",
    "image": "/images/blankuri/luxury-floare-nasa-mdf-alb.webp"
  },
  {
    "key": "prietena",
    "label": "Cea mai bună prietenă!",
    "image": "/images/blankuri/luxury-floare-prietena-mdf-alb.webp"
  },
  {
    "key": "colega",
    "label": "Cea mai bună colegă!",
    "image": "/images/blankuri/luxury-floare-colega-mdf-alb.webp"
  },
  {
    "key": "8-martie",
    "label": "La mulți ani de 8 Martie!",
    "image": "/images/blankuri/luxury-floare-8-martie-mdf-alb.webp"
  },
  {
    "key": "1-martie",
    "label": "Cu drag, de 1 Martie!",
    "image": "/images/blankuri/luxury-floare-1-martie-mdf-alb.webp"
  }
];
const BASKET_ID="blank-luxury-cosulet-primavara";
const BASKET_MESSAGES=[
  {
    "key": "primavara",
    "label": "O primăvară frumoasă!",
    "image": "/images/blankuri/luxury-cosulet-primavara-mdf-alb.webp"
  },
  {
    "key": "mama",
    "label": "Cea mai bună mamă!",
    "image": "/images/blankuri/luxury-cosulet-mama-mdf-alb.webp"
  },
  {
    "key": "bunica",
    "label": "Cea mai bună bunică!",
    "image": "/images/blankuri/luxury-cosulet-bunica-mdf-alb.webp"
  },
  {
    "key": "invatatoare",
    "label": "Cea mai bună învățătoare!",
    "image": "/images/blankuri/luxury-cosulet-invatatoare-mdf-alb.webp"
  },
  {
    "key": "educatoare",
    "label": "Cea mai bună educatoare!",
    "image": "/images/blankuri/luxury-cosulet-educatoare-mdf-alb.webp"
  },
  {
    "key": "profesoara",
    "label": "Cea mai bună profesoară!",
    "image": "/images/blankuri/luxury-cosulet-profesoara-mdf-alb.webp"
  },
  {
    "key": "diriginta",
    "label": "Cea mai bună dirigintă!",
    "image": "/images/blankuri/luxury-cosulet-diriginta-mdf-alb.webp"
  },
  {
    "key": "directoare",
    "label": "Cea mai bună directoare!",
    "image": "/images/blankuri/luxury-cosulet-directoare-mdf-alb.webp"
  },
  {
    "key": "director",
    "label": "Cel mai bun director!",
    "image": "/images/blankuri/luxury-cosulet-director-mdf-alb.webp"
  },
  {
    "key": "sora",
    "label": "Cea mai bună soră!",
    "image": "/images/blankuri/luxury-cosulet-sora-mdf-alb.webp"
  },
  {
    "key": "matusa",
    "label": "Cea mai bună mătușă!",
    "image": "/images/blankuri/luxury-cosulet-matusa-mdf-alb.webp"
  },
  {
    "key": "nasa",
    "label": "Cea mai bună nașă!",
    "image": "/images/blankuri/luxury-cosulet-nasa-mdf-alb.webp"
  },
  {
    "key": "prietena",
    "label": "Cea mai bună prietenă!",
    "image": "/images/blankuri/luxury-cosulet-prietena-mdf-alb.webp"
  },
  {
    "key": "colega",
    "label": "Cea mai bună colegă!",
    "image": "/images/blankuri/luxury-cosulet-colega-mdf-alb.webp"
  },
  {
    "key": "8-martie",
    "label": "La mulți ani de 8 Martie!",
    "image": "/images/blankuri/luxury-cosulet-8-martie-mdf-alb.webp"
  },
  {
    "key": "1-martie",
    "label": "Cu drag, de 1 Martie!",
    "image": "/images/blankuri/luxury-cosulet-1-martie-mdf-alb.webp"
  }
];
function messagesFor(id){return id===BUTTERFLY_ID?BUTTERFLY_MESSAGES:id===CIRCLE_ID?CIRCLE_MESSAGES:id===FLOWER_ID?FLOWER_MESSAGES:id===BASKET_ID?BASKET_MESSAGES:[];}
function isLuxury(id){return Object.prototype.hasOwnProperty.call(LUXURY,id);}
function isBlankHeart(id){return id===ID||id===TULIP_ID||isLuxury(id);}
function slugFor(id){return isLuxury(id)?LUXURY[id].slug:id===TULIP_ID?TULIP_SLUG:SLUG;}
function sizesFor(id){return isLuxury(id)?SIZES.map((s,i)=>({...s,width:LUXURY[id].widths[i]})):id===TULIP_ID?TULIP_SIZES:SIZES;}
const MATERIALS=[{key:'mdf-alb',label:'MDF alb',imageIndex:0},{key:'lemn-natur',label:'Lemn natur',imageIndex:1}];
function materialsFor(id){return isLuxury(id)?MATERIALS.slice(0,1):MATERIALS;}
function expandBlankVariants(product){
 if(!isBlankHeart(product.id))return [product];
 const messages=messagesFor(product.id);
 return materialsFor(product.id).flatMap(m=>sizesFor(product.id).flatMap(s=>(messages.length?messages:[null]).map(msg=>({...product,id:product.id+(msg&&msg.key!==messages[0].key?'-msg-'+msg.key:'')+'-'+m.key+'-'+s.height+'cm',title:product.title+(msg?' — '+msg.label:'')+' — '+m.label+' — '+s.width+' × '+s.height+' cm',price:s.price,material:m.label,blank_material:m.key,blank_height:s.height,blank_width:s.width,blank_luxury:isLuxury(product.id),blank_message:msg?.key||'',blank_message_label:msg?.label||'',images:[msg?.image||product.images[m.imageIndex]||product.images[0]]}))));
}
// Discount amounts are fixed in bani; the 6 cm prices match the customer catalogue exactly.
const BULK_TIERS=[{min:10,tulip:10,premium:20},{min:25,tulip:20,premium:50},{min:50,tulip:30,premium:70},{min:100,tulip:50,premium:100}];
function isTulip(id){return id===TULIP_ID||String(id).startsWith(TULIP_ID+'-');}
function discountCents(id,quantity){const key=isTulip(id)?'tulip':'premium';return BULK_TIERS.reduce((amount,tier)=>Number(quantity)>=tier.min?tier[key]:amount,0);}
function basePriceForVariant(id){
 const match=/^(.+)-(mdf-alb|lemn-natur)-([5-8])cm$/.exec(String(id));
 if(!match)return null;
 let productId=match[1];
 const messageMatch=/^(.+)-msg-([a-z0-9-]+)$/.exec(productId);
 if(messageMatch){const messages=messagesFor(messageMatch[1]);if(!messages.length||messageMatch[2]===messages[0].key||!messages.some(m=>m.key===messageMatch[2]))return null;productId=messageMatch[1];}
 if(!isBlankHeart(productId)||!materialsFor(productId).some(m=>m.key===match[2]))return null;
 return sizesFor(productId).find(s=>s.height===Number(match[3]))?.price??null;
}
function discountedPrice(base,quantity,id){return Math.max(0,Math.round(base*100)-discountCents(id,quantity))/100;}
function priceForVariant(id,quantity,fallback){const base=basePriceForVariant(id);return base==null?fallback:discountedPrice(base,quantity,id);}
function repriceItem(item){const base=basePriceForVariant(item.id);return base==null?item:{...item,price:discountedPrice(base,item.quantity,item.id)};}
return {ID,SLUG,SIZES,MATERIALS,isLuxury,materialsFor,messagesFor,isBlankHeart,slugFor,sizesFor,expandBlankVariants,BULK_TIERS,discountCents,basePriceForVariant,discountedPrice,priceForVariant,repriceItem};
});
