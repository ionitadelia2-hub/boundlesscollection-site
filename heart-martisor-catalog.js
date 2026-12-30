'use strict';
const COLLECTIONS={
  "inimi-cu-poveste": {
    "name": "Inimi cu poveste",
    "tag": "inimi cu poveste",
    "url": "/inimi-cu-poveste.html",
    "title": "Mărțișoare broșă din lemn – Inimi cu poveste",
    "intro": "Inimioare din lemn cu mesaje pentru mamă, bunică, educatoare, învățătoare și alte persoane dragi. Alege mesajul care spune povestea ta. Disponibile în variantele lemn natur și MDF alb.",
    "guide": "Colecția reunește 24 de modele: mesaje dedicate familiei, profesiilor și oamenilor cu suflet bun, plus o inimă simplă, fără mesaj. Fiecare mărțișor este o broșă cu ac pe spate, oferită pe cartonaș cu șnur alb-roșu inclus. Alege materialul dorit din selector: lemn natur sau MDF alb, la același preț."
  },
  "inimi-de-primavara": {
    "name": "Inimi de primăvară",
    "tag": "inimi de primavara",
    "url": "/inimi-de-primavara.html",
    "title": "Mărțișoare broșă cu mesaje – Inimi de primăvară",
    "intro": "Mărțișoare inimă din lemn cu urări de primăvară, mesaje de dragoste și opțiune de personalizare cu nume. Un gând bun pentru oamenii dragi. Disponibile în variantele lemn natur și MDF alb.",
    "guide": "Alege dintre cele 21 de modele, inclusiv inimioara personalizată cu numele dorit și varianta simplă, fără mesaj. Prețul de 9,90 lei include broșa cu ac pe spate, cartonașul și șnurul de mărțișor. Alege materialul dorit din selector: lemn natur sau MDF alb, la același preț."
  },
  "martisoare-pentru-copii": {
    "name": "Bucurii de primăvară",
    "tag": "martisoare pentru copii",
    "url": "/martisoare-pentru-copii.html",
    "title": "Mărțișoare pentru copii din lemn și MDF alb – Bucurii de primăvară",
    "intro": "Animăluțe zâmbitoare, flori și simboluri norocoase: 23 modele de mărțișoare pentru copii, disponibile în lemn natur sau MDF alb, pe cartonaș cu mesajul „O primăvară cu bucurii!”.",
    "guide": "Alege dintre cele 23 modele și cele două materiale: lemn natur sau MDF alb. Fiecare mărțișor costă 9,90 lei/bucată și include broșa cu ac pe spate, cartonașul de prezentare cu decor alb-roșu (șnur fizic sau imprimat, conform modelului). Pentru modele sau materiale diferite, adaugă fiecare variantă separat în coș."
  },
  "simboluri-de-primavara": {
    "name": "Simboluri de primăvară",
    "tag": "simboluri de primavara",
    "url": "/simboluri-de-primavara.html",
    "title": "Mărțișoare broșă – Simboluri de primăvară",
    "intro": "15 modele cu flori, motive tradiționale și simboluri de noroc, disponibile în lemn natur sau MDF alb. Alege ghiocei, lalele, fluturi, trifoi, potcoavă și alte mici daruri de primăvară.",
    "guide": "Fiecare mărțișor costă 9,90 lei/bucată și include acul de broșă, cartonașul cu mesaj și șnurul fin alb-roșu. Dimensiunea este de aproximativ 4 cm, în funcție de model. Alege modelul și materialul din selector; pentru modele sau materiale diferite, adaugă fiecare variantă separat în coș."
  }
};
const MODELS=[
  {
    "id": "martisor-inima-inima-de-mama",
    "slug": "martisor-brosa-lemn-inima-de-mama",
    "label": "Inimă de mamă",
    "message": "Inimă de mamă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-mama-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-mama-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-bunica",
    "slug": "martisor-brosa-lemn-inima-de-bunica",
    "label": "Inimă de bunică",
    "message": "Inimă de bunică",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-bunica-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-bunica-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-sora",
    "slug": "martisor-brosa-lemn-inima-de-sora",
    "label": "Inimă de soră",
    "message": "Inimă de soră",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-sora-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-sora-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-fiica",
    "slug": "martisor-brosa-lemn-inima-de-fiica",
    "label": "Inimă de fiică",
    "message": "Inimă de fiică",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-fiica-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-fiica-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-matusa",
    "slug": "martisor-brosa-lemn-inima-de-matusa",
    "label": "Inimă de mătușă",
    "message": "Inimă de mătușă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-matusa-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-matusa-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-nasa",
    "slug": "martisor-brosa-lemn-inima-de-nasa",
    "label": "Inimă de nașă",
    "message": "Inimă de nașă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-nasa-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-nasa-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-fina",
    "slug": "martisor-brosa-lemn-inima-de-fina",
    "label": "Inimă de fină",
    "message": "Inimă de fină",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-fina-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-fina-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-mama-de-fata",
    "slug": "martisor-brosa-lemn-mama-de-fata",
    "label": "Mamă de fată",
    "message": "Mamă de fată",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-mama-de-fata-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-mama-de-fata-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-mama-de-baiat",
    "slug": "martisor-brosa-lemn-mama-de-baiat",
    "label": "Mamă de băiat",
    "message": "Mamă de băiat",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-mama-de-baiat-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-mama-de-baiat-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-educatoare",
    "slug": "martisor-brosa-lemn-inima-de-educatoare",
    "label": "Inimă de educatoare",
    "message": "Inimă de educatoare",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-educatoare-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-educatoare-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-invatatoare",
    "slug": "martisor-brosa-lemn-inima-de-invatatoare",
    "label": "Inimă de învățătoare",
    "message": "Inimă de învățătoare",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-invatatoare-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-invatatoare-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-profesoara",
    "slug": "martisor-brosa-lemn-inima-de-profesoara",
    "label": "Inimă de profesoară",
    "message": "Inimă de profesoară",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-profesoara-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-profesoara-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-diriginta",
    "slug": "martisor-brosa-lemn-inima-de-diriginta",
    "label": "Inimă de dirigintă",
    "message": "Inimă de dirigintă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-diriginta-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-diriginta-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-doctorita",
    "slug": "martisor-brosa-lemn-inima-de-doctorita",
    "label": "Inimă de doctoriță",
    "message": "Inimă de doctoriță",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-doctorita-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-doctorita-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-asistenta",
    "slug": "martisor-brosa-lemn-inima-de-asistenta",
    "label": "Inimă de asistentă",
    "message": "Inimă de asistentă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-asistenta-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-asistenta-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-farmacista",
    "slug": "martisor-brosa-lemn-inima-de-farmacista",
    "label": "Inimă de farmacistă",
    "message": "Inimă de farmacistă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-farmacista-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-farmacista-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-fotograf",
    "slug": "martisor-brosa-lemn-inima-de-fotograf",
    "label": "Inimă de fotograf",
    "message": "Inimă de fotograf",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-fotograf-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-fotograf-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-prietena",
    "slug": "martisor-brosa-lemn-inima-de-prietena",
    "label": "Inimă de prietenă",
    "message": "Inimă de prietenă",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-prietena-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-prietena-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-invingatoare",
    "slug": "martisor-brosa-lemn-inima-de-invingatoare",
    "label": "Inimă de învingătoare",
    "message": "Inimă de învingătoare",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-invingatoare-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-invingatoare-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-femeie",
    "slug": "martisor-brosa-lemn-inima-de-femeie",
    "label": "Inimă de femeie",
    "message": "Inimă de femeie",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-femeie-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-femeie-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-inger",
    "slug": "martisor-brosa-lemn-inima-de-inger",
    "label": "Inimă de înger",
    "message": "Inimă de înger",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-inger-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-inger-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-aur",
    "slug": "martisor-brosa-lemn-inima-de-aur",
    "label": "Inimă de aur",
    "message": "Inimă de aur",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-aur-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-aur-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-inima-de-artist",
    "slug": "martisor-brosa-lemn-inima-de-artist",
    "label": "Inimă de artist",
    "message": "Inimă de artist",
    "collection": "inimi-cu-poveste",
    "collections": [
      "inimi-cu-poveste"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-inima-de-artist-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-inima-de-artist-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-mama-iubita",
    "slug": "martisor-brosa-lemn-mama-iubita",
    "label": "Mamă iubită",
    "message": "Mamă iubită",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-mama-iubita-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-mama-iubita-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-bunica-mea",
    "slug": "martisor-brosa-lemn-bunica-mea",
    "label": "Bunica mea",
    "message": "Bunica mea",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-bunica-mea-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-bunica-mea-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-sora-mea",
    "slug": "martisor-brosa-lemn-sora-mea",
    "label": "Sora mea",
    "message": "Sora mea",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-sora-mea-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-sora-mea-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-suflet-frumos",
    "slug": "martisor-brosa-lemn-suflet-frumos",
    "label": "Suflet frumos",
    "message": "Suflet frumos",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-suflet-frumos-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-suflet-frumos-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-te-iubesc",
    "slug": "martisor-brosa-lemn-te-iubesc",
    "label": "Te iubesc",
    "message": "Te iubesc",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-te-iubesc-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-te-iubesc-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-cu-drag",
    "slug": "martisor-brosa-lemn-cu-drag",
    "label": "Cu drag!",
    "message": "Cu drag!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-cu-drag-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-cu-drag-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-femeie-minunata",
    "slug": "martisor-brosa-lemn-femeie-minunata",
    "label": "Femeie minunată",
    "message": "Femeie minunată",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-femeie-minunata-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-femeie-minunata-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-primavara-in-suflet",
    "slug": "martisor-brosa-lemn-primavara-in-suflet",
    "label": "Primăvară în suflet",
    "message": "Primăvară în suflet",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-primavara-in-suflet-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-primavara-in-suflet-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-noroc-si-bucurie",
    "slug": "martisor-brosa-lemn-noroc-si-bucurie",
    "label": "Noroc și bucurie",
    "message": "Noroc și bucurie",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-noroc-si-bucurie-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-noroc-si-bucurie-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-doamna-draga",
    "slug": "martisor-brosa-lemn-doamna-draga",
    "label": "Doamnă dragă",
    "message": "Doamnă dragă",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-doamna-draga-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-doamna-draga-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-nume-personalizat",
    "slug": "martisor-brosa-inima-lemn-nume-personalizat",
    "label": "Cu nume la alegere",
    "message": "Numele ales de tine",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": true,
    "image": "/images/martisoare-inimi/martisor-brosa-inima-lemn-nume-personalizat-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-inima-lemn-nume-personalizat-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-simpla-lemn",
    "slug": "martisor-brosa-inima-simpla-lemn",
    "label": "Inimă simplă, fără mesaj",
    "message": "Fără mesaj gravat",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-cu-poveste",
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-inima-simpla-lemn-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-inima-simpla-lemn-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-o-primavara-fericita",
    "slug": "martisor-brosa-lemn-o-primavara-fericita",
    "label": "O primăvară fericită!",
    "message": "O primăvară fericită!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-o-primavara-fericita-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-o-primavara-fericita-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-o-primavara-frumoasa",
    "slug": "martisor-brosa-lemn-o-primavara-frumoasa",
    "label": "O primăvară frumoasă!",
    "message": "O primăvară frumoasă!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-o-primavara-frumoasa-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-o-primavara-frumoasa-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-un-martisor-cu-noroc",
    "slug": "martisor-brosa-lemn-un-martisor-cu-noroc",
    "label": "Un Mărțișor cu noroc!",
    "message": "Un Mărțișor cu noroc!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-un-martisor-cu-noroc-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-un-martisor-cu-noroc-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-o-primavara-plina-de-bucurii",
    "slug": "martisor-brosa-lemn-o-primavara-plina-de-bucurii",
    "label": "O primăvară plină de bucurii!",
    "message": "O primăvară plină de bucurii!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-o-primavara-plina-de-bucurii-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-o-primavara-plina-de-bucurii-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-cu-drag-de-martisor",
    "slug": "martisor-brosa-lemn-cu-drag-de-martisor",
    "label": "Cu drag, de Mărțișor!",
    "message": "Cu drag, de Mărțișor!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-cu-drag-de-martisor-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-cu-drag-de-martisor-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-noroc-si-zambete",
    "slug": "martisor-brosa-lemn-noroc-si-zambete",
    "label": "Noroc și zâmbete!",
    "message": "Noroc și zâmbete!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-noroc-si-zambete-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-noroc-si-zambete-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-un-strop-de-primavara-pentru-tine",
    "slug": "martisor-brosa-lemn-un-strop-de-primavara-pentru-tine",
    "label": "Un strop de primăvară pentru tine!",
    "message": "Un strop de primăvară pentru tine!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-un-strop-de-primavara-pentru-tine-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-un-strop-de-primavara-pentru-tine-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-la-multi-ani-de-1-martie",
    "slug": "martisor-brosa-lemn-la-multi-ani-de-1-martie",
    "label": "La mulți ani de 1 Martie!",
    "message": "La mulți ani de 1 Martie!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-la-multi-ani-de-1-martie-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-la-multi-ani-de-1-martie-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-inima-la-multi-ani-de-8-martie",
    "slug": "martisor-brosa-lemn-la-multi-ani-de-8-martie",
    "label": "La mulți ani de 8 Martie!",
    "message": "La mulți ani de 8 Martie!",
    "collection": "inimi-de-primavara",
    "collections": [
      "inimi-de-primavara"
    ],
    "custom": false,
    "image": "/images/martisoare-inimi/martisor-brosa-lemn-la-multi-ani-de-8-martie-cartonas-primavara-snur-fin.webp",
    "whiteImage": "/images/martisoare-inimi-albe/martisor-brosa-lemn-la-multi-ani-de-8-martie-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-copii-albinuta",
    "slug": "martisor-copii-brosa-lemn-albinuta",
    "key": "albinuta",
    "label": "Albinuță cu floricică",
    "position": "rândul 1, coloana 1",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-albinuta-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-albinuta-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-buburuza",
    "slug": "martisor-copii-brosa-lemn-buburuza",
    "key": "buburuza",
    "label": "Buburuză cu inimioare",
    "position": "rândul 1, coloana 2",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-buburuza-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-buburuza-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-fluturas",
    "slug": "martisor-copii-brosa-lemn-fluturas",
    "key": "fluturas",
    "label": "Fluturaș",
    "position": "rândul 1, coloana 3",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-fluturas-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-fluturas-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-floricica",
    "slug": "martisor-copii-brosa-lemn-floricica",
    "key": "floricica",
    "label": "Floricică zâmbitoare",
    "position": "rândul 1, coloana 4",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-floricica-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-floricica-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-arici",
    "slug": "martisor-copii-brosa-lemn-arici",
    "key": "arici",
    "label": "Arici cu frunză",
    "position": "rândul 2, coloana 1",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-arici-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-arici-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-iepuras",
    "slug": "martisor-copii-brosa-lemn-iepuras",
    "key": "iepuras",
    "label": "Iepuraș cu lalea",
    "position": "rândul 2, coloana 2",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-iepuras-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-iepuras-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-pisicuta",
    "slug": "martisor-copii-brosa-lemn-pisicuta",
    "key": "pisicuta",
    "label": "Pisicuță cu floricică",
    "position": "rândul 2, coloana 3",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pisicuta-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pisicuta-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-vulpita",
    "slug": "martisor-copii-brosa-lemn-vulpita",
    "key": "vulpita",
    "label": "Vulpiță",
    "position": "rândul 2, coloana 4",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-vulpita-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-vulpita-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-ursulet",
    "slug": "martisor-copii-brosa-lemn-ursulet",
    "key": "ursulet",
    "label": "Ursuleț cu papion",
    "position": "rândul 3, coloana 1",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-ursulet-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-ursulet-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-elefantel",
    "slug": "martisor-copii-brosa-lemn-elefantel",
    "key": "elefantel",
    "label": "Elefănțel cu floricică",
    "position": "rândul 3, coloana 2",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-elefantel-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-elefantel-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-dinozaur",
    "slug": "martisor-copii-brosa-lemn-dinozaur",
    "key": "dinozaur",
    "label": "Dinozaur prietenos",
    "position": "rândul 3, coloana 3",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-dinozaur-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-dinozaur-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-girafa",
    "slug": "martisor-copii-brosa-lemn-girafa",
    "key": "girafa",
    "label": "Girafă zâmbitoare",
    "position": "rândul 3, coloana 4",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-girafa-snur-fin.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-girafa-snur-fin.webp",
    "materialOptions": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-pitic-cu-potcoava",
    "slug": "martisor-copii-brosa-lemn-pitic-cu-potcoava",
    "key": "pitic-cu-potcoava",
    "label": "Pitic cu potcoavă",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pitic-cu-potcoava-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pitic-cu-potcoava-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!",
    "engraving": "Mult noroc!"
  },
  {
    "id": "martisor-copii-pitic-cu-inimioara",
    "slug": "martisor-copii-brosa-lemn-pitic-cu-inimioara",
    "key": "pitic-cu-inimioara",
    "label": "Pitic cu inimioară",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pitic-cu-inimioara-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pitic-cu-inimioara-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!",
    "engraving": "O primăvară frumoasă!"
  },
  {
    "id": "martisor-copii-pitic-cu-trifoi",
    "slug": "martisor-copii-brosa-lemn-pitic-cu-trifoi",
    "key": "pitic-cu-trifoi",
    "label": "Pitic cu trifoi",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pitic-cu-trifoi-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pitic-cu-trifoi-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!",
    "engraving": ""
  },
  {
    "id": "martisor-copii-pitic-cu-purcelus",
    "slug": "martisor-copii-brosa-lemn-pitic-cu-purcelus",
    "key": "pitic-cu-purcelus",
    "label": "Pitic cu purceluș",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pitic-cu-purcelus-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pitic-cu-purcelus-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!",
    "engraving": ""
  },
  {
    "id": "martisor-copii-pitic-cu-placuta",
    "slug": "martisor-copii-brosa-lemn-pitic-cu-placuta",
    "key": "pitic-cu-placuta",
    "label": "Pitic cu plăcuță",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-pitic-cu-placuta-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-pitic-cu-placuta-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!",
    "engraving": "Noroc și bucurii!"
  },
  {
    "id": "martisor-copii-purcelus-norocos",
    "slug": "martisor-copii-brosa-lemn-purcelus-norocos",
    "key": "purcelus-norocos",
    "label": "Purceluș norocos",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-purcelus-norocos-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-purcelus-norocos-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-trifoi-norocos",
    "slug": "martisor-copii-brosa-lemn-trifoi-norocos",
    "key": "trifoi-norocos",
    "label": "Trifoi norocos",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-trifoi-norocos-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-trifoi-norocos-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-potcoava-norocoasa",
    "slug": "martisor-copii-brosa-lemn-potcoava-norocoasa",
    "key": "potcoava-norocoasa",
    "label": "Potcoavă norocoasă",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-potcoava-norocoasa-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-potcoava-norocoasa-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-cosar-norocos",
    "slug": "martisor-copii-brosa-lemn-cosar-norocos",
    "key": "cosar-norocos",
    "label": "Coșar norocos",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-cosar-norocos-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-cosar-norocos-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-ciupercuta",
    "slug": "martisor-copii-brosa-lemn-ciupercuta",
    "key": "ciupercuta",
    "label": "Ciupercuță",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-ciupercuta-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-ciupercuta-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-copii-buburuza-cu-buline",
    "slug": "martisor-copii-brosa-lemn-buburuza-cu-buline",
    "key": "buburuza-cu-buline",
    "label": "Buburuză cu buline",
    "image": "/images/martisoare-copii/martisor-copii-brosa-lemn-buburuza-cu-buline-snur-imprimat.webp",
    "whiteImage": "/images/martisoare-copii/martisor-copii-brosa-mdf-alb-buburuza-cu-buline-snur-imprimat.webp",
    "materialOptions": true,
    "printedCord": true,
    "collection": "martisoare-pentru-copii",
    "collections": [
      "martisoare-pentru-copii"
    ],
    "custom": false,
    "message": "O primăvară cu bucurii!"
  },
  {
    "id": "martisor-simbol-ghiocei",
    "slug": "martisor-brosa-ghiocei",
    "label": "Ghiocei",
    "message": "Ghiocei",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-ghiocei-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-ghiocei-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-inima-florala",
    "slug": "martisor-brosa-inima-florala",
    "label": "Inimă florală",
    "message": "Inimă florală",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-inima-florala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-inima-florala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-femeie-florala",
    "slug": "martisor-brosa-femeie-florala",
    "label": "Femeie florală",
    "message": "Femeie florală",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-femeie-florala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-femeie-florala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-lalele",
    "slug": "martisor-brosa-lalele",
    "label": "Buchet de lalele",
    "message": "Buchet de lalele",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-lalele-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-lalele-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-fluture-floral",
    "slug": "martisor-brosa-fluture-floral",
    "label": "Fluture floral",
    "message": "Fluture floral",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-fluture-floral-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-fluture-floral-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-medalion-traditional",
    "slug": "martisor-brosa-medalion-traditional",
    "label": "Medalion tradițional",
    "message": "Medalion tradițional",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-medalion-traditional-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-medalion-traditional-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-lacramioare",
    "slug": "martisor-brosa-lacramioare",
    "label": "Lăcrămioare",
    "message": "Lăcrămioare",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-lacramioare-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-lacramioare-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-randunica-florala",
    "slug": "martisor-brosa-randunica-florala",
    "label": "Rândunică florală",
    "message": "Rândunică florală",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-randunica-florala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-randunica-florala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-carte-florala",
    "slug": "martisor-brosa-carte-florala",
    "label": "Carte cu flori",
    "message": "Carte cu flori",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-carte-florala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-carte-florala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-ie-traditionala",
    "slug": "martisor-brosa-ie-traditionala",
    "label": "Ie tradițională",
    "message": "Ie tradițională",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-ie-traditionala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-ie-traditionala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-trifoi-ornamental",
    "slug": "martisor-brosa-trifoi-ornamental",
    "label": "Trifoi ornamental",
    "message": "Trifoi ornamental",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-trifoi-ornamental-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-trifoi-ornamental-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-trifoi-1-martie",
    "slug": "martisor-brosa-trifoi-1-martie",
    "label": "Trifoi „1 Martie”",
    "message": "Trifoi „1 Martie”",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-trifoi-1-martie-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-trifoi-1-martie-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-trifoi-floral",
    "slug": "martisor-brosa-trifoi-floral",
    "label": "Trifoi floral",
    "message": "Trifoi floral",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-trifoi-floral-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-trifoi-floral-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-potcoava-florala",
    "slug": "martisor-brosa-potcoava-florala",
    "label": "Potcoavă florală",
    "message": "Potcoavă florală",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-potcoava-florala-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-potcoava-florala-mdf-alb-snur-fin.webp"
  },
  {
    "id": "martisor-simbol-cosar-floral",
    "slug": "martisor-brosa-cosar-floral",
    "label": "Coșar cu flori",
    "message": "Coșar cu flori",
    "collection": "simboluri-de-primavara",
    "collections": [
      "simboluri-de-primavara"
    ],
    "custom": false,
    "materialOptions": true,
    "image": "/images/martisoare-simboluri/martisor-brosa-cosar-floral-lemn-natur-snur-fin.webp",
    "whiteImage": "/images/martisoare-simboluri/martisor-brosa-cosar-floral-mdf-alb-snur-fin.webp"
  }
];
const getModel=id=>MODELS.find(m=>m.id===id);
const getModels=collection=>MODELS.filter(m=>m.collections.includes(collection));
module.exports={COLLECTIONS,MODELS,getModel,getModels};
