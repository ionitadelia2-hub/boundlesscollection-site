const BUTTERFLY_ID = "martisor-fluturas-celofan-001";
const BUTTERFLY_COLORS = [
  { id: "turcoaz", label: "Turcoaz", swatch: "#17a7b5", image: "/images/martisor/martisor-fluturas-turcoaz-primavara.jpg" },
  { id: "roz-ivoriu", label: "Roz-ivoriu", swatch: "linear-gradient(90deg, #f2549c 50%, #f5e5c7 50%)", image: "/images/martisor/martisor-fluturas-roz-ivoriu-primavara.jpg" }
];
function expandButterflyColors(product) {
  if (product.id !== BUTTERFLY_ID) return [product];
  return BUTTERFLY_COLORS.map((color, index) => ({
    ...product,
    id: index === 0 ? product.id : product.id + "-" + color.id,
    title: product.title + " — " + color.label,
    images: [color.image],
    color: color.id
  }));
}
module.exports = { BUTTERFLY_ID, BUTTERFLY_COLORS, expandButterflyColors };
