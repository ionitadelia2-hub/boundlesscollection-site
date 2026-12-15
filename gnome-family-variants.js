const GNOME_FAMILY_ID = "glob-lemn-familie-spiridusi-personalizat";
const FRAME_FAMILY_ID = "glob-lemn-familie-in-rama-personalizat";
const MUG_FAMILY_ID = "glob-lemn-turta-dulce-in-cana-personalizat";
const SLED_FAMILY_ID = "glob-lemn-saniuta-personalizata";

const GNOME_MODELS = [
  { count: 3, label: "3 spiriduși", dimensions: "10,2 × 9 cm", image: "/images/craciun/glob-spiridusi-familie-3.webp", example: "Familia Tudose" },
  { count: 2, label: "2 spiriduși", dimensions: "9,96 × 9,3 cm", image: "/images/craciun/glob-spiridusi-frati-2.webp", example: "Frații Avram" },
  { count: 4, label: "4 spiriduși", dimensions: "10,7 × 8,3 cm", image: "/images/craciun/glob-spiridusi-familie-4.webp", example: "Familia Anghel" }
];

const FRAME_FAMILY_MODELS = [
  { count: 3, label: "3 persoane", dimensions: "10,3 × 10,1 cm", image: "/images/craciun/glob-familie-in-rama-3.webp" },
  { count: 2, label: "2 persoane", dimensions: "10,1 × 9,9 cm", image: "/images/craciun/glob-frati-in-rama-2.webp" },
  { count: 4, label: "4 persoane", dimensions: "10 × 9,7 cm", image: "/images/craciun/glob-familie-in-rama-4.webp" }
];

const SLED_FAMILY_MODELS = [
  { key: "4-model-1", count: 4, label: "4 persoane – model 1", dimensions: "9,3 × 8,9 cm", image: "/images/craciun/glob-saniuta-4-model-1.webp" },
  { key: "4-model-2", count: 4, label: "4 persoane – model 2", dimensions: "9,1 × 8,9 cm", image: "/images/craciun/glob-saniuta-4-model-2.webp" },
  { key: "2-persoane", count: 2, label: "2 persoane", dimensions: "8,7 × 9,6 cm", image: "/images/craciun/glob-saniuta-2-persoane.webp" }
];

const MUG_FAMILY_MODELS = [
  { count: 2, label: "2 omuleți", dimensions: "9,2 × 9,5 cm", image: "/images/craciun/glob-turta-dulce-cana-2.webp" },
  { count: 3, label: "3 omuleți", dimensions: "8,2 × 9,6 cm", image: "/images/craciun/glob-turta-dulce-cana-3.webp" },
  { count: 4, label: "4 omuleți", dimensions: "8,2 × 9,5 cm", image: "/images/craciun/glob-turta-dulce-cana-4.webp" }
];

const FAMILY_MODELS = new Map([
  [GNOME_FAMILY_ID, GNOME_MODELS],
  [FRAME_FAMILY_ID, FRAME_FAMILY_MODELS],
  [SLED_FAMILY_ID, SLED_FAMILY_MODELS],
  [MUG_FAMILY_ID, MUG_FAMILY_MODELS]
]);

function getFamilyModels(productId) {
  return FAMILY_MODELS.get(productId) || [];
}

function expandGnomeFamilyVariants(product) {
  const models = getFamilyModels(product.id);
  if (!models.length) return [product];
  return models.map(model => ({
    ...product,
    id: product.id + "-" + (model.key || model.count),
    title: product.title + " — " + model.label,
    gnome_count: model.count,
    model_key: String(model.key || model.count),
    dimensions: model.dimensions,
    images: [model.image],
    personalization_required: true,
    personalization_max_length: 300,
    personalization_label: [SLED_FAMILY_ID, MUG_FAMILY_ID].includes(product.id) ? "Prenume" : product.id === FRAME_FAMILY_ID ? "Familie, prenume și an" : "Text plăcuță și prenume"
  }));
}

module.exports = { MUG_FAMILY_ID, MUG_FAMILY_MODELS, GNOME_FAMILY_ID, GNOME_MODELS, FRAME_FAMILY_ID, FRAME_FAMILY_MODELS, SLED_FAMILY_ID, SLED_FAMILY_MODELS, getFamilyModels, expandGnomeFamilyVariants };
