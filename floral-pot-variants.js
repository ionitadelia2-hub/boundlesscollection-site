const FLORAL_POT_ID = "martisor-floral-aranjament-vas-001";
const FLORAL_POT_MODELS = [
  {
    "id": "bujor-roz",
    "label": "Bujor – decor roz și crem",
    "image": "/images/martisor/vas-bujor-decor-roz-crem.webp"
  },
  {
    "id": "trandafir-fucsia",
    "label": "Trandafir – decor fucsia",
    "image": "/images/martisor/vas-trandafir-decor-fucsia.webp"
  },
  {
    "id": "bujor-crem",
    "label": "Bujor – decor crem",
    "image": "/images/martisor/vas-bujor-decor-crem.webp"
  },
  {
    "id": "trandafir-roz",
    "label": "Trandafir – decor roz și crem",
    "image": "/images/martisor/vas-trandafir-decor-roz-crem.webp"
  }
];
function expandFloralPotModels(product) {
  if (product.id !== FLORAL_POT_ID) return [product];
  return FLORAL_POT_MODELS.map(model => ({
    ...product,
    id: model.id === "trandafir-roz" ? product.id : product.id + "-" + model.id,
    title: product.title + " — " + model.label,
    images: [model.image],
    model: model.id
  }));
}
module.exports = { FLORAL_POT_ID, FLORAL_POT_MODELS, expandFloralPotModels };
