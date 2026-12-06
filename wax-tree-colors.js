const WAX_TREE_ID = "vedere-craciun-wax-melt-bradut";
const WAX_TREE_COLORS = [
  { id: "verde", label: "Verde", image: "/images/craciun/vedere-wax-melt-bradut-bucurie-sub-brad.jpg" },
  { id: "alb", label: "Alb", image: "/images/craciun/vedere-wax-melt-bradut-alb.jpg" }
];
function expandWaxTreeColors(product) {
  if (product.id !== WAX_TREE_ID) return [product];
  return WAX_TREE_COLORS.map(color => ({
    ...product,
    id: color.id === "verde" ? product.id : product.id + "-" + color.id,
    title: product.title + " — " + color.label,
    images: [color.image],
    color: color.id
  }));
}
module.exports = { WAX_TREE_ID, expandWaxTreeColors };
