const FLORAL_POT_ID = "martisor-floral-aranjament-vas-001";
const FLORAL_POT_MODELS = [
  { id: "trandafir-roz", label: "Trandafir roz", image: "/images/martisor/aranjament-vas-trandafir-roz.png" },
  { id: "bujor-roz", label: "Bujor roz", image: "/images/martisor/aranjament-vas-bujor-roz.png" }
];
function expandFloralPotModels(product) {
  if (product.id !== FLORAL_POT_ID) return [product];
  return FLORAL_POT_MODELS.map((model, index) => ({
    ...product,
    id: index === 0 ? product.id : product.id + "-" + model.id,
    title: product.title + " — " + model.label,
    images: [model.image],
    model: model.id
  }));
}
module.exports = { FLORAL_POT_ID, FLORAL_POT_MODELS, expandFloralPotModels };
