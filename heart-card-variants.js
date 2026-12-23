'use strict';
const TEACHER_HEART_IDS = new Set([
  'martisor-inima-inima-de-educatoare',
  'martisor-inima-inima-de-invatatoare',
  'martisor-inima-inima-de-profesoara',
  'martisor-inima-inima-de-diriginta'
]);
const CARD_PERSONALIZATION_PRICE = 2;
const TEACHER_CARD_MESSAGE = 'Un mărțișor mic, o mulțumire din suflet. Vă doresc o primăvară frumoasă!';
function isTeacherHeart(id) { return TEACHER_HEART_IDS.has(id); }
function expandHeartCardVariants(product) {
  if (!isTeacherHeart(product.id)) return [product];
  return [
    {...product, personalization_required: false},
    {...product, id: product.id + '-cartonas-personalizat',
      title: product.title + ' — Cartonaș personalizat',
      price: Math.round((product.price + CARD_PERSONALIZATION_PRICE) * 100) / 100,
      personalization_required: true, personalization_label: 'Nume sau clasă pe cartonaș',
      personalization_max_length: 80}
  ];
}
module.exports = {isTeacherHeart, expandHeartCardVariants, CARD_PERSONALIZATION_PRICE, TEACHER_CARD_MESSAGE};
