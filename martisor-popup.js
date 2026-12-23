(function () {
  'use strict';
  function init() {
    if (!['/', '/index', '/index.html'].includes(window.location.pathname)) return;
    const dialog = document.getElementById('martisorLaunchPopup');
    if (!dialog || typeof dialog.showModal !== 'function') return;
    const key = 'bc_martisor_launch_2027_seen_v1';
    try { if (sessionStorage.getItem(key)) return; } catch (_) {}
    const close = dialog.querySelector('.martisor-launch-close');
    const later = dialog.querySelector('.martisor-launch-later');
    let previousFocus;
    let previousOverflow;
    dialog.addEventListener('close', () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected && typeof previousFocus.focus === 'function') previousFocus.focus({ preventScroll: true });
    });
    close.addEventListener('click', () => dialog.close());
    later.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target.closest?.('a')) { dialog.close(); return; }
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    window.addEventListener('pagehide', () => { if (dialog.open) dialog.close(); });
    window.setTimeout(() => {
      if (document.querySelector('dialog[open]')) return;
      previousFocus = document.activeElement;
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      document.body.style.overflow = 'hidden';
      close.focus({ preventScroll: true });
      try { sessionStorage.setItem(key, '1'); } catch (_) {}
    }, 3500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
