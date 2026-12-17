(function () {
  "use strict";
  const select = document.getElementById("waxGiftBoxColor");
  const button = document.querySelector('[data-options-form="freshenerOptions"]');
  if (!select || !button) return;
  const variants = JSON.parse(select.dataset.variants);
  const gallery = document.querySelector("[data-gallery]");
  function update(showImage) {
    const variant = variants.find(item => item.box_color === select.value);
    button.disabled = !variant;
    if (!variant) return;
    button.dataset.id = variant.id;
    button.dataset.title = variant.title;
    button.dataset.price = Number(variant.price).toFixed(2);
    button.dataset.image = variant.images[0];
    if (showImage && gallery) {
      const slides = Array.from(gallery.querySelectorAll(".g-slide"));
      const index = slides.findIndex(slide => slide.getAttribute("src") === variant.images[0]);
      gallery.querySelector('[data-thumb="' + index + '"]')?.click();
    }
  }
  select.addEventListener("change", () => update(true));
  if (gallery) {
    new MutationObserver(() => {
      const image = gallery.querySelector(".g-slide.is-active")?.getAttribute("src");
      const variant = variants.find(item => item.images[0] === image);
      if (variant && select.value !== variant.box_color) {
        select.value = variant.box_color;
        update(false);
      }
    }).observe(gallery.querySelector(".gallery-track"), {subtree: true, attributes: true, attributeFilter: ["class"]});
  }
  window.addEventListener("pageshow", () => update(true));
  update(false);
})();
