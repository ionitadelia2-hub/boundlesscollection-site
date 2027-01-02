const heartMaterials = require("./heart-material-variants.js");
const heartCards = require("./heart-card-variants.js");
const heartMartisors = require("./heart-martisor-catalog.js");
const { BOW_MARTISOR_ID, BOW_COLORS, expandBowMartisorVariants } = require("./bow-martisor-variants.js");
const businessCards = require("./business-card-personalization.js");
const partySets = require("./party-set-variants.js");
const blankHearts = require("./blank-heart-variants.js");
const { WAX_GIFT_BOX_ID, WAX_GIFT_BOX_COLORS, expandWaxGiftBoxes } = require("./wax-gift-boxes.js");
const { MINI_FLORAL_ID, MINI_FLORAL_COLORS, expandMiniFloralColors } = require("./mini-floral-colors.js");
const { FRAGRANCES, hasSelectableScent } = require("./freshener-scents.js");
const { NICOLAE_IDS, expandNicolaeVariants } = require("./nicolae-variants.js");
// build.js — generează site-ul static în /public din content/products.csv
// Node >= 18, fără dependențe externe

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { expandEnvelopeVariants } = require("./envelope-paper-options.js");
const { CANDY_BOX_SIZES, CANDY_BOX_PERSONALIZATION_PRICE, expandCandyBoxVariants } = require("./candy-box-variants.js");
const { WOODEN_ORNAMENT_ID, ORNAMENT_LETTERS, expandWoodenOrnamentVariants } = require("./wooden-ornament-variants.js");
const { WOODEN_TREE_ID, expandWoodenTreePacks } = require("./wooden-tree-packs.js");
const { WAX_TREE_ID, expandWaxTreeColors } = require("./wax-tree-colors.js");
const { FLORAL_POT_ID, FLORAL_POT_MODELS, expandFloralPotModels } = require("./floral-pot-variants.js");
const { DAISY_ID, DAISY_COLORS, expandDaisyColors } = require("./daisy-color-variants.js");
const { BUTTERFLY_ID, BUTTERFLY_COLORS, expandButterflyColors } = require("./butterfly-color-variants.js");
const christmasSeo = require("./content/christmas-seo.json");
const { FAMILY_STOCKING_ID, expandFamilyStockingVariants } = require("./family-stocking-variants.js");
const { GNOME_FAMILY_ID, FRAME_FAMILY_ID, SLED_FAMILY_ID, MUG_FAMILY_ID, getFamilyModels, expandGnomeFamilyVariants } = require("./gnome-family-variants.js");
const topperPersonalization = require("./topper-personalization.js");
const productDetails = require("./product-details.js");
const categoryPages = require("./category-page.js");
const catalogSeo = require("./catalog-seo.js");

const ROOT = __dirname;                         // rădăcina repo-ului
const OUT  = path.join(ROOT, "public");         // directorul servit de hosting (web root)

const CSV_FILE  = path.join(ROOT, "content", "products.csv");
const JSON_OUT  = path.join(ROOT, "content", "products.json");
const ORIGIN = (process.env.SITE_ORIGIN || "https://boundlesscollection.ro").replace(/\/+$/, "");

const GOOGLE_TAG = `
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18147990553"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18147990553');
  </script>
`;


