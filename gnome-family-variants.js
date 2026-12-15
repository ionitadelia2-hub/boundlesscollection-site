const GNOME_FAMILY_ID = "glob-lemn-familie-spiridusi-personalizat";

const GNOME_MODELS = [
  { count: 3, label: "3 spiriduși", dimensions: "10,2 × 9 cm", image: "/images/craciun/glob-spiridusi-familie-3.webp", example: "Familia Tudose" },
  { count: 2, label: "2 spiriduși", dimensions: "9,96 × 9,3 cm", image: "/images/craciun/glob-spiridusi-frati-2.webp", example: "Frații Avram" },
  { count: 4, label: "4 spiriduși", dimensions: "10,7 × 8,3 cm", image: "/images/craciun/glob-spiridusi-familie-4.webp", example: "Familia Anghel" }
];

function expandGnomeFamilyVariants(product) {
  if (product.id !== GNOME_FAMILY_ID) return [product];
  return GNOME_MODELS.map(model => ({
    ...product,
    id: product.id + "-" + model.count,
    title: product.title + " — " + model.label,
    gnome_count: model.count,
    dimensions: model.dimensions,
    images: [model.image],
    personalization_required: true,
    personalization_max_length: 300,
    personalization_label: "Text plăcuță și prenume"
  }));
}

module.exports = { GNOME_FAMILY_ID, GNOME_MODELS, expandGnomeFamilyVariants };
