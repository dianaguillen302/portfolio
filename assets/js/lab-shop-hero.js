/* Lab 01 hero: Shop Assistant's dashboard on a tablet.
   Scripted and made up: pick Dana's time, run the plan, start over. Nothing is sent. */
(function () {
  var root = document.querySelector('[data-shop-hero]');
  if (!root) return;
  var IMG = root.dataset.img;
  var APPTS = [['8:00', 'Lena Chen', 'Oil change'], ['9:30', 'Rahul Patel', 'Brake check'], ['11:00', 'Sam Okafor', 'Tire rotation'],
    ['1:00', 'Dana Romero', 'State inspection', 1], ['2:30', 'Jordan Ortiz', 'AC check'], ['4:00', 'Kai Novak', 'Battery test']];
  // Monday's bay load: already booked by hour, and which bar each moved car lands on.
  var BOOKED = [3, 3, 2, 3, 3, 4, 2, 2, 3, 1];
  var LANDS = [0, 1, 3, -1, 6, 8], DANA = { '2:00': 6, '3:30': 7 };
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still\b/.test(location.search);
  function text(a, to) { return 'Hi ' + a[1].split(' ')[0] + ', Maya’s Auto is closed this Friday. Your ' + a[2].toLowerCase() + ' is now ' + to.replace('Mon', 'Monday at') + '. Reply here if that doesn’t work.'; }
  var HRS = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p'];
  var IC = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    car: '<path d="M5 16v-5l2-5h10l2 5v5M3 16h18v3h-3M6 19H3"/><circle cx="7.5" cy="16" r="1.5"/><circle cx="16.5" cy="16" r="1.5"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  var s, timer;
  function reset() { clearTimeout(timer); s = { pick: null, ran: false, running: false, step: 0 }; }

  function draw() {
    // Each moved car lands on a Monday bar; it turns solid once the plan has moved it.
    var plan = BOOKED.map(function () { return 0; }), moved = plan.slice();
    APPTS.forEach(function (a, i) {
      var b = a[3] ? DANA[s.pick] : LANDS[i];
      if (b == null) return;
      plan[b]++; if (s.ran || i < s.step) moved[b]++;
    });
    var rows = APPTS.map(function (a, i) {
      var hot = a[3] && !s.pick;
      var to = a[3] ? (s.pick ? 'Mon ' + s.pick : '') : 'Mon ' + a[0];
      var st = s.ran || i < s.step ? ' done' : s.running && i === s.step ? ' going' : '';
      return '<li class="sh-row' + (hot ? ' hot' : '') + st + '"' + (hot ? ' data-drag title="Drag Dana onto Monday’s chart"' : '') + '><img src="' + IMG + 'car-' + (i + 1) + '.jpg" alt="" width="200" height="150">' +
        '<span class="sh-who"><b>' + a[1] + '</b><small>' + a[2] + (hot ? ' · <em>Mon 1:00 is taken</em>' : '') + '</small>' + (hot ? '<small class="sh-drag-hint" aria-hidden="true">Pick a time, or drag her onto the chart</small>' : '') + '</span>' +
        (hot ? '<span class="sh-picks" role="group" aria-label="New time for Dana Romero"><button type="button" data-p="2:00">Mon 2:00</button><button type="button" data-p="3:30">Mon 3:30</button></span>'
             : '<span class="sh-move"><s>Fri ' + a[0] + '</s><span aria-hidden="true">→</span><span class="sh-to">' + to + '</span></span>') + '</li>';
    }).join('');
    var C = 2 * Math.PI * 52, off = 0;
    var arcs = [[6, '#FF5B1F'], [6, '#FFB59A'], [1, '#16171A']].map(function (p) {
      var a = '<circle cx="64" cy="64" r="52" fill="none" stroke="' + p[1] + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (C * p[0] / 13 - 4).toFixed(1) + ' ' + C.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '"/>';
      off += C * p[0] / 13; return a;
    }).join('');
    var bars = BOOKED.map(function (b, i) {
      var slot = i === 6 ? ' data-slot="2:00"' : i === 7 ? ' data-slot="3:30"' : i === 5 ? ' data-slot="full"' : '';
      return '<div class="sh-bar"' + slot + ' title="' + HRS[i] + '"><em class="sh-drop" aria-hidden="true">' + (i === 5 ? 'Full' : 'Mon ' + (i === 6 ? '2:00' : '3:30')) + '</em>' +
        '<i class="new plan" style="height:' + (plan[i] - moved[i]) * 22 + 'px"></i><i class="new" style="height:' + moved[i] * 22 + 'px"></i><i style="height:' + b * 15 + 'px"></i><span>' + HRS[i] + '</span></div>';
    }).join('');
    var done = Math.min(s.step, 6), left = 13 - done * 2 - (s.step > 6 ? 1 : 0);
    var status = s.ran ? 'Done 4:13 PM' : s.running ? 'Running' : s.pick ? 'Ready to run' : 'Needs 1 answer';
    var cur = s.running && s.step < 6 ? APPTS[s.step] : null;
    var bubble = cur ? '<div class="sh-text" aria-live="polite"><span class="sh-text-h"><i></i>Text to ' + cur[1] + '</span>' + text(cur, cur[3] ? 'Mon ' + s.pick : 'Mon ' + cur[0]) + '</div>'
      : s.running ? '<div class="sh-text" aria-live="polite"><span class="sh-text-h"><i class="ink"></i>Online booking</span>Friday, Dec 19 is closed. No new bookings.</div>' : '';
    root.innerHTML =
      '<aside class="sh-side" aria-hidden="true"><span class="sh-logo">S</span><span>' + icon('home') + '</span><span class="on">' + icon('spark') + '</span><span>' + icon('cal') + '</span><span>' + icon('car') + '</span><span>' + icon('msg') + '</span></aside>' +
      '<div class="sh-main"><div class="sh-top"><p class="sh-hi">Good afternoon, Maya<small>Thursday, Dec 18 · Maya’s Auto</small></p><span class="sh-search" aria-hidden="true">Search customers, cars…</span><span class="sh-av" aria-hidden="true">M</span></div>' +
      '<div class="sh-grid">' +
        '<section class="sh-t sh-plan"><div class="sh-h"><b>Shop Assistant</b><span class="sh-chip' + (s.ran ? ' ok' : ' or') + '"><i></i>' + status + '</span></div>' +
          '<p class="sh-ask"><span class="sh-av" aria-hidden="true">M</span><span><b>You · 4:12 PM</b>We’re closed Friday. Move Friday’s appointments to Monday and let the customers know.</span></p>' +
          '<div class="sh-title"><p>Friday <i>→</i> Monday</p><span class="sh-chip">6 cars</span><span class="sh-chip">Same times</span></div>' +
          '<ul class="sh-rows">' + rows + '</ul></section>' +
        '<section class="sh-t sh-photo"><img src="' + IMG + 'shop-floor.jpg" alt="" width="1600" height="807"><span class="sh-tag"><i></i>Fri, Dec 19 · Closed</span>' +
          bubble + '<p><b>' + (s.ran ? 'Friday is clear' : s.running ? done + ' of 6 moved' : '6 cars to move') + '</b>' + (s.ran ? 'Online booking is closed for Friday' : '3 bays · 2 techs on Monday') + '</p></section>' +
        '<section class="sh-t sh-run"><div class="sh-donut"><svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="52" fill="none" stroke="#F1F1F2" stroke-width="14"/>' + arcs + '</svg>' +
          '<p><b>' + (s.ran ? '✓' : left) + '</b>' + (s.ran ? 'all done' : s.running ? 'to go' : 'changes') + '</p></div>' +
          '<div><ul class="sh-legend"><li><i style="background:#FF5B1F"></i>Moves<b>6</b></li><li><i style="background:#FFB59A"></i>Texts<b>6</b></li><li><i style="background:#16171A"></i>Close Friday<b>1</b></li></ul>' +
          (s.ran ? '<button type="button" class="sh-go ok" data-reset>Done · Start over</button>'
                 : s.running ? '<button type="button" class="sh-go run" disabled><i style="width:' + Math.round(s.step / 7 * 100) + '%"></i><span>Running · ' + Math.min(s.step + 1, 6) + ' of 6</span></button>'
                 : '<button type="button" class="sh-go" data-go' + (s.pick ? '' : ' disabled') + '>' + (s.pick ? 'Run plan' : 'Pick Dana’s time first') + '</button>') + '</div></section>' +
        '<section class="sh-t sh-load"><div class="sh-h"><b>Monday, Dec 22 · bay load</b><span class="sh-keys"><span class="sh-chip"><i class="grey"></i>Already booked</span><span class="sh-chip or"><i></i>' + (s.ran ? 'Moved from Friday' : 'Will move here') + '</span></span></div>' +
          '<div class="sh-bars">' + bars + '</div></section>' +
      '</div></div>';
  }
  root.addEventListener('click', function (e) {
    var p = e.target.closest('[data-p]');
    if (p) { pick(p.dataset.p); return; }
    if (e.target.closest('[data-go]')) { run(); return; }
    if (e.target.closest('[data-reset]')) { reset(); draw(); }
  });
  var kb = false;
  root.addEventListener('keydown', function () { kb = true; }, true);
  root.addEventListener('pointerdown', function () { kb = false; }, true);
  function pick(t) { s.pick = t; draw(); var g = root.querySelector('[data-go]'); if (g && kb) g.focus({ preventScroll: true }); }
  // Run the plan one car at a time: move it, text the customer, then close Friday.
  function run() {
    if (still) { s.ran = true; draw(); if (kb) root.querySelector('[data-reset]').focus({ preventScroll: true }); return; }
    s.running = true; s.step = 0; draw();
    (function next() {
      timer = setTimeout(function () {
        s.step++;
        if (s.step > 7) { s.running = false; s.ran = true; draw(); if (kb) root.querySelector('[data-reset]').focus({ preventScroll: true }); return; }
        draw(); next();
      }, s.step === 6 ? 900 : 700);
    })();
  }
  // With a mouse or pen, Dana's row can be dragged onto Monday's chart: 2 PM and 3 PM are free, 1 PM is full.
  var drag = null;
  root.addEventListener('pointerdown', function (e) {
    var row = e.target.closest('[data-drag]');
    if (!row || e.pointerType === 'touch' || e.target.closest('button') || e.button > 0) return;
    e.preventDefault();
    var r = row.getBoundingClientRect();
    var g = document.createElement('div');
    g.className = 'sh-ghost';
    g.innerHTML = '<img src="' + IMG + 'car-4.jpg" alt=""><b>Dana Romero</b>';
    document.body.appendChild(g);
    drag = { g: g, row: row, dx: e.clientX - r.left, dy: e.clientY - r.top, over: null };
    root.classList.add('sh-dragging'); row.classList.add('lifted');
    move(e);
  });
  function move(e) {
    if (!drag) return;
    drag.g.style.transform = 'translate(' + (e.clientX - 20) + 'px,' + (e.clientY - 18) + 'px) rotate(-3deg)';
    var bar = document.elementFromPoint(e.clientX, e.clientY);
    bar = bar && bar.closest && bar.closest('.sh-bar[data-slot]');
    if (bar !== drag.over) {
      if (drag.over) drag.over.classList.remove('over');
      drag.over = bar; if (bar) bar.classList.add('over');
    }
  }
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', function () {
    if (!drag) return;
    var d = drag; drag = null;
    d.g.remove(); root.classList.remove('sh-dragging'); d.row.classList.remove('lifted');
    var slot = d.over && d.over.dataset.slot;
    if (d.over) d.over.classList.remove('over');
    if (slot && slot !== 'full') pick(slot);
    else if (slot === 'full') { d.row.classList.add('nope'); setTimeout(function () { d.row.classList.remove('nope'); }, 450); }
  });
  reset();
  draw();
})();
