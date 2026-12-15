const GNOME_FAMILY_ID = "glob-lemn-familie-spiridusi-personalizat";
const FRAME_FAMILY_ID = "glob-lemn-familie-in-rama-personalizat";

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

function expandGnomeFamilyVariants(product) {
  if (![GNOME_FAMILY_ID, FRAME_FAMILY_ID].includes(product.id)) return [product];
  const models = product.id === FRAME_FAMILY_ID ? FRAME_FAMILY_MODELS : GNOME_MODELS;
  return models.map(model => ({
    ...product,
    id: product.id + "-" + model.count,
    title: product.title + " — " + model.label,
    gnome_count: model.count,
    dimensions: model.dimensions,
    images: [model.image],
    personalization_required: true,
    personalization_max_length: 300,
    personalization_label: product.id === FRAME_FAMILY_ID ? "Familie, prenume și an" : "Text plăcuță și prenume"
  }));
}

module.exports = { GNOME_FAMILY_ID, GNOME_MODELS, FRAME_FAMILY_ID, FRAME_FAMILY_MODELS, expandGnomeFamilyVariants };
