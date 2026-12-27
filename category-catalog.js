(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else root.CategoryCatalog=factory();
})(typeof window==='undefined'?globalThis:window,function(){
  'use strict';
  const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  function groupFor(p,category){
    const title=normalize(p.title),text=normalize([p.title,p.desc,...(p.tags||[])].join(' '));
    if(category==='martisor'){
      const tags=(p.tags||[]).map(normalize);
      if(tags.includes('simboluri de primavara'))return 'Simboluri de primăvară';
      if(tags.includes('martisoare pentru copii'))return 'Pentru copii';
      if(tags.includes('martisoare din lemn'))return 'Mărțișoare din lemn';
      if(/buchet/.test(title))return 'Buchete';
      if(/aranjament|\bvas\b/.test(title))return 'Aranjamente';
      if(/wax melt|fluturas|bujorel/.test(title))return 'Wax melts';
      return 'Mărțișoare florale';
    }
    if(category==='toppere tort'){
      for(const [word,label] of [['gabby','Gabby'],['minecraft','Minecraft'],['bluey','Bluey'],['roblox','Roblox'],['fortnite','Fortnite']])if(title.includes(word))return label;
      if(/baby shower|it s a/.test(title))return 'Baby shower';
      return 'Alte tematici';
    }
    if(category==='semne de carte'){
      if(/craciun|iarna/.test(title))return 'Crăciun și iarnă';
      if(/mare|plaja|ocean/.test(title))return 'Mare și plajă';
      if(/floral|flori/.test(title))return 'Floral';
      return 'Alte modele';
    }
    if(category==='odorizante dulap'||category==='odorizante de dulap'){
      for(const label of ['Apple Candy','Gingerbread Caramel Mousse','Orchid Noir','Spiced Winter Punch'])if(text.includes(normalize(label)))return label;
      return 'Alte arome';
    }
    const cat=normalize(p.category);
    const labels={'tricouri femei':'Damă','tricouri barbati':'Bărbați','body bebelusi':'Body-uri bebe','tricouri copii adolescenti':'Copii și adolescenți','tricouri profesori':'Profesori','tricouri elevi':'Elevi','tricouri aniversare':'Aniversare','invitatii nunta':'Nuntă','invitatii botez':'Botez','marturii nunta':'Nuntă','marturii botez':'Botez'};
    if(cat&&cat!==category)return labels[cat]||String(p.category).replace(/-/g,' ');
    return 'Colecția completă';
  }
  function groups(products,category){
    const counts=new Map();
    products.forEach(p=>{const group=groupFor(p,category);counts.set(group,(counts.get(group)||0)+1);});
    return counts.size>1&&counts.size<=12?Array.from(counts,([label,count])=>({label,count})):[];
  }
  function select(products,state,category){
    const terms=normalize(state.search).split(' ').filter(Boolean);
    const filtered=products.filter(p=>(!state.group||groupFor(p,category)===state.group)&&terms.every(t=>normalize([p.title,p.desc,...(p.tags||[])].join(' ')).includes(t)));
    const indexed=filtered.map((p,index)=>({p,index}));
    const price=p=>Number.isFinite(Number(p.price))&&Number(p.price)>0?Number(p.price):null;
    indexed.sort((a,b)=>{
      if(state.sort==='name')return String(a.p.title).localeCompare(String(b.p.title),'ro')||a.index-b.index;
      if(state.sort==='price-asc'||state.sort==='price-desc'){
        const x=price(a.p),y=price(b.p);
        if(x===null||y===null)return x===y?a.index-b.index:x===null?1:-1;
        return (state.sort==='price-asc'?x-y:y-x)||a.index-b.index;
      }
      return a.index-b.index;
    });
    return indexed.map(x=>x.p);
  }
  function mount({grid,products,category,onChange}){
    const doc=grid.ownerDocument,tools=doc.getElementById('categoryTools');
    if(!tools)return null;
    const state={search:'',group:'',sort:'recommended'};
    const search=doc.getElementById('categorySearch'),sort=doc.getElementById('categorySort'),count=doc.getElementById('categoryCount'),pills=doc.getElementById('categoryPills');
    const hasExistingFilters=Array.from(doc.querySelectorAll('.filter .pill,.sticker-filter')).some(el=>el.tagName==='BUTTON'&&(el.dataset.filter||el.dataset.type||el.dataset.event));
    const available=hasExistingFilters?[]:groups(products,category);
    if(available.length){
      pills.hidden=false;
      [{label:'Toate',count:products.length},...available].forEach((group,index)=>{
        const button=doc.createElement('button');button.type='button';button.className='category-pill';button.setAttribute('aria-pressed',String(index===0));button.setAttribute('aria-controls','grid');
        button.textContent=group.label+' ('+group.count+')';
        button.addEventListener('click',()=>{state.group=index?group.label:'';pills.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));onChange();});pills.appendChild(button);
      });
    }
    search.addEventListener('input',()=>{state.search=search.value;onChange();});
    sort.addEventListener('change',()=>{state.sort=sort.value;onChange();});
    return {apply:items=>select(items,state,category),update:length=>{count.textContent=length===products.length?length+' '+(length===1?'produs':'produse'):length+' din '+products.length+' produse';}};
  }
  return {normalize,groupFor,groups,select,mount};
});
