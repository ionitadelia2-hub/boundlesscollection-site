(function () {
  "use strict";
  const form = document.getElementById("gnomeFamilyOptions");
  const button = document.querySelector('[data-options-form="gnomeFamilyOptions"]');
  if (!form || !button) return;
  const variants = JSON.parse(form.dataset.variants);
  const model = document.getElementById("gnomeCount");
  const inscription = document.getElementById("gnomeInscription");
  const year = document.getElementById("familyFrameYear");
  const dimensions = document.getElementById("gnomeDimensions");
  const gallery = document.querySelector("[data-gallery]");
  const price = document.querySelector(".price-badge");
  const fields = Array.from(form.querySelectorAll("[data-gnome-name]"));

  function clean(input) {
    const value = input.value.trim().replace(/\s+/g, " ");
    input.setCustomValidity(!value ? "Completează textul pentru personalizare." : /[\u0000-\u001f\u007f]/.test(value) ? "Scrie un text valid." : "");
    return value;
  }

  function update(showImage) {
    const variant = variants.find(item => String(item.model_key || item.gnome_count) === model.value);
    button.disabled = !variant;
    if (!variant) return;
    fields.forEach((field, index) => {
      const active = index < variant.gnome_count;
      field.closest("[data-gnome-group]").hidden = !active;
      field.disabled = !active;
      field.required = active;
      if (!active) field.setCustomValidity("");
    });
    const names = fields.slice(0, variant.gnome_count).map(clean);
    const namesText = "Prenume de la stânga la dreapta: " + names.join(", ");
    let details = inscription ? clean(inscription) + "; " + namesText : namesText;
    if (year) {
      year.setCustomValidity(/^\d{4}$/.test(year.value) ? "" : "Scrie anul cu patru cifre.");
      details += "; An: " + year.value;
    }
    button.dataset.id = variant.id;
    button.dataset.price = Number(variant.price).toFixed(2);
    button.dataset.image = variant.images[0];
    button.dataset.personalization = details;
    button.dataset.title = variant.title + " — " + details;
    dimensions.textContent = "Dimensiuni model ales: " + variant.dimensions;
    price.textContent = Number(variant.price).toFixed(2).replace(".", ",") + " lei / buc.";
    if (showImage && gallery) {
      const slides = Array.from(gallery.querySelectorAll(".g-slide"));
      const index = slides.findIndex(slide => slide.getAttribute("src") === variant.images[0]);
      gallery.querySelector('[data-thumb="' + index + '"]')?.click();
    }
  }

  form.addEventListener("input", () => update(false));
  form.addEventListener("change", () => update(true));
  form.addEventListener("submit", event => event.preventDefault());
  if (gallery) {
    new MutationObserver(() => {
      const image = gallery.querySelector(".g-slide.is-active")?.getAttribute("src");
      const variant = variants.find(item => item.images[0] === image);
      if (variant && model.value !== String(variant.model_key || variant.gnome_count)) {
        model.value = String(variant.model_key || variant.gnome_count);
        update(false);
      }
    }).observe(gallery.querySelector(".gallery-track"), { subtree: true, attributes: true, attributeFilter: ["class"] });
  }
  window.addEventListener("pageshow", () => update(true));
  update(false);
})();
