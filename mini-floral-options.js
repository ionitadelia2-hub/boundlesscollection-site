(function () {
  "use strict";
  const form = document.getElementById("miniFloralColors");
  const button = document.querySelector('[data-options-form="miniFloralColors"]');
  const gallery = document.querySelector("[data-gallery]");
  if (!form || !button || !gallery) return;
  const variants = JSON.parse(form.dataset.variants);
  const slides = Array.from(gallery.querySelectorAll(".g-slide"));
  function update(showImage) {
    const checked = form.querySelector('input[name="miniFloralColor"]:checked');
    const variant = variants.find(item => item.color === checked?.value);
    button.disabled = !variant;
    if (!variant) return;
    button.dataset.id = variant.id;
    button.dataset.title = variant.title;
    button.dataset.image = variant.images[0];
    if (showImage) {
      const index = slides.findIndex(slide => slide.getAttribute("src") === variant.images[0]);
      const thumb = gallery.querySelector('[data-thumb="' + index + '"]');
      if (thumb) thumb.click();
    }
  }
  form.addEventListener("change", () => update(true));
  form.addEventListener("submit", event => event.preventDefault());
  new MutationObserver(() => {
    const active = gallery.querySelector(".g-slide.is-active");
    const variant = variants.find(item => item.images[0] === active?.getAttribute("src"));
    if (!variant) return;
    const radio = form.querySelector('input[value="' + variant.color + '"]');
    radio.checked = true;
    update(false);
  }).observe(gallery.querySelector(".gallery-track"), { subtree: true, attributes: true, attributeFilter: ["class"] });
  window.addEventListener("pageshow", () => update(true));
  update(false);
})();
