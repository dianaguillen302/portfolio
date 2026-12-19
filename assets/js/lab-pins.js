/* Lab · numbered pins. A pin marks the part of a prototype that a numbered note talks about.
   The prototypes re-render as people use them, so pins are put back after every change,
   and a pin only shows while its part is on screen. Pins are visual only (aria-hidden):
   the numbered notes carry the words. */
window.labPins = function (root, specs) {
  function place() {
    specs.forEach(function (s) {
      var n = String(s[0]), after = s[2] === 'after';
      var el = root.querySelector(s[1]);
      var pin = root.querySelector('.pin[data-n="' + n + '"]');
      if (el && pin && (after ? el.nextElementSibling : el.lastElementChild) === pin) return;
      if (pin) pin.remove();
      if (!el) return;
      pin = document.createElement('span');
      pin.className = 'pin';
      pin.setAttribute('data-n', n);
      pin.setAttribute('aria-hidden', 'true');
      pin.textContent = n;
      if (after) el.parentNode.insertBefore(pin, el.nextSibling); else el.appendChild(pin);
    });
  }
  new MutationObserver(place).observe(root, { childList: true, subtree: true });
  place();
};
