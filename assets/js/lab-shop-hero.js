/* Lab 01 hero: Shop Assistant's dashboard on a tablet.
   Scripted and made up: pick Dana's time, run the plan, start over. Nothing is sent. */
(function () {
  var root = document.querySelector('[data-shop-hero]');
  if (!root) return;
  var IMG = root.dataset.img;
  var APPTS = [['8:00', 'Lena Chen', 'Oil change'], ['9:30', 'Rahul Patel', 'Brake check'], ['11:00', 'Sam Okafor', 'Tire rotation'],
    ['1:00', 'Dana Romero', 'State inspection', 1], ['2:30', 'Jordan Ortiz', 'AC check'], ['4:00', 'Kai Novak', 'Battery test']];
  // Monday's bay load by hour: [already booked, moved from Friday]
  var LOAD = [[3, 1], [4, 0], [2, 1], [4, 0], [3, 0], [4, 0], [3, 1], [2, 1], [4, 1], [1, 0]];
  var HRS = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p'];
  var IC = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    car: '<path d="M5 16v-5l2-5h10l2 5v5M3 16h18v3h-3M6 19H3"/><circle cx="7.5" cy="16" r="1.5"/><circle cx="16.5" cy="16" r="1.5"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  var s = { pick: null, ran: false };

  function draw() {
    // The Monday 1:00 move depends on Dana's time.
    var load = LOAD.map(function (b) { return b.slice(); });
    if (s.pick === '2:00') load[6][1] = 2; else if (s.pick === '3:30') load[7][1] = 2; else load[5][1] = 1;
    var rows = APPTS.map(function (a, i) {
      var hot = a[3] && !s.pick;
      var to = a[3] ? (s.pick ? 'Mon ' + s.pick : '') : 'Mon ' + a[0];
      return '<li class="sh-row' + (hot ? ' hot' : '') + (s.ran ? ' done' : '') + '"><img src="' + IMG + 'car-' + (i + 1) + '.jpg" alt="" width="200" height="150">' +
        '<span class="sh-who"><b>' + a[1] + '</b><small>' + a[2] + (hot ? ' · <em>Mon 1:00 is taken</em>' : '') + '</small></span>' +
        (hot ? '<span class="sh-picks" role="group" aria-label="New time for Dana Romero"><button type="button" data-p="2:00">Mon 2:00</button><button type="button" data-p="3:30">Mon 3:30</button></span>'
             : '<span class="sh-move"><s>Fri ' + a[0] + '</s><span aria-hidden="true">→</span><span class="sh-to">' + to + '</span></span>') + '</li>';
    }).join('');
    var C = 2 * Math.PI * 52, off = 0;
    var arcs = [[6, '#FF5B1F'], [6, '#FFB59A'], [1, '#16171A']].map(function (p) {
      var a = '<circle cx="64" cy="64" r="52" fill="none" stroke="' + p[1] + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (C * p[0] / 13 - 4).toFixed(1) + ' ' + C.toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '"/>';
      off += C * p[0] / 13; return a;
    }).join('');
    var bars = load.map(function (b, i) {
      return '<div class="sh-bar" title="' + HRS[i] + '"><i class="new' + (s.ran ? '' : ' plan') + '" style="height:' + b[1] * 22 + 'px"></i><i style="height:' + b[0] * 15 + 'px"></i><span>' + HRS[i] + '</span></div>';
    }).join('');
    var status = s.ran ? 'Done 4:13 PM' : s.pick ? 'Ready to run' : 'Needs 1 answer';
    root.innerHTML =
      '<aside class="sh-side" aria-hidden="true"><span class="sh-logo">S</span><span>' + icon('home') + '</span><span class="on">' + icon('spark') + '</span><span>' + icon('cal') + '</span><span>' + icon('car') + '</span><span>' + icon('msg') + '</span></aside>' +
      '<div class="sh-main"><div class="sh-top"><p class="sh-hi">Good afternoon, Maya<small>Thursday, Dec 18 · Maya’s Auto</small></p><span class="sh-search" aria-hidden="true">Search customers, cars…</span><span class="sh-av" aria-hidden="true">M</span></div>' +
      '<div class="sh-grid">' +
        '<section class="sh-t sh-plan"><div class="sh-h"><b>Shop Assistant</b><span class="sh-chip' + (s.ran ? ' ok' : ' or') + '"><i></i>' + status + '</span></div>' +
          '<p class="sh-ask"><span class="sh-av" aria-hidden="true">M</span><span><b>You · 4:12 PM</b>We’re closed Friday. Move Friday’s appointments to Monday and let the customers know.</span></p>' +
          '<div class="sh-title"><p>Friday <i>→</i> Monday</p><span class="sh-chip">6 cars</span><span class="sh-chip">Same times</span></div>' +
          '<ul class="sh-rows">' + rows + '</ul></section>' +
        '<section class="sh-t sh-photo"><img src="' + IMG + 'shop-floor.jpg" alt="" width="1600" height="807"><span class="sh-tag"><i></i>Fri, Dec 19 · Closed</span>' +
          '<p><b>' + (s.ran ? 'Friday is clear' : '6 cars to move') + '</b>' + (s.ran ? 'Online booking is closed for Friday' : '3 bays · 2 techs on Monday') + '</p></section>' +
        '<section class="sh-t sh-run"><div class="sh-donut"><svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="52" fill="none" stroke="#F1F1F2" stroke-width="14"/>' + arcs + '</svg>' +
          '<p><b>' + (s.ran ? '✓' : '13') + '</b>' + (s.ran ? 'all done' : 'changes') + '</p></div>' +
          '<div><ul class="sh-legend"><li><i style="background:#FF5B1F"></i>Moves<b>6</b></li><li><i style="background:#FFB59A"></i>Texts<b>6</b></li><li><i style="background:#16171A"></i>Close Friday<b>1</b></li></ul>' +
          (s.ran ? '<button type="button" class="sh-go ok" data-reset>Done · Start over</button>'
                 : '<button type="button" class="sh-go" data-go' + (s.pick ? '' : ' disabled') + '>' + (s.pick ? 'Run plan' : 'Pick Dana’s time first') + '</button>') + '</div></section>' +
        '<section class="sh-t sh-load"><div class="sh-h"><b>Monday, Dec 22 · bay load</b><span class="sh-keys"><span class="sh-chip"><i class="grey"></i>Already booked</span><span class="sh-chip or"><i></i>' + (s.ran ? 'Moved from Friday' : 'Will move here') + '</span></span></div>' +
          '<div class="sh-bars">' + bars + '</div></section>' +
      '</div></div>';
  }
  root.addEventListener('click', function (e) {
    var p = e.target.closest('[data-p]');
    if (p) { s.pick = p.dataset.p; draw(); root.querySelector('[data-go]').focus(); return; }
    if (e.target.closest('[data-go]')) { s.ran = true; draw(); root.querySelector('[data-reset]').focus(); return; }
    if (e.target.closest('[data-reset]')) { s = { pick: null, ran: false }; draw(); }
  });
  draw();
})();
