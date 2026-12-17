const WAX_GIFT_BOX_ID = "wax-melts-inimioare-botanice-set-5";
const WAX_GIFT_BOX_COLORS = [
  { key: "alb", label: "Alb", image: "/images/wax-melts/inimioare-botanice-5-in-cutie.webp" },
  { key: "maro", label: "Maro kraft", image: "/images/wax-melts/inimioare-botanice-5-cutie-maro.webp" }
];

function expandWaxGiftBoxes(product) {
  if (product.id !== WAX_GIFT_BOX_ID) return [product];
  return WAX_GIFT_BOX_COLORS.map((box, index) => ({
    ...product,
    id: index === 0 ? product.id : product.id + "-cutie-maro",
    title: product.title + " — Cutie: " + box.label,
    images: [box.image],
    box_color: box.key,
    scent_required: true
  }));
}

module.exports = { WAX_GIFT_BOX_ID, WAX_GIFT_BOX_COLORS, expandWaxGiftBoxes };
