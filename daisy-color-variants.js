const DAISY_ID = "martisor-margareta-variat-001";
const DAISY_COLORS = [
  { id: "maro", label: "Maro", swatch: "#9b603e", image: "/images/martisor/margareta-primavara-prezentare.jpg" },
  { id: "galben", label: "Galben", swatch: "#eacb37", image: "/images/martisor/margareta-colorata-6.jpeg" },
  { id: "portocaliu", label: "Portocaliu", swatch: "#e89b35", image: "/images/martisor/margareta-colorata-2.jpeg" },
  { id: "rosu", label: "Roșu", swatch: "#ef4545", image: "/images/martisor/margareta-colorata-3.jpeg" },
  { id: "mov", label: "Mov", swatch: "#6d5686", image: "/images/martisor/margareta-colorata-4.jpeg" },
  { id: "verde", label: "Verde", swatch: "#42bb42", image: "/images/martisor/margareta-colorata-5.jpeg" },
  { id: "albastru", label: "Albastru", swatch: "#294f84", image: "/images/martisor/margareta-colorata-1.jpeg" }
];
function expandDaisyColors(product) {
  if (product.id !== DAISY_ID) return [product];
  return DAISY_COLORS.map((color, index) => ({
    ...product,
    id: index === 0 ? product.id : product.id + "-" + color.id,
    title: product.title + " — mijloc " + color.label,
    images: [color.image],
    color: color.id
  }));
}
module.exports = { DAISY_ID, DAISY_COLORS, expandDaisyColors };
