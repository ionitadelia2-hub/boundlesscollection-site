'use strict';
const spelling={lumanare:'lumânare',lumanari:'lumânări',ceara:'ceară',sticla:'sticlă',cana:'cană',martisor:'mărțișor',martisoare:'mărțișoare',snur:'șnur',snurul:'șnurul',rosu:'roșu',iepurasi:'iepurași',iepuras:'iepuraș',inima:'inimă',inimioara:'inimioară',florala:'florală',primavara:'primăvară',primaverii:'primăverii',decoratiuni:'decorațiuni',decorativa:'decorativă',decorative:'decorative',personalizata:'personalizată',personalizate:'personalizate',fotografie:'fotografie',fotografii:'fotografii',nunta:'nuntă',bebelusi:'bebeluși',intampinare:'întâmpinare',invitatii:'invitații',invitatie:'invitație',invatatoare:'învățătoare',educatoare:'educatoare',funda:'fundă',fundita:'fundiță',nuante:'nuanțe',nuanta:'nuanță',piersica:'piersică',neagra:'neagră',alba:'albă',auriu:'auriu',aurie:'aurie',panglica:'panglică',saculet:'săculeț',saculeti:'săculeți',pasarele:'păsărele',casuta:'căsuță',caciula:'căciulă',inauntru:'înăuntru',inaltime:'înălțime',latime:'lățime',lungime:'lungime',dimensiuni:'dimensiuni',luminoasa:'luminoasă',luminite:'luminițe',caligrafic:'caligrafic',taiere:'tăiere',gravata:'gravată',gravare:'gravare',trimiteti:'trimiteți',alegeti:'alegeți',sarbatori:'sărbători',sarbatoare:'sărbătoare',zambete:'zâmbete',multumire:'mulțumire',bucata:'bucată',bucati:'bucăți'};
function normalizeText(value){return String(value||'').replace(/\b[a-zA-Z]+\b/g,word=>{const replacement=Object.hasOwn(spelling,word.toLowerCase())?spelling[word.toLowerCase()]:null;return replacement?(word[0]===word[0].toUpperCase()?replacement[0].toUpperCase()+replacement.slice(1):replacement):word;}).replace(/([.!?])(?=[A-ZĂÂÎȘȚ])/gu,'$1 ').replace(/[ \t]+/g,' ').trim();}
const sentences=s=>String(s||'').split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ„«])/u).filter(Boolean);
function meta(p){
 const title=normalizeText(p.title).replace(/[.!?]+$/,'');
 if(String(p.id).startsWith('caricatura-personalizata-'))return title+'. Realizată după fotografiile tale. Trimite imaginile la finalizarea comenzii.';
 const split=String(p.desc||'').split(/Caracteristici\s*:/i),specs=(split[1]||'').split('|').map(s=>s.trim()).filter(Boolean);
 const relevant=specs.filter(s=>/^(Material|Dimensiun|Greutate|Gramaj|Conținut|Set|Format|Aromă|Finisaj|Topper central)/i.test(s)&&s.length<=100);
 const parts=[title+'.'];
 for(const fact of relevant){const clean=fact.replace(/[.;]+$/,''),value=clean.includes(':')?clean.slice(clean.indexOf(':')+1).trim():clean;if(!title.toLowerCase().includes(value.toLowerCase())&&parts.join(' ').length+clean.length<230)parts.push(clean+'.');if(parts.length>=3)break;}
 if(parts.length===1){const first=sentences(split[0].trim())[0]||'';if(first&&first!==parts[0]&&first.length<=200)parts.push(first);}
 return parts.join(' ').replace(/\s+/g,' ').trim();
}
module.exports={meta,normalizeText};
