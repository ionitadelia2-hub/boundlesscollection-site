(function () {
  'use strict';
  function init() {
    const header = document.querySelector('.bc-navigation');
    if (!header) return;
    const nav = header.querySelector('#mainmenu');
    const toggle = header.querySelector('.nav-toggle');
    const products = header.querySelector('#productsToggle');
    const dropdown = products.closest('.dropdown');
    const menu = header.querySelector('#productsMenu');
    const groups = Array.from(menu.querySelectorAll('.menu-group'));
    const desktop = matchMedia('(min-width: 901px)');
    let leaveTimer;
    function setProducts(open) {
      clearTimeout(leaveTimer);
      dropdown.classList.toggle('open', open);
      products.setAttribute('aria-expanded', String(open));
    }
    function closeAll(returnFocus) {
      const wasMobileOpen = document.body.classList.contains('menu-open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Deschide meniul');
      setProducts(false);
      if (returnFocus) (wasMobileOpen && !desktop.matches ? toggle : products).focus();
    }
    function modeChanged() {
      closeAll(false);
      menu.replaceChildren(...groups);
      groups.forEach(group => {
        const button = group.querySelector('.menu-group-toggle');
        const panel = group.querySelector('.menu-group-links');
        button.disabled = desktop.matches;
        button.setAttribute('aria-expanded', String(desktop.matches));
        panel.hidden = !desktop.matches;
      });
      if (!desktop.matches) return;
      const stacks = [0, 1].map(() => {
        const column = document.createElement('li');
        column.className = 'menu-column';
        const stack = document.createElement('ul');
        stack.className = 'menu-stack';
        column.append(stack);
        menu.append(column);
        return stack;
      });
      const sizes = [0, 0];
      groups.forEach(group => {
        const index = sizes[0] <= sizes[1] ? 0 : 1;
        stacks[index].append(group);
        sizes[index] += group.querySelectorAll('a').length + 2;
      });
    }
    // Capture handles the shared header before older page-level click handlers.
    products.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      setProducts(products.getAttribute('aria-expanded') !== 'true');
    }, true);
    toggle.addEventListener('click', event => {
      event.preventDefault();
      event.stopImmediatePropagation();
      const open = !document.body.classList.contains('menu-open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Închide meniul' : 'Deschide meniul');
      if (!open) setProducts(false);
    }, true);
    groups.forEach(group => {
      const button = group.querySelector('.menu-group-toggle');
      const panel = group.querySelector('.menu-group-links');
      button.addEventListener('click', event => {
        if (desktop.matches) return;
        event.preventDefault();
        event.stopPropagation();
        const open = button.getAttribute('aria-expanded') !== 'true';
        groups.forEach(other => {
          other.querySelector('.menu-group-toggle').setAttribute('aria-expanded', 'false');
          other.querySelector('.menu-group-links').hidden = true;
        });
        button.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      });
    });
    // Opening uses click/keyboard consistently, including pages with legacy hover handlers.
    dropdown.addEventListener('mouseenter', event => event.stopImmediatePropagation(), true);
    dropdown.addEventListener('mouseleave', () => {
      if (desktop.matches) leaveTimer = setTimeout(() => {
        if (!dropdown.contains(document.activeElement)) setProducts(false);
      }, 180);
    });
    header.addEventListener('focusout', () => {
      setTimeout(() => { if (desktop.matches && !dropdown.contains(document.activeElement)) setProducts(false); }, 0);
    });
    document.addEventListener('click', event => {
      if (!header.contains(event.target)) closeAll(false);
      else if (event.target.closest('a')) closeAll(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && (dropdown.classList.contains('open') || document.body.classList.contains('menu-open'))) {
        event.preventDefault();
        event.stopImmediatePropagation();
        closeAll(true);
      }
    }, true);
    desktop.addEventListener('change', modeChanged);
    modeChanged();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
