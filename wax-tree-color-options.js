(function () {
  "use strict";
  const form = document.getElementById("waxTreeColors");
  const button = document.querySelector('[data-options-form="waxTreeColors"]');
  if (!form || !button) return;
  const select = document.getElementById("waxTreeColor");
  const variants = JSON.parse(form.dataset.variants);
  const image = document.querySelector("[data-gallery] .g-slide");
  function update() {
    const variant = variants.find(item => item.color === select.value);
    button.disabled = !variant;
    if (!variant) return;
    button.dataset.id = variant.id;
    button.dataset.title = variant.title;
    button.dataset.image = variant.images[0];
    image.src = variant.images[0];
    image.alt = variant.title;
  }
  select.addEventListener("change", update);
  form.addEventListener("submit", event => event.preventDefault());
  window.addEventListener("pageshow", update);
  update();
})();
