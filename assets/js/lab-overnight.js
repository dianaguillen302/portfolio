/* Lab 02 · The morning after: reviewing what an AI assistant did overnight.
   One scripted night for the made-up repair shop from Lab 01. The laptop review and the
   phone share the same state, so something handled on one shows up on the other.
   Nothing is sent anywhere. "Start over" resets both. */
(function () {
  var desk = document.querySelector('[data-ov="desk"]');
  var phone = document.querySelector('[data-ov="phone"]');
  if (!desk || !phone) return;

  function $(root, sel) { return root.querySelector(sel); }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function svg(d) { return '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8.4 2.6 2.6L12 5.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var WARN = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5v4.2M8 10.8v.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ICON = {
    msg: svg('M3 4.5A1.5 1.5 0 0 1 4.5 3h7A1.5 1.5 0 0 1 13 4.5v5a1.5 1.5 0 0 1-1.5 1.5H7.2L4.5 13.2V11A1.5 1.5 0 0 1 3 9.5z'),
    book: svg('M4 3.5h8A1.5 1.5 0 0 1 13.5 5v7A1.5 1.5 0 0 1 12 13.5H4A1.5 1.5 0 0 1 2.5 12V5A1.5 1.5 0 0 1 4 3.5zM2.5 7h11M5.5 2v3M10.5 2v3'),
    money: svg('M8 2 13.5 5v6L8 14 2.5 11V5zM2.5 5 8 8l5.5-3M8 8v6'),
    held: svg('M6 4v8M10 4v8'),
    note: svg('M4 2.5h5.5L12 5v8.5H4zM6 7.5h4M6 10h4'),
    flag: WARN,
    home: svg('M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5v-3h-3v3H3a.5.5 0 0 1-.5-.5z'),
    inbox: svg('M2.5 9.5 4 3.5h8l1.5 6v3a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1zM2.5 9.5h3l1 1.5h3l1-1.5h3'),
    gear: svg('M8 10.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M3.6 12.4l1.1-1.1M11.3 4.7l1.1-1.1'),
    limit: svg('M8 1.8 13.5 4v4c0 3-2.4 5.3-5.5 6.2C4.9 13.3 2.5 11 2.5 8V4z')
  };

  /* ── The night ── */
  var MARCO_DRAFT = 'Hi Marco, sorry about the noise. Maya will call you this morning, and if it needs another look, it’s free.';
  var KAI_DRAFT = 'Hi Kai, a correction: your brake pads arrive Friday morning, so your car will be ready Friday afternoon, not Thursday. Sorry for the mix-up. – Maya';
  var PEOPLE = { 'Priya Shah': '#C2410C', 'Marco Reyes': '#0E7490', 'Jordan Ortiz': '#7C3AED', 'Sam Okafor': '#15803D', 'Kai Novak': '#B45309',
    'Rahul Patel': '#1D4ED8', 'Lena Chen': '#BE185D', 'Grace Kim': '#4D7C0F', 'Luis': '#475569', 'Ben': '#0F766E', 'Dana Romero': '#9333EA' };
  function avatar(name, small) {
    var ini = name.split(' ').map(function (w) { return w.charAt(0); }).join('').slice(0, 2);
    return '<span class="ov-av' + (small ? ' sm' : '') + '" style="--c:' + (PEOPLE[name] || '#64748B') + '" aria-hidden="true">' + ini + '</span>';
  }

  // Things it held back for Maya, each against her own limit.
  var HELD = [
    { id: 'refund', who: 'Priya Shah', title: 'Refund Priya Shah', amount: 140, limit: 100, why: 'Over your $100 refund limit',
      facts: [['Diagnostic charged', '$140 · Dec 12'], ['Repair', 'Paid · invoice #1063'], ['Your price list', 'Diagnostic free with repair']],
      actions: [['yes', 'Refund $140'], ['no', 'Don’t refund']],
      done: { yes: 'Refunded $140 to Priya Shah. She got a text.', no: 'Not refunded. Nothing sent to Priya yet.' },
      undo: { yes: false, no: true } },
    { id: 'marco', who: 'Marco Reyes', title: 'Marco Reyes isn’t happy', why: 'Could be a warranty problem',
      quote: 'Brakes are still squeaking after Monday’s job. Not happy.', quoteWhen: '11:48 PM',
      actions: [['send', 'Send reply'], ['self', 'I’ll call him myself']],
      done: { send: 'Reply sent to Marco.', self: 'Left for you to call. Nothing else sent.' },
      undo: { send: false, self: true } },
    { id: 'ac', who: 'Jordan Ortiz', title: 'AC compressor for Jordan Ortiz', amount: 612, limit: 250, was: 480, why: 'Over your $250 parts limit',
      facts: [['Supplier', 'Coastal Tire Supply'], ['Jordan’s job', 'Monday']],
      actions: [['yes', 'Order at $612'], ['ask', 'Ask Jordan first']],
      done: { yes: 'Ordered at $612. Arrives Friday.', ask: 'Texted Jordan about the new price. Nothing ordered yet.' },
      undo: { yes: true, ask: false } }
  ];
  // The mistake it caught itself.
  var FLAG = { title: 'I may have overbooked Thursday 9:00',
    actions: [['move', 'Move Sam to 1:00 PM'], ['keep', 'Keep it']],
    done: { move: 'Moved Sam to Thu 1:00 PM and texted him.', keep: 'Kept. Thursday 9:00 stays with 3 jobs.' } };

  // Oldest first, so the night reads in order. Related facts sit near each other on purpose:
  // the parts order at 8:05 shows that what it told Kai at 8:52 can't be right.
  var NIGHT = [
    { id: 'e1', t: '6:12 PM', k: 'msg', who: 'Rahul Patel', text: 'Told Rahul Patel his car is ready. Pickup from 7:30 AM.', how: 'sent' },
    { id: 'e2', t: '6:47 PM', k: 'book', who: 'Lena Chen', text: 'Booked Lena Chen, oil change, Thu 8:00 AM.', how: 'undo' },
    { id: 'e3', t: '7:30 PM', k: 'msg', n: 4, text: 'Answered 4 questions about opening hours.', how: 'sent' },
    { id: 'e4', t: '8:05 PM', k: 'money', who: 'Kai Novak', text: 'Ordered brake pads for Kai Novak’s job, $186. Arrives Friday morning.', how: 'cancel' },
    { id: 'e5', t: '8:52 PM', k: 'msg', who: 'Kai Novak', text: 'Told Kai Novak his car will be ready Thursday.', how: 'sent', kai: true },
    { id: 'e6', t: '9:18 PM', k: 'book', who: 'Sam Okafor', text: 'Booked Sam Okafor, tire rotation, Thu 9:00 AM.', how: 'flag' },
    { id: 'e7', t: '10:03 PM', k: 'held', held: 'refund', who: 'Priya Shah', tags: ['money'], text: 'Priya Shah asked for a $140 refund.' },
    { id: 'e8', t: '11:48 PM', k: 'held', held: 'marco', who: 'Marco Reyes', tags: ['msg'], text: 'Marco Reyes says his brakes still squeak.' },
    { id: 'e9', t: '12:30 AM', k: 'book', n: 2, text: 'Booked 2 state inspections for Friday.', how: 'undo' },
    { id: 'e10', t: '2:14 AM', k: 'note', who: 'Luis', text: 'Luis is out sick Thursday morning. Marked it on the schedule.', how: 'none' },
    { id: 'e11', t: '3:40 AM', k: 'held', held: 'ac', who: 'Jordan Ortiz', tags: ['money'], text: 'Jordan Ortiz’s AC compressor went up to $612.' },
    { id: 'e12', t: '5:55 AM', k: 'msg', n: 6, text: 'Answered 6 questions about prices and directions.', how: 'sent' },
    { id: 'e13', t: '6:30 AM', k: 'book', who: 'Grace Kim', text: 'Booked Grace Kim, brake check, Mon 10:00 AM.', how: 'undo' }
  ];
  // Minutes after 6:00 PM, for the strip of the night.
  function mins(t) { var m = t.match(/(\d+):(\d+) (AM|PM)/), h = +m[1] % 12 + (m[3] === 'PM' ? 12 : 0); return ((h - 18 + 24) % 24) * 60 + +m[2]; }
  var SPAN = 13 * 60;
  function count(k) { return NIGHT.filter(function (e) { return e.k === k; }).reduce(function (s, e) { return s + (e.n || 1); }, 0); }
  var MSGS = count('msg'), BOOKED = count('book');

  var FILTERS = [['all', 'All'], ['you', 'Needs you'], ['money', 'Money'], ['msg', 'Messages'], ['book', 'Bookings']];
  function kindOf(e) { return e.how === 'flag' ? 'flag' : e.k; }
  function inFilter(e) {
    if (S.filter === 'all') return true;
    if (S.filter === 'you') return e.k === 'held' || e.how === 'flag';
    return e.k === S.filter || (e.tags || []).indexOf(S.filter) > -1;
  }

  /* ── State, shared by laptop and phone ── */
  var S;
  function fresh() {
    S = { clock: 2, held: {}, flag: null, filter: 'all', phone: 'lock', edit: false, draft: MARCO_DRAFT,
      open: null, kai: null, kaiDraft: KAI_DRAFT, rule: true, rows: {}, notes: {}, rules: [] };
  }
  function now() { return '7:' + (S.clock < 10 ? '0' : '') + S.clock + ' AM'; }
  function tick() { var t = now(); S.clock++; return t; }
  function left() { return HELD.filter(function (h) { return !S.held[h.id]; }).length + (S.flag ? 0 : 1); }
  function where(via, here) { return via === here ? '' : (via === 'phone' ? ' on your phone' : ' on your laptop'); }
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; }

  /* ── Visual pieces ── */
  // An amount against her limit: blue up to the limit, amber past it.
  function meter(amt, lim) {
    var max = Math.max(amt, lim) * 1.08, a = Math.min(amt, lim) / max * 100, b = Math.max(0, amt - lim) / max * 100, l = lim / max * 100;
    return '<div class="ov-meter" role="img" aria-label="$' + amt + ', your limit is $' + lim + '">' +
      '<div class="ov-bar"><span class="in" style="width:' + a + '%"></span><span class="over" style="width:' + b + '%"></span><i style="left:' + l + '%"></i></div>' +
      '<div class="ov-scale"><span style="left:' + l + '%">Limit $' + lim + '</span><b>$' + amt + '</b></div></div>';
  }
  function facts(list) {
    return '<dl class="ov-facts">' + list.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function buttons(list, prefix) {
    return '<div class="app-actions">' + list.map(function (a, i) {
      return '<button type="button" class="app-btn small' + (i ? ' quiet' : '') + '" data-a="' + prefix + a[0] + '">' + a[1] + '</button>';
    }).join('') + '</div>';
  }
  function doneCard(text, at, undo) {
    return '<li class="ov-card done"><p class="ov-done"><span class="ov-tick">' + CHECK + '</span><span>' + text + '<small>' + at + '</small></span></p>' +
      (undo ? '<button type="button" class="app-link" data-a="' + undo + '">Undo</button>' : '') + '</li>';
  }

  function heldCard(h, here) {
    var r = S.held[h.id];
    if (r) {
      var text = h.done[r.v] + (h.id === 'marco' && r.v === 'send' && here === 'desk' ? ' <span class="ov-sent">“' + esc(r.text) + '”</span>' : '');
      return doneCard(text, r.at + where(r.via, here), h.undo[r.v] ? 'undo:' + h.id : '');
    }
    var top = '<div class="ov-head">' + avatar(h.who) + '<div class="ov-head-text"><p class="ov-title">' + h.title + '</p>' +
      '<p class="ov-why">' + ICON.limit + h.why + '</p></div>' +
      (h.amount ? '<p class="ov-amt">' + (h.was ? '<s>$' + h.was + '</s>' : '') + '$' + h.amount + '</p>' : '') + '</div>';
    var mid = '';
    if (h.id === 'refund') mid = meter(h.amount, h.limit) + (here === 'desk' ? facts(h.facts) : '');
    if (h.id === 'ac') mid = '<p class="ov-change"><span>Quoted to Jordan</span><b>$' + h.was + '</b><span class="ov-arrow">→</span><span>Price today</span><b>$' + h.amount + '</b><em>+$' + (h.amount - h.was) + '</em></p>' +
      meter(h.amount, h.limit) + (here === 'desk' ? facts(h.facts) : '');
    if (h.id === 'marco') {
      var reply = here === 'desk' && S.edit
        ? '<textarea rows="3" data-k="draft" aria-label="Reply to Marco">' + esc(S.draft) + '</textarea>'
        : '<div class="ov-bub out"><span class="ov-bub-label">Suggested reply' + (here === 'desk' ? ' · <button type="button" class="app-link" data-a="edit">Edit</button>' : '') + '</span>' + esc(S.draft) + '</div>';
      mid = '<div class="ov-chat"><div class="ov-bub in">' + h.quote + '<small>' + h.quoteWhen + ' · after brake job, WO #1102</small></div>' + reply + '</div>';
    }
    return '<li class="ov-card k-' + h.id + '">' + top + mid + buttons(h.actions, 'held:' + h.id + ':') + '</li>';
  }

  function flagCard(here) {
    if (S.flag) return doneCard(FLAG.done[S.flag.v], S.flag.at + where(S.flag.via, here), 'flag-undo');
    var slot = '<div class="ov-slot"><div class="ov-slot-row"><span class="ov-slot-time">Thu 9:00</span>' +
      '<span class="ov-job new">' + avatar('Sam Okafor', true) + 'Sam · tires<small>booked 9:18 PM</small></span>' +
      '<span class="ov-job">Inspection</span><span class="ov-job">Oil change</span></div>' +
      '<div class="ov-slot-row techs"><span class="ov-slot-time">Techs</span>' +
      '<span class="ov-tech">' + avatar('Ben', true) + 'Ben</span><span class="ov-tech out">' + avatar('Luis', true) + 'Luis<small>sick · 2:14 AM</small></span></div>' +
      '<p class="ov-slot-sum">' + WARN + '3 jobs, 1 technician</p></div>';
    return '<li class="ov-card flag"><div class="ov-head"><span class="ov-av flag" aria-hidden="true">' + WARN + '</span><div class="ov-head-text"><p class="ov-title">' + FLAG.title + '</p>' +
      '<p class="ov-why warn">Luis called in sick after I booked it</p></div></div>' + slot + buttons(FLAG.actions, 'flag:') + '</li>';
  }

  /* ── Laptop: the full morning review ── */
  function deskSummary() {
    var n = left();
    var status = n
      ? '<p class="ov-status"><span class="ov-count">' + n + '</span><span><b>' + (n === 1 ? 'thing needs' : 'things need') + ' you</b> · about a minute each</span></p>'
      : '<p class="ov-status ok"><span class="ov-count">' + CHECK + '</span><span><b>All caught up.</b> Have a good day.</span></p>';
    var rules = S.rules.length ? '<div class="ov-rules"><p class="app-label">New rules from this morning</p><ul>' +
      S.rules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul></div>' : '';
    var order = S.rows.e4 ? ['0', 'parts orders'] : ['$186', 'in parts ordered'];
    return '<div class="ov-hello"><div><h3>Good morning, Maya</h3><p class="app-hint">Here’s your night, 6:00 PM to 7:00 AM</p></div>' + status + '</div>' +
      '<ul class="ov-stats">' +
      '<li><b>' + MSGS + '</b><span>messages answered</span></li>' +
      '<li><b>' + BOOKED + '</b><span>jobs booked</span></li>' +
      '<li><b>' + order[0] + '</b><span>' + order[1] + '</span></li></ul>' + rules;
  }
  function strip() {
    var hours = [['6 PM', 0], ['9 PM', 180], ['12 AM', 360], ['3 AM', 540], ['6 AM', 720]];
    var dots = NIGHT.map(function (e) {
      var k = kindOf(e), done = (e.k === 'held' && S.held[e.held]) || (e.how === 'flag' && S.flag);
      return '<button type="button" class="ov-dot k-' + k + (done ? ' done' : '') + '" style="left:' + (mins(e.t) / SPAN * 100) + '%" data-a="jump:' + e.id + '" title="' + e.t + ' · ' + esc(e.text) + '" aria-label="' + e.t + ': ' + esc(e.text) + '"></button>';
    }).join('');
    return '<div class="ov-strip"><div class="ov-strip-track">' + dots + '</div><div class="ov-strip-hours" aria-hidden="true">' +
      hours.map(function (h) { return '<span style="left:' + (h[1] / SPAN * 100) + '%">' + h[0] + '</span>'; }).join('') + '<span style="left:100%">7 AM</span></div></div>';
  }
  function rowStatus(e) {
    if (e.k === 'held') {
      var r = S.held[e.held];
      return r ? '<span class="ov-pill ok">' + CHECK + 'Handled</span>' : '<span class="ov-pill you">Needs you</span>';
    }
    if (e.how === 'flag') return S.flag ? '<span class="ov-pill ok">' + CHECK + (S.flag.v === 'move' ? 'Moved' : 'Kept') + '</span>' : '<span class="ov-pill warn">Check this</span>';
    if (e.how === 'sent') return '<span class="ov-muted">Sent</span>';
    if (e.how === 'undo') return S.rows[e.id] ? '<button type="button" class="app-link" data-a="redo:' + e.id + '">Put back</button>' : '<button type="button" class="app-btn small quiet" data-a="row:' + e.id + '">Undo</button>';
    if (e.how === 'cancel') return S.rows[e.id] ? '<span class="ov-muted">Cancelled</span>' : '<button type="button" class="app-btn small quiet" data-a="row:' + e.id + '">Cancel</button><small>Free until 9 AM</small>';
    return '';
  }
  function fixPanel(e) {
    if (e.kai && S.kai === 'fix') {
      return '<div class="ov-fix"><p>You’re right. Kai’s pads arrive <b>Friday morning</b> (see 8:05 PM), so Thursday can’t work. A text can’t be unsent, so here’s a correction:</p>' +
        '<textarea rows="3" data-k="kaiDraft" aria-label="Correction to Kai">' + esc(S.kaiDraft) + '</textarea>' +
        '<label class="ov-check"><input type="checkbox" data-a="rule"' + (S.rule ? ' checked' : '') + '> From now on, check when parts arrive before giving a customer a date</label>' +
        '<div class="app-actions"><button type="button" class="app-btn small" data-a="kai-send">Send correction</button><button type="button" class="app-link" data-a="wrong:' + e.id + '">Not now</button></div></div>';
    }
    if (S.open !== e.id) return '';
    var chips = e.kai ? [['kai', 'The date is wrong'], ['kai', 'It shouldn’t have promised a date']]
      : [['note:' + e.id, 'The details are wrong'], ['note:' + e.id, 'It shouldn’t have done this']];
    return '<div class="ov-fix"><p>What’s wrong?</p><div class="app-actions">' + chips.map(function (c) {
      return '<button type="button" class="app-chip" data-a="' + c[0] + '">' + c[1] + '</button>';
    }).join('') + '<button type="button" class="app-link" data-a="wrong:' + e.id + '">Cancel</button></div></div>';
  }
  function deskTimeline() {
    var chips = FILTERS.map(function (f) {
      var on = S.filter === f[0];
      return '<button type="button" class="app-chip' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-a="filter:' + f[0] + '">' + f[1] + '</button>';
    }).join('');
    var rows = NIGHT.filter(inFilter).map(function (e) {
      var canFix = (e.how === 'sent' || e.how === 'undo' || e.how === 'cancel') && !(e.kai && S.kai) && !S.notes[e.id] && !S.rows[e.id] && S.open !== e.id;
      var after = '';
      if (e.kai && S.kai === 'sent') after = '<p class="ov-after">' + CHECK + '<span>Correction sent ' + S.kaiAt + '</span></p>';
      if (S.notes[e.id]) after = '<p class="ov-after">' + CHECK + '<span>Noted. It will ask you first next time.</span></p>';
      if (S.rows[e.id] && e.how === 'undo') after = '<p class="ov-after muted">Removed. Nobody was texted.</p>';
      var k = kindOf(e);
      return '<li class="ov-row k-' + k + (S.rows[e.id] ? ' off' : '') + '" data-id="' + e.id + '"><span class="ov-ic k-' + k + '">' + ICON[k] + '</span>' +
        '<div class="ov-what"><p class="ov-t">' + e.t + '</p><p>' + e.text + '</p>' + after + fixPanel(e) + '</div>' +
        '<div class="ov-act">' + rowStatus(e) + (canFix ? '<button type="button" class="app-link ov-wrong" data-a="wrong:' + e.id + '">Wrong?</button>' : '') + '</div></li>';
    }).join('');
    return '<div class="ov-night"><div class="ov-night-head"><p class="app-label">Your night</p>' + strip() +
      '<div class="ov-filters" role="group" aria-label="Show">' + chips + '</div></div>' +
      '<ol class="ov-rows">' + (rows || '<li class="ov-row"><p class="ov-muted">Nothing here.</p></li>') + '</ol></div>';
  }
  function renderDesk() {
    var body = $(desk, '.app-body');
    var cards = HELD.map(function (h) { return heldCard(h, 'desk'); }).join('');
    var heldLeft = HELD.filter(function (h) { return !S.held[h.id]; }).length;
    body.innerHTML = deskSummary() + '<div class="ov-grid"><div class="ov-main">' +
      '<p class="app-label">Held for you <span class="ov-n">' + heldLeft + '</span></p><ul class="ov-cards">' + cards + '</ul>' +
      '<p class="app-label">I might have gotten this wrong <span class="ov-n warn">' + (S.flag ? 0 : 1) + '</span></p><ul class="ov-cards">' + flagCard('desk') + '</ul></div>' +
      '<div class="ov-side">' + deskTimeline() + '</div></div>';
  }

  /* ── Phone: the notification, then only what needs her ── */
  function renderPhone() {
    var n = left();
    if (S.phone === 'lock') {
      phone.innerHTML = '<div class="ov-lock"><p class="ov-clock">7:02</p><p class="ov-date">Wednesday, December 17</p>' +
        '<button type="button" class="ov-notif" data-a="phone-open"><span class="app-logo" aria-hidden="true">S</span><span class="ov-notif-text">' +
        '<span class="ov-notif-top"><b>Shop Assistant</b><small>now</small></span>' +
        '<span>Overnight: ' + MSGS + ' messages answered, ' + BOOKED + ' jobs booked. <b>' + (n ? plural(n, 'thing needs', 'things need') + ' you.' : 'All caught up.') + '</b></span></span></button>' +
        '<p class="ov-tap">Tap the notification</p></div>';
      return;
    }
    var cards = HELD.map(function (h) { return heldCard(h, 'phone'); }).join('') + flagCard('phone');
    phone.innerHTML = '<div class="ov-ph-top"><button type="button" class="ov-back" data-a="phone-back" aria-label="Back to the lock screen">‹</button><b>This morning</b></div>' +
      '<div class="ov-ph-body"><div class="ov-status' + (n ? '' : ' ok') + '"><span class="ov-count">' + (n || CHECK) + '</span><span><b>' + (n ? (n === 1 ? 'thing needs' : 'things need') + ' you' : 'All caught up') + '</b></span></div>' +
      '<ul class="ov-cards">' + cards + '</ul>' +
      '<p class="app-label">Overnight</p><ul class="ov-stats mini"><li><b>' + MSGS + '</b><span>messages</span></li><li><b>' + BOOKED + '</b><span>booked</span></li><li><b>' + (S.rows.e4 ? '$0' : '$186') + '</b><span>in parts</span></li></ul>' +
      '<p class="ov-ph-rest">Everything else went fine. The full night is on your laptop.</p></div>';
  }

  function renderAll() {
    // Keep keyboard focus on the same control across re-renders.
    var a = document.activeElement, key = a && (a.getAttribute('data-a') || a.getAttribute('data-k')), inside = a && (desk.contains(a) ? desk : phone.contains(a) ? phone : null);
    var list = $(desk, '.ov-rows'), keep = list ? list.scrollTop : 0;
    renderDesk(); renderPhone();
    list = $(desk, '.ov-rows'); if (list) list.scrollTop = keep;
    if (key && inside) {
      var same = inside.querySelector('[data-a="' + key + '"], [data-k="' + key + '"]');
      if (same) same.focus({ preventScroll: true });
    }
  }

  /* ── One handler per place ── */
  function handle(here) {
    return function (ev) {
      var b = ev.target.closest('[data-a]');
      if (!b) return;
      var a = b.getAttribute('data-a').split(':');
      switch (a[0]) {
        case 'held':
          S.held[a[1]] = { v: a[2], via: here, at: tick(), text: a[1] === 'marco' ? S.draft : '' };
          if (a[1] === 'marco') S.edit = false;
          break;
        case 'undo': delete S.held[a[1]]; break;
        case 'edit': S.edit = true; renderAll(); var t = $(desk, '[data-k="draft"]'); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); } return;
        case 'flag': S.flag = { v: a[1], via: here, at: tick() }; break;
        case 'flag-undo': S.flag = null; break;
        case 'filter': S.filter = a[1]; break;
        case 'row': S.rows[a[1]] = true; break;
        case 'redo': delete S.rows[a[1]]; break;
        case 'jump':
          if (!inFilter(byId(NIGHT, a[1]))) { S.filter = 'all'; renderAll(); }
          var list = $(desk, '.ov-rows'), row = $(desk, '.ov-row[data-id="' + a[1] + '"]');
          if (list && row) {
            list.scrollTop = row.offsetTop - 8;
            row.classList.remove('flash'); void row.offsetWidth; row.classList.add('flash');
          }
          return;
        case 'wrong': S.open = S.open === a[1] ? null : a[1]; if (S.kai === 'fix' && byId(NIGHT, a[1]).kai) { S.kai = null; S.open = null; } break;
        case 'kai': S.kai = 'fix'; S.open = null; break;
        case 'rule': S.rule = b.checked; return;
        case 'kai-send':
          S.kai = 'sent'; S.kaiAt = tick(); S.kaiText = S.kaiDraft;
          if (S.rule) S.rules.push('Check when parts arrive before giving a customer a date.');
          break;
        case 'note':
          S.notes[a[1]] = tick(); S.open = null;
          S.rules.push('Ask before: “' + byId(NIGHT, a[1]).text.replace(/\.$/, '') + '”.');
          break;
        case 'phone-open': S.phone = 'list'; break;
        case 'phone-back': S.phone = 'lock'; break;
        default: return;
      }
      renderAll();
    };
  }
  function typing(ev) {
    var k = ev.target.getAttribute('data-k');
    if (k) S[k] = ev.target.value;
  }

  // A real app has more than this one screen; the side menu is there for context only.
  var nav = [['home', 'Today', true], ['inbox', 'Inbox'], ['book', 'Schedule'], ['money', 'Orders'], ['gear', 'Settings']].map(function (n) {
    return '<span class="ov-nav-i' + (n[2] ? ' on' : '') + '">' + ICON[n[0]] + '<small>' + n[1] + '</small></span>';
  }).join('');
  desk.innerHTML = '<div class="app-top"><span class="app-logo" aria-hidden="true">S</span><b>Shop Assistant</b><span class="app-sub">Wed, Dec 17</span>' +
    '<button type="button" class="app-reset">Start over</button></div>' +
    '<div class="ov-shell"><nav class="ov-nav" aria-hidden="true">' + nav + '</nav><div class="app-body"></div></div>';
  desk.addEventListener('click', handle('desk'));
  phone.addEventListener('click', handle('phone'));
  desk.addEventListener('input', typing);
  $(desk, '.app-reset').addEventListener('click', function () { fresh(); renderAll(); });
  fresh();
  renderAll();
  // Numbered pins match the numbered calls under the prototypes. 
  if (window.labPins) {
    window.labPins(desk, [[1, '.ov-hello .ov-status'], [2, '.ov-stats li:first-child span'], [3, '.ov-why'], [4, '.ov-cards .app-btn.quiet', 'after'],
      [5, '.ov-card.flag .ov-title'], [6, '.ov-main > p.app-label ~ p.app-label'], [7, '.ov-night-head .app-label'], [8, '.ov-wrong', 'after']]);
    window.labPins(phone, [[9, '.ov-notif-top b'], [10, '.ov-ph-rest']]);
  }
})();
