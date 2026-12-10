const MINI_FLORAL_ID = "martisor-trandafir-mini-aranjament-001";
const MINI_FLORAL_COLORS = [
  { id: "alb", label: "Alb", swatch: "#fff9ec", image: "/images/martisor/mini-vas-floare-alba-decor-roz.webp" },
  { id: "roz", label: "Roz", swatch: "#ef8da5", image: "/images/martisor/mini-vas-floare-roz-decor-crem.webp" }
];
function expandMiniFloralColors(product) {
  if (product.id !== MINI_FLORAL_ID) return [product];
  return MINI_FLORAL_COLORS.map((color, index) => ({
    ...product,
    id: index === 0 ? product.id : product.id + "-" + color.id,
    title: product.title + " — floare " + color.label.toLowerCase(),
    images: [color.image],
    color: color.id
  }));
}
module.exports = { MINI_FLORAL_ID, MINI_FLORAL_COLORS, expandMiniFloralColors };
