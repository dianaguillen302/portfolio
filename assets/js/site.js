/* Motion for dianalafazan.com. Everything here is an enhancement: without JS, or with
   "reduce motion" on, the page shows fully and statically. */
(function () {
  var root = document.documentElement;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still\b/.test(location.search);

  // Header: pinned, with a soft backdrop once the page scrolls.
  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () { top.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Light/dark switch: follows the device until the visitor picks; the choice is remembered.
  var btn = document.querySelector('.theme');
  if (btn) {
    var sys = window.matchMedia('(prefers-color-scheme: dark)');
    var current = function () { return root.dataset.theme || (sys.matches ? 'dark' : 'light'); };
    var label = function () { btn.setAttribute('aria-label', current() === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); };
    label();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.classList.add('switching');
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
      setTimeout(function () { root.classList.remove('switching'); }, 500);
    });
    sys.addEventListener && sys.addEventListener('change', label);
  }

  if (still || !('IntersectionObserver' in window)) return;
  root.classList.add('motion');

  // Hero headline: each word rises into place, in reading order.
  var h1 = document.querySelector('.hero h1');
  if (h1) {
    var i = 0;
    var wrap = function (node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement('span'); w.className = 'w';
            var inner = document.createElement('span'); inner.textContent = part;
            inner.style.transitionDelay = (0.12 + i++ * 0.055) + 's';
            w.appendChild(inner); frag.appendChild(w);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1) { wrap(n); }
      });
    };
    wrap(h1);
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
  }
  setTimeout(function () { root.classList.add('ready'); }, 40);

  // Scroll reveal: blocks fade up as they enter; cards in a row follow each other.
  var targets = document.querySelectorAll('.group-head, .work, .path, .proof > div, .how > div, .about > *, .contact > *, .project-head > *, .slides > *, .project-foot, .lab-item, .pt');
  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('reveal');
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 0.08 + 's';
  });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
      if (e.target.parentNode.classList.contains('proof')) count(e.target.querySelector('b'));
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  Array.prototype.forEach.call(targets, function (el) { io.observe(el); });

  // Silent project videos start the first time they are on screen; the controls stay, so anyone can pause.
  var vio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      vio.unobserve(e.target);
      var p = e.target.play(); if (p && p.catch) p.catch(function () {});
    });
  }, { threshold: 0.4 });
  Array.prototype.forEach.call(document.querySelectorAll('video[data-autoplay]'), function (el) { vio.observe(el); });

  // Numbers count up once, keeping their words and separators ("13,000", "4 sites shipped").
  function count(b) {
    if (!b) return;
    var m = b.textContent.match(/^([\d,]+)(.*)$/);
    if (!m) return;
    var end = parseInt(m[1].replace(/,/g, ''), 10), rest = m[2], comma = m[1].indexOf(',') > -1;
    var t0 = null, dur = 1200;
    var step = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      var v = Math.round(end * e);
      b.textContent = (comma ? v.toLocaleString('en-US') : v) + rest;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(function () { b.textContent = m[1] + rest; }, dur + 300);  // always land on the real number
  }
})();

// Before/after slider on case pages: the range input sets how much of the "before" image shows.
document.querySelectorAll('.ba-frame').forEach(function (f) {
  var i = f.querySelector('input');
  function set() { f.style.setProperty('--x', i.value + '%'); }
  i.addEventListener('input', set);
  set();
});
