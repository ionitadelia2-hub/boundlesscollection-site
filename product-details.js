"use strict";
const escapeHtml = value => String(value || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function sentences(value) {
  return String(value || "").trim().split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ„«])/u).filter(Boolean);
}
function paragraphs(value) {
  const parts = String(value || "").split("|").flatMap(sentences), groups = [];
  for (let i=0;i<parts.length;i+=2) groups.push("<p>"+escapeHtml(parts.slice(i,i+2).join(" "))+"</p>");
  return groups.join("");
}
function analyze(prod) {
  const raw=String(prod.desc||"").trim(), marker=/Caracteristici\s*:/i.exec(raw);
  const intro=marker?raw.slice(0,marker.index).trim():raw;
  const features=marker?raw.slice(marker.index+marker[0].length).split("|").map(s=>s.trim()).filter(Boolean):[];
  const specs=[], notes=[];
  features.forEach(item=>{
    const pieces=sentences(item), first=pieces.shift();
    if(first) specs.push(first);
    notes.push(...pieces);
  });
  const faqs=[];
  const dimension=specs.filter(s=>/^(?:Dimensiun|Diametru|Înălțime|Lățime|Lungime|Grosime|Topper central|Gabby |Pandy |Cakey |Mașinuța |MerCat|Kitty Fairy)/i.test(s));
  if(dimension.length) faqs.push({q:"Ce dimensiuni are produsul?",a:dimension.join(" | ")});
  if(prod.personalization_required&&prod.id.startsWith("set-toppere-tort-")) faqs.push({q:"Cum personalizez setul cu nume și vârstă?",a:"Completează numele și vârsta în câmpurile de pe această pagină înainte de a adăuga setul în coș. Pentru alt nume sau altă vârstă, completează din nou și adaugă separat în coș."});
  else if(prod.photo_required) faqs.push({q:"Cum trimit fotografia pentru personalizare?",a:"Încarcă fotografia în câmpul de pe această pagină înainte de a adăuga produsul în coș. Verifică imaginea aleasă înainte de a continua comanda."});
  const contents=specs.find(s=>/^(?:Conținut|Set|Pachet)\s*:/i.test(s));
  if(contents&&faqs.length<3) faqs.push({q:"Ce conține pachetul?",a:contents});
  if(faqs.length<3)faqs.push({q:"Cum comand acest produs?",a:"Alege opțiunile disponibile pe pagină, completează câmpurile de personalizare, dacă există, și selectează cantitatea. Apasă „Adaugă în coș”, apoi continuă către finalizarea comenzii."});
  faqs.push({q:"Pot cere mai multe detalii înainte de comandă?",a:"Da. Folosește butonul „Întreabă pe WhatsApp” de pe această pagină pentru întrebări despre acest produs sau despre opțiunile prezentate."});
  return {intro,specs,notes,faqs};
}
function render(prod){
 const d=analyze(prod),esc=escapeHtml;
 return '<div class="product-details-grid"><section class="product-detail-panel" id="productDetails" aria-labelledby="productDescriptionTitle"><p class="product-eyebrow">Detalii care contează</p><h2 id="productDescriptionTitle">Despre produs</h2>'+paragraphs(d.intro)+(d.specs.length?'<h3>Caracteristici și dimensiuni</h3><ul class="product-spec-list">'+d.specs.map(s=>{const colon=s.indexOf(":");return "<li>"+(colon>0&&colon<65?"<strong>"+esc(s.slice(0,colon))+":</strong> "+esc(s.slice(colon+1).trim()):esc(s))+"</li>";}).join("")+"</ul>":"")+(d.notes.length?'<div class="product-detail-notes">'+paragraphs(d.notes.join(" "))+"</div>":"")+'</section><section class="product-detail-panel product-faq" aria-labelledby="productFaqTitle"><p class="product-eyebrow">Înainte de comandă</p><h2 id="productFaqTitle">Întrebări frecvente</h2>'+d.faqs.map(f=>"<details><summary>"+esc(f.q)+"</summary><p>"+esc(f.a)+"</p></details>").join("")+"</section></div>";
}
function teaser(prod){
 const first=sentences(analyze(prod).intro)[0]||"";
 return first.length<=300?'<p class="product-short-description">'+escapeHtml(first)+'</p>':"";
}
module.exports={analyze,render,teaser};