function versionCatalogAssets(html) {
  return html.replace(/(href|src)=(["'])\/(order-flow\.css|order-summary\.js|checkout-validation\.js|order-confirmation\.js|style\.css|product-page\.css|blank-heart-variants\.js|blank-heart-options\.js|cart\.js|product-subtotal\.js|category-page\.css|category-catalog\.js|heart-martisor-options\.js|script\.js|navigation\.js)(?:\?[^"']*)?\2/g, (match, attribute, quote, filename) => {
    const source = path.join(ROOT, filename);
    if (!fs.existsSync(source)) return match;
    const version = crypto.createHash("sha256").update(fs.readFileSync(source)).digest("hex").slice(0, 12);
    return attribute + "=" + quote + "/" + filename + "?v=" + version + quote;
  });
}


function refineNavigation(html) {
  const header = /<header\b[^>]*class=["'][^"']*\bheader\b[^"']*["'][^>]*>[\s\S]*?<\/header>/i;
  if (!header.test(html)) return html;
  let index = 0;
  const menu = PRODUCTS_DROPDOWN_HTML
    .replace(/\srole="(?:menu|menuitem|none)"/g, "")
    .replace(/<li class="menu-group"[^>]*>\s*<div class="menu-title">([\s\S]*?)<\/div>([\s\S]*?)<\/li>/g, (_, title, links) => {
      const id = "nav-category-" + index++;
      title = ({ Papetarie: "Papetărie", Marturii: "Mărturii", Colectii: "Colecții" })[title] || title;
      return '<li class="menu-group"><button class="menu-title menu-group-toggle" type="button" aria-expanded="true" aria-controls="' + id + '">' + title + '<span class="group-chevron" aria-hidden="true"></span></button><div class="menu-group-links" id="' + id + '">' + links + '</div></li>';
    });
  const cartIcon = '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h2l2.2 11.4a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>';
  const markup = `
  <header class="header bc-navigation">
    <div class="container nav">
      <a class="brand" href="/" aria-label="Boundless Collection – Acasă">
        <div class="brand-logo"><img src="/images/boundless-collection-logo.png" alt="" width="44" height="44" decoding="async"></div>
        <span class="brand-title">Boundless Collection</span>
      </a>
      <a class="nav-mobile-cart" href="/cart" aria-label="Coșul de cumpărături">${cartIcon}<span class="cart-count-badge" aria-live="polite" style="display:none">0</span></a>
      <button class="nav-toggle" type="button" aria-controls="mainmenu" aria-expanded="false" aria-label="Deschide meniul"><span></span></button>
      <nav class="site-nav" aria-label="Meniu principal">
        <ul id="mainmenu">
          <li class="dropdown">
            <button class="dropbtn" id="productsToggle" type="button" aria-controls="productsMenu" aria-expanded="false">Produse</button>
            ${menu.replace('<ul class="menu menu-mega"', '<ul id="productsMenu" class="menu menu-mega"')}
          </li>
          <li><a href="/#produse">Colecții</a></li>
          <li><a href="/#servicii">Cum comand</a></li>
          <li><a href="/#despre">Despre</a></li>
          <li><a class="nav-cart" href="/cart">${cartIcon}<span>Coș</span><span id="cart-count-badge" class="cart-count-badge" aria-live="polite" style="display:none">0</span></a></li>
          <li><a class="cta" href="https://wa.me/40760617724" target="_blank" rel="noopener">WhatsApp<span class="nav-external" aria-hidden="true">↗</span></a></li>
        </ul>
      </nav>
    </div>
  </header>`;
  html = html.replace(header, markup);
  if (!html.includes('src="/navigation.js"')) html = html.replace(/<\/body>/i, '  <script src="/navigation.js" defer></script>\n</body>');
  return html;
}

function injectProductSubtotal(html) {
  if (!/id=["']productQuantity["']/.test(html) || !html.includes('add-to-cart')) return html;
  if (html.includes('src="/product-subtotal.js"')) return html;
  return html.replace(/<\/body>/i, '  <script src="/product-subtotal.js" defer></script>\n</body>');
}

function injectLiveChat(html) {
  if (html.includes('src="/live-chat.js"')) return html;
  return html.replace(/<\/body>/i, '  <script src="/live-chat.js" defer></script>\n</body>');
}

function injectGoogleTag(html, filename = "") {
  // Dacă pagina are deja tag-ul Google Ads, nu facem nimic.
  if (html.includes("AW-18147990553")) {
    return html;
  }

  // Injectăm tag-ul imediat după <head>.
  if (/<head[^>]*>/i.test(html)) {
    console.log(`✔ Google tag adăugat: ${filename}`);

    return html.replace(
      /<head([^>]*)>/i,
      `<head$1>\n${GOOGLE_TAG}`
    );
  }

  console.warn(`⚠ Nu am găsit <head> pentru Google tag: ${filename}`);
  return html;
}

// ---------------- fs utils ----------------
function rimrafSync(p) {
  if (!fs.existsSync(p)) return;
  for (const entry of fs.readdirSync(p)) {
    const cur = path.join(p, entry);
    const st = fs.lstatSync(cur);
    if (st.isDirectory()) rimrafSync(cur);
    else fs.unlinkSync(cur);
  }
  fs.rmdirSync(p);
}
function ensureDir(p)     { fs.mkdirSync(p, { recursive: true }); }
function copyFileSync(s,d){ ensureDir(path.dirname(d)); fs.copyFileSync(s,d); }
function copyDirSync(src, dest) {
  if (!fs.existsSync(src)) return;
  for (const entry of fs.readdirSync(src)) {
    const s = path.join(src, entry);
    const d = path.join(dest, entry);
    const st = fs.lstatSync(s);
    if (st.isDirectory()) copyDirSync(s, d);
    else copyFileSync(s, d);
  }
}
const exists = (...parts) => fs.existsSync(path.join(...parts));

// ---------------- helpers ----------------
const slugify = (str) => (str || "")
  .toString()
  .normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9\s-]/gi, "")
  .trim().replace(/\s+/g, "-").replace(/-+/g, "-")
  .toLowerCase();

const esc = (s) => (s || "").replace(/[&<>"']/g, c => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

function formatProductDesc(descRaw) {
  const raw = String(descRaw || "").trim();
  if (!raw) return "";

  const marker = "Caracteristici:";
  if (!raw.includes(marker)) {
    return `<p class="product-desc">${esc(raw)}</p>`;
  }

  const [introPart, featuresPartRaw] = raw.split(marker);
  const intro = introPart.trim();
  const items = featuresPartRaw
    .split("|")
    .map(s => s.trim())
    .filter(Boolean);

  return `
    ${intro ? `<p class="product-desc">${esc(intro)}</p>` : ""}
    <div class="product-features">
      <strong>Caracteristici:</strong>
      ${items.map(item => `<div class="product-feature-item">${esc(item)}</div>`).join("")}
    </div>
  `;
}

// root-absolute pentru servire web
const toRootAbs = (u) => {
  if (!u) return "";
  if (/^https?:\/\//i.test(u)) return u.replace(ORIGIN, "");
  // normalizează spre root
  return "/" + String(u).replace(/^\/+/, "");
};

// absolute (cu ORIGIN) pentru meta / feed
const toAbs = (u) => {
  if (!u) return `${ORIGIN}/content/preview.jpg`;
  if (/^https?:\/\//i.test(u)) return u;
  return `${ORIGIN}/${String(u).replace(/^\/+/, "")}`;
};

const cssTagIfExists = (filename) => exists(ROOT, filename)
  ? `<link rel="stylesheet" href="/${filename}">`
  : "";
const jsTagIfExists  = (filename) => exists(ROOT, filename)
  ? `<script defer src="/${filename}"></script>`
  : "";

// ---- map categorii pentru breadcrumbs ----
const CATEGORY_MAP = {
  "blankuri din lemn": { name: "Blankuri din lemn și MDF", url: "/blankuri-din-lemn" },
  "simboluri de primavara": {name:"Simboluri de primăvară",url:"/simboluri-de-primavara.html"},
  "martisoare pentru copii": {name:"Mărțișoare pentru copii",url:"/martisoare-pentru-copii.html"},
  "inimi cu poveste": {name:"Inimi cu poveste",url:"/inimi-cu-poveste.html"},
  "inimi de primavara": {name:"Inimi de primăvară",url:"/inimi-de-primavara.html"},
  "carti de vizita personalizate": {name:"Cărți de vizită personalizate",url:"/carti-de-vizita-personalizate.html"},
  "cadouri din lemn": { name: "Cadouri din lemn", url: "/cadouri-din-lemn.html" },
  "caricaturi personalizate": { name: "Caricaturi personalizate", url: "/caricaturi-personalizate.html" },
  "cutii cerere nasi": { name: "Cutii cerere nași", url: "/cutii-cerere-nasi" },
  "lumanari decorative": { name: "Lumânări decorative", url: "/lumanari-decorative.html" },
  "wax melts parfumate": { name: "Wax melts parfumate", url: "/wax-melts.html" },
  "invitatii": { name: "Invitații", url: "/invitatii.html" },
  "invitatii nunta": { name: "Invitații nuntă", url: "/invitatii-nunta.html" },
  "invitatii botez": { name: "Invitații botez", url: "/invitatii-botez.html" },
  "invitatii digitale": { name: "Invitații", url: "/invitatii-digitale.html" },
  "invitatii digitale nunta": { name: "Invitații digitale nuntă", url: "/invitatii-digitale-nunta.html" },
  "invitatii digitale botez": { name: "Invitații digitale botez", url: "/invitatii-digitale-botez.html" },
  "plicuri": { name: "Plicuri de dar", url: "/plicuri.html" },
  "plicuri nunta": { name: "Plicuri de dar nuntă", url: "/plicuri-nunta.html" },
  "plicuri botez": { name: "Plicuri de dar botez", url: "/plicuri-botez.html" },
  "cutie de dar": { name: "Cutii de dar", url: "/cutie-de-dar.html" },
  "meniuri": { name: "Meniuri", url: "/meniuri.html" },
  "place-carduri": { name: "Place Carduri", url: "/place-carduri.html" },
  "evantaie": { name: "Evantaie", url: "/evantaie.html" },
  "semne de carte": { name: "Semne de carte", url: "/semne-de-carte.html" },
  "aranjamente-florale": { name: "Aranjamente florale", url: "/aranjamente-florale.html" },
  "seturi": { name: "Seturi", url: "/seturi.html" },
  "rechizite scolare personalizate": { name: "Rechizite școlare personalizate", url: "/rechizite-scolare-personalizate.html" },
  "marturii": { name: "Mărturii", url: "/marturii.html" },
  "marturii nunta": { name: "Mărturii nuntă", url: "/marturii-nunta.html" },
  "marturii botez": { name: "Mărturii botez", url: "/marturii-botez.html" },
  "tricouri personalizate": { name: "Tricouri personalizate", url: "/tricouri-personalizate.html" },
  "tricouri femei": { name: "Tricouri damă personalizate", url: "/tricouri-femei.html" },
  "tricouri barbati": { name: "Tricouri bărbați personalizate", url: "/tricouri-barbati.html" },
  "body bebelusi": { name: "Body-uri & hăinuțe bebe", url: "/body-bebelusi.html" },
  "tricouri copii adolescenti": { name: "Tricouri copii & adolescenți", url: "/tricouri-copii-adolescenti.html" },
  "tricouri aniversare": { name: "Tricouri aniversare", url: "/tricouri-aniversare.html" },
  "tricouri scolare": { name: "Colecția școlară", url: "/tricouri-scolare.html" },
  "tricouri scolare profesori": { name: "Pentru Profesori / Învățători", url: "/tricouri-scolare-profesori.html" },
  "tricouri scolare elevi": { name: "Pentru Elevi / Absolvenți", url: "/tricouri-scolare-elevi.html" },
  "placute lunare bebelusi": { name: "Primul an al bebelușului", url: "/placute-lunare-bebelusi" },
  "articole petreceri copii": { name: "Petreceri Copii 🎈", url: "/articole-petreceri-copii.html" },
  "stickere oglinda": { name: "Stickere oglindă", url: "/stickere-oglinda.html" },
  "stickere nume": { name: "Stickere cu nume", url: "/stickere-nume.html" },
  "stickere auto": { name: "Stickere auto", url: "/stickere-auto.html" },
  "odorizante dulap": { name: "Odorizante pentru dulap", url: "/odorizante-dulap.html" },
  "panouri întâmpinare & șevalete": { name: "Panouri Întâmpinare & Șevalete", url: "/panouri-intampinare-sevalete.html" },
  "toppere tort": { name: "Toppere tort & cupcakes", url: "/toppere-tort.html" },
  "accesorii pregatiri nunta": { name: "Accesorii pregătiri nuntă", url: "/accesorii-pregatiri-nunta.html" },
  "craciun": { name: "Crăciun & Moș Nicolae", url: "/craciun.html" },
  "paste": { name: "Colecția de Paște", url: "/paste.html" },
  "martisor": { name: "Colecția de Mărțișor", url: "/martisor.html" },
  "tablouri personalizate": { name: "Tablouri personalizate", url: "/tablouri-personalizate.html" },
  "tablouri luminoase": { name: "Tablouri luminoase", url: "/tablouri-luminoase.html" },
  "pahare miri personalizate": { name: "Pahare nuntă personalizate", url: "/pahare-nunta-personalizate.html"}
};

// --- Dropdown Produse (MEGA, grupat) ---
const PRODUCTS_DROPDOWN_HTML = `
<ul class="menu menu-mega" role="menu" aria-label="Submeniu Produse">

  <li class="menu-group" role="none">
    <div class="menu-title">Papetarie</div>
    <a role="menuitem" href="/carti-de-vizita-personalizate.html">Cărți de vizită personalizate</a>
    <a role="menuitem" href="/invitatii.html">Invitatii</a>
    <a role="menuitem" href="/invitatii-nunta.html">Invitatii nunta</a>
    <a role="menuitem" href="/invitatii-botez.html">Invitatii botez</a>
    <a role="menuitem" href="/invitatii-digitale.html">Invitatii digitale</a>
    <a role="menuitem" href="/invitatii-digitale-nunta.html">Invitații digitale nuntă</a>
    <a role="menuitem" href="/invitatii-digitale-botez.html">Invitații digitale botez</a>
    <a role="menuitem" href="/plicuri.html">Plicuri de dar</a>
    <a role="menuitem" href="/plicuri-nunta.html">Plicuri de dar nuntă</a>
    <a role="menuitem" href="/plicuri-botez.html">Plicuri de dar botez</a>
    <a role="menuitem" href="/cutie-de-dar.html">Cutii de dar</a>
    <a role="menuitem" href="/meniuri.html">Meniuri</a>
    <a role="menuitem" href="/place-carduri.html">Place Carduri</a>
    <a role="menuitem" href="/evantaie.html">Evantaie</a>
    <a role="menuitem" href="/semne-de-carte.html">Semne de carte</a>
    <a role="menuitem" href="/numere-masa.html">Numere de masa</a>
    <a role="menuitem" href="/seturi.html">Seturi</a>
    <a role="menuitem" href="/rechizite-scolare-personalizate.html">Rechizite școlare personalizate</a>
  </li>

  <li class="menu-group" role="none">
    <div class="menu-title">Marturii</div>
    <a role="menuitem" href="/marturii.html">Marturii</a>
    <a role="menuitem" href="/marturii-nunta.html">Marturii nuntă</a>
    <a role="menuitem" href="/marturii-botez.html">Marturii botez</a>
  </li>

  <li class="menu-group" role="none">
    <div class="menu-title">Tricouri personalizate</div>
    <a role="menuitem" href="/tricouri-personalizate.html">Toate produsele</a>
    <a role="menuitem" href="/tricouri-femei.html">Tricouri damă personalizate</a>
    <a role="menuitem" href="/tricouri-barbati.html">Tricouri bărbați personalizate</a>
    <a role="menuitem" href="/body-bebelusi.html">Body-uri & hăinuțe bebe</a>
    <a role="menuitem" href="/tricouri-copii-adolescenti.html" style="font-weight: 600;">Tricouri copii & adolescenți</a>
    <a role="menuitem" href="/tricouri-aniversare.html" style="font-weight: 600;">Tricouri aniversare</a>
    <a role="menuitem" href="/tricouri-scolare.html" style="font-weight: 600;">Colecția școlară</a>
    <a role="menuitem" href="/tricouri-scolare-profesori.html" style="font-weight: 600;">Pentru Profesori / Învățători</a>
    <a role="menuitem" href="/tricouri-scolare-elevi.html" style="font-weight: 600;">Pentru Elevi / Absolvenți</a>
  </li>


  <li class="menu-group" role="none">
    <div class="menu-title">Decor & accesorii</div>
    <a role="menuitem" href="/blankuri-din-lemn">Blankuri din lemn și MDF</a>
    <a role="menuitem" href="/aranjamente-florale.html">Aranjamente florale</a>
    <a role="menuitem" href="/stickere-nume.html">Stickere cu nume</a>
    <a role="menuitem" href="/stickere-oglinda.html">Stickere oglinda</a>
    <a role="menuitem" href="/odorizante-dulap.html">Odorizante pentru dulap</a>
    <a role="menuitem" href="/panouri-intampinare-sevalete.html">Panouri intampinare & Șevalete</a>
    <a role="menuitem" href="/toppere-tort.html">Toppere tort</a>
    <a role="menuitem" href="/accesorii-pregatiri-nunta.html">Accesorii pregătiri nuntă</a>
  </li>

    <li class="menu-group" role="none">
    <div class="menu-title">Stickere auto</div>
    <a role="menuitem" href="/stickere-auto.html">Stickere auto personalizate</a>
  </li>

  <li class="menu-group" role="none">
    <div class="menu-title">Cadouri</div>
    <a role="menuitem" href="/cadouri-din-lemn.html">Cadouri din lemn</a>
    <a role="menuitem" href="/caricaturi-personalizate.html">Caricaturi personalizate</a>
    <a role="menuitem" href="/cutii-cerere-nasi">Cutii cerere nași</a>
    <a role="menuitem" href="/lumanari-decorative.html">Lumânări decorative</a>
    <a role="menuitem" href="/wax-melts.html">Wax melts parfumate</a>
    <a role="menuitem" href="/articole-petreceri-copii.html" style="font-weight:600; color:#d47a96;">Petreceri Copii 🎈</a>
    <a role="menuitem" href="/tablouri-personalizate.html">Tablouri personalizate</a>
    <a role="menuitem" href="/tablouri-luminoase.html">Tablouri luminoase</a>
    <a role="menuitem" href="/tablouri-parfumate.html">Tablouri parfumate</a>
    <a role="menuitem" href="/pahare-nunta-personalizate.html">Pahare nuntă personalizate</a>
  </li>

  <li class="menu-group" role="none">
    <div class="menu-title">Cadouri pentru bebeluși</div>
    <a role="menuitem" href="/placute-lunare-bebelusi">Primul an al bebelușului</a>
  </li>

  <li class="menu-group" role="none">
    <div class="menu-title">Colectii</div>
    <a role="menuitem" href="/craciun.html">Crăciun &amp; Moș Nicolae</a>
    <a role="menuitem" href="/paste.html">Colectia de Paste</a>
    <a role="menuitem" href="/martisor.html">Colectia de Martisor</a>
    <a role="menuitem" href="/martisoare-din-lemn.html">Mărțișoare din lemn</a>
    <a role="menuitem" href="/inimi-de-primavara.html">Inimi de primăvară</a>
    <a role="menuitem" href="/inimi-cu-poveste.html">Inimi cu poveste</a>
    <a role="menuitem" href="/martisoare-pentru-copii.html">Mărțișoare pentru copii</a>
    <a role="menuitem" href="/simboluri-de-primavara.html">Simboluri de primăvară</a>
  </li>

</ul>
`.trim();

// ============================================================
// Injectează automat meniul Produse în toate paginile statice
// ============================================================
function injectProductsMenu(html, filename = "") {
  const menuRegex =
    /<ul\s+class=["'][^"']*\bmenu\b[^"']*\bmenu-mega\b[^"']*["'][^>]*>[\s\S]*?<\/ul>/i;

  if (!menuRegex.test(html)) {
    return html;
  }

  const updatedHtml = html.replace(
    menuRegex,
    PRODUCTS_DROPDOWN_HTML
  );

  console.log(`✔ Meniu actualizat automat: ${filename}`);

  return updatedHtml;
}

// ============================================================
// Navigare automată: Accesorii pregătiri nuntă
// ============================================================

const WEDDING_ACCESSORIES_PAGES = {
  "accesorii-pregatiri-nunta.html": "all",
  "stickere-oglinda.html": "stickere",
  "pahare-nunta-personalizate.html": "pahare"
};

function getWeddingAccessoriesNav(filename) {
  const active = WEDDING_ACCESSORIES_PAGES[filename];

  if (!active) return "";

  return `
    <div class="category-switch" aria-label="Navigare rapidă accesorii">
      <a
        class="btn${active === "all" ? " primary" : ""}"
        href="/accesorii-pregatiri-nunta.html"
        ${active === "all" ? 'aria-current="page"' : ""}
      >Toate accesoriile</a>

      <a
        class="btn${active === "stickere" ? " primary" : ""}"
        href="/stickere-oglinda.html"
        ${active === "stickere" ? 'aria-current="page"' : ""}
      >Stickere oglindă</a>

      <a
        class="btn${active === "pahare" ? " primary" : ""}"
        href="/pahare-nunta-personalizate.html"
        ${active === "pahare" ? 'aria-current="page"' : ""}
      >Pahare nuntă personalizate</a>
    </div>
  `.trim();
}

function injectWeddingAccessoriesNav(html, filename = "") {
  if (!WEDDING_ACCESSORIES_PAGES[filename]) {
    return html;
  }

  const navHtml = getWeddingAccessoriesNav(filename);

  // Înlocuiește bara existentă, dacă pagina o are deja.
  const navRegex =
    /<(?:div|nav)\s+class=["'][^"']*\b(?:category-switch|category-subnav)\b[^"']*["'][^>]*>[\s\S]*?<\/(?:div|nav)>/i;

  if (navRegex.test(html)) {
    console.log(`✔ Navigare accesorii actualizată: ${filename}`);
    return html.replace(navRegex, navHtml);
  }

  // Dacă nu există încă, o introduce înaintea gridului de produse.
  const gridRegex =
    /(<div\s+id=["']grid["'][^>]*>)/i;

  if (gridRegex.test(html)) {
    console.log(`✔ Navigare accesorii adăugată: ${filename}`);
    return html.replace(
      gridRegex,
      `${navHtml}\n\n$1`
    );
  }

  console.warn(`⚠ Nu am găsit grid pentru navigarea accesorii: ${filename}`);

  return html;
}

// ---------------- template pagină produs ----------------
const ORNAMENT_ENGRAVING = new Map([
  ["glob-primul-craciun-talpite-nume-relief", {
    label: "Numele copilului și anul",
    placeholder: "Ex. Eva Maria, 2026",
    instruction: "Scrie numele pentru decorul în relief și anul dorit."
  }],
  ["glob-lemn-primul-meu-craciun-date-nastere", {
    label: "Numele și datele nașterii",
    placeholder: "Ex. Luca, 3.200 g, 50 cm, 12.11.2026, 10:15",
    instruction: "Scrie numele, greutatea, lungimea, data și ora nașterii."
  }],
  ["glob-lemn-primul-craciun-casa-noastra", {
    label: "Numele și anul",
    placeholder: "Ex. Delia & Cristian, 2026",
    instruction: "Scrie prenumele sau numele familiei și anul pe care vrei să le gravăm."
  }],
  ["glob-lemn-primul-craciun-sot-si-sotie", {
    label: "Prenumele cuplului și anul",
    placeholder: "Ex. Delia & Cristian, 2026",
    instruction: "Scrie cele două prenume și anul exact cum vrei să apară pe glob."
  }]
]);

function pageTemplate(prod) {
  const ornamentEngraving = ORNAMENT_ENGRAVING.get(prod.id);
  const familyModels = getFamilyModels(prod.id);
  const isCakeBoxSet = ["set-5-cutiute-tort-bluey-personalizate", "set-5-cutiute-tort-patrula-catelusilor-personalizate"].includes(prod.id);
  const brand = "Boundless Collection";
  const title = esc(prod.title || "");
  const descPlain = prod.desc || prod.title || "";
  const seo = prod.id === DAISY_ID
    ? { title: "Mărțișor margaretă – lumânare parfumată din ceară de soia", description: "Mărțișor margaretă handmade, lumânare parfumată din ceară de soia, 20 g. Alege din 7 culori, cu ambalaj de primăvară și șnur alb-roșu, gata de oferit." }
    : prod.id === "martisor-fluturas-celofan-001"
      ? { title: "Mărțișor fluturaș – wax melt parfumat, 10 g", description: "Mărțișor fluturaș handmade din ceară parfumată, wax melt de 10 g, 7 × 9 cm. Ambalat cu mesaj de primăvară și șnur alb-roșu, pentru 1 și 8 Martie." }
      : prod.id === "martisor-bujorel-celofan-001"
        ? { title: "Mărțișor bujorel – wax melt parfumat, 10 g", description: "Mărțișor bujorel roz handmade, wax melt din ceară parfumată, 10 g, 7 × 9 cm. Ambalat cu mesaj de primăvară și șnur alb-roșu, gata de oferit." }
        : prod.category === "craciun" ? christmasSeo[prod.id] : null;
  const seoTitle = esc(seo?.title || prod.title || "");
  const desc = esc(catalogSeo.meta(prod));
  const descHtml = productDetails.render(prod);
  const priceStr = Number(prod.price || 0).toFixed(2);
  const price = priceStr + " RON";

  const relImgs = prod.id === WAX_TREE_ID ? (prod.images || []).slice(0, 1) : (prod.images || []);
  const imagesAbsForMeta = (prod.images || []).map(toAbs);
  const ogImg = imagesAbsForMeta[0] || `${ORIGIN}/content/preview.jpg`;
  const firstImg = relImgs[0] || "/content/preview.jpg";
  const url = `${ORIGIN}/p/${prod.slug}.html`;

  const waMsg  = encodeURIComponent(`Bună! Mă interesează produsul: ${prod.title} (${url})`);
  const waLink = `https://wa.me/40760617724?text=${waMsg}`;
  const faviconPng  = exists(ROOT, "images", "delia-avatar.png") ? `/images/delia-avatar.png` : "";
  const faviconIco  = exists(ROOT, "images", "delia-avatar.png") ? `/images/delia-avatar.png` : "";
  const brandAvatar = exists(ROOT, "images", "delia-avatar.png") ? `/images/delia-avatar.png` : "";

  const cssGlobal  = cssTagIfExists("style.css");
  const cssGallery = "";
  const cssProduct = cssTagIfExists("product-page.css");

  const jsGlobal   = jsTagIfExists("script.js");
  const jsGallery  = ""; 
  const jsProduct  = ""; 

  // -------- JSON-LD: Product + BreadcrumbList --------
  const priceValidUntil = new Date(new Date().getFullYear() + 1, 11, 31)
    .toISOString().slice(0, 10);
  const heartModel = heartMartisors.getModel(prod.id);
  const bc = CATEGORY_MAP[prod.product_type || prod.category] || { name: "Produse", url: "/index.html#produse" };
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: prod.title || "",
    description: prod.desc || prod.title || "",
    image: imagesAbsForMeta,
    brand: { "@type": "Brand", name: brand },
    category: prod.category || "",
    sku: prod.id,
    mpn: prod.mpn || prod.id,
    ...(prod.material ? { material: prod.material } : {}),
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "RON",
      price: priceStr,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: brand },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        applicableCountry: "RO",
        returnMethod: "https://schema.org/Mail"
      }
    }
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: heartModel ? [
      {"@type":"ListItem",position:1,name:"Acasă",item:`${ORIGIN}/`},
      {"@type":"ListItem",position:2,name:"Mărțișor",item:`${ORIGIN}/martisor.html`},
      {"@type":"ListItem",position:3,name:"Mărțișoare din lemn",item:`${ORIGIN}/martisoare-din-lemn.html`},
      {"@type":"ListItem",position:4,name:bc.name,item:`${ORIGIN}${bc.url}`},
      {"@type":"ListItem",position:5,name:prod.title,item:url}
    ] : [
      { "@type": "ListItem", position: 1, name: "Acasă", item: `${ORIGIN}/` },
      { "@type": "ListItem", position: 2, name: bc.name, item: `${ORIGIN}${bc.url}` },
      { "@type": "ListItem", position: 3, name: prod.title || "", item: url }
    ]
  };

  return `<!doctype html>
<html lang="ro">
<head>
  ${GOOGLE_TAG}
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${seoTitle} – ${brand}</title>
  ${heartModel ? '<link rel="stylesheet" href="/heart-collections.css">' : ''}
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="product">
  <meta property="og:title" content="${seoTitle} – ${brand}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="${ogImg}">
  <meta property="og:url" content="${url}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${seoTitle} – ${brand}">
  <meta name="twitter:description" content="${desc}">
  <meta name="twitter:image" content="${ogImg}">
  ${faviconPng ? `<link rel="icon" type="image/png" href="${faviconPng}">` : ""}
  ${faviconIco ? `<link rel="icon" type="image/x-icon" href="${faviconIco}">` : ""}

  <script type="application/ld+json">${JSON.stringify(productLd)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbLd)}</script>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
  ${cssGlobal}${cssGallery}${cssProduct}
  <style>
  .single-media{ width:100%; max-width:720px; margin:0 auto; }
  .gallery{ width:100%; display:grid; gap:.6rem; }
  .gallery-viewport{
    width:100%;
    aspect-ratio:1/1;
    background:#fff;
    border-radius:14px;
    box-shadow:0 6px 24px rgba(0,0,0,.06);
    overflow:hidden;
    position:relative;
    display:grid;
    place-items:center;
  }
  .gallery-viewport img{
    max-width:100%;
    max-height:100%;
    width:auto;
    height:auto;
    object-fit:contain;
    display:block;
  }
  .g-nav{
    position:absolute; inset:0;
    display:flex; justify-content:space-between; align-items:center;
    padding:0 .5rem;
    pointer-events:none;
  }
  .g-nav button{
    pointer-events:auto;
    border:0;
    border-radius:999px;
    width:38px; height:38px;
    background:rgba(255,255,255,.9);
    box-shadow:0 6px 18px rgba(0,0,0,.10);
    cursor:pointer;
  }
  .g-dots{ display:flex; gap:.35rem; justify-content:center; padding:.25rem .5rem; }
  .g-dots i{ width:7px; height:7px; border-radius:999px; display:inline-block; background:currentColor; }
  .g-thumbs{ display:flex; gap:.5rem; flex-wrap:wrap; justify-content:center; }
  .g-thumb{
    border:1px solid rgba(0,0,0,.08);
    border-radius:12px;
    padding:0;
    overflow:hidden;
    background:#fff;
    cursor:pointer;
  }
  .g-thumb img{ width:72px; height:72px; object-fit:cover; display:block; }
  .g-thumb.is-active{ outline:2px solid rgba(0,0,0,.25); }
  @media (max-width:960px){ .single-media{ max-width:94%; } }
</style>

</head>
<body>
  <header class="header">
    <div class="container nav">
      <a class="brand" href="/index.html">
        <div class="brand-logo">${brandAvatar ? `<img src="${brandAvatar}" alt="Delia – ${brand}">` : ""}</div>
        <div class="brand-title">${brand}</div>
      </a>
<button class="nav-toggle" aria-controls="mainmenu" aria-expanded="false" aria-label="Deschide meniul">
  <span></span>
</button>      <nav aria-label="Meniu principal">
        <ul id="mainmenu">
          <li class="dropdown">
            <button class="dropbtn" id="productsToggle" aria-haspopup="true" aria-expanded="false" type="button">Produse</button>
            ${PRODUCTS_DROPDOWN_HTML}
          </li>
          <li><a href="/index.html">Acasă</a></li>
          <li><a href="/cart.html" style="font-weight: 600;">🛒 Coș (<span id="cart-count-badge" class="cart-count-badge" style="display:none; color: #d9a74a; font-weight: bold;">0</span>)</a></li>
          <li><a href="https://www.instagram.com/marturiiboundlesscollection_" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="https://www.facebook.com/share/16TEGEfgGs/" target="_blank" rel="noopener">Facebook</a></li>
          <li><a class="cta" href="https://wa.me/40760617724" target="_blank" rel="noopener">WhatsApp</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main class="container product-page">
    <section class="product-hero">
      <div class="hero-media">
  <figure class="single-media">
    <div class="gallery" data-gallery>
      <div class="gallery-viewport">
        <div class="gallery-track" data-index="0">
          ${relImgs.length ? relImgs.map((src,i)=>`
            <img
              src="${src}"
              alt="${esc(title)} – imagine ${i+1}"
              class="g-slide ${i===0?'is-active':''}"
              style="display:${i===0?'block':'none'};"
              loading="${i===0?'eager':'lazy'}"
              decoding="async"
            >
          `).join("") : `
            <img src="${firstImg}" alt="${esc(title)}" class="g-slide is-active" style="display:block;" loading="eager" decoding="async">
          `}
        </div>

        ${relImgs.length > 1 ? `
          <div class="g-nav">
            <button class="g-prev" type="button" aria-label="Imagine anterioara">‹</button>
            <button class="g-next" type="button" aria-label="Imagine urmatoare">›</button>
          </div>
        ` : ``}
      </div>

      ${relImgs.length > 1 ? `
        <div class="g-dots">
          ${relImgs.map((_,i)=>`<i data-dot="${i}" style="opacity:${i===0?1:.35}"></i>`).join("")}
        </div>

        <div class="g-thumbs">
          ${relImgs.map((src,i)=>`
            <button class="g-thumb ${i===0?'is-active':''}" type="button" data-thumb="${i}" aria-label="Imagine ${i+1}">
              <img src="${src}" alt="${esc(title)} miniatura ${i+1}">
            </button>
          `).join("")}
        </div>
      ` : ``}
    </div>
  </figure>
</div>

      <div class="hero-text">
        ${heartModel ? `<nav class="heart-collection-breadcrumb" aria-label="Fir de navigare"><a href="/martisor.html">Mărțișor</a><span>/</span><a href="/martisoare-din-lemn.html">Mărțișoare din lemn</a><span>/</span><a href="${bc.url}">${esc(bc.name)}</a></nav>` : ''}
        <h1 class="product-title">${title}</h1>
        <p class="price price-badge">${price}</p>
        ${productDetails.teaser(prod)}
        <a class="product-detail-jump" href="#productDetails">Vezi descrierea și caracteristicile ↓</a>
        ${prod.min_quantity > 1
  ? `<p class="min-order">Comandă minimă: <strong>${prod.min_quantity} buc.</strong></p>`
  : ""
}


  ${prod.id === MINI_FLORAL_ID ? `
  <style>
    #miniFloralColors{margin:20px 0;text-align:left}
    #miniFloralColors fieldset{border:0;padding:0;margin:0;min-width:0}
    #miniFloralColors legend{font-weight:600;margin-bottom:10px}
    .mini-floral-pills{display:flex;flex-wrap:wrap;gap:8px}
    .mini-floral-pill{position:relative;cursor:pointer}
    .mini-floral-pill input{position:absolute;opacity:0;width:1px;height:1px}
    .mini-floral-pill span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid #cdbdc2;border-radius:999px;background:#fff;color:#33252b}
    .mini-floral-pill i{width:15px;height:15px;border:1px solid #0002;border-radius:50%;background:var(--swatch)}
    .mini-floral-pill input:checked+span{border-color:#9c4c6a;background:#fbeaf1;box-shadow:inset 0 0 0 1px #9c4c6a}
    .mini-floral-pill input:focus-visible+span{outline:2px solid #50394a;outline-offset:3px}
  </style>
  <form id="miniFloralColors" data-variants="${esc(JSON.stringify(expandMiniFloralColors(prod)))}">
    <fieldset><legend>Culoarea florii</legend>
      <div class="mini-floral-pills">
        ${MINI_FLORAL_COLORS.map((color,i)=>`<label class="mini-floral-pill">
          <input type="radio" name="miniFloralColor" value="${color.id}" ${i===0?'checked':''} required>
          <span><i style="--swatch:${color.swatch}" aria-hidden="true"></i>${color.label}</span>
        </label>`).join("")}
      </div>
    </fieldset>
  </form>` : ""}

  ${prod.id === FLORAL_POT_ID ? `
  <style>
    #floralPotModels{margin:20px 0;text-align:left}
    #floralPotModels fieldset{border:0;padding:0;margin:0;min-width:0}
    #floralPotModels legend{font-weight:600;margin-bottom:10px}
    .floral-pot-pills{display:flex;flex-wrap:wrap;gap:8px}
    .floral-pot-pill{position:relative;cursor:pointer}
    .floral-pot-pill input{position:absolute;opacity:0;width:1px;height:1px}
    .floral-pot-pill span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid #cdbdc2;border-radius:999px;background:#fff;color:#33252b}
    .floral-pot-pill i{width:15px;height:15px;border:1px solid #0002;border-radius:50%;background:var(--swatch)}
    .floral-pot-pill input:checked+span{border-color:#9c4c6a;background:#fbeaf1;box-shadow:inset 0 0 0 1px #9c4c6a}
    .floral-pot-pill input:focus-visible+span{outline:2px solid #50394a;outline-offset:3px}
  </style>
  <form id="floralPotModels" data-variants="${esc(JSON.stringify(expandFloralPotModels(prod)))}">
    <fieldset><legend>Alege modelul</legend>
      <div class="floral-pot-pills">
        ${FLORAL_POT_MODELS.map((color,i)=>`<label class="floral-pot-pill">
          <input type="radio" name="floralPotModel" value="${color.id}" ${i===0?'checked':''} required>
          <span>${color.label}</span>
        </label>`).join("")}
      </div>
    </fieldset>
  </form>` : ""}

  ${heartModel ? `
  <form id="heartMartisorOptions" ${heartMaterials.isHeart(prod.id) ? `data-material-variants="${esc(JSON.stringify(heartCards.expandHeartCardVariants(prod).flatMap(heartMaterials.expandHeartMaterialVariants)))}"` : ''} ${heartCards.isTeacherHeart(prod.id) ? `data-card-variants="${esc(JSON.stringify(heartCards.expandHeartCardVariants(prod)))}"` : ''} style="text-align:left;margin:20px 0">
    <p><strong>${heartModel.printedCord ? "Broșă cu ac pe spate · Cartonaș cu șnur imprimat" : "Broșă cu ac pe spate · Cartonaș și șnur incluse"}</strong></p>
    <label for="heartMartisorModel" style="display:block;font-weight:600;margin-bottom:8px">Model din colecția ${esc(heartMartisors.COLLECTIONS[heartModel.collection].name)}</label>
    <select id="heartMartisorModel" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">${heartMartisors.getModels(heartModel.collection).map(m=>`<option value="/p/${m.slug}.html"${m.id===prod.id?' selected':''}>${esc(m.label)}</option>`).join('')}</select>
    ${heartMaterials.isHeart(prod.id) ? `<label for="heartMartisorMaterial" style="display:block;font-weight:600;margin:18px 0 8px">Material</label><select id="heartMartisorMaterial" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff"><option value="natur">Lemn natur</option><option value="mdf-alb">MDF alb</option></select>` : ''}
    ${heartModel.custom ? `<label for="heartMartisorName" style="display:block;font-weight:600;margin:18px 0 8px">Numele pentru gravură *</label><input id="heartMartisorName" type="text" required maxlength="40" autocomplete="off" placeholder="Ex.: Maria" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px"><p>Personalizarea cu nume este inclusă. Maria din fotografie este doar un exemplu. Pentru nume diferite, adaugă separat în coș.</p>` : ''}
    ${heartCards.isTeacherHeart(prod.id) ? `
    <fieldset style="margin:20px 0;padding:16px;border:1px solid #d6bdc9;border-radius:10px">
      <legend>Cartonaș de prezentare</legend>
      <p>Varianta standard nu are nume sau semnătură: „${esc(heartCards.TEACHER_CARD_MESSAGE)}”</p>
      <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" id="heartCardPersonalize" style="appearance:auto;-webkit-appearance:checkbox;width:18px;height:18px;flex:0 0 18px;accent-color:#a23366"> Personalizare cartonaș cu nume sau clasă (+2 lei / buc.)</label>
      <div id="heartCardTextGroup" hidden style="margin-top:14px">
        <label for="heartCardText" style="display:block;font-weight:600;margin-bottom:8px">Numele copilului sau clasa *</label>
        <input id="heartCardText" type="text" maxlength="80" disabled placeholder="Ex.: Andrei / Clasa a III-a B" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
        <p>Adăugăm numele sau clasa pe cartonaș. Pentru texte diferite, adaugă fiecare variantă separat în coș.</p>
      </div>
    </fieldset>` : ''}
    <div class="heart-collection-switch"><a href="/inimi-de-primavara.html">Inimi de primăvară</a><a href="/inimi-cu-poveste.html">Inimi cu poveste</a><a href="/martisoare-pentru-copii.html">Mărțișoare pentru copii</a><a href="/simboluri-de-primavara.html">Simboluri de primăvară</a><a href="/martisoare-din-lemn.html">Toate mărțișoarele din lemn</a></div>
  </form>` : ""}
  ${prod.id === BOW_MARTISOR_ID ? `
  <form id="bowMartisorOptions" data-variants="${esc(JSON.stringify(expandBowMartisorVariants(prod)))}" style="text-align:left;margin:20px 0">
    <label for="bowMartisorColor" style="display:block;font-weight:600;margin-bottom:8px">Culoarea fundițelor</label>
    <select id="bowMartisorColor" required style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">${BOW_COLORS.map(c=>`<option value="${c.value}">${c.label}</option>`).join('')}</select>
    <p>Un set conține două fundițe de aceeași culoare, cu clămiță, pe cartonașul ilustrat cu mesajul „O primăvară frumoasă!”.</p>
  </form>` : ""}
  ${prod.id === DAISY_ID ? `
  <style>
    #daisyColors{margin:20px 0;text-align:left}
    #daisyColors fieldset{border:0;padding:0;margin:0;min-width:0}
    #daisyColors legend{font-weight:600;margin-bottom:10px}
    .daisy-pills{display:flex;flex-wrap:wrap;gap:8px}
    .daisy-pill{position:relative;cursor:pointer}
    .daisy-pill input{position:absolute;opacity:0;width:1px;height:1px}
    .daisy-pill span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid #cdbdc2;border-radius:999px;background:#fff;color:#33252b}
    .daisy-pill i{width:15px;height:15px;border:1px solid #0002;border-radius:50%;background:var(--swatch)}
    .daisy-pill input:checked+span{border-color:#9c4c6a;background:#fbeaf1;box-shadow:inset 0 0 0 1px #9c4c6a}
    .daisy-pill input:focus-visible+span{outline:2px solid #50394a;outline-offset:3px}
  </style>
  <form id="daisyColors" data-variants="${esc(JSON.stringify(expandDaisyColors(prod)))}">
    <fieldset><legend>Culoarea mijlocului florii</legend>
      <div class="daisy-pills">
        ${DAISY_COLORS.map((color,i)=>`<label class="daisy-pill">
          <input type="radio" name="daisyColor" value="${color.id}" ${i===0?'checked':''} required>
          <span><i style="--swatch:${color.swatch}" aria-hidden="true"></i>${color.label}</span>
        </label>`).join("")}
      </div>
    </fieldset>
  </form>` : ""}

${prod.id === BUTTERFLY_ID ? `
  <style>
    #butterflyColors{margin:20px 0;text-align:left}
    #butterflyColors fieldset{border:0;padding:0;margin:0;min-width:0}
    #butterflyColors legend{font-weight:600;margin-bottom:10px}
    .butterfly-pills{display:flex;flex-wrap:wrap;gap:8px}
    .butterfly-pill{position:relative;cursor:pointer}
    .butterfly-pill input{position:absolute;opacity:0;width:1px;height:1px}
    .butterfly-pill span{display:inline-flex;align-items:center;gap:8px;padding:10px 15px;border:1px solid #cdbdc2;border-radius:999px;background:#fff;color:#33252b}
    .butterfly-pill i{width:15px;height:15px;border:1px solid #0002;border-radius:50%;background:var(--swatch)}
    .butterfly-pill input:checked+span{border-color:#9c4c6a;background:#fbeaf1;box-shadow:inset 0 0 0 1px #9c4c6a}
    .butterfly-pill input:focus-visible+span{outline:2px solid #50394a;outline-offset:3px}
  </style>
  <form id="butterflyColors" data-variants="${esc(JSON.stringify(expandButterflyColors(prod)))}">
    <fieldset><legend>Culoare fluturaș</legend>
      <div class="butterfly-pills">
        ${BUTTERFLY_COLORS.map((color,i)=>`<label class="butterfly-pill">
          <input type="radio" name="butterflyColor" value="${color.id}" ${i===0?'checked':''} required>
          <span><i style="--swatch:${color.swatch}" aria-hidden="true"></i>${color.label}</span>
        </label>`).join("")}
      </div>
    </fieldset>
  </form>` : ""}


  ${prod.id === businessCards.ID ? `
  <form id="businessCardOptions" style="text-align:left;margin:20px 0">
    <p><strong>149,99 lei / set de 50 de bucăți</strong> · Personalizare inclusă</p>
    <label for="businessLogo">Încarcă logoul *</label><input id="businessLogo" type="file" accept="image/png,image/jpeg,image/webp" required style="display:block;max-width:100%;margin:10px 0 18px">
    <label for="businessQr">Încarcă imaginea codului QR *</label><input id="businessQr" type="file" accept="image/png,image/jpeg,image/webp" required style="display:block;max-width:100%;margin:10px 0 18px">
    <p>PNG, JPG sau WebP, maximum 1 MB fiecare. Încarcă un cod QR clar și verificat, cu marginea albă păstrată. Fișierele originale vor însoți comanda.</p>
    <label for="businessText">Textul din partea stângă *</label><textarea id="businessText" required maxlength="800" rows="5" placeholder="Scrie prezentarea și informațiile dorite" style="box-sizing:border-box;width:100%;padding:12px;margin:10px 0 18px"></textarea>
    <label for="businessPhone">Număr de telefon de imprimat *</label><input id="businessPhone" type="tel" required maxlength="30" autocomplete="tel" placeholder="Ex.: 07xx xxx xxx" style="box-sizing:border-box;width:100%;padding:12px;margin:10px 0 18px">
    <p id="businessUploadStatus" role="status" aria-live="polite">Încarcă logoul și codul QR pentru a continua.</p>
    <small>Forma și dimensiunea închisă se adaptează modelului logoului. Pentru un alt design, adaugă un set separat.</small>
  </form>` : ""}
  ${blankHearts.isBlankHeart(prod.id) ? `
  <form id="blankHeartOptions" data-variants="${esc(JSON.stringify(blankHearts.expandBlankVariants(prod)))}" style="text-align:left;margin:20px 0">
    ${blankHearts.messagesFor(prod.id).length?`<label for="blankHeartMessage" style="display:block;font-weight:600;margin-bottom:8px">Mesaj gravat</label>
    <select id="blankHeartMessage" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;margin-bottom:18px">${blankHearts.messagesFor(prod.id).map(m=>`<option value="${m.key}">${esc(m.label)}</option>`).join('')}</select>`:""}
    <label for="blankHeartMaterial" style="display:block;font-weight:600;margin-bottom:8px">Material</label>
    <select id="blankHeartMaterial" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">${blankHearts.materialsFor(prod.id).map(m=>`<option value="${m.key}">${m.label}</option>`).join('')}</select>
    <label for="blankHeartSize" style="display:block;font-weight:600;margin:18px 0 8px">Dimensiune (lățime × înălțime)</label>
    <select id="blankHeartSize" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">${blankHearts.sizesFor(prod.id).map(s=>`<option value="${s.height}" ${s.height===6?'selected':''}>${s.width} × ${s.height} cm — ${s.price.toFixed(2).replace('.',',')} lei/buc.</option>`).join('')}</select>
    <p id="blankHeartSummary" role="status" aria-live="polite"></p>
    <div style="background:#fff8fa;border:1px solid #edd5df;border-radius:12px;padding:14px;margin:12px 0">
      <strong>Reduceri la cantitate</strong>
      <p style="font-size:.9rem;margin:6px 0">Pentru aceeași variantă de material și dimensiune${blankHearts.messagesFor(prod.id).length?' și același mesaj':''}. Prețurile sunt per bucată.</p>
      <table style="width:100%;border-collapse:collapse;font-size:.9rem"><thead><tr><th scope="col" style="text-align:left;padding:5px 0">Cantitate</th><th scope="col" style="text-align:right">Preț/buc.</th></tr></thead><tbody>${blankHearts.BULK_TIERS.map(t=>`<tr><td style="padding:5px 0;border-top:1px solid #edd5df">${t.min}+ buc.</td><td data-bulk-min="${t.min}" style="text-align:right;border-top:1px solid #edd5df">${blankHearts.discountedPrice(blankHearts.sizesFor(prod.id).find(s=>s.height===6).price,t.min,prod.id).toFixed(2).replace('.',',')} lei</td></tr>`).join('')}</tbody></table>
    </div>
    <p><strong>Blank gravat, fără flori uscate, șnur sau alte accesorii.</strong></p>
  </form>` : ""}
  ${prod.id === partySets.ID ? `
  <form id="partySetOptions" data-variants="${esc(JSON.stringify(partySets.expandPartySets(prod)))}" style="text-align:left;margin:20px 0">
    <label for="partyGuests">Număr invitați</label><select id="partyGuests" style="width:100%;padding:12px;margin:8px 0 16px">${partySets.PACKS.map(p=>`<option value="${p.guests}">${p.guests} invitați — ${p.price.toFixed(2).replace('.',',')} lei / set</option>`).join('')}</select>
    <label for="partyPlateSize">Diametru farfurie</label><select id="partyPlateSize" style="width:100%;padding:12px;margin:8px 0 16px">${partySets.SIZES.map(size=>`<option value="${size}">${size} cm</option>`).join('')}</select>
    <label for="partyName">Numele copilului *</label><input id="partyName" type="text" required maxlength="60" autocomplete="given-name" placeholder="Ex.: Antonia" style="box-sizing:border-box;width:100%;padding:12px;margin:8px 0 16px">
    <label for="partyAge">Vârsta copilului (ani) *</label><input id="partyAge" type="number" required min="1" max="120" step="1" inputmode="numeric" placeholder="Ex.: 8" style="box-sizing:border-box;width:100%;padding:12px;margin:8px 0 16px">
    <label for="partyNotes">Observații suplimentare (opțional)</label><input id="partyNotes" type="text" maxlength="200" style="box-sizing:border-box;width:100%;padding:12px;margin:8px 0 16px">
    <p id="partySetSummary" role="status" aria-live="polite">5 farfurii + 5 pahare, 10 piese în total. Personalizarea este inclusă.</p>
    <p><strong>Farfuriile cu decor imprimat în centru sunt decorative. Nu pune alimente direct pe imprimeu.</strong></p>
  </form>` : ""}
  ${topperPersonalization.isPersonalizedTopper(prod) ? `
  <form id="topperPersonalization" style="margin:22px 0;text-align:left">
    <fieldset style="border:1px solid #edd5df;border-radius:14px;padding:18px;margin:0;min-width:0;background:#fffafb">
      <legend style="padding:0 6px;font-weight:600">Personalizarea topperului</legend>
      <style>
        .topper-personalization-fields{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:14px}
        .topper-personalization-fields label{display:block;font-weight:600;margin-bottom:8px;font-size:.95rem}
        .topper-personalization-fields input{box-sizing:border-box;width:100%;min-height:44px;padding:12px;border:1px solid #d6bdc9;border-radius:9px;background:#fff;font:inherit}
        .topper-personalization-fields input:focus-visible{outline:2px solid #85435f;outline-offset:2px}
        @media(max-width:480px){.topper-personalization-fields{grid-template-columns:1fr}}
      </style>
      <div class="topper-personalization-fields">
        <div><label for="topperName">Numele de pe topper *</label><input id="topperName" name="topperName" type="text" required maxlength="60" autocomplete="given-name" placeholder="Ex.: Sofia" aria-describedby="topperPersonalizationHelp"></div>
        <div><label for="topperAge">Vârsta (ani) *</label><input id="topperAge" name="topperAge" type="number" inputmode="numeric" min="1" max="120" step="1" required placeholder="Ex.: 8" aria-describedby="topperPersonalizationHelp"></div>
      </div>
      <p id="topperPersonalizationHelp" style="margin:12px 0 0;font-size:.85rem;line-height:1.6">Scrie numele exact cum dorești să apară. Personalizarea este inclusă în preț. Pentru alt nume sau altă vârstă, completează din nou și adaugă separat în coș.</p>
      <p id="topperPersonalizationPreview" role="status" aria-live="polite" style="margin:10px 0 0;font-size:.9rem;color:#75435a">Completează numele și vârsta pentru personalizare.</p>
    </fieldset>
  </form>` : ""}

  ${prod.id === WAX_TREE_ID ? `
  <form id="waxTreeColors" data-variants="${esc(JSON.stringify(expandWaxTreeColors(prod)))}" style="text-align:left;margin:20px 0">
    <label for="waxTreeColor" style="display:block;font-weight:600;margin-bottom:8px">Culoare brăduț</label>
    <select id="waxTreeColor" style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      <option value="verde">Verde</option>
      <option value="alb">Alb</option>
    </select>
  </form>` : ""}
  ${prod.photo_required ? `
  <form id="photoOrnamentOptions" style="text-align:left;margin:20px 0">
    <label for="photoOrnamentFile" style="display:block;font-weight:600;margin-bottom:8px">Încarcă fotografia pentru glob *</label>
    <input id="photoOrnamentFile" type="file" accept="image/jpeg,image/png,image/webp" required style="max-width:100%">
    <p>Alege o fotografie clară, bine luminată, cu subiectul complet vizibil. JPG, PNG sau WebP, maximum 8 MB. ${prod.id === 'glob-lemn-fotografie-melodia-noastra' ? 'Personalizarea cu fotografia este inclusă în preț.' : 'Gravarea fotografiei este inclusă în preț.'}</p>
    <p id="photoOrnamentStatus" role="status" aria-live="polite">Încarcă fotografia înainte să adaugi globul în coș.</p>
    <img id="photoOrnamentPreview" alt="Fotografia aleasă pentru personalizarea globului" hidden style="max-width:180px;max-height:180px;object-fit:contain">
    <small>Pentru altă fotografie, încarc-o și adaugă globul separat în coș. Poți verifica sau înlocui fotografia și la finalizarea comenzii.</small>
  </form>` : ""}
  ${prod.id.startsWith("caricatura-personalizata-") ? `
  <div style="margin-bottom:20px">
    <label for="caricatureTheme" style="display:block;font-weight:600;margin-bottom:8px">Tematica caricaturii *</label>
    <select id="caricatureTheme" required style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      <option value="">Alege tematica</option>
      <option value="Crăciun">Crăciun</option>
      <option value="Valentine's Day">Valentine's Day</option>
      <option value="Cuplu">Cuplu</option>
      <option value="Meserii">Meserii</option>
      <option value="Zi de naștere">Zi de naștere</option>
    </select>
  </div>` : ""}
  ${prod.id === "sticker-nume-personalizat-20cm" ? `
  <form id="stickerNameOptions" style="margin:20px 0;text-align:left">
    <p><strong>20 cm lățime · 25 lei / sticker</strong></p>
    <label for="stickerName" style="display:block;font-weight:600;margin-bottom:8px">Numele dorit *</label>
    <input id="stickerName" name="stickerName" type="text" required maxlength="40" pattern=".*\\S.*" autocomplete="off" placeholder="Ex.: Simina" aria-describedby="stickerNameHelp" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    <small id="stickerNameHelp">Același nume pentru toate bucățile adăugate acum. Pentru alt nume, adaugă separat în coș.</small>
  </form>` : ""}
  ${prod.paper_options ? `
  <div style="margin-bottom:20px">
    <label for="envelopePaperWeight" style="display:block;font-weight:600;margin-bottom:8px">Gramajul plicului</label>
    <select id="envelopePaperWeight" style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      ${prod.paper_options.map(option => `<option value="/p/${esc(option.slug)}.html"${option.weight === prod.paper_weight ? " selected" : ""}>${esc(option.label)} — ${option.price.toFixed(2).replace(".", ",")} lei/buc.</option>`).join("")}
    </select>
  </div>` : ""}
  ${hasSelectableScent(prod) ? `
  <form id="freshenerOptions" style="display:block;text-align:left;margin:20px 0">
    ${prod.id === WAX_GIFT_BOX_ID ? `
    <label for="waxGiftBoxColor" style="display:block;font-weight:600;margin-bottom:8px">Culoarea cutiei *</label>
    <select id="waxGiftBoxColor" name="boxColor" required data-variants="${esc(JSON.stringify(expandWaxGiftBoxes(prod)))}" style="box-sizing:border-box;width:100%;padding:12px;margin-bottom:16px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      ${WAX_GIFT_BOX_COLORS.map(box => `<option value="${box.key}">${box.label}</option>`).join("")}
    </select>` : ""}
    <label for="freshenerScent" style="display:block;font-weight:600;margin-bottom:8px">Alege aroma *</label>
    <select id="freshenerScent" name="scent" required aria-describedby="freshenerScentHelp" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      <option value="">Alege aroma</option>
      ${FRAGRANCES.map(scent => `<option value="${esc(scent.id)}">${esc(scent.label)}</option>`).join("")}
    </select>
    <small id="freshenerScentHelp">Aroma aleasă se aplică întregului produs sau set, fără cost suplimentar. Forma și decorul sunt cele din fotografie. Parfumul menționat în titlu și descriere prezintă varianta inițială; vei primi aroma selectată. Pentru arome diferite, adaugă separat în coș.</small>
  </form>` : ""}
  ${NICOLAE_IDS.includes(prod.id) ? `
  <form id="nicolaeOptions" data-variants="${esc(JSON.stringify(expandNicolaeVariants(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <label style="display:flex;align-items:center;gap:10px"><input type="checkbox" id="nicolaePersonalize" style="appearance:auto;width:18px;height:18px;flex:0 0 18px"> Personalizare cu nume (+5 lei / buc.)</label>
    <div id="nicolaeNameGroup" hidden style="margin-top:14px"><label for="nicolaeName" style="display:block;font-weight:600;margin-bottom:8px">Numele dorit *</label><input id="nicolaeName" type="text" maxlength="40" disabled autocomplete="off" placeholder="Ex.: Matei" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px"><small>Scrie numele exact cum dorești să apară. Pentru alt nume, adaugă separat în coș.</small></div>
    <small>Fără nume: ${prod.price} lei. Cu nume: ${Number(prod.price) + 5} lei.</small>
  </form>` : ""}
  ${prod.id === "cutiuta-dulciuri-om-zapada" ? `
  <form id="candyBoxOptions" class="candy-box-options" data-variants="${esc(JSON.stringify(expandCandyBoxVariants(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <p style="text-align:left"><strong>Cutiuță goală, fără dulciuri.</strong> Prețul este pentru o bucată.</p>
    <label for="candyBoxSize" style="display:block;font-weight:600;margin-bottom:8px">Dimensiune</label>
    <select id="candyBoxSize" style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      ${CANDY_BOX_SIZES.map(size => `<option value="${size.value}">${size.label} — înălțime ${size.height} cm · bază ${size.base} cm — ${size.price} lei</option>`).join('')}
    </select>
    <label style="display:flex;gap:10px;align-items:center;margin-top:16px;cursor:pointer">
      <input type="checkbox" id="candyBoxPersonalize" style="appearance:auto;-webkit-appearance:checkbox;min-width:18px;width:18px;height:18px;flex:0 0 18px;margin:0;padding:0;accent-color:#a23366;box-shadow:none"> Personalizare cu nume (+${CANDY_BOX_PERSONALIZATION_PRICE} lei / buc.)
    </label>
    <div id="candyBoxNameGroup" hidden style="margin-top:14px">
      <label for="candyBoxName" style="display:block;font-weight:600;margin-bottom:8px">Numele pentru personalizare</label>
      <input id="candyBoxName" type="text" maxlength="40" disabled autocomplete="off" placeholder="Ex.: Lucas" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
      <small>Același nume se aplică tuturor bucăților adăugate acum. Pentru alt nume, adaugă separat în coș.</small>
    </div>
  </form>` : ""}
  ${isCakeBoxSet ? `
  <form id="familyOrnamentOptions" data-personalization-label="Nume și vârstă" data-required-message="Scrie numele și vârsta pentru cutiuțe." style="display:block;text-align:left;margin:20px 0">
    <label for="familyOrnamentName" style="display:block;font-weight:600;margin-bottom:8px">Numele și vârsta copilului *</label>
    <input id="familyOrnamentName" type="text" required maxlength="100" autocomplete="off" placeholder="Ex. Matei, 7 ani" aria-describedby="familyOrnamentHelp" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;font:inherit">
    <small id="familyOrnamentHelp">Personalizarea este inclusă pentru toate cele 5 cutiuțe din set. O unitate adăugată în coș reprezintă un set de 5 cutiuțe.</small>
  </form>` : ""}
  ${ornamentEngraving ? `
  <form id="familyOrnamentOptions" data-personalization-label="Date pentru gravură" style="display:block;text-align:left;margin:20px 0">
    <label for="familyOrnamentName" style="display:block;font-weight:600;margin-bottom:8px">${esc(ornamentEngraving.label)} *</label>
    <textarea id="familyOrnamentName" rows="2" required maxlength="100" autocomplete="off" placeholder="${esc(ornamentEngraving.placeholder)}" aria-describedby="familyOrnamentHelp" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;font:inherit"></textarea>
    <small id="familyOrnamentHelp">${esc(ornamentEngraving.instruction)} Gravura este inclusă în preț. Pentru alte date, adaugă separat în coș.</small>
  </form>` : ""}
  ${["umeras-bebe-norisor-personalizat", "umeras-bebe-ghinda-personalizat", "umeras-bebe-fluture-personalizat", "glob-lemn-familie-turta-dulce", "glob-lemn-coronita-funda-nume", "glob-lemn-bradut-nume", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-bebe", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua", "glob-lemn-dinozaur-nume", "glob-lemn-om-zapada-nume", "glob-lemn-unicorn-nume", "glob-lemn-sanie-reni-nume", "glob-lemn-iepuras-morcov-nume", "glob-lemn-caciula-ajurat-nume", "glob-lemn-fetita-fursecuri-nume", "glob-lemn-clopotei-fulgi-nume", "glob-lemn-pisica-cadou-nume", "glob-lemn-om-zapada-fulgi-nume", "glob-lemn-familie-un-copil-nume", "glob-lemn-fluture-floare-nume", "glob-lemn-familie-funda-inima-nume", "glob-lemn-familie-fetita-nume", "glob-lemn-fundita-nume", "glob-lemn-nume-color-mos-ren", "glob-lemn-nume-vertical-turta-dulce", "glob-lemn-ren-felinar-cadouri-nume"].includes(prod.id) ? `
  <form id="familyOrnamentOptions" ${["umeras-bebe-fluture-personalizat", "umeras-bebe-ghinda-personalizat", "umeras-bebe-norisor-personalizat"].includes(prod.id) ? 'data-required-message="Scrie numele dorit pentru gravură."' : ""} data-personalization-label="${!["glob-lemn-familie-turta-dulce", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua"].includes(prod.id) ? "Nume" : "Text familie"}" style="display:block;text-align:left;margin:20px 0">
    ${prod.id === "glob-lemn-nume-color-mos-ren" ? '<label for="ornamentColor" style="display:block;font-weight:600;margin-bottom:8px">Culoare *</label><select id="ornamentColor" style="width:100%;padding:12px;margin-bottom:16px;border:1px solid #cdbdc2;border-radius:8px"><option value="Albastru">Albastru</option><option value="Roz">Roz</option></select>' : ''}
    <label for="familyOrnamentName" style="display:block;font-weight:600;margin-bottom:8px">${!["glob-lemn-familie-turta-dulce", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua"].includes(prod.id) ? "Numele dorit" : "Textul complet pentru glob"} *</label>
    <input id="familyOrnamentName" type="text" required maxlength="40" autocomplete="off" placeholder="${!["glob-lemn-familie-turta-dulce", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua"].includes(prod.id) ? (prod.id === "umeras-bebe-norisor-personalizat" ? "Ex.: Henry" : prod.id === "umeras-bebe-ghinda-personalizat" ? "Ex.: Noah" : prod.id === "umeras-bebe-fluture-personalizat" ? "Ex.: Amelia" : prod.id === "glob-lemn-familie-fetita-nume" ? "Ex.: Maria" : prod.id === "glob-lemn-familie-funda-inima-nume" ? "Ex.: Sofia" : prod.id === "glob-lemn-fluture-floare-nume" ? "Ex.: Ema" : prod.id === "glob-lemn-familie-un-copil-nume" ? "Ex.: Filip" : prod.id === "glob-lemn-om-zapada-fulgi-nume" ? "Ex.: Vlad" : prod.id === "glob-lemn-pisica-cadou-nume" ? "Ex.: Luna" : prod.id === "glob-lemn-clopotei-fulgi-nume" ? "Ex.: Alina" : prod.id === "glob-lemn-fetita-fursecuri-nume" ? "Ex.: Ana" : prod.id === "glob-lemn-caciula-ajurat-nume" ? "Ex.: Maria" : prod.id === "glob-lemn-iepuras-morcov-nume" ? "Ex.: Ana" : prod.id === "glob-lemn-sanie-reni-nume" ? "Ex.: Eva" : prod.id === "glob-lemn-unicorn-nume" ? "Ex.: Emma" : prod.id === "glob-lemn-om-zapada-nume" ? "Ex.: Patrick" : prod.id === "glob-lemn-dinozaur-nume" ? "Ex.: Diego" : prod.id === "glob-lemn-primul-craciun-bebe" ? "Ex.: Filip" : prod.id === "glob-lemn-bradut-nume" ? "Ex.: Matteo" : "Ex.: Andrada") : (prod.id === "glob-lemn-primul-craciun-casa-noua" ? "Ex.: Familia Ionescu" : prod.id === "glob-lemn-primul-craciun-casatoriti" ? "Ex.: Familia Pavel" : prod.id === "glob-lemn-casuta-iarna-familie" ? "Ex.: Familia Toader" : "Ex.: Familia Paraschiv")}" aria-describedby="familyOrnamentHelp" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    <small id="familyOrnamentHelp">${!["glob-lemn-familie-turta-dulce", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua"].includes(prod.id) ? "Personalizarea numelui este inclusă în prețul de " + prod.price + " lei/bucată. Scrie numele exact cum dorești să apară. Pentru alt nume, adaugă separat în coș." : "Personalizarea este inclusă în prețul de " + prod.price + " lei/bucată. Scrie textul exact cum dorești să apară, inclusiv cuvântul „Familia”. " + (prod.id === "glob-lemn-familie-turta-dulce" ? "Modelul include doi adulți și doi copii. " : "") + "Pentru alt nume, adaugă separat în coș."}</small>
  </form>` : ""}
  ${prod.id === "glob-lemn-mickey-initiala-nume" ? `
  <form id="mickeyOrnamentOptions" style="display:block;text-align:left;margin:20px 0">
    <p><strong>25 lei/bucată · Inițiala și numele sunt incluse.</strong></p>
    <label for="mickeyLetter" style="display:block;font-weight:600;margin-bottom:8px">Inițiala dorită *</label>
    <select id="mickeyLetter" required style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      <option value="">Alege inițiala</option>
      ${ORNAMENT_LETTERS.map(letter => `<option value="${letter}">${letter}</option>`).join('')}
    </select>
    <label for="mickeyName" style="display:block;font-weight:600;margin:16px 0 8px">Numele dorit *</label>
    <input id="mickeyName" type="text" required maxlength="40" autocomplete="off" placeholder="Ex.: Vladimir" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    <small>Scrie numele exact cum dorești să apară. Pentru alt nume sau altă inițială, adaugă separat în coș.</small>
  </form>` : ""}
  ${familyModels.length > 0 ? `
  <form id="gnomeFamilyOptions" data-variants="${esc(JSON.stringify(expandGnomeFamilyVariants(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <label for="gnomeCount" style="display:block;font-weight:600;margin-bottom:8px">Modelul dorit *</label>
    <select id="gnomeCount" required style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
      ${familyModels.map(model => `<option value="${model.key || model.count}">${model.label}</option>`).join("")}
    </select>
    <p id="gnomeDimensions" role="status" aria-live="polite">Dimensiuni model ales: ${familyModels[0].dimensions}</p>
    ${![SLED_FAMILY_ID, MUG_FAMILY_ID].includes(prod.id) ? `
    <label for="gnomeInscription" style="display:block;font-weight:600;margin:14px 0 8px">Textul complet de pe plăcuță *</label>
    <input id="gnomeInscription" type="text" required maxlength="70" placeholder="Ex. Familia Tudose sau Frații Avram" autocomplete="off" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    ` : ""}
    ${[1, 2, 3, 4].map(index => `
    <div data-gnome-group ${index > familyModels[0].count ? "hidden" : ""} style="margin-top:12px">
      <label for="gnomeName${index}" style="display:block;font-weight:600;margin-bottom:8px">Prenumele ${index}${prod.id === MUG_FAMILY_ID && index === 4 ? ", personajul din față" : ", de la stânga"} *</label>
      <input id="gnomeName${index}" data-gnome-name type="text" maxlength="40" ${index <= familyModels[0].count ? "required" : "disabled"} autocomplete="off" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    </div>`).join("")}
    ${prod.id === FRAME_FAMILY_ID ? `
    <label for="familyFrameYear" style="display:block;font-weight:600;margin:14px 0 8px">Anul *</label>
    <input id="familyFrameYear" type="number" inputmode="numeric" min="1900" max="9999" step="1" required value="2026" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    ` : ""}
    <p>Personalizarea este inclusă. Scrie prenumele în ordinea în care dorești să apară, de la stânga la dreapta.${prod.id === MUG_FAMILY_ID ? " La modelul cu 4 omuleți: primele trei prenume sunt pentru personajele din spate, de la stânga la dreapta, iar al patrulea pentru personajul din față." : ""} Pentru alte nume sau alt model, adaugă separat în coș.</p>
  </form>` : ""}
  ${prod.id === FAMILY_STOCKING_ID ? `
  <form id="familyStockingOptions" data-variants="${esc(JSON.stringify(expandFamilyStockingVariants(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <p><strong>35 lei pentru 1–5 inimioare · A șasea inimioară: +2 lei.</strong></p>
    <label for="stockingHearts">Număr de inimioare</label>
    <select id="stockingHearts" style="display:block;width:100%;padding:12px;margin:8px 0 16px">
      <option value="1">1 inimioară — 35 lei</option>
      <option value="2">2 inimioare — 35 lei</option>
      <option value="3">3 inimioare — 35 lei</option>
      <option value="4">4 inimioare — 35 lei</option>
      <option value="5" selected>5 inimioare — 35 lei</option>
      <option value="6">6 inimioare — 37 lei</option>
    </select>
    <label for="stockingFamily">Textul pentru partea de sus *</label>
    <input id="stockingFamily" required maxlength="60" type="text" placeholder="Ex.: Familia Ioniță" style="box-sizing:border-box;display:block;width:100%;padding:12px;margin:8px 0 16px">
    ${Array.from({length:6}, (_,i) => `<div id="stockingHeart${i+1}Group"${i===5?' hidden':''} style="margin:12px 0">
      <label for="stockingHeart${i+1}">Numele pentru inimioara ${i+1} *</label>
      <input id="stockingHeart${i+1}" type="text" maxlength="30" ${i===5?'disabled':'required'} style="box-sizing:border-box;display:block;width:100%;padding:12px;margin-top:8px">
    </div>`).join('')}
    <small>Scrie numele exact cum dorești să fie gravate. Fotografia prezintă varianta cu 6 inimioare, la 37 lei. Pentru altă familie, adaugă separat în coș.</small>
  </form>` : ""}
  ${prod.id === WOODEN_TREE_ID ? `
  <form id="woodenTreeOptions" data-variants="${esc(JSON.stringify(expandWoodenTreePacks(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <p><strong>Realizat din lemn · Decupat laser · Vopsit în verde</strong></p>
    <label for="woodenTreePack" style="display:block;font-weight:600;margin-bottom:8px">Alege cantitatea</label>
    <select id="woodenTreePack" style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      ${expandWoodenTreePacks(prod).map(variant => `<option value="${variant.pack_count}">${variant.pack_count} ${variant.pack_count === 1 ? 'brăduț' : 'brăduți'} — ${variant.price} lei total</option>`).join('')}
    </select>
    <small>Primești numărul de brăduți ales. Prețul afișat este totalul pentru selecția ta.</small>
  </form>` : ""}
  ${prod.id === WOODEN_ORNAMENT_ID ? `
  <form id="woodenOrnamentOptions" data-variants="${esc(JSON.stringify(expandWoodenOrnamentVariants(prod)))}" style="display:block;text-align:left;margin:20px 0">
    <p><strong>Personalizat cu inițiala dorită — inclusă în preț.</strong><br>Text suplimentar jos: +2 lei/bucată.</p><p>Model dublu din lemn · aproximativ 11,66 × 10 cm (lățime × înălțime).<br>Panglică de satin inclusă.</p>
    <label for="ornamentLetter" style="display:block;font-weight:600;margin-bottom:8px">Alege litera *</label>
    <select id="ornamentLetter" required style="width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px;background:#fff">
      <option value="">Alege litera</option>
      ${ORNAMENT_LETTERS.map(letter => `<option value="${letter}">${letter}</option>`).join('')}
    </select>
    <label style="display:flex;gap:10px;align-items:center;margin-top:16px;cursor:pointer">
      <input type="checkbox" id="ornamentPersonalize" style="appearance:auto;-webkit-appearance:checkbox;width:18px;min-width:18px;height:18px;flex:0 0 18px;margin:0;padding:0;accent-color:#a23366"> Scris personalizat jos (+2 lei / buc.)
    </label>
    <div id="ornamentTextGroup" hidden style="margin-top:14px">
      <label for="ornamentText" style="display:block;font-weight:600;margin-bottom:8px">Textul dorit în partea de jos *</label>
      <input id="ornamentText" type="text" maxlength="40" disabled autocomplete="off" placeholder="Ex.: Eva" style="box-sizing:border-box;width:100%;padding:12px;border:1px solid #cdbdc2;border-radius:8px">
    </div>
    <small>Litera este inclusă în prețul de 25 lei. Cu scris jos: 27 lei/buc. Pentru altă literă sau alt text, adaugă separat în coș. Imaginea prezintă un exemplu cu scris jos.</small>
  </form>` : ""}
${prod.id === WOODEN_TREE_ID ? '<input type="hidden" id="productQuantity" value="1" min="1">' : `<div class="product-quantity">
  <span class="product-quantity-label">Cantitate</span>

  <div class="quantity-picker">
    <button
      type="button"
      class="quantity-btn quantity-minus"
      aria-label="Scade cantitatea"
    >−</button>

    <input
      type="number"
      id="productQuantity"
      class="quantity-input"
      value="${prod.min_quantity || 1}"
      min="${prod.min_quantity || 1}"
      ${blankHearts.isBlankHeart(prod.id) ? 'max="10000"' : ''}
      step="1"
      inputmode="numeric"
      aria-label="Cantitate produs"
    >

    <button
      type="button"
      class="quantity-btn quantity-plus"
      aria-label="Crește cantitatea"
    >+</button>
  </div>
</div>
        `}

        <div class="actions product-purchase-actions" style="display: flex; gap: 12px; flex-wrap: wrap; margin-top: 20px;">
          <a class="btn" href="/index.html#produse" id="backBtn" style="border: 1px solid #ccc; padding: 10px 20px; text-decoration: none; border-radius: 4px; color: #333; font-family: 'Poppins', sans-serif;">← Înapoi</a>
          
          <button 
            class="btn btn-primary add-to-cart" 
            type="button"
            ${isCakeBoxSet || ornamentEngraving || ["umeras-bebe-norisor-personalizat", "umeras-bebe-ghinda-personalizat", "umeras-bebe-fluture-personalizat", "glob-lemn-familie-turta-dulce", "glob-lemn-coronita-funda-nume", "glob-lemn-bradut-nume", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-bebe", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua", "glob-lemn-dinozaur-nume", "glob-lemn-om-zapada-nume", "glob-lemn-unicorn-nume", "glob-lemn-sanie-reni-nume", "glob-lemn-iepuras-morcov-nume", "glob-lemn-caciula-ajurat-nume", "glob-lemn-fetita-fursecuri-nume", "glob-lemn-clopotei-fulgi-nume", "glob-lemn-pisica-cadou-nume", "glob-lemn-om-zapada-fulgi-nume", "glob-lemn-familie-un-copil-nume", "glob-lemn-fluture-floare-nume", "glob-lemn-familie-funda-inima-nume", "glob-lemn-familie-fetita-nume", "glob-lemn-fundita-nume", "glob-lemn-nume-color-mos-ren", "glob-lemn-nume-vertical-turta-dulce", "glob-lemn-ren-felinar-cadouri-nume"].includes(prod.id) ? 'data-options-form="familyOrnamentOptions"' : ''}
            ${prod.id === "glob-lemn-mickey-initiala-nume" ? 'data-options-form="mickeyOrnamentOptions"' : ''}
            ${prod.id === FAMILY_STOCKING_ID ? 'data-options-form="familyStockingOptions"' : ''}
            ${familyModels.length > 0 ? 'data-options-form="gnomeFamilyOptions"' : ''}
            ${prod.id === WOODEN_TREE_ID ? 'data-options-form="woodenTreeOptions"' : ''}
            ${prod.id === WOODEN_ORNAMENT_ID ? 'data-options-form="woodenOrnamentOptions" disabled' : ''}
            ${prod.id === "sticker-nume-personalizat-20cm" ? 'data-options-form="stickerNameOptions"' : ''}
            ${prod.photo_required ? 'data-options-form="photoOrnamentOptions" disabled' : ''}
            ${hasSelectableScent(prod) ? 'data-options-form="freshenerOptions"' : ''}
            ${prod.id === WAX_TREE_ID ? 'data-options-form="waxTreeColors"' : ''}
            ${topperPersonalization.isPersonalizedTopper(prod) ? 'data-options-form="topperPersonalization"' : ''}
            ${prod.id === MINI_FLORAL_ID ? 'data-options-form="miniFloralColors"' : ''}
            ${prod.id === FLORAL_POT_ID ? 'data-options-form="floralPotModels"' : ''}
            ${prod.id === DAISY_ID ? 'data-options-form="daisyColors"' : ''}
            ${prod.id === BUTTERFLY_ID ? 'data-options-form="butterflyColors"' : ''}
            ${blankHearts.isBlankHeart(prod.id) ? 'data-options-form="blankHeartOptions" disabled' : ''}
            ${prod.id === partySets.ID ? 'data-options-form="partySetOptions" disabled' : ''}
            ${prod.id === businessCards.ID ? 'data-options-form="businessCardOptions" disabled' : ''}
            ${prod.id === BOW_MARTISOR_ID ? 'data-options-form="bowMartisorOptions" disabled' : ''}
            ${heartModel ? 'data-options-form="heartMartisorOptions"' : ''}
            data-id="${esc(prod.id)}"
            data-title="${esc(prod.title)}"
            data-price="${priceStr}"
            data-image="${esc(firstImg)}"
            data-url="${esc(url)}"
            data-min-quantity="${prod.min_quantity || 1}"
            ${NICOLAE_IDS.includes(prod.id) ? 'data-options-form="nicolaeOptions"' : ''}
            ${prod.id === "cutiuta-dulciuri-om-zapada" ? 'data-options-form="candyBoxOptions"' : ''}
            style="background: #111; color: #fff; border: none; padding: 12px 25px; cursor: pointer; font-weight: 600; border-radius: 4px; transition: background 0.2s; font-family: 'Poppins', sans-serif;"
          >
            Adaugă în coș
          </button>

          <a class="btn" href="${waLink}" target="_blank" rel="noopener" style="border: 1px solid #25D366; background: #fff; padding: 10px 20px; text-decoration: none; border-radius: 4px; color: #25D366; font-weight: 500; font-family: 'Poppins', sans-serif; display: inline-flex; align-items: center;">
            Întreabă pe WhatsApp
          </a>
        </div>
      </div>
    </section>
    <div class="product-description">
      ${descHtml}

        ${["martisor-fluturas-celofan-001", "martisor-bujorel-celofan-001"].includes(prod.id) ? `
        <section class="wax-melt-use" aria-labelledby="waxMeltUseTitle" style="margin-top:24px;text-align:left">
          <h2 id="waxMeltUseTitle">Cum se folosește wax melt-ul parfumat</h2>
          <p>Îndepărtează complet celofanul, cartonașul, șnurul și orice alte accesorii înainte de utilizare. Pune o cantitate potrivită de ceară în vasul curat și uscat al unui aromatizator destinat wax melt-urilor, fără să depășești capacitatea indicată de producător. Dacă este necesar, porționează produsul. Folosește aparatul conform instrucțiunilor sale. Căldura topește ceara și eliberează parfumul. Lasă ceara și vasul să se răcească înainte de curățare.</p>
        </section>
        <section class="wax-melt-warnings" aria-labelledby="waxMeltWarningsTitle" style="margin-top:20px;padding:18px;border:1px solid #d5bd85;border-radius:12px;background:#fff9ed;text-align:left">
          <h2 id="waxMeltWarningsTitle">Avertizări și utilizare în siguranță</h2>
          <ul>
            <li><strong>PRODUS NECOMESTIBIL. Nu este jucărie.</strong> Nu ingera și păstrează departe de copii și animale.</li>
            <li>Este wax melt, nu lumânare. Nu aprinde direct produsul și nu îl pune în contact cu flacăra.</li>
            <li>Folosește numai într-un aromatizator compatibil cu wax melts. Nu încălzi pe aragaz sau în alte aparate neadecvate.</li>
            <li>Nu adăuga apă. Nu supraîncărca vasul și respectă instrucțiunile aromatizatorului.</li>
            <li>Nu lăsa aromatizatorul în funcțiune nesupravegheat. Așază-l pe o suprafață stabilă, rezistentă la căldură, departe de materiale inflamabile.</li>
            <li>Ceara topită și vasul pot provoca arsuri. Nu atinge și nu muta aparatul cât timp sunt fierbinți.</li>
            <li>Utilizează într-un spațiu bine aerisit. Oprește utilizarea dacă parfumul provoacă disconfort.</li>
            <li>Păstrează produsul la loc uscat și răcoros, ferit de soare și surse de căldură.</li>
          </ul>
        </section>` : ""}

    </div>
  </main>

  <footer><div class="container footer-inner">
    <small>© <span id="year"></span> Boundless Collection</small>
    <small>Realizat cu pasiune ✨</small>
  </div></footer>

  ${blankHearts.isBlankHeart(prod.id) ? '<script src="/blank-heart-variants.js?v=msg5" defer></script>' : ''}
  <script src="/cart.js?v=bulk1" defer></script>
  ${heartModel ? '<script src="/heart-martisor-options.js" defer></script>' : ''}
  ${prod.id === BOW_MARTISOR_ID ? '<script src="/bow-martisor-options.js" defer></script>' : ''}
  ${prod.id === businessCards.ID ? '<script src="/business-card-personalization.js" defer></script><script src="/business-card-upload.js" defer></script>' : ''}
  ${blankHearts.isBlankHeart(prod.id) ? '<script src="/blank-heart-options.js?v=msg2" defer></script>' : ''}
  ${prod.id === partySets.ID ? '<script src="/party-set-variants.js" defer></script><script src="/party-set-options.js" defer></script>' : ''}
  ${prod.id === WAX_TREE_ID ? '<script src="/wax-tree-color-options.js" defer></script>' : ''}
  ${prod.id === WAX_GIFT_BOX_ID ? '<script src="/wax-gift-box-options.js" defer></script>' : ''}
  ${topperPersonalization.isPersonalizedTopper(prod) ? '<script src="/topper-personalization.js" defer></script><script src="/topper-personalization-options.js" defer></script>' : ''}
  ${prod.id === MINI_FLORAL_ID ? '<script src="/mini-floral-options.js" defer></script>' : ''}
  ${prod.id === FLORAL_POT_ID ? '<script src="/floral-pot-options.js" defer></script>' : ''}
  ${prod.id === DAISY_ID ? '<script src="/daisy-color-options.js" defer></script>' : ''}
  ${prod.id === BUTTERFLY_ID ? '<script src="/butterfly-color-options.js" defer></script>' : ''}
  ${prod.id === FAMILY_STOCKING_ID ? '<script src="/family-stocking-options.js" defer></script>' : ''}
  ${familyModels.length > 0 ? '<script src="/gnome-family-options.js" defer></script>' : ''}
  ${prod.id === "glob-lemn-mickey-initiala-nume" ? '<script src="/mickey-ornament-options.js" defer></script>' : ''}
  ${prod.photo_required ? '<script src="/photo-ornament-upload.js" defer></script>' : ''}
  ${isCakeBoxSet || ornamentEngraving || ["umeras-bebe-norisor-personalizat", "umeras-bebe-ghinda-personalizat", "umeras-bebe-fluture-personalizat", "glob-lemn-familie-turta-dulce", "glob-lemn-coronita-funda-nume", "glob-lemn-bradut-nume", "glob-lemn-casuta-iarna-familie", "glob-lemn-primul-craciun-bebe", "glob-lemn-primul-craciun-casatoriti", "glob-lemn-primul-craciun-casa-noua", "glob-lemn-dinozaur-nume", "glob-lemn-om-zapada-nume", "glob-lemn-unicorn-nume", "glob-lemn-sanie-reni-nume", "glob-lemn-iepuras-morcov-nume", "glob-lemn-caciula-ajurat-nume", "glob-lemn-fetita-fursecuri-nume", "glob-lemn-clopotei-fulgi-nume", "glob-lemn-pisica-cadou-nume", "glob-lemn-om-zapada-fulgi-nume", "glob-lemn-familie-un-copil-nume", "glob-lemn-fluture-floare-nume", "glob-lemn-familie-funda-inima-nume", "glob-lemn-familie-fetita-nume", "glob-lemn-fundita-nume", "glob-lemn-nume-color-mos-ren", "glob-lemn-nume-vertical-turta-dulce", "glob-lemn-ren-felinar-cadouri-nume"].includes(prod.id) ? '<script src="/family-ornament-options.js" defer></script>' : ''}
  ${prod.id === WOODEN_TREE_ID ? '<script src="/wooden-tree-options.js" defer></script>' : ''}
  ${prod.id === WOODEN_ORNAMENT_ID ? '<script src="/wooden-ornament-options.js" defer></script>' : ''}
  ${NICOLAE_IDS.includes(prod.id) ? '<script src="/nicolae-options.js" defer></script>' : ''}
  ${prod.id === "cutiuta-dulciuri-om-zapada" ? '<script src="/candy-box-options.js" defer></script>' : ''}
<script>
    document.getElementById('envelopePaperWeight')?.addEventListener('change', function () {
      window.location.assign(this.value);
    });
    document.getElementById('year').textContent = new Date().getFullYear();


    // === SELECTOR CANTITATE PRODUS ===
    (function () {
      const input = document.getElementById('productQuantity');
      const minus = document.querySelector('.quantity-minus');
      const plus = document.querySelector('.quantity-plus');

      if (!input) return;

      const min = Math.max(1, Number(input.min) || 1);

      function normalizeQuantity() {
        let value = parseInt(input.value, 10);

        if (!Number.isFinite(value) || value < min) {
          value = min;
        }

        if(input.max) value=Math.min(Number(input.max),value);
        input.value = value;
        return value;
      }

      minus?.addEventListener('click', () => {
        const current = normalizeQuantity();
        input.value = Math.max(min, current - 1);
      });

      plus?.addEventListener('click', () => {
        const current = normalizeQuantity();
        input.value = input.max ? Math.min(Number(input.max),current+1) : current+1;
      });

      input.addEventListener('change', normalizeQuantity);
      input.addEventListener('blur', normalizeQuantity);
    })();


    (function(){
      var ref=(document.referrer||"").toLowerCase(), back="/index.html#produse";
      if(ref.includes("/marturii-nunta")) back="/marturii-nunta.html";
      else if(ref.includes("/marturii-botez")) back="/marturii-botez.html";
      else if(ref.includes("/marturii")) back="/marturii.html";
      else if(ref.includes("/invitatii-nunta")) back="/invitatii-nunta.html";
      else if(ref.includes("/invitatii-botez")) back="/invitatii-botez.html";
      else if(ref.includes("/invitatii")) back="/invitatii.html";
      else if(ref.includes("/invitatii-digitale-nunta")) back="/invitatii-digitale-nunta.html";
      else if(ref.includes("/invitatii-digitale-botez")) back="/invitatii-digitale-botez.html";
      else if(ref.includes("/invitatii-digitale")) back="/invitatii-digitale.html";   
      else if(ref.includes("/plicuri-nunta")) back="/plicuri-nunta.html";
      else if(ref.includes("/plicuri-botez")) back="/plicuri-botez.html";
      else if(ref.includes("/plicuri")) back="/plicuri.html";
      else if(ref.includes("/tricouri-personalizate")) back="/tricouri-personalizate.html";
      else if(ref.includes("/tricouri-femei")) back="/tricouri-femei.html";
      else if(ref.includes("/tricouri-barbati")) back="/tricouri-barbati.html";
      else if(ref.includes("/body-bebelusi")) back="/body-bebelusi.html";
      else if(ref.includes("/tricouri-copii-adolescenti")) back="/tricouri-copii-adolescenti.html";
      else if(ref.includes("/tricouri-aniversare")) back="/tricouri-aniversare.html";
      else if(ref.includes("/tricouri-scolare-profesori")) back="/tricouri-scolare-profesori.html";
      else if(ref.includes("/tricouri-scolare-elevi")) back="/tricouri-scolare-elevi.html";
      else if(ref.includes("/tricouri-scolare")) back="/tricouri-scolare.html";
      else if(ref.includes("/cutie-de-dar")) back="/cutie-de-dar.html";
      else if(ref.includes("/meniuri")) back="/meniuri.html";
      else if(ref.includes("/place-carduri")) back="/place-carduri.html";
      else if(ref.includes("/evantaie")) back="/evantaie.html";
      else if(ref.includes("/semne-de-carte")) back="/semne-de-carte.html";
      else if(ref.includes("/numere-masa")) back="/numere-masa.html";
      else if(ref.includes("/aranjamente-florale")) back="/aranjamente-florale.html";
      else if(ref.includes("/seturi")) back="/seturi.html";
      else if(ref.includes("/rechizite-scolare-personalizate")) back="/rechizite-scolare-personalizate.html";
      else if(ref.includes("/articole-petreceri-copii")) back="/articole-petreceri-copii.html";
      else if(ref.includes("/stickere-oglinda")) back="/stickere-oglinda.html";
      else if(ref.includes("/odorizante-dulap")) back="/odorizante-dulap.html";
      else if(ref.includes("/panouri-intampinare-sevalete")) back="/panouri-intampinare-sevalete.html";
      else if(ref.includes("/toppere-tort")) back="/toppere-tort.html";
      else if(ref.includes("/accesorii-pregatiri-nunta")) back="/accesorii-pregatiri-nunta.html";
      else if(ref.includes("/wax-melts")) back="/wax-melts.html";
      else if(ref.includes("/lumanari-decorative")) back="/lumanari-decorative.html";
      else if(ref.includes("/craciun")) back="/craciun.html";
      else if(ref.includes("/blankuri-din-lemn")) back="/blankuri-din-lemn";
      else if(ref.includes("/cadouri-din-lemn")) back="/cadouri-din-lemn.html";
      else if(ref.includes("/tablouri-personalizate")) back="/tablouri-personalizate.html";
      else if(ref.includes("/tablouri-luminoase")) back="/tablouri-luminoase.html";
      else if(ref.includes("/pahare-nunta-personalizate")) back="/pahare-nunta-personalizate.html";
      var b=document.getElementById('backBtn'); if(b) b.href=back;
    })();
    (function () {
      const btnHamb  = document.querySelector('.nav-toggle');
      const mainMenu = document.querySelector('#mainmenu');
      const dd       = document.querySelector('.dropdown');
      const ddBtn    = document.getElementById('productsToggle') || dd?.querySelector('.dropbtn');

      if (!btnHamb || !mainMenu) return;

      function setDropdown(open) {
        if (!dd) return;
        dd.classList.toggle('open', !!open);
        if (ddBtn) ddBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }

      function closeAll() {
        document.body.classList.remove('menu-open');
        btnHamb.setAttribute('aria-expanded','false');
        setDropdown(false);
      }

      window.addEventListener('DOMContentLoaded', closeAll);
      window.addEventListener('pageshow', closeAll);

      btnHamb.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const open = document.body.classList.toggle('menu-open');
        btnHamb.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (!open) setDropdown(false);
      });
      if (dd && ddBtn) {
        ddBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const now = dd.classList.toggle('open');
          ddBtn.setAttribute('aria-expanded', now ? 'true' : 'false');
        });
        mainMenu.addEventListener('click', (e) => e.stopPropagation());
      }

      document.addEventListener('click', closeAll);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
    })();
    // === galerie produs (2+ imagini) ===
    (function(){
      const g = document.querySelector('[data-gallery]');
      if (!g) return;

      const track = g.querySelector('.gallery-track');
      const slides = Array.from(g.querySelectorAll('.g-slide'));
      if (slides.length <= 1) return;

      const prev = g.querySelector('.g-prev');
      const next = g.querySelector('.g-next');
      const dots = Array.from(g.querySelectorAll('.g-dots i'));
      const thumbs = Array.from(g.querySelectorAll('.g-thumb'));

      let idx = 0;

      function setIndex(i){
        const n = slides.length;
        idx = ((i % n) + n) % n;

        track?.setAttribute('data-index', String(idx));

        slides.forEach((img,k)=>{
          const on = k === idx;
          img.classList.toggle('is-active', on);
          img.style.display = on ? 'block' : 'none';
        });

        dots.forEach((d,k)=> d.style.opacity = (k===idx ? '1' : '.35'));
        thumbs.forEach((b,k)=> b.classList.toggle('is-active', k===idx));
        g.dispatchEvent(new CustomEvent('product-image-change', {detail:{index:idx}}));
      }

      prev?.addEventListener('click', (e)=>{ e.preventDefault(); setIndex(idx-1); });
      next?.addEventListener('click', (e)=>{ e.preventDefault(); setIndex(idx+1); });

      dots.forEach(d=>{
        d.addEventListener('click', (e)=>{
          e.preventDefault();
          setIndex(Number(d.dataset.dot || 0));
        });
      });
      thumbs.forEach(b=>{
        b.addEventListener('click', (e)=>{
          e.preventDefault();
          setIndex(Number(b.dataset.thumb || 0));
        });
      });
      setIndex(0);
    })();
    (function () {
      const select = document.getElementById('caricatureTheme');
      if (!select) return;
      const button = document.querySelector('.add-to-cart');
      const themeImages = {
        "Crăciun": "/images/caricaturi/caricatura-craciun-noua.png",
        "Valentine's Day": "/images/caricaturi/caricatura-valentines-day-noua.png",
        "Cuplu": "/images/caricaturi/caricatura-cuplu-noua.png",
        "Meserii": "/images/caricaturi/caricatura-meserii-noua.png",
        "Zi de naștere": "/images/caricaturi/caricatura-zi-de-nastere-noua.png"
      };
      function updateTheme() {
        button.dataset.theme = select.value;
        const image = themeImages[select.value];
        if (!image) return;
        button.dataset.image = image;
        const slides = Array.from(document.querySelectorAll('.g-slide'));
        const index = slides.findIndex(slide => slide.getAttribute('src') === image);
        const thumbs = document.querySelectorAll('.g-thumb');
        if (index >= 0) thumbs[index]?.click();
      }
      const requestedTheme = new URLSearchParams(location.search).get('tema');
      if (Object.prototype.hasOwnProperty.call(themeImages, requestedTheme)) {
        select.value = requestedTheme;
      }
      select.addEventListener('change', updateTheme);
      updateTheme();
    })();
  </script>
  ${jsGlobal}${jsGallery}${jsProduct}
</body>
</html>`;
}

// ---------------- CSV parser simplu ----------------
function parseCSV(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim().length);
  if (!lines.length) return [];
  const split = (line) => {
    const out = [];
    let cur = "", q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (q && line[i + 1] === '"') { cur += '"'; i++; }
        else q = !q;
      } else if (ch === "," && !q) { out.push(cur); cur = ""; }
      else cur += ch;
    }
    out.push(cur);
    return out.map(v => v.trim());
  };
  const header = split(lines[0]).map(h => h.trim());
  return lines.slice(1).map(line => {
    const cols = split(line); const row = {};
    header.forEach((h, i) => row[h] = (cols[i] || "").trim());
    return row;
  });
}

// === Export CSV compatibil Google Merchant: /public/feeds/products-merchant.csv
function csvEscape(s) {
  const v = String(s ?? "");
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}
function exportMerchantCSV(products) {
  const FEEDS_DIR = path.join(OUT, "feeds");
  ensureDir(FEEDS_DIR);

  const header = [
    "id","title","description","link","image_link",
    "price","availability","condition","brand","mpn",
    "google_product_category","product_type"
  ];
  const rows = [header];

  products.forEach(p => {
    const link = `${ORIGIN}/p/${p.slug}.html`;
    const imageAbs = toAbs((p.images && p.images[0]) ? p.images[0] : "/content/preview.jpg");
    const price = `${Number(p.price || 0).toFixed(2)} RON`;

    rows.push([
      p.id,
      p.title,
      p.desc || p.title,
      link,
      imageAbs,
      price,
      "in stock",
      "new",
      "Boundless Collection",
      p.mpn || p.id,
      p.google_product_category || "",
      p.product_type || p.category || ""
    ]);
  });

  const csv = rows.map(r => r.map(csvEscape).join(",")).join("\n");
  const outPath = path.join(FEEDS_DIR, "products-merchant.csv");
  fs.writeFileSync(outPath, csv, "utf8");
  console.log(`✔ Export feed: ${outPath}`);
}

// ---------------- main build ----------------
function main() {
  if (!fs.existsSync(CSV_FILE)) {
    console.error("❌ Lipsește content/products.csv");
    process.exit(1);
  }

  // curăț OUT
  if (fs.existsSync(OUT)) rimrafSync(OUT);
  ensureDir(OUT);

  // 1) CSV -> produse
  const rows = parseCSV(fs.readFileSync(CSV_FILE, "utf8"));
  // Modele ascunse temporar la cerere; descrierile și imaginile se păstrează.
  // Scoate ID-ul din această listă pentru a republica modelul.
  const hiddenProductIds = new Set([
    // Model retras: detaliile saniei și renilor sunt prea subțiri pentru producție.
    "glob-lemn-sanie-reni-nume",
    "glob-lemn-dinozaur-nume",
    "glob-lemn-om-zapada-nume",
    "glob-lemn-unicorn-nume",
    "glob-lemn-primul-craciun-casa-noua",
    "glob-lemn-primul-craciun-casatoriti",
    "glob-lemn-casuta-iarna-familie",
    "glob-lemn-primul-craciun-bebe",
    "glob-lemn-bradut-nume",
    "glob-lemn-coronita-funda-nume",
    "glob-lemn-familie-turta-dulce"
  ]);
  const products = rows.filter(r => !hiddenProductIds.has(r.id)).map((r) => {
    const id    = r.id || crypto.randomUUID();
    const title = r.title || "";
    // Acest model avea aceeași adresă ca bradul cu fundiță și clopoțel.
    // Pagina existentă rămâne acelui produs; varianta simplă primește o adresă proprie.
    const slug  = id === "umeras-bebe-norisor-personalizat" ? "umeras-bebe-norisor-personalizat" : id === "umeras-bebe-ghinda-personalizat" ? "umeras-bebe-ghinda-personalizat" : id === "umeras-bebe-fluture-personalizat" ? "umeras-bebe-fluture-personalizat" : id === 'lumanare-brad-straturi-craciun-001'
      ? 'lumanare-brad-craciun-straturi-ondulate'
      : heartMartisors.getModel(id) ? heartMartisors.getModel(id).slug
      : id === BOW_MARTISOR_ID ? "martisor-fetita-set-2-fundite-par-clamita"
      : id === businessCards.ID ? "carti-de-vizita-pliabile-personalizate-set-50"
      : blankHearts.isBlankHeart(id) ? blankHearts.slugFor(id)
      : id === partySets.ID ? "set-aniversar-personalizat-gabby-farfurii-pahare"
      : id === "martisor-fluturas-celofan-001"
        ? "martisor-fluturas-din-ceara-in-ambalaj-celofan-martisor"
        : id === "martisor-bujorel-celofan-001"
          ? "martisor-bujorel-din-ceara-in-ambalaj-celofan-martisor"
          : slugify(`${title}-${id.slice(0, 8)}`);

    const images = (r.images || "")
      .split("|").map(s => s.trim()).filter(Boolean)
      .map(toRootAbs);

    const tags = (r.tags || "")
      .split("|").map(s => s.trim()).filter(Boolean);

    const category = r.category || "";
    const product_type = (heartMartisors.getModel(id) ? heartMartisors.COLLECTIONS[heartMartisors.getModel(id).collection].tag : "") || r.product_type || (tags.includes("wax melts parfumate") ? "wax melts parfumate" : category) || "";
    const gpc = r.google_product_category || "";
    const material = r.material || "";

    const min_quantity = Math.max(
  1,
  parseInt(r.min_quantity || "1", 10) || 1
);

    return {
      id,
      title,
      price: Number(r.price || 0),
      category,
      product_type,
      desc: r.desc || "",
      images,
      tags,
      slug,
      google_product_category: gpc,
      material,
      ...(heartMaterials.isHeart(id) ? {heart_material_options:true,material:"Lemn natur / MDF alb"} : {}),
      min_quantity,
      ...(blankHearts.messagesFor(id).length ? { blank_messages: blankHearts.messagesFor(id) } : {}),
      ...topperPersonalization.settings({ id, title, desc: r.desc || "" }),
      ...(heartMartisors.getModel(id)?.custom ? {personalization_required:true,personalization_label:"Nume",personalization_max_length:40} : {}),
      ...(id === businessCards.ID ? {personalization_required:true,personalization_label:"Date pentru imprimare",personalization_max_length:1000} : {}),
      ...(id === partySets.ID ? {personalization_required:true,personalization_label:"Personalizare",personalization_max_length:320} : {}),
      ...(getFamilyModels(id).length > 0 ? { personalization_required: true, personalization_label: [SLED_FAMILY_ID, MUG_FAMILY_ID].includes(id) ? "Prenume" : id === FRAME_FAMILY_ID ? "Familie, prenume și an" : "Text plăcuță și prenume", personalization_max_length: 300 } : {}),
      ...(["set-5-cutiute-tort-bluey-personalizate", "set-5-cutiute-tort-patrula-catelusilor-personalizate"].includes(id) ? { personalization_required: true, personalization_label: "Nume și vârstă", personalization_max_length: 100 } : {}),
      ...(ORNAMENT_ENGRAVING.has(id) ? { personalization_required: true, personalization_label: "Date pentru gravură", personalization_max_length: 100 } : {}),
      ...(["umeras-bebe-fluture-personalizat", "umeras-bebe-ghinda-personalizat", "umeras-bebe-norisor-personalizat"].includes(id) ? { personalization_required: true, personalization_label: "Nume", personalization_max_length: 40 } : {}),
      ...(id === "glob-lemn-primul-craciun-bebe" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-dinozaur-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-om-zapada-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-nume-color-mos-ren" ? { personalization_required: true, personalization_label: "Nume și culoare" } : {}),
      ...(id === "glob-lemn-nume-vertical-turta-dulce" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-ren-felinar-cadouri-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-fundita-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-familie-fetita-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-familie-funda-inima-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-fluture-floare-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-familie-un-copil-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-om-zapada-fulgi-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-pisica-cadou-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-clopotei-fulgi-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-fetita-fursecuri-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-caciula-ajurat-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-iepuras-morcov-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-sanie-reni-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-unicorn-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-bradut-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-coronita-funda-nume" ? { personalization_required: true, personalization_label: "Nume" } : {}),
      ...(id === "glob-lemn-casuta-iarna-familie" ? { personalization_required: true, personalization_label: "Text familie" } : {}),
      ...(id === "glob-lemn-primul-craciun-casatoriti" ? { personalization_required: true, personalization_label: "Text familie" } : {}),
      ...(id === "glob-lemn-primul-craciun-casa-noua" ? { personalization_required: true, personalization_label: "Text familie" } : {}),
      ...(id === "glob-lemn-familie-turta-dulce" ? { personalization_required: true, personalization_label: "Text familie" } : {}),
      ...(["glob-lemn-fotografie-gravata", "glob-lemn-fotografie-animalut", "glob-lemn-fotografie-melodia-noastra"].includes(id) ? { photo_required: true } : {}),
      ...(id === "sticker-nume-personalizat-20cm" ? { personalization_required: true } : {}),
      mpn: r.mpn || ""
    };
  }).flatMap(expandEnvelopeVariants);

  // 2) scriu JSON sursă + copie publică
  ensureDir(path.dirname(JSON_OUT));
  fs.writeFileSync(JSON_OUT, JSON.stringify(products, null, 2), "utf8");
  copyFileSync(JSON_OUT, path.join(OUT, "content", "products.json"));

  // 3) copiere fișiere statice (din rădăcină => OUT)
// 3) copiere fișiere statice (din rădăcină => OUT)
// Pentru HTML injectăm automat meniul central de Produse.
for (const entry of fs.readdirSync(ROOT)) {
  if (["node_modules", "public", ".git", ".vercel"].includes(entry)) continue;

  const s = path.join(ROOT, entry);
  const d = path.join(OUT, entry);
  const st = fs.lstatSync(s);

  if (
    st.isFile() &&
    /\.(html|css|js|txt|ico|png|svg|webmanifest|json|xml)$/i.test(entry)
  ) {

    // HTML -> procesăm meniul înainte să-l punem în /public
    if (/\.html$/i.test(entry)) {
      const html = fs.readFileSync(s, "utf8");

      let processedHtml = injectProductsMenu(
  html,
  entry
);

//processedHtml = injectWeddingAccessoriesNav(
 // processedHtml,
  //entry
//);

processedHtml = injectGoogleTag(
  processedHtml,
  entry
);
processedHtml = injectProductSubtotal(processedHtml);
processedHtml = categoryPages.enhance(processedHtml, entry, products);
processedHtml = versionCatalogAssets(refineNavigation(injectLiveChat(processedHtml)));

      ensureDir(path.dirname(d));
      fs.writeFileSync(d, processedHtml, "utf8");
    }

    // Restul fișierelor -> copiere normală
    else {
      copyFileSync(s, d);
    }
  }
}

  // 4) directoare media/content
  copyDirSync(path.join(ROOT, "images"),  path.join(OUT, "images"));
  copyDirSync(path.join(ROOT, "content"), path.join(OUT, "content"));
  copyDirSync(path.join(ROOT, "data"), path.join(OUT, "data"));

  // 5) pagini de produs /public/p/*.html
  const PAGES_DIR = path.join(OUT, "p");
  ensureDir(PAGES_DIR);
  products.forEach((p) => {
    fs.writeFileSync(path.join(PAGES_DIR, `${p.slug}.html`), versionCatalogAssets(refineNavigation(injectLiveChat(injectProductSubtotal(pageTemplate(p))))), "utf8");
  });

  // 6) sitemap simplu
  // ============================================================
// 6) SITEMAP SEO
// Homepage + pagini statice importante + pagini de produs
// ============================================================

const staticPagesForSitemap = [
  "/cutii-cerere-nasi.html",
  "/",

  // Papetarie
  "/carti-de-vizita-personalizate.html",
  "/invitatii.html",
  "/invitatii-nunta.html",
  "/invitatii-botez.html",
  "/invitatii-digitale.html",
  "/invitatii-digitale-nunta.html",
  "/invitatii-digitale-botez.html",
  "/plicuri.html",
  "/plicuri-nunta.html",
  "/plicuri-botez.html",
  "/cutie-de-dar.html",
  "/meniuri.html",
  "/place-carduri.html",
  "/evantaie.html",
  "/semne-de-carte.html",
  "/numere-masa.html",
  "/seturi.html",
  "/rechizite-scolare-personalizate.html",

  // Marturii
  "/marturii.html",
  "/marturii-nunta.html",
  "/marturii-botez.html",

  // Tricouri
  "/tricouri-personalizate.html",
  "/tricouri-femei.html",
  "/tricouri-barbati.html",
  "/body-bebelusi.html",
  "/tricouri-copii-adolescenti.html",
  "/tricouri-aniversare.html",
  "/tricouri-scolare.html",
  "/tricouri-scolare-profesori.html",
  "/tricouri-scolare-elevi.html",

  // Decor & accesorii
  "/blankuri-din-lemn",
  "/aranjamente-florale.html",
  "/stickere-oglinda.html",
  "/stickere-auto.html",
  "/stickere-nume.html",
  "/odorizante-dulap.html",
  "/panouri-intampinare-sevalete.html",
  "/toppere-tort.html",
  "/accesorii-pregatiri-nunta.html",
  "/pahare-nunta-personalizate.html",

  // Cadouri
  "/cadouri-din-lemn.html",
  "/caricaturi-personalizate.html",
  "/caricatura-craciun.html",
  "/caricatura-valentines-day.html",
  "/caricatura-cuplu.html",
  "/lumanari-decorative.html",
  "/wax-melts.html",
  "/articole-petreceri-copii.html",
  "/placute-lunare-bebelusi",
  "/tablouri-personalizate.html",
  "/tablouri-luminoase.html",
  "/tablouri-parfumate.html",

  // Colectii
  "/craciun.html",
  "/globuri-din-lemn.html",
  "/paste.html",
  "/martisoare-din-lemn.html",
  "/inimi-de-primavara.html",
  "/inimi-cu-poveste.html",
  "/martisoare-pentru-copii.html",
  "/simboluri-de-primavara.html",
  "/martisor.html"
];

// Verificam ca pagina statica exista efectiv in /public
const existingStaticPages = staticPagesForSitemap.filter((url) => {
  if (url === "/") return true;

  const filename = url.replace(/^\//, "") + (["/placute-lunare-bebelusi", "/blankuri-din-lemn"].includes(url) ? ".html" : "");
  const fullPath = path.join(OUT, filename);

  return fs.existsSync(fullPath);
});

// Paginile produselor sunt adaugate automat din products.csv
const productPagesForSitemap = products.map(
  (p) => `/p/${p.slug}.html`
);

// Combinam paginile statice + produsele si eliminam duplicatele
const sitemapPages = [
  ...new Set([
    ...existingStaticPages,
    ...productPagesForSitemap
  ])
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages
  .map(
    (url) => `  <url>
    <loc>${ORIGIN}${url}</loc>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  sitemap,
  "utf8"
);

console.log(
  `✔ sitemap.xml generat cu ${sitemapPages.length} URL-uri`
);

  // 7) feed Merchant
  console.log("DEBUG: export Merchant – produse:", products.length);
  exportMerchantCSV(products);

  console.log(`\n✔ ${products.length} produs(e) -> JSON + pagini + sitemap + feed Merchant`);
  console.log(`✔ ORIGIN: ${ORIGIN}`);
  console.log(`✔ Output: ${OUT}\n`);
}

main();

