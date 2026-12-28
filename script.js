// script.js – catalog + navigație (stabil, cu suport pagini categorie)
(function () {
  'use strict';

  // ===== Helpers =====
  const $  = (s, d = document) => d.querySelector(s);
  const $$ = (s, d = document) => Array.from(d.querySelectorAll(s));

  if (!window.$) window.$ = $;
  if (!window.$$) window.$$ = $$;

  const grid        = $('#grid') || null;
  const q           = $('#q') || null;
  const loadMoreBtn = $('#loadMore') || null;

  const PAGE_SIZE = 4;
  let visibleCount = PAGE_SIZE;

  function resetPagination() {
    visibleCount = PAGE_SIZE;
  }

  const filterBtns = $$('.filter .pill, .sticker-filter');
let PRODUCTS = [];
let activeFilter = 'toate';
let categoryExperience = null;

// Filtre speciale pagina Marturii
let activeMarturiiEvent = 'toate';
let activeMarturiiType = 'toate';

  // ===== Normalizări robuste (spații/liniuțe/diacritice) =====
  const key = (s) => (s || '')
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');

  const norm = key;
  const slug = (s) => key(s).replace(/\s+/g, '-').slice(0, 80);

  // ===== Filtru setat de pagină =====
  const PAGE_FILTER = (typeof window.PAGE_CATEGORY === 'string' && window.PAGE_CATEGORY.trim())
    ? key(window.PAGE_CATEGORY)
    : null;

  const PAGINATION_ENABLED = !PAGE_FILTER; // doar pe home

  if (PAGE_FILTER && grid) grid.classList.add('category');

  const money = (n) => {
    const v = Number(n);
    return Number.isFinite(v) ? `${v.toFixed(2)} RON` : '';
  };

  // ===== Grupuri categorii =====
const INVITATII_GROUP = [
  'invitatii',
  'invitatii nunta',
  'invitatii botez',
  'invitatii digitale',
  'invitatii digitale nunta',
  'invitatii digitale botez'
];
const MARTURII_GROUP = ['marturii', 'marturii nunta', 'marturii botez'];
const PLICURI_GROUP = ['plicuri', 'plicuri nunta', 'plicuri botez'];
const TRICOURI_GROUP = ['tricouri femei', 'tricouri barbati', 'body bebelusi', 'tricouri copii adolescenti', 'tricouri scolare', 'tricouri elevi', 'tricouri profesori', 'tricouri aniversare'];
const TRICOURI_SCOLARE_GROUP = ['tricouri scolare', 'tricouri elevi', 'tricouri profesori'];
const STICKER_FILTER_GROUPS = {
  nunta: [
    'nunta',
    'miri',
    'mireasa',
    'mire',
    'wedding',
    'save the date'
  ],

  botez: [
    'botez',
    'bebelus',
    'bebe',
    'baby',
    'crestinare'
  ],

  aniversare: [
    'aniversare',
    'majorat',
    '18 ani',
    '18th',
    'birthday',
    'zi de nastere'
  ],

  evenimente: [
    'eveniment',
    'petrecere',
    'welcome',
    'bun venit',
    'corporate',
    'logodna',
    'baby shower',
    'bridal shower'
  ],

  pahare: [
    'pahar',
    'pahare',
    'cupe',
    'cupa',
    'flute'
  ],

  absolvire: [
  'absolvire',
  'promotia',
  'promotie',
  'scoala',
  'liceu',
  'facultate',
  'absolvent'
]
};

function matchesStickerSubfilter(p, filter) {
  if (!filter || filter === 'toate')
    
    
    
    return true;

  const title = key(p.title || '');
  const tags = Array.isArray(p.tagsKey) ? p.tagsKey : [];

  // PAHARE
  if (filter === 'pahare') {
    return (
      title.includes('pahar') ||
      title.includes('pahare') ||
      tags.some(t =>
        t.includes('pahar') ||
        t.includes('pahare')
      )
    );
  }

  // ABSOLVIRE / PROMOTIE / SCOALA
  if (filter === 'absolvire') {
    const words = [
      'absolvire',
      'absolvent',
      'absolventi',
      'promotia',
      'promotie',
      'scoala',
      'liceu',
      'facultate',
      'clasa a 8',
      'clasa a 12'
    ];

    return words.some(word => {
      const w = key(word);
      return (
        title.includes(w) ||
        tags.some(t => t.includes(w))
      );
    });
  }

  // OGLINDA MIRESEI
  if (filter === 'oglinda miresei') {
    const words = [
      'oglinda miresei',
      'oglinda mireasa',
      'oglinda pentru mireasa',
      'mirror bride',
      'bride mirror'
    ];

    return words.some(word => {
      const w = key(word);
      return (
        title.includes(w) ||
        tags.some(t => t.includes(w))
      );
    });
  }

    // STICKERE PENTRU CUTII CERERE NASI
  if (filter === 'cerere nasi') {
    return (
      title.includes('cerere nasi') ||
      tags.includes('stickere cutie nasi')
    );
  }

  // NUNTA / BOTEZ / ANIVERSARE / EVENIMENTE
  const words = STICKER_FILTER_GROUPS[filter] || [];

  return words.some(word => {
    const w = key(word);
    return (
      title.includes(w) ||
      tags.some(t => t.includes(w))
    );
  });
}

// Tipurile colecției de iarnă; etichetele dedicate au prioritate.
function christmasProductType(p) {
  const tags = new Set((p.tagsKey || (p.tags || []).map(key)));
  const title = key(p.title || '');
  const hasTag = (...names) => names.some(name => tags.has(key(name)));

  if (hasTag('seturi colorat')) return 'seturi colorat';
  if (hasTag('accesorii masa craciun')) return 'accesorii masa craciun';
  if (hasTag('tavite mos craciun')) return 'tavite mos craciun';
  if (hasTag('decoratiuni usa', 'semn usa')) return 'decoratiuni usa';
  if (hasTag('globuri lemn', 'globuri din lemn') ||
      (/\bglob(?:uri)?\b/.test(title) && /\blemn\b/.test(title))) return 'globuri lemn';
  if (hasTag('cutiute dulciuri', 'cutii dulciuri', 'cutiute pentru dulciuri') ||
      (/\bcuti(?:i|e|ute|uta)\b/.test(title) && /\bdulciuri\b/.test(title))) return 'cutiute dulciuri';
  if (hasTag('seturi cadou', 'set cadou', 'odorizante', 'odorizant') ||
      /\bodorizante?\b/.test(title)) return 'seturi cadou';
  if (hasTag('wax melts', 'waxmelts') || /\bwax\s*melts\b/.test(title)) return 'wax melts';
  if (hasTag('lumanare', 'lumanari') || /\blumanar[ei]\b/.test(title)) return 'lumanari';
  return '';
}

function matchesChristmasFilter(p, filter) {
  if (!filter || filter === 'toate') return true;
  if (filter === 'mos nicolae') {
    return (p.tagsKey || (p.tags || []).map(key)).includes('mos nicolae') ||
      key(p.title || '').includes('mos nicolae');
  }
  return christmasProductType(p) === filter;
}

function updateChristmasFilters() {
  if (PAGE_FILTER !== 'craciun') return;
  const collection = PRODUCTS.filter(p => matchesCategoryGroup(p.categoryKey, PAGE_FILTER, p.tagsKey));
  $$('#christmas-filters [data-filter]').forEach(btn => {
    const filter = key(btn.dataset.filter);
    btn.hidden = filter !== 'toate' && !collection.some(p => matchesChristmasFilter(p, filter));
  });
}

function matchesMenuSubfilter(p, filter) {
  if (!filter || filter === 'toate') return true;

  const title = key(p.title || '');
  const tags = Array.isArray(p.tagsKey) ? p.tagsKey : [];

  if (filter === 'nunta') {
    const words = [
      'nunta',
      'miri',
      'mire',
      'mireasa',
      'wedding'
    ];

    return words.some(word => {
      const w = key(word);

      return (
        title.includes(w) ||
        tags.some(t => t.includes(w))
      );
    });
  }

  if (filter === 'botez') {
    const words = [
      'botez',
      'bebelus',
      'bebe',
      'baby',
      'crestinare'
    ];

    return words.some(word => {
      const w = key(word);

      return (
        title.includes(w) ||
        tags.some(t => t.includes(w))
      );
    });
  }

  if (filter === 'nuntez') {
  const words = [
    'nuntez',
    'nunta si botez',
    'nunta & botez',
    'nunta botez'
  ];

  return words.some(word => {
    const w = key(word);

    return (
      title.includes(w) ||
      tags.some(t => t.includes(w))
    );
  });
}

if (filter === 'majorat') {
  const words = [
    'majorat',
    '18 ani',
    '18th',
    'aniversare 18',
    'birthday 18'
  ];

  return words.some(word => {
    const w = key(word);

    return (
      title.includes(w) ||
      tags.some(t => t.includes(w))
    );
  });
}

if (filter === 'banchet') {
  const words = [
    'banchet',
    'absolvire',
    'curs festiv',
    'festivitate',
    'clasa a 8',
    'clasa a 12',
    'liceu',
    'facultate'
  ];

  return words.some(word => {
    const w = key(word);

    return (
      title.includes(w) ||
      tags.some(t => t.includes(w))
    );
  });
}

  return true;
}

function matchesMarturiiFilters(p) {
  const title = key(p.title || '');
  const tags = Array.isArray(p.tagsKey) ? p.tagsKey : [];

  const containsAny = (words) =>
    words.some(word => {
      const w = key(word);
      return title.includes(w) || tags.some(t => t.includes(w));
    });

  // EVENIMENT
  let hitEvent = true;

  if (activeMarturiiEvent === 'nunta') {
    hitEvent = containsAny([
      'nunta',
      'miri',
      'mire',
      'mireasa',
      'wedding'
    ]);
  }

  if (activeMarturiiEvent === 'botez') {
    hitEvent = containsAny([
      'botez',
      'bebelus',
      'bebe',
      'baby',
      'crestinare'
    ]);
  }

  if (activeMarturiiEvent === 'nuntez') {
    hitEvent = containsAny([
      'nuntez'
    ]);
  }

  // TIP MARTURIE
  let hitType = true;

  if (activeMarturiiType === 'ceara soia') {
    hitType = containsAny([
      'ceara de soia',
      'ceara soia',
      'lumanare',
      'lumanari'
    ]);
  }

  if (activeMarturiiType === 'iconita mir') {
  const hasIconita =
    title.includes('iconita') ||
    title.includes('iconite') ||
    tags.some(t =>
      t.includes('iconita') ||
      t.includes('iconite')
    );

  const hasMir =
    title.includes('sticluta mir') ||
    title.includes('mir roll on') ||
    title.includes('mir si iconita') ||
    tags.some(t =>
      t.includes('sticluta mir') ||
      t.includes('mir roll on') ||
      t.includes('mir si iconita')
    );

  hitType = hasIconita && hasMir;
}

  if (activeMarturiiType === 'miere') {
    hitType = containsAny([
      'miere',
      'borcan miere',
      'borcanas miere'
    ]);
  }

  if (activeMarturiiType === 'sare piper') {
    hitType = containsAny([
      'sare si piper',
      'sare piper'
    ]);
  }

  if (activeMarturiiType === 'magnet') {
    hitType = containsAny([
      'magnet',
      'magneti'
    ]);
  }

  if (activeMarturiiType === 'sticle') {
  hitType = containsAny([
    'sticlute nunta',
    'sticle nunta',
    'sticla personalizata',
    'marturii sticlute',
    'sticla marturie'
  ]);
}

if (activeMarturiiType === 'artificii') {
  hitType = containsAny([
    'artificii',
    'scanteietoare',
    'sparklers'
  ]);
}
  
  return hitEvent && hitType;
}

const matchesCategoryGroup = (productKey, filterKey, tagsKey = []) => {
    if (filterKey === 'stickere oglinda') {
    return (
      productKey === 'stickere oglinda' ||
      (
        productKey === 'stickere' &&
        tagsKey.includes('stickere cutie nasi')
      )
    );
  }
  if (!filterKey || filterKey === 'toate') return true;

  // Pagina / butonul "Invitatii" trebuie sa includa si nunta + botez
  if (filterKey === 'invitatii') {
    return (
      INVITATII_GROUP.includes(productKey) ||
      tagsKey.includes('invitatii') ||
      tagsKey.includes('invitatie nunta') ||
      tagsKey.includes('invitatii nunta') ||
      tagsKey.includes('invitatie botez') ||
      tagsKey.includes('invitatii botez')
    );
  }

  // Pagina / butonul "Marturii" trebuie sa includa si nunta + botez
  if (filterKey === 'marturii') {
    return (
      MARTURII_GROUP.includes(productKey) ||
      tagsKey.includes('marturii') ||
      tagsKey.includes('marturie nunta') ||
      tagsKey.includes('marturii nunta') ||
      tagsKey.includes('marturie botez') ||
      tagsKey.includes('marturii botez')
    );
  }

  // Pagina / butonul "Plicuri" trebuie sa includa si nunta + botez (REVOLVAREA PROBLEMEI)
  if (filterKey === 'plicuri') {
    return (
      PLICURI_GROUP.includes(productKey) ||
      tagsKey.includes('plicuri') ||
      tagsKey.includes('plicuri nunta') ||
      tagsKey.includes('plicuri botez')
    );
  }

  // Pagina "Toate textilele"
if (filterKey === 'tricouri' || filterKey === 'tricouri personalizate') {
  return (
    TRICOURI_GROUP.includes(productKey) ||
    tagsKey.some(t => TRICOURI_GROUP.includes(t))
  );
}

// Pagina "Colecția școlară"
if (filterKey === 'tricouri scolare') {
  return (
    TRICOURI_SCOLARE_GROUP.includes(productKey) ||
    tagsKey.some(t => TRICOURI_SCOLARE_GROUP.includes(t))
  );
}

  return productKey === filterKey || tagsKey.includes(filterKey);
};

  // ===== Card produs =====
  const escapeCard = (value) => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function productHref(p) {
    const base = '/p/'+encodeURIComponent(p.slug || slug(p.title));
    return p.blankMessage ? base+'?mesaj='+encodeURIComponent(p.blankMessage) : base+'.html';
  }
  function card(p) {
    const title = escapeCard(p.title);
    const imgs = Array.isArray(p.images) && p.images.length ? p.images : ['/images/preview.jpg'];
    const hasMany = imgs.length > 1;
    const href = escapeCard(productHref(p));
    const hasPrice = Number.isFinite(p.price) && p.price > 0;
    const colorChoice = ['martisor-trandafir-mini-aranjament-001', 'martisor-margareta-variat-001', 'martisor-fluturas-celofan-001', 'vedere-craciun-wax-melt-bradut'].includes(p.id);
    const action = p.heart_material_options ? 'Alege varianta' : p.id === 'martisor-floral-aranjament-vas-001' ? 'Alege modelul' : colorChoice ? 'Alege culoarea' : /personalizat/i.test(p.title) ? 'Personalizează' : 'Vezi produsul';
    const intro = String(p.desc || '').split('Caracteristici:')[0].trim();
    const slides = imgs.map((src,i) => `<img src="${escapeCard(src)}" alt="${title} – imagine ${i+1}" class="slide ${i===0?'is-active':''}" loading="lazy" decoding="async" width="600" height="600">`).join('');
    const dots = hasMany ? `<div class="slider-dots" aria-hidden="true">${imgs.map((_,i)=>`<i class="${i===0?'is-active':''}"></i>`).join('')}</div>` : '';
    const nav = hasMany ? `<div class="slider-nav"><button class="prev" type="button" aria-label="Imagine anterioară pentru ${title}">‹</button><button class="next" type="button" aria-label="Imagine următoare pentru ${title}">›</button></div>` : '';
    return `
    <article class="item catalog-card" data-id="${escapeCard(p.id)}">
      <div class="media">
        <a class="catalog-photo-link" href="${href}" aria-label="Vezi ${title}"><div class="slide-track" data-index="0">${slides}</div></a>
        ${nav}${dots}
      </div>
      <a class="card-link" href="${href}" aria-label="Vezi detalii ${title}">
        <div class="content">
          <h3 class="catalog-title" title="${title}">${title}</h3>
          ${intro ? `<p class="muted catalog-excerpt">${escapeCard(intro)}</p>` : ''}
          <div class="price">${hasPrice ? escapeCard(new Intl.NumberFormat('ro-RO', {style:'currency',currency:'RON'}).format(p.price)) : 'Preț la cerere'}</div>
        </div>
      </a>
      <div class="actions">
        ${hasPrice ? `<a class="btn primary catalog-cta" href="${href}" aria-label="${action}: ${title}">${action}<span aria-hidden="true">→</span></a>` : `<button class="btn primary catalog-cta" type="button" data-act="inquire">Cere o ofertă<span aria-hidden="true">→</span></button>`}
        <button class="btn catalog-share" type="button" data-act="share" aria-label="Distribuie ${title}" title="Distribuie produsul"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4"/></svg></button>
      </div>
    </article>`;
  }

  function emptyState(message) {
    return `<div class="item" style="grid-column:1/-1;text-align:center;padding:2rem 1rem;opacity:.8">${window.WOODEN_ORNAMENT_COLLECTION ? 'Momentan nu sunt produse în această selecție.' : message}</div>`;
  }

  // ===== Render + bind pe carduri =====
  function render() {
    if (!grid) return;
    const term = norm(q?.value || '');

    let filtered = PRODUCTS.filter((p) => {
      const hay = norm([p.title, p.desc, p.category, ...(p.tags || [])].join(' '));
      const hitTerm = !term || hay.includes(term);

      let hitCatToggle;

if (PAGE_FILTER === 'stickere oglinda') {
  hitCatToggle = matchesStickerSubfilter(p, activeFilter);

} else if (PAGE_FILTER === 'craciun') {
  if (window.WOODEN_ORNAMENT_COLLECTION) {
    const personalized = (p.tagsKey || []).some(tag => /personalizat|initiala/.test(tag)) || /personalizat|initiala/.test(key(p.title || ''));
    hitCatToggle = christmasProductType(p) === 'globuri lemn' &&
      (activeFilter === 'toate' || (activeFilter === 'personalizate' ? personalized : !personalized));
  } else {
    hitCatToggle = matchesChristmasFilter(p, activeFilter);
  }

} else if (
  PAGE_FILTER === 'meniuri' ||
  PAGE_FILTER === 'numere de masa'||
  ['invitatii', 'invitatii nunta', 'invitatii botez'].includes(PAGE_FILTER) ||
  PAGE_FILTER === 'plicuri'
) {
  hitCatToggle = matchesMenuSubfilter(p, activeFilter);

} else if (['marturii', 'marturii nunta', 'marturii botez'].includes(PAGE_FILTER)) {
  hitCatToggle = matchesMarturiiFilters(p);

} else {
  hitCatToggle = matchesCategoryGroup(
    p.categoryKey,
    activeFilter,
    p.tagsKey
  );
}
      const hitPage = !PAGE_FILTER || matchesCategoryGroup(p.categoryKey, PAGE_FILTER, p.tagsKey);

      return hitTerm && hitCatToggle && hitPage;
    });

    if (categoryExperience) {
      filtered = categoryExperience.apply(filtered);
      categoryExperience.update(filtered.length);
    }
    const visible = PAGINATION_ENABLED ? filtered.slice(0, visibleCount) : filtered;

    grid.innerHTML = visible.length
      ? visible.map(card).join('')
      : emptyState(categoryExperience ? 'Nu am găsit produse pentru selecția ta. Încearcă altă căutare sau modifică filtrele.' : 'Nu am găsit produse pentru această categorie.');

    if (loadMoreBtn) {
      const hasMore = PAGINATION_ENABLED && filtered.length > visibleCount;
      loadMoreBtn.hidden = !hasMore;
    }

    // Acțiuni card
    grid.querySelectorAll('.actions button[data-act]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const wrap = e.currentTarget.closest('.item');
        const id = wrap?.dataset.id;
        const p = PRODUCTS.find((x) => x.id === id);
        if (!p) return;

        if (btn.dataset.act === 'share') share(p.title, p.slug, p.blankMessage);
        if (btn.dataset.act === 'inquire') inquire(p.title, p.slug);
      });
    });

    // Slider pe card
    grid.querySelectorAll('.item .slide-track').forEach((track) => {
      const slides = $$('.slide', track);
      if (slides.length <= 1) return;

      const dots = track.closest('.media').querySelectorAll('.slider-dots i');
      const prev = track.closest('.media').querySelector('.prev');
      const next = track.closest('.media').querySelector('.next');

      const setIndex = (i) => {
        const n = slides.length;
        const cur = ((i % n) + n) % n;
        track.dataset.index = String(cur);
        slides.forEach((img, k) => img.classList.toggle('is-active', k === cur));
        dots.forEach((d, k) => d.classList.toggle('is-active', k === cur));
      };

      let idx = Number(track.dataset.index || 0) || 0;
      setIndex(idx);

      prev?.addEventListener('click', (e) => {
        e.preventDefault();
        idx -= 1;
        setIndex(idx);
      });

      next?.addEventListener('click', (e) => {
        e.preventDefault();
        idx += 1;
        setIndex(idx);
      });

      dots.forEach((d, k) => d.addEventListener('click', (e) => {
        e.preventDefault();
        idx = k;
        setIndex(idx);
      }));
    });
  }

  // ===== Încărcare produse =====
  async function loadProducts() {
    const url = '/content/products.json?cb=' + Date.now();
    try {
      const res = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('Eroare la încărcarea fișierului');

      const data = await res.json();
      PRODUCTS = Array.isArray(data)
        ? data.filter(p => !p.paper_weight || p.paper_weight === 200).flatMap(p => {
            if(PAGE_FILTER !== 'blankuri din lemn' || !Array.isArray(p.blank_messages) || !p.blank_messages.length) return [p];
            const shape=String(p.title).match(/^Blank (.+?) Luxury/i)?.[1] || 'decorativ';
            return p.blank_messages.map(m => ({
              ...p, id: p.id+'-catalog-'+m.key, blankMessage: m.key,
              title: m.label+' – Blank '+shape+' Luxury, MDF alb',
              desc: 'Blank '+shape+' Luxury pentru mărțișor, MDF alb, cu mesaj gravat „'+m.label+'”. Spațiu liber pentru flori uscate sau accesorii handmade.',
              images:[m.image],
              tags:['blankuri din lemn','blankuri MDF','blank mărțișor',shape,'gravură laser','Luxury',m.label]
            }));
          }).map((p) => {
            const tags = Array.isArray(p.tags) ? p.tags : [];
            return {
              id: p.id || String(Math.random()).slice(2),
              title: p.title || '',
              price: Number(p.price ?? NaN),
              category: p.category || '',
              categoryKey: key(p.category || ''),
              desc: p.desc || '',
              images: Array.isArray(p.images) ? p.images : [],
              slug: p.slug || slug(p.title),
              tags,
              tagsKey: tags.map(key),
              blankMessage: p.blankMessage || '',
            };
          })
        : [];
    } catch (err) {
      console.error('loadProducts:', err);
      PRODUCTS = [];
    }
  }

  // ===== Acțiuni publice =====
  function inquire(title, slug) {
    const url = `${location.origin}/p/${slug}.html`;
    const wa = `https://wa.me/40760617724?text=${encodeURIComponent(
      `Bună! Mă interesează produsul: ${title} (${url})`
    )}`;
    window.open(wa, '_blank', 'noopener');
  }

  async function share(title, slug, blankMessage) {
    const url = location.origin + productHref({title,slug,blankMessage});
    const data = { title: 'Boundless Collection', text: `Îți recomand: ${title}`, url };
    try {
      if (navigator.share) await navigator.share(data);
      else throw 0;
    } catch {
      navigator.clipboard?.writeText(url);
      alert('Link copiat!');
    }
  }

  // ===== Init =====
  window.addEventListener('DOMContentLoaded', async () => {
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    if (grid) {
      await loadProducts();
      updateChristmasFilters();
      if (PAGE_FILTER && window.CategoryCatalog) {
        const collection = PRODUCTS.filter(p => matchesCategoryGroup(p.categoryKey, PAGE_FILTER, p.tagsKey) && (!window.WOODEN_ORNAMENT_COLLECTION || christmasProductType(p) === "globuri lemn"));
        categoryExperience = window.CategoryCatalog.mount({grid, products: collection, category: PAGE_FILTER, onChange: render});
      }
      render();

      if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
          visibleCount += PAGE_SIZE;
          render();
        });
      }
    }

if (['marturii', 'marturii nunta', 'marturii botez'].includes(PAGE_FILTER)) {
  const eventBtns = $$('#marturii-event-filters .sticker-filter');
  const typeBtns = $$('#marturii-type-filters .sticker-filter');

  eventBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      eventBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      activeMarturiiEvent = key(btn.dataset.event || 'toate');

      resetPagination();
      render();
    });
  });

  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      typeBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      activeMarturiiType = key(btn.dataset.type || 'toate');

      resetPagination();
      render();
    });
  });
}

    filterBtns.forEach((btn) =>
  btn.addEventListener('click', () => {

    if (
      ['marturii', 'marturii nunta', 'marturii botez'].includes(PAGE_FILTER) &&
      (btn.dataset.event || btn.dataset.type)
    ) {
      return;
    }
    filterBtns.forEach((b) => {
      b.setAttribute('aria-pressed', 'false');
      b.classList.remove('active');
    });

    btn.setAttribute('aria-pressed', 'true');
    btn.classList.add('active');

    const keyVal = btn.dataset.filter || btn.textContent;
    activeFilter = key(keyVal || 'toate');

    resetPagination();
    render();
  })
);

    q?.addEventListener('input', () => {
      resetPagination();
      render();
    });
  });
})();

