/* Lab 02 · The morning after: Night Desk, an assistant on a small hotel's night shift.
   One scripted night at The Juniper, a made-up 12-room hotel. The phone deals what it held
   back as cards; the timeline, the room board and the counts around it follow her choices.
   Nothing is sent anywhere. "Start over" resets everything. */
(function () {
  var root = document.querySelector('[data-nd]');
  if (!root) return;
  var IMG = root.dataset.img;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still\b/.test(location.search);
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // What it held back. [title, amount, where, why it held back, context, main choice, safe choice, result main, result safe, room on the board]
  var CARDS = [
    ['Refund Anna Weber', '$180', 'Room 6', 'Over your $100 refund limit', 'She left a day early because her flight changed. She asked for the last night back.', 'Refund $180', 'Offer a credit', 'Refunded', 'Credit offered', 6],
    ['Room 4 is too noisy', '', 'Room 4', 'An upgrade is over your $50 limit', 'Tom Reyes wrote at 12:48 AM. The only quiet room left is the suite, $90 more a night.', 'Upgrade him free', 'Move him tomorrow', 'Moved to the suite', 'Moving tomorrow', 4],
    ['A wedding wants 6 rooms', '', 'Jun 13–15', 'Group prices are yours to set', 'Lucia Ortiz is planning her sister’s wedding and asked to hold 6 rooms for two nights.', 'Hold 6 rooms', 'I’ll reply', 'Held until Friday', 'On your list', 0],
    ['Room 3 may be double-booked', '', 'Saturday', 'I might have gotten this wrong', 'I booked it on our site at 2:40 AM. Booking.com may have sold it a minute earlier.', 'Move to Room 8', 'Leave it', 'Moved to Room 8', 'Left as is', 3]
  ];
  // The night in order. held: index into CARDS. sent: a message it sent a guest, which she can flag.
  var NIGHT = [
    { t: '11:20 PM', what: 'Let in a late arrival, Room 2', sent: 'Hi Mia, welcome! Your door code is 4471. Room 2 is up the stairs on the left.' },
    { t: '12:05 AM', what: 'Anna Weber asked for a refund', held: 0 },
    { t: '12:48 AM', what: 'Room 4 says it’s too noisy', held: 1 },
    { t: '1:30 AM', what: 'Told Leo Park about the rooftop bar', sent: 'Hi Leo, the rooftop bar opens at 7 PM tonight. Drinks are on the house for guests until 8.', wrong: true },
    { t: '2:40 AM', what: 'Booked Room 3 for Saturday', held: 3 },
    { t: '5:10 AM', what: 'A wedding asked for 6 rooms', held: 2 },
    { t: '6:30 AM', what: 'Sent the breakfast list to the kitchen' }
  ];
  var FIX = 'Hi Leo, a correction from The Juniper: the rooftop bar is closed this week for a private event. Sorry for the mix-up. A drink at the lobby bar is on us tonight.';
  // Tonight: in = guests in, arr = arriving today, '' = free
  var ROOMS = ['in', 'in', 'arr', 'in', 'in', 'in', '', 'in', 'in', 'arr', '', 'in'];
  var s;
  function reset() { s = { i: 0, res: {}, open: null, fixed: false, rule: true, typed: {}, locked: !still, opening: false }; }

  function draw() {
    var left = CARDS.length - s.i;
    var heldDone = function (k) { return s.res[k] != null; };
    var night = NIGHT.map(function (n, k) {
      var cls = n.held != null ? 'held' + (heldDone(n.held) ? ' done' : '') : n.sent ? 'sent' : '';
      var what = n.held != null && heldDone(n.held) ? n.what + ' · <b>' + s.res[n.held] + '</b>' : n.what;
      if (n.wrong && s.fixed) what += ' · <b>Corrected</b>';
      var flag = n.sent && !(n.wrong && s.fixed) ? '<button type="button" class="nd-wrong" data-wrong="' + k + '" aria-expanded="' + (s.open === k) + '">Wrong?</button>' : '';
      var panel = '';
      if (s.open === k) {
        panel = '<div class="nd-fix"><p class="nd-said">It said: “' + esc(n.sent) + '”</p>' + (n.wrong
          ? '<p class="nd-lbl">Correction to send Leo</p><p class="nd-draft">' + esc(FIX) + '</p><label class="nd-rule"><input type="checkbox" data-rule' + (s.rule ? ' checked' : '') + '> Remember: the rooftop is closed until Sunday</label><div class="nd-fix-acts"><button type="button" class="main" data-send>Send correction</button><button type="button" data-close>Cancel</button></div>'
          : '<p class="nd-lbl">What should it have said?</p><textarea rows="2" data-type="' + k + '" aria-label="What it should have said">' + esc(s.typed[k] || '') + '</textarea><div class="nd-fix-acts"><button type="button" class="main" data-send-other' + ((s.typed[k] || '').trim() ? '' : ' disabled') + '>Send correction</button><button type="button" data-close>It was right</button></div>') + '</div>';
      }
      return '<li class="' + cls + '"><i aria-hidden="true"></i><time>' + n.t + '</time><span>' + what + flag + '</span>' + panel + '</li>';
    }).join('');
    var rooms = ROOMS.map(function (r, k) {
      var n = k + 1, flag = CARDS.some(function (c, j) { return c[9] === n && !heldDone(j); });
      return '<span class="' + (flag ? 'flag' : r) + '">' + n + '</span>';
    }).join('');
    var deck = '';
    if (left) {
      for (var k = CARDS.length - 1; k >= s.i; k--) {
        var c = CARDS[k], d = k - s.i;
        deck += '<article class="nd-card' + (d === 0 ? ' nd-front' : '') + '" data-k="' + k + '" style="transform:translateY(' + d * 12 + 'px) scale(' + (1 - d * .05) + ');z-index:' + (10 - d) + (d > 2 ? ';opacity:0' : '') + '"' +
          (d ? ' aria-hidden="true"' : ' tabindex="0" aria-label="' + esc(c[0] + '. ' + c[3] + '. Arrow right: ' + c[5] + '. Arrow left: ' + c[6] + '.') + '"') + '>' +
          (d === 0 ? '<span class="nd-stamp r" aria-hidden="true">' + c[5] + '</span><span class="nd-stamp l" aria-hidden="true">' + c[6] + '</span>' : '') +
          '<div class="nd-im"><img src="' + IMG + 'hotel-' + (k + 1) + '.jpg" alt="" width="700" height="420" draggable="false"><span class="nd-where">' + c[2] + '</span><span class="nd-tag">' + c[3] + '</span></div>' +
          '<div class="nd-bd"><h4>' + c[0] + (c[1] ? ' <em>' + c[1] + '</em>' : '') + '</h4><p>' + c[4] + '</p>' +
          (d === 0 ? '<div class="nd-acts"><button type="button" class="main" data-a="7">' + c[5] + '</button><button type="button" data-a="8">' + c[6] + '</button></div>' : '') + '</div></article>';
      }
    } else deck = '<div class="nd-allset"><div><span class="nd-sun" aria-hidden="true"></span><b>You’re all set</b><small>Breakfast starts at 7:30. Have a good day, Nora.</small></div></div>';
    var decided = Object.keys(s.res).length;
    // The room's light follows her morning: night while things wait, full sun once she's done.
    var scene = root.closest('.nd-scene');
    if (scene) { scene.style.setProperty('--day', s.locked ? 0 : (.15 + decided / CARDS.length * .85).toFixed(3)); scene.classList.toggle('nd-sunup', !left); }
    root.innerHTML =
      '<div class="nd-col nd-l">' +
        '<div class="nd-fc nd-slept"><h3>While you slept <span>11 PM – 7 AM</span></h3><div class="nd-stats"><div><b>14</b><small>guest messages answered</small></div><div><b>4</b><small>rooms booked, $1,280</small></div><div><b>2</b><small>late arrivals let in</small></div></div></div>' +
        '<div class="nd-fc nd-night"><h3>The night <span>' + decided + ' of 4 decided</span></h3><ol class="nd-tl">' + night + '</ol></div>' +
      '</div>' +
      '<div class="nd-phone"><div class="nd-screen"><div class="nd-island" aria-hidden="true"></div>' +
        (s.locked ? '<div class="nd-lock"><img src="' + IMG + 'hotel-room.jpg" alt="" draggable="false"><p class="nd-lock-t"><span>Wednesday, December 17</span><b>7:00</b></p>' +
          '<button type="button" class="nd-lock-n" data-unlock><span class="nd-logo" aria-hidden="true">N</span><span><b>Night Desk <small>now</small></b>4 things need you before breakfast. Tap to review.</span></button>' +
          '<p class="nd-lock-hint" aria-hidden="true">Tap the notification</p></div></div></div>' : '<div class="nd-app' + (s.opening ? ' opening' : '') + '">') +
        (s.locked ? '' : '<div class="nd-ph-h"><p><small>7:02 AM · Breakfast at 7:30</small>Good morning, Nora</p><span class="nd-cnt" aria-live="polite">' + (left ? left + ' need you' : 'Done') + '</span></div>' +
        '<div class="nd-deck">' + deck + '</div>' +
        '<div class="nd-dots" aria-hidden="true">' + CARDS.map(function (c, k) { return '<i class="' + (k === s.i ? 'on' : k < s.i ? 'past' : '') + '"></i>'; }).join('') + '</div>' +
        (left ? '<p class="nd-hint" aria-hidden="true"><span>← ' + esc(CARDS[s.i][6]) + '</span><span>Swipe</span><span>' + esc(CARDS[s.i][5]) + ' →</span></p>' : '') +
        '<button type="button" class="nd-reset" data-reset>Start over</button></div></div></div>') +
      '<div class="nd-col nd-r">' +
        '<div class="nd-notif"><span class="nd-logo" aria-hidden="true">N</span><div><b>Night Desk · 7:00 AM</b><small>' + (left ? left + (left === 1 ? ' thing needs' : ' things need') + ' you before breakfast.' : 'All decided. The hotel is ready.') + '</small></div></div>' +
        '<div class="nd-fc nd-board"><h3>The Juniper · 12 rooms <span>Tonight</span></h3><div class="nd-rooms" role="img" aria-label="Room board. ' + CARDS.filter(function (c, j) { return c[9] && !heldDone(j); }).length + ' rooms need you.">' + rooms + '</div>' +
          '<div class="nd-keys"><span><i class="in"></i>Guests in</span><span><i class="arr"></i>Arriving</span><span><i></i>Free</span><span><i class="flag"></i>Needs you</span></div></div>' +
      '</div>';
  }

  root.addEventListener('click', function (e) {
    var t = e.target;
    if (drag && drag.moved) return;
    var a = t.closest('[data-a]');
    if (a) { decide(+a.dataset.a); return; }
    if (t.closest('[data-unlock]')) { s.locked = false; s.opening = !still; draw(); s.opening = false; focusDeck(); return; }
    var w = t.closest('[data-wrong]');
    if (w) { var n = +w.dataset.wrong; s.open = s.open === n ? null : n; draw(); var f = root.querySelector('.nd-fix button, .nd-fix textarea'); if (f) f.focus(); return; }
    if (t.closest('[data-send]')) { s.fixed = true; s.open = null; draw(); return; }
    if (t.closest('[data-send-other]')) { s.open = null; draw(); return; }
    if (t.closest('[data-close]')) { s.open = null; draw(); return; }
    if (t.closest('[data-reset]')) { reset(); draw(); }
  });
  root.addEventListener('change', function (e) { if (e.target.matches('[data-rule]')) s.rule = e.target.checked; });
  root.addEventListener('input', function (e) {
    var ta = e.target.closest('[data-type]'); if (!ta) return;
    s.typed[ta.dataset.type] = ta.value;
    var b = root.querySelector('[data-send-other]'); if (b) b.disabled = !ta.value.trim();
  });
  // Decide the front card: 7 = main choice (flies right), 8 = safe choice (flies left).
  var busy = false;
  function decide(choice, fromX) {
    if (busy || s.i >= CARDS.length) return;
    var card = root.querySelector('.nd-front'), k = s.i;
    s.res[k] = CARDS[k][choice];
    if (still || !card) { s.i++; draw(); focusDeck(); return; }
    busy = true;
    var dir = choice === 7 ? 1 : -1, x = (fromX || 0);
    card.style.transition = 'transform .42s cubic-bezier(.2,.7,.3,1), opacity .42s ease';
    card.style.transform = 'translateX(' + (dir * 460 + x * .2) + 'px) rotate(' + dir * 18 + 'deg)';
    card.style.opacity = '0';
    card.classList.add(dir > 0 ? 'pick-r' : 'pick-l');
    root.querySelectorAll('.nd-front button').forEach(function (b) { b.disabled = true; });
    setTimeout(function () { busy = false; s.i++; draw(); focusDeck(); }, 360);
  }
  // Swipe the front card with a finger or the mouse. It tilts as it moves and springs back if let go early.
  var drag = null;
  root.addEventListener('pointerdown', function (e) {
    var card = e.target.closest('.nd-front');
    if (!card || busy || e.target.closest('button') || e.button > 0) return;
    drag = { card: card, x0: e.clientX, y0: e.clientY, dx: 0, moved: false, id: e.pointerId };
    card.style.transition = 'none';
  });
  root.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; } // a vertical scroll, not a swipe
      drag.moved = true;
      try { drag.card.setPointerCapture(e.pointerId); } catch (err) {}
    }
    drag.dx = dx;
    var p = Math.max(-1, Math.min(1, dx / 120));
    drag.card.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 18 + 'deg)';
    drag.card.style.setProperty('--r', Math.max(0, p));
    drag.card.style.setProperty('--l', Math.max(0, -p));
  });
  function endDrag(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    var d = drag;
    if (Math.abs(d.dx) > 110) { decide(d.dx > 0 ? 7 : 8, d.dx); }
    else if (d.moved) {
      d.card.style.transition = 'transform .5s cubic-bezier(.3,1.6,.5,1)';
      d.card.style.transform = 'translateY(0) scale(1)';
      d.card.style.setProperty('--r', 0); d.card.style.setProperty('--l', 0);
    }
    setTimeout(function () { drag = null; }, 0);
  }
  root.addEventListener('pointerup', endDrag);
  root.addEventListener('pointercancel', endDrag);
  root.addEventListener('keydown', function (e) {
    if (!e.target.classList || !e.target.classList.contains('nd-front')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); decide(7); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); decide(8); }
  });

  // Keep keyboard users on the deck; don't draw a focus ring for mouse and touch.
  var kb = false;
  root.addEventListener('keydown', function () { kb = true; }, true);
  root.addEventListener('pointerdown', function () { kb = false; }, true);
  function focusDeck() { if (!kb) return; var b = root.querySelector('.nd-front') || root.querySelector('[data-reset]'); if (b && !s.locked) b.focus({ preventScroll: true }); }

  reset();
  draw();
  if (window.labPins) labPins(root, [
    [1, '.nd-cnt', 'after'], [2, '.nd-slept h3'],
    [3, '.nd-dots', 'in'], [4, '.nd-front [data-a="8"]'],
    [5, '.nd-front[data-k="0"] .nd-tag'], [6, '.nd-front[data-k="2"] .nd-tag'],
    [7, '.nd-front[data-k="3"] .nd-tag'],
    [8, '.nd-tl .nd-wrong', 'after'], [9, '.nd-fix .nd-lbl'],
    [10, '.nd-board h3']
  ]);
})();
