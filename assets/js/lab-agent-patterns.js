/* Lab 01 · Designing AI that does the work: nine working patterns.
   Each pattern is a small scripted prototype of an assistant for a made-up car repair shop.
   Nothing is sent anywhere. Each prototype has "Start over" to reset it. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still\b/.test(location.search);
  function wait(ms) { return new Promise(function (r) { setTimeout(r, still ? 0 : ms); }); }
  function $(root, sel) { return root.querySelector(sel); }
  function $$(root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  var you = function (t) { return '<p class="app-you">' + t + '</p>'; };
  var bot = function (t, cls) { return '<div class="app-bot' + (cls ? ' ' + cls : '') + '">' + t + '</div>'; };
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 8.4 2.6 2.6L12 5.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  // Car photos (Unsplash) for the appointment rows, next to this script's folder.
  var IMG = ((document.currentScript && document.currentScript.src) || '').replace(/js\/lab-agent-patterns\.js.*$/, 'img/lab/');
  var WARN = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5v4.2M8 10.8v.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  // Every prototype sits in the same app frame, so they read as one product.
  function frame(root, sub, init) {
    root.innerHTML = '<div class="app-top"><span class="app-logo" aria-hidden="true">S</span><b>Shop Assistant</b><span class="app-sub">' + sub + '</span>' +
      '<button type="button" class="app-reset">Start over</button></div><div class="app-body"></div>';
    // A fresh body on every start, so no click handlers pile up across resets.
    function start() {
      var old = $(root, '.app-body'), body = old.cloneNode(false);
      old.parentNode.replaceChild(body, old);
      init(body, root);
    }
    $(root, '.app-reset').addEventListener('click', function () { root.dataset.gen = (+root.dataset.gen || 0) + 1; start(); });
    root.dataset.gen = 0;
    start();
  }
  // Long-running demos stop when "Start over" is pressed.
  function alive(root, run) { return +root.dataset.gen === run; }

  var P = {};

  /* ── 01 · Show the plan before acting ── */
  P.plan = function (body) {
    var appts = [
      { t: '8:00', svc: 'Oil change', who: 'Lena Chen' },
      { t: '9:30', svc: 'Brake check', who: 'Rahul Patel' },
      { t: '11:00', svc: 'Tire rotation', who: 'Sam Okafor' },
      { t: '1:00', svc: 'State inspection', who: 'Dana Romero', conflict: true },
      { t: '2:30', svc: 'AC check', who: 'Jordan Ortiz' },
      { t: '4:00', svc: 'Battery test', who: 'Kai Novak' }
    ];
    var s = { on: appts.map(function () { return true; }), text: true, block: true, choice: null,
      msg: 'Hi {name}, the shop is closed this Friday. Your {service} is moved to Monday, Dec 22 at {time}. Reply CHANGE to pick another time.' };
    body.innerHTML = you('We’re closed Friday. Move Friday’s appointments to Monday and let the customers know.') +
      bot('Here’s my plan. Nothing happens until you run it.') + '<div class="plan" data-plan></div>';
    var box = $(body, '[data-plan]');

    function render() {
      var rows = appts.map(function (a, i) {
        var to = a.conflict ? (s.choice === 'ask' ? 'Dana picks a time' : s.choice ? 'Mon ' + s.choice : '<span class="pl-warn">' + WARN + 'Mon 1:00 is taken</span>') : 'Mon ' + a.t;
        var pick = a.conflict && s.on[i] ? '<div class="pl-pick" role="group" aria-label="New time for Dana Romero"><span>Pick a time:</span>' +
          ['2:00', '3:30', 'ask'].map(function (c) {
            return '<button type="button" class="app-chip' + (s.choice === c ? ' on' : '') + '" data-choice="' + c + '" aria-pressed="' + (s.choice === c) + '">' + (c === 'ask' ? 'Let Dana pick' : 'Mon ' + c) + '</button>';
          }).join('') + '</div>' : '';
        return '<li class="pl-appt' + (s.on[i] ? '' : ' off') + (a.conflict ? ' conflict' : '') + '"><label><input type="checkbox" data-appt="' + i + '"' + (s.on[i] ? ' checked' : '') + '>' +
          '<img class="pl-car" src="' + IMG + 'car-' + (i + 1) + '.jpg" alt="" width="200" height="150">' +
          '<span class="pl-when">Fri ' + a.t + ' → ' + to + '</span><span class="pl-what">' + a.svc + ' · ' + a.who + '</span></label>' + pick + '</li>';
      }).join('');
      var sample = s.msg.replace('{name}', 'Lena').replace('{service}', 'oil change').replace('{time}', '8:00');
      box.innerHTML = '<ol class="pl-steps">' +
        '<li><label class="pl-step"><input type="checkbox" checked disabled><span>Move appointments from <b>Fri, Dec 19</b> to <b>Mon, Dec 22</b></span></label><ul class="pl-appts">' + rows + '</ul></li>' +
        '<li><label class="pl-step"><input type="checkbox" data-step="text"' + (s.text ? ' checked' : '') + '><span>Text each customer their new time</span></label>' +
        (s.text ? '<details class="pl-msg"><summary>See or edit the message</summary><textarea rows="3" data-msg aria-label="Message template">' + esc(s.msg) + '</textarea><p class="pl-sample">Lena will get: “' + esc(sample) + '”</p></details>' : '') + '</li>' +
        '<li><label class="pl-step"><input type="checkbox" data-step="block"' + (s.block ? ' checked' : '') + '><span>Block Friday so nobody can book it online</span></label></li>' +
        '</ol><div class="app-actions"><button type="button" class="app-btn" data-run></button><span class="app-hint" data-hint></span></div>';
      button();
    }
    function button() {
      var moving = appts.filter(function (a, i) { return s.on[i] && !(a.conflict && s.choice === 'ask'); }).length;
      var texting = s.text ? s.on.filter(Boolean).length : 0;
      var needs = appts.some(function (a, i) { return a.conflict && s.on[i] && !s.choice; });
      var parts = [];
      if (moving) parts.push('Move ' + moving);
      if (texting) parts.push('text ' + plural(texting, 'customer'));
      if (s.block) parts.push('block Friday');
      var label = parts.length ? parts.join(', ').replace(/, ([^,]*)$/, ' and $1') : 'Nothing to do';
      var b = $(box, '[data-run]');
      b.textContent = label.charAt(0).toUpperCase() + label.slice(1);
      b.disabled = needs || !parts.length;
      $(box, '[data-hint]').textContent = needs ? 'Pick a time for Dana Romero first.' : '';
    }
    box.addEventListener('change', function (e) {
      var t = e.target;
      if (t.dataset.appt) { s.on[+t.dataset.appt] = t.checked; render(); }
      if (t.dataset.step) { s[t.dataset.step] = t.checked; render(); }
    });
    box.addEventListener('input', function (e) {
      if (!e.target.hasAttribute('data-msg')) return;
      s.msg = e.target.value;
      var sm = $(box, '.pl-sample');
      sm.textContent = 'Lena will get: “' + s.msg.replace('{name}', 'Lena').replace('{service}', 'oil change').replace('{time}', '8:00') + '”';
    });
    box.addEventListener('click', function (e) {
      var c = e.target.closest('[data-choice]');
      if (c) { s.choice = c.dataset.choice; render(); return; }
      if (e.target.closest('[data-run]')) run();
    });
    async function run() {
      box.innerHTML = '<ul class="app-steps" data-steps></ul>';
      var list = $(box, '[data-steps]');
      var steps = [];
      var moved = appts.filter(function (a, i) { return s.on[i] && !(a.conflict && s.choice === 'ask'); }).length;
      if (moved) steps.push('Moved ' + plural(moved, 'appointment'));
      if (s.text) steps.push('Texted ' + plural(s.on.filter(Boolean).length, 'customer'));
      if (s.block) steps.push('Blocked Friday for online booking');
      for (var i = 0; i < steps.length; i++) {
        list.insertAdjacentHTML('beforeend', '<li class="done">' + CHECK + steps[i] + '</li>');
        await wait(450);
      }
      box.insertAdjacentHTML('beforeend', bot('Done. ' + steps.join(', ').replace(/, ([^,]*)$/, ' and $1').replace(/(Texted|Blocked)/g, function (w) { return w.toLowerCase(); }) + '. Every change is in your activity list, where you can undo it. <a href="#undo">See pattern 05</a>', 'ok'));
    }
    render();
  };

  /* ── 02 · Keep people informed on long tasks ── */
  P.progress = function (body, root) {
    var run = +root.dataset.gen;
    var first = ['Maria', 'Tom', 'Aisha', 'Ben', 'Carla', 'Diego', 'Erin', 'Femi', 'Grace', 'Hugo', 'Iris', 'Jamal'];
    var last = ['Gomez', 'Brooks', 'Khan', 'Fischer', 'Silva', 'Reyes', 'Walsh', 'Adeyemi', 'Lee', 'Martin', 'Novak', 'Price'];
    var people = []; for (var i = 0; i < 48; i++) people.push(first[(i * 5) % 12] + ' ' + last[(i * 7 + 3) % 12]);
    people[16] = 'Tom Brooks';
    var total = 48, sent = 0, stopped = false, away = false, problem = null;
    body.innerHTML = you('Send payment reminders for all overdue invoices.') +
      bot('I found <b>48 overdue invoices</b>, $9,860 in total. I’ll email each customer a reminder with a link to pay.') +
      '<div class="app-actions"><button type="button" class="app-btn" data-start>Start sending</button></div><div data-task></div><div class="pg-tray" data-tray hidden></div>';
    var task = $(body, '[data-task]'), tray = $(body, '[data-tray]');

    // Built once, then only the parts that change are touched, so a button is never
    // replaced under the pointer while someone is clicking it.
    function slot(el, html) { if (el._html !== html) { el._html = html; el.innerHTML = html; } }
    function failed() { return sent >= 17 && (problem === 'open' || problem === 'skipped') ? 1 : 0; }
    function finished() { return sent >= total || stopped; }
    function build() {
      task.innerHTML = '<div class="pg-card"><div class="pg-head"><b data-h></b><span class="pg-count" data-c></span></div>' +
        '<div class="pg-bar"><i data-bar></i></div>' +
        '<ul class="app-steps"><li class="done">' + CHECK + 'Found 48 overdue invoices</li><li class="done">' + CHECK + 'Wrote 48 reminders</li>' +
        '<li data-now></li><li data-sum></li></ul><div data-p></div><div data-f></div></div>' +
        '<p class="sr-only" aria-live="polite" data-live></p>';
    }
    function paint() {
      var done = finished(), ok = sent - failed();
      if (away) {
        tray.hidden = false;
        slot(tray, '<button type="button" class="pg-chip' + (done ? ' done' : '') + '" data-back>' + (done ? CHECK : '<span class="app-dot"></span>') + '<span data-t></span></button>');
        $(tray, '[data-t]').textContent = done ? 'Reminders ' + (stopped ? 'stopped' : 'done') + ' · ' + ok + ' sent' + (problem === 'open' ? ', 1 needs you' : '') : 'Reminders · ' + ok + ' of ' + total + ' sent';
        return;
      }
      tray.hidden = true;
      if (!$(task, '.pg-card')) build();
      var min = Math.max(1, Math.ceil((total - sent) * 4 / 60));
      $(task, '[data-h]').textContent = stopped ? 'Stopped' : done ? (problem === 'open' ? 'Done, but 1 needs you' : 'All reminders handled') : 'Sending payment reminders';
      $(task, '[data-c]').textContent = ok + ' of ' + total + ' sent' + (done ? '' : ' · about ' + min + ' min left');
      $(task, '[data-bar]').style.width = (sent / total * 100) + '%';
      var now = $(task, '[data-now]');
      now.className = done ? 'done' : 'now';
      slot(now, (done ? CHECK : '<span class="app-dot"></span>') + '<span data-nt></span>');
      $(now, '[data-nt]').textContent = 'Sending' + (done || sent === 0 ? '' : ' · now: ' + people[Math.min(sent, total - 1)]);
      var sum = $(task, '[data-sum]');
      sum.className = done && !stopped ? 'done' : '';
      slot(sum, (done && !stopped ? CHECK : '<span class="app-ring"></span>') + 'Summary for you');
      slot($(task, '[data-p]'), problem ? problemHtml() : '');
      slot($(task, '[data-f]'), done ? (stopped ? '<p class="pg-note">' + ok + ' sent, ' + (total - sent) + ' not sent yet. <button type="button" class="app-link" data-resume>Send the rest</button></p>' : '') :
        '<div class="app-actions"><button type="button" class="app-btn quiet" data-away>Keep working in the background</button><button type="button" class="app-btn quiet" data-stop>Stop</button></div>');
      var live = $(task, '[data-live]');
      if (done || sent % 12 === 0) live.textContent = $(task, '[data-c]').textContent;
    }
    function problemHtml() {
      if (problem === 'fixed') return '<p class="pg-fixed">' + CHECK + 'Texted Tom Brooks instead.</p>';
      if (problem === 'skipped') return '<p class="pg-fixed muted">Skipped Tom Brooks. He’s in your summary.</p>';
      return '<div class="pg-problem" role="status">' + WARN + '<span><b>Couldn’t email Tom Brooks</b> (invoice #1027). The address bounced. I kept going with the others.</span>' +
        '<span class="pg-fix"><button type="button" class="app-chip" data-fix="text">Text him instead</button><button type="button" class="app-chip" data-fix="skip">Skip</button></span></div>';
    }
    async function go() {
      while (sent < total && !stopped && alive(root, run)) {
        await wait(220);
        if (!alive(root, run) || stopped) return;
        sent++;
        if (sent === 17 && !problem) problem = 'open';
        paint();
      }
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-start')) { b.parentNode.remove(); paint(); go(); }
      if (b.hasAttribute('data-away')) { away = true; task.innerHTML = '<p class="app-hint">Still sending in the background. The tray below shows where it’s at, and it’ll say when it’s done.</p>'; paint(); }
      if (b.hasAttribute('data-back')) { away = false; task.innerHTML = ''; tray._html = ''; paint(); }
      if (b.hasAttribute('data-stop')) { stopped = true; paint(); }
      if (b.hasAttribute('data-resume')) { stopped = false; paint(); go(); }
      if (b.dataset.fix) { problem = b.dataset.fix === 'text' ? 'fixed' : 'skipped'; paint(); }
    });
  };

  /* ── 03 · Let people stop and steer ── */
  P.steer = function (body, root) {
    var run = +root.dataset.gen;
    var S = [
      ['Oil change', 'We drain the old oil, replace the filter and refill with the right oil for your car. It takes about 45 minutes.', 'Fresh oil and a new filter in about 45 minutes.', 79],
      ['Brake check', 'We check your pads, rotors and brake fluid, and tell you what needs work now and what can wait.', 'We check pads, rotors and fluid, and say what’s urgent.', 49],
      ['Tire rotation', 'We move your tires to different wheels so they wear evenly and last longer.', 'We swap your tires around so they wear evenly.', 39],
      ['Wheel alignment', 'If your car pulls to one side, we adjust the wheels so it drives straight and the tires wear evenly.', 'Car pulling to one side? We straighten it out.', 99],
      ['Battery test', 'We test how much charge your battery holds and tell you if it’s likely to fail soon.', 'We test your battery and tell you if it’s failing.', 25],
      ['AC service', 'If your AC blows warm air, we look for leaks, fix them and recharge the system.', 'AC blowing warm? We find leaks and recharge it.', 129],
      ['Engine diagnostics', 'When a warning light comes on, we read the codes, find the cause and explain it before any repair.', 'Warning light on? We find the cause and explain it.', 89],
      ['State inspection', 'We do the yearly safety inspection and fix anything that would make your car fail it.', 'Your yearly inspection, done while you wait.', 25],
      ['Transmission service', 'We replace the transmission fluid and filter, which helps the gears shift smoothly for longer.', 'New transmission fluid for smoother shifting.', 179],
      ['Coolant flush', 'We drain the old coolant and refill it, so your engine doesn’t overheat in the summer.', 'Fresh coolant so your engine doesn’t overheat.', 99],
      ['Wiper blades', 'We replace worn wiper blades so you can see clearly in the rain. It takes five minutes.', 'New wiper blades in five minutes.', 29],
      ['Headlight restoration', 'We clean and polish cloudy headlights so they’re brighter at night, without replacing them.', 'We polish cloudy headlights so they shine brighter.', 69]
    ];
    var st = S.map(function () { return { state: 'wait', text: '', tag: '' }; });
    var rule = { short: false, price: false }, i = 0, pausing = false, paused = false, running = false, asked = false;
    body.innerHTML = you('Rewrite the 12 service descriptions on our website so they’re easier to read.') +
      '<div class="app-actions" data-bar><button type="button" class="app-btn" data-start>Start rewriting</button></div><div data-panel></div><ol class="st-list" data-list></ol>';
    var list = $(body, '[data-list]'), bar = $(body, '[data-bar]'), panel = $(body, '[data-panel]');

    function write(k) {
      var t = rule.short ? S[k][2] : S[k][1];
      if (rule.price) t += ' From $' + S[k][3] + '.';
      return t;
    }
    function tagNow() { return rule.short && rule.price ? 'Shorter, with price' : rule.short ? 'Shorter' : rule.price ? 'Price added' : ''; }
    function paintList() {
      list.innerHTML = S.map(function (x, k) {
        var r = st[k];
        return '<li class="st-' + r.state + '"><b>' + x[0] + '</b>' + (r.tag ? '<span class="st-tag">' + r.tag + '</span>' : '') +
          '<span class="st-text">' + (r.state === 'wait' ? 'Waiting' : r.state === 'busy' ? 'Writing…' : r.text) + '</span></li>';
      }).join('');
    }
    function paintBar() {
      if (paused || !running) { bar.innerHTML = ''; return; }
      bar.innerHTML = '<span class="app-hint">' + (pausing ? 'Pausing after this one…' : 'Rewriting ' + (i + 1) + ' of 12') + '</span>' +
        '<button type="button" class="app-btn quiet" data-pause' + (pausing ? ' disabled' : '') + '>Pause</button>';
    }
    async function go() {
      running = true;
      while (i < S.length && alive(root, run)) {
        if (pausing) { pausing = false; paused = true; paintBar(); showPanel(); return; }
        st[i].state = 'busy'; paintList(); paintBar();
        await wait(650);
        if (!alive(root, run)) return;
        st[i] = { state: 'done', text: write(i), tag: asked ? tagNow() : '' };
        i++; paintList();
      }
      running = false; paintBar();
      panel.innerHTML = bot('All 12 rewritten. They’re saved as drafts on your website, so nothing changes until you publish them.', 'ok');
    }
    function showPanel() {
      panel.innerHTML = '<div class="st-panel">' + bot('Paused after ' + i + ' of 12. Nothing was left half written. What should change?') +
        '<div class="st-chips"><span class="app-hint">Pick a correction (this demo has two):</span>' +
        (rule.short ? '' : '<button type="button" class="app-chip" data-rule="short">Keep each one under 15 words</button>') +
        (rule.price ? '' : '<button type="button" class="app-chip" data-rule="price">Add the starting price</button>') +
        '</div><div class="app-actions"><button type="button" class="app-btn quiet" data-keep>Resume without changes</button></div></div>';
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-start')) { go(); }
      if (b.hasAttribute('data-pause')) { pausing = true; paintBar(); }
      if (b.dataset.rule) {
        rule[b.dataset.rule] = true; asked = true;
        var done = i;
        panel.innerHTML = bot('Got it. I’ll ' + (b.dataset.rule === 'short' ? 'keep them under 15 words' : 'add the starting price') + ' for the ' + (12 - done) + ' still to come. Redo the ' + done + ' already written too?') +
          '<div class="app-actions"><button type="button" class="app-btn" data-redo>Redo those ' + done + '</button><button type="button" class="app-btn quiet" data-keep>Keep them as they are</button></div>';
      }
      if (b.hasAttribute('data-redo') || b.hasAttribute('data-keep')) {
        if (b.hasAttribute('data-redo')) for (var k = 0; k < i; k++) st[k] = { state: 'done', text: write(k), tag: tagNow() + ' · redone' };
        panel.innerHTML = ''; paused = false; paintList(); go();
      }
    });
    paintList();
  };

  /* ── 04 · Ask before risky actions ── */
  P.permission = function (body) {
    var rules = [];
    body.innerHTML = '<div class="pm-levels" aria-label="How the assistant decides when to ask">' +
      '<div><b>Just does it</b><span>Looks up records · drafts messages</span></div>' +
      '<div><b>Drafts for your review</b><span>Texts and emails to customers</span></div>' +
      '<div class="hi"><b>Asks first</b><span>Refunds · deleting records · orders over $200</span></div></div>' +
      '<div data-chat></div><div class="pm-rules" data-rules></div>';
    var chat = $(body, '[data-chat]'), rulesBox = $(body, '[data-rules]');
    function paintRules() {
      rulesBox.innerHTML = '<p class="app-label">Rules you’ve set</p>' + (rules.length ? '<ul>' + rules.map(function (r, k) {
        return '<li><span>Refunds up to <b>$' + r + '</b> without asking</span><button type="button" class="app-link" data-remove="' + k + '">Remove</button></li>';
      }).join('') + '</ul>' : '<p class="app-hint">None yet, so it asks before every refund.</p>');
    }
    function limit() { return rules.length ? Math.max.apply(null, rules) : 0; }
    function ask(who, amount, why, card) {
      if (amount <= limit()) {
        chat.insertAdjacentHTML('beforeend', bot('Refunded <b>$' + amount.toFixed(2) + '</b> to ' + who + ' without asking, because of your rule: refunds up to $' + limit() + '. <button type="button" class="app-link" data-undo>Undo</button>', 'ok'));
        return;
      }
      chat.insertAdjacentHTML('beforeend', bot(why) +
        '<div class="pm-ask" data-ask><p class="pm-q">Refund <b>$' + amount.toFixed(2) + '</b> to ' + who + '’s card ending ' + card + '?</p>' +
        '<p class="app-hint">It takes 3 to 5 business days to arrive, and it can’t be canceled once it’s sent.</p>' +
        '<label class="pm-rule"><input type="checkbox" data-always> Don’t ask again for refunds up to <select data-limit aria-label="Refund limit"><option>25</option><option selected>50</option><option>100</option></select> dollars</label>' +
        '<div class="app-actions"><button type="button" class="app-btn" data-yes="' + amount + '" data-who="' + who + '">Refund $' + amount.toFixed(2) + '</button><button type="button" class="app-btn quiet" data-no>Not now</button></div></div>');
    }
    chat.innerHTML = you('Refund Jordan Ortiz for the double charge.');
    ask('Jordan Ortiz', 86, 'Jordan was charged <b>$86.00 twice</b> on Dec 9 for the AC check (invoice #1048).', '4417');
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var card = b.closest('[data-ask]');
      if (b.dataset.yes) {
        if ($(card, '[data-always]').checked) { rules.push(+$(card, '[data-limit]').value); paintRules(); }
        card.outerHTML = bot('Refunded <b>$' + (+b.dataset.yes).toFixed(2) + '</b> to ' + b.dataset.who + '. I added it to the activity list.', 'ok');
        next();
      }
      if (b.hasAttribute('data-no')) { card.outerHTML = bot('OK, I didn’t refund it. I added it to your to-do list instead.'); next(); }
      if (b.dataset.remove) { rules.splice(+b.dataset.remove, 1); paintRules(); }
      if (b.hasAttribute('data-undo')) { b.closest('.app-bot').innerHTML = 'Refund canceled before it was sent. Nothing was charged or refunded.'; }
      if (b.hasAttribute('data-next')) {
        b.parentNode.remove();
        chat.insertAdjacentHTML('beforeend', you('Refund Kai Novak $32. We charged him for wiper blades we didn’t install.'));
        ask('Kai Novak', 32, 'Kai’s invoice #1051 has wiper blades for <b>$32.00</b>, and the work order says they weren’t installed.', '0928');
      }
    });
    var asked2 = false;
    function next() {
      if (asked2) return; asked2 = true;
      chat.insertAdjacentHTML('beforeend', '<div class="app-actions"><button type="button" class="app-btn quiet" data-next>Next request: a $32 refund →</button></div>');
    }
    paintRules();
  };

  /* ── 05 · Make it easy to undo ── */
  P.undo = function (body) {
    var A = [
      { id: 'order', time: '1:05 PM', text: 'Ordered 4 tires from Coastal Tire Supply for $412', undo: 'Cancel order', note: 'Free to cancel until 5:00 PM' },
      { id: 'note', time: '11:40 AM', text: 'Added a note to Dana Romero’s profile: “Texts only, no calls”', undo: 'Undo' },
      { id: 'receipt', time: '10:16 AM', text: 'Emailed Lena Chen a receipt for invoice #1042', fixed: true, after: 'Send a correction' },
      { id: 'paid', time: '10:15 AM', text: 'Marked invoice #1042 as paid ($312)', undo: 'Undo', dep: 'receipt', warn: 'Lena already got a receipt for this invoice. Undo anyway, and draft a short note to Lena?' },
      { id: 'text', time: '9:03 AM', text: 'Texted Rahul Patel his new time, Mon 9:30', fixed: true, after: 'Send a correction' },
      { id: 'move', time: '9:02 AM', text: 'Moved Rahul Patel’s brake check to Mon, Dec 22 at 9:30', undo: 'Undo', dep: 'text', warn: 'Rahul was already texted about the new time. Undo the move, and draft a text telling him?' }
    ];
    var undone = {}, drafted = {}, warning = null;
    function render() {
      body.innerHTML = '<p class="app-label">Today · ' + A.length + ' actions</p><ol class="un-list">' + A.map(function (a) {
        var u = undone[a.id], btn;
        if (a.fixed) btn = drafted[a.id] ? '<span class="un-done">Correction drafted for your review</span>' : '<span class="un-fixed">Sent, can’t be undone</span><button type="button" class="app-link" data-fix="' + a.id + '">' + a.after + '</button>';
        else btn = u ? '<span class="un-done">' + (a.id === 'order' ? 'Order canceled' : 'Undone') + '</span><button type="button" class="app-link" data-redo="' + a.id + '">Redo</button>' :
          '<button type="button" class="app-btn quiet small" data-undo="' + a.id + '">' + a.undo + '</button>' + (a.note ? '<span class="app-hint">' + a.note + '</span>' : '');
        var warn = warning === a.id ? '<div class="un-warn" role="alert">' + WARN + '<span>' + a.warn + '</span><span class="app-actions"><button type="button" class="app-btn small" data-confirm="' + a.id + '">Undo and draft it</button><button type="button" class="app-btn quiet small" data-cancel>Cancel</button></span></div>' : '';
        return '<li class="' + (u ? 'is-undone' : '') + '"><span class="un-time">' + a.time + '</span><span class="un-text">' + a.text + '</span><span class="un-act">' + btn + '</span>' + warn + '</li>';
      }).join('') + '</ol>';
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var d = b.dataset;
      if (d.undo) { var a = A.filter(function (x) { return x.id === d.undo; })[0]; if (a.dep) warning = a.id; else undone[a.id] = true; }
      if (d.confirm) { undone[d.confirm] = true; var dep = A.filter(function (x) { return x.id === d.confirm; })[0].dep; drafted[dep] = true; warning = null; }
      if (b.hasAttribute('data-cancel')) warning = null;
      if (d.redo) delete undone[d.redo];
      if (d.fix) drafted[d.fix] = true;
      render();
    });
    render();
  };

  /* ── 06 · Show how sure it is ── */
  P.confidence = function (body) {
    var R = [
      { m: 'Big Box Hardware', amt: 64.12, cat: null, opts: ['Tools', 'Shop supplies'], why: 'It could be tools or shop supplies. The receipt only says “Store #4410”, and you’ve used both before.' },
      { m: 'Warehouse Club', amt: 211.40, cat: null, opts: ['Shop supplies', 'Staff meals', 'Split it'], why: 'It’s a mixed receipt: cleaning supplies and snacks.' },
      { m: 'Payment to Alex G.', amt: 150.00, cat: null, opts: ['Contract labor', 'Personal', 'Other'], why: 'There’s no note on the payment, and you haven’t paid Alex before.' },
      { m: 'Parts Plus Supply', amt: 238.90, cat: 'Parts', sure: 'All 41 earlier receipts from this store were parts.' },
      { m: 'Lone Star Auto Parts', amt: 56.18, cat: 'Parts', sure: 'Matches 18 earlier receipts.' },
      { m: 'Gas & Go', amt: 72.40, cat: 'Fuel', sure: 'A gas station, and the amount fits one tank.' },
      { m: 'CityNet Business', amt: 129.99, cat: 'Internet and phone', sure: 'The same amount every month.' },
      { m: 'City permit office', amt: 45.00, cat: 'Permits and fees', sure: 'Matches last year’s permit renewal.' },
      { m: 'ProTool Co.', amt: 189.00, cat: 'Tools', sure: 'A tool supplier. Your 6 earlier receipts from them were tools.' },
      { m: 'Ledger Books', amt: 35.00, cat: 'Software', sure: 'The same charge every month.' }
    ];
    var picked = {}, accepted = false, open = {};
    function render() {
      var check = R.filter(function (r) { return !r.sure; }), sure = R.filter(function (r) { return r.sure; });
      var left = check.filter(function (r, k) { return !picked[k]; }).length;
      var done = !left && accepted;
      body.innerHTML = you('Sort this month’s receipts into categories for the bookkeeper.') +
        '<div class="cf-head"><b>Sorted 10 receipts</b><span class="' + (left ? 'cf-pill check' : 'cf-pill ok') + '">' + (left ? plural(left, 'to check', 'to check') : 'Nothing to check') + '</span></div>' +
        '<p class="app-label">Check these · I wasn’t sure</p><ul class="cf-list">' + check.map(function (r, k) {
          var p = picked[k];
          return '<li class="cf-row check' + (p ? ' resolved' : '') + '"><div class="cf-top"><b>' + r.m + '</b><span class="cf-amt">$' + r.amt.toFixed(2) + '</span>' +
            (p ? '<span class="cf-cat">' + p + ' · chosen by you</span>' : '<span class="cf-flag">' + WARN + 'Check this</span>') + '</div>' +
            (p ? '' : '<p class="cf-why">' + r.why + '</p><div class="cf-opts" role="group" aria-label="Category for ' + r.m + '">' + r.opts.map(function (o) { return '<button type="button" class="app-chip" data-pick="' + k + '" data-cat="' + o + '">' + o + '</button>'; }).join('') + '</div>') + '</li>';
        }).join('') + '</ul>' +
        '<div class="cf-surehead"><p class="app-label">Sure · ' + sure.length + ' receipts</p>' + (accepted ? '<span class="cf-cat">' + CHECK + 'Accepted</span>' : '<button type="button" class="app-btn small" data-accept>Accept all ' + sure.length + '</button>') + '</div>' +
        '<ul class="cf-list sure">' + sure.map(function (r, k) {
          var o = open[k];
          return '<li class="cf-row"><div class="cf-top"><b>' + r.m + '</b><span class="cf-amt">$' + r.amt.toFixed(2) + '</span><span class="cf-cat">' + r.cat + '</span>' +
            '<button type="button" class="app-link" data-why="' + k + '" aria-expanded="' + !!o + '">Why?</button></div>' + (o ? '<p class="cf-why sure">' + CHECK + 'Sure: ' + r.sure + '</p>' : '') + '</li>';
        }).join('') + '</ul>' +
        (done ? bot('All 10 sorted. Ready to send to your bookkeeper.', 'ok') : '');
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.pick) picked[b.dataset.pick] = b.dataset.cat;
      if (b.hasAttribute('data-accept')) accepted = true;
      if (b.dataset.why) open[b.dataset.why] = !open[b.dataset.why];
      render();
    });
    render();
  };

  /* ── 07 · Show where answers come from ── */
  P.sources = function (body) {
    var REC = {
      wo987: { title: 'Work order #0987', meta: 'Dana Romero · 2019 Toyota RAV4 · Aug 14, 2026', lines: [['a', 'Replaced front brake pads and resurfaced front rotors'], ['', 'Checked brake fluid: OK'], ['b', 'Technician notes: rear pads about 30% left. Recheck in 6 months.'], ['', 'Total: $284.00']] },
      inv1051: { title: 'Invoice #1051', meta: 'Kai Novak · Dec 3, 2026', lines: [['', 'Battery replacement'], ['', 'Parts and labor: $189.00'], ['a', 'Paid in full by card on Dec 3, 2026']] },
      veh: { title: 'Vehicle record', meta: 'Sam Okafor · 2017 Ford Escape', lines: [['', 'VIN, plate and mileage on file'], ['a', 'Tire size: not recorded'], ['', 'Last visit: Oct 2, 2026 (oil change)']] }
    };
    var QA = [
      { q: 'When were Dana Romero’s brakes last done?', a: 'Her front brake pads were replaced on <b>Aug 14, 2026</b>{wo987:a}. The technician noted the rear pads had about 30% left{wo987:b}.' },
      { q: 'Has Kai Novak paid for the battery?', a: 'Yes. <b>$189.00</b> was paid by card on Dec 3{inv1051:a}.' },
      { q: 'What tire size does Sam Okafor’s car use?', none: true, a: '<b>That isn’t in the records.</b> Sam’s vehicle record and past work orders don’t list a tire size{veh:a}.' }
    ];
    body.innerHTML = '<div class="sr-grid"><div class="sr-chat" data-chat aria-live="polite"></div><aside class="sr-rec" data-rec><p class="app-hint">Click a source to see the record here.</p></aside></div>' +
      '<div class="sr-ask" data-chips></div>';
    var chat = $(body, '[data-chat]'), rec = $(body, '[data-rec]'), chips = $(body, '[data-chips]');
    var asked = {};
    function paintChips() {
      chips.innerHTML = '<span class="app-hint">Ask:</span>' + QA.map(function (x, k) { return asked[k] ? '' : '<button type="button" class="app-chip" data-q="' + k + '">' + x.q + '</button>'; }).join('');
    }
    function cite(t) {
      return t.replace(/\{(\w+):(\w)\}/g, function (_, id, line) {
        return ' <button type="button" class="app-cite" data-rec="' + id + '" data-line="' + line + '">' + REC[id].title.replace('Work order ', 'WO ') + '</button>';
      });
    }
    function show(id, line) {
      var r = REC[id];
      rec.innerHTML = '<p class="sr-title">' + r.title + '</p><p class="app-hint">' + r.meta + '</p><ul>' + r.lines.map(function (l) {
        return '<li' + (l[0] === line ? ' class="hl"' : '') + '>' + l[1] + '</li>';
      }).join('') + '</ul>';
      $$(chat, '.app-cite').forEach(function (c) { c.classList.toggle('on', c.dataset.rec === id && c.dataset.line === line); });
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.q) {
        var x = QA[+b.dataset.q]; asked[b.dataset.q] = true;
        chat.insertAdjacentHTML('beforeend', you(x.q) + bot(cite(x.a) + (x.none ? '<div class="app-actions"><button type="button" class="app-btn quiet small" data-ask-sam>Draft a text asking Sam</button></div>' : ''), x.none ? 'none' : ''));
        var m = x.a.match(/\{(\w+):(\w)\}/); if (m) show(m[1], m[2]);
        chat.scrollTop = chat.scrollHeight; paintChips();
      }
      if (b.dataset.rec) show(b.dataset.rec, b.dataset.line);
      if (b.hasAttribute('data-ask-sam')) b.parentNode.outerHTML = '<p class="app-hint">' + CHECK + ' Draft ready in your messages, waiting for your review.</p>';
    });
    var first = QA[0]; asked[0] = true;
    chat.innerHTML = you(first.q) + bot(cite(first.a));
    show('wo987', 'a'); paintChips();
  };

  /* ── 08 · Hand off to a person ── */
  P.handoff = function (body) {
    body.innerHTML = '<div class="ho-grid"><div class="ho-phone"><p class="app-label">Customer’s phone</p><div class="ho-chat" data-chat aria-live="polite"></div><div class="ho-chips" data-chips></div></div>' +
      '<div class="ho-inbox"><p class="app-label">Front desk inbox</p><div data-inbox><p class="app-hint">No conversations need you right now.</p></div></div></div>';
    var chat = $(body, '[data-chat]'), chips = $(body, '[data-chips]'), inbox = $(body, '[data-inbox]');
    var handed = false;
    var them = function (t) { return '<p class="ho-them">' + t + '</p>'; };
    var asst = function (t) { return '<p class="ho-bot"><span>Assistant</span>' + t + '</p>'; };
    chat.innerHTML = them('Hi, is my car ready?') + asst('Hi Rahul! Your Civic’s oil change is done. You can pick it up until 6 PM today.');
    function paintChips() {
      chips.innerHTML = handed ? '' : ['Great, thanks!', 'The brakes are squeaking again. I just paid for them!', 'Talk to a person'].map(function (t, k) {
        return '<button type="button" class="app-chip" data-say="' + k + '">' + t + '</button>';
      }).join('');
    }
    function handoff(reason) {
      handed = true;
      chat.insertAdjacentHTML('beforeend', asst((reason === 'asked' ? 'Of course.' : 'I’m sorry about the noise. Brake problems after a repair need a person,') +
        ' I’m passing you to <b>Maya at the front desk</b>. She usually replies within 15 minutes, and she can see everything we talked about, so you won’t need to repeat it.') +
        '<p class="ho-status"><span class="app-dot"></span>Maya is taking over · usually replies in 15 min</p>');
      inbox.innerHTML = '<div class="ho-card"><div class="ho-head"><b>Rahul Patel</b><span class="ho-tag">' + (reason === 'asked' ? 'Asked for a person' : 'Warranty question') + '</span></div>' +
        '<ul class="ho-sum"><li>2021 Honda Civic · oil change done today, ready for pickup</li>' +
        '<li>Brakes replaced Nov 20 (work order #1033), covered for 12 months</li>' +
        '<li>' + (reason === 'asked' ? 'Asked to talk to a person. No reason given yet.' : 'Says the brakes squeak again. Sounds frustrated.') + '</li>' +
        '<li>Already told: Maya will reply within 15 minutes</li></ul>' +
        '<details class="ho-full"><summary>Full conversation</summary>' + chat.innerHTML.replace(/<p class="ho-status">[\s\S]*$/, '') + '</details>' +
        '<div class="app-actions"><button type="button" class="app-btn small" data-reply>Reply as Maya</button></div></div>';
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.say) {
        var k = +b.dataset.say, t = b.textContent;
        chat.insertAdjacentHTML('beforeend', them(t));
        if (k === 0) chat.insertAdjacentHTML('beforeend', asst('See you soon!'));
        else handoff(k === 2 ? 'asked' : 'warranty');
        paintChips();
      }
      if (b.hasAttribute('data-reply')) {
        b.parentNode.innerHTML = '<p class="app-hint">' + CHECK + ' Replied</p>';
        var st = $(chat, '.ho-status'); if (st) st.remove();
        chat.insertAdjacentHTML('beforeend', '<p class="ho-maya"><span>Maya · Front desk</span>Hi Rahul, Maya here. Sorry about this. It’s covered by your warranty. Can you bring it in tomorrow at 8? We’ll look at it first thing.</p>');
      }
      chat.scrollTop = chat.scrollHeight;
    });
    paintChips();
  };

  /* ── 09 · Let people see what it remembers ── */
  P.memory = function (body) {
    var M = [
      { t: 'The shop is closed on Sundays.', from: 'From your shop settings' },
      { t: 'Oil changes start at $79.', from: 'From your price list' },
      { t: 'Marco doesn’t work on Mondays.', from: 'From your message on Nov 12' },
      { t: 'Ana, Rahul Patel’s wife, usually picks up his car.', from: 'Learned in a customer chat on Dec 2', review: true }
    ];
    var on = true, editing = -1, fresh = -1, said = {};
    body.innerHTML = '<div class="mm-grid"><div class="mm-chat"><div data-chat aria-live="polite"></div><div class="mm-chips" data-chips></div></div><aside class="mm-list" data-list></aside></div>';
    var chat = $(body, '[data-chat]'), chips = $(body, '[data-chips]'), list = $(body, '[data-list]');
    var SAY = ['Remember: Dana Romero wants texts, never calls.', 'I’ll be in late this week. My daughter is sick.', 'What do you remember about Rahul?'];
    function paintList() {
      list.innerHTML = '<div class="mm-top"><p class="app-label">What it remembers · ' + M.length + '</p>' +
        '<label class="mm-switch"><input type="checkbox" data-on' + (on ? ' checked' : '') + '><span aria-hidden="true"></span>Memory ' + (on ? 'on' : 'paused') + '</label></div>' +
        (on ? '' : '<p class="mm-paused">Memory is paused. Nothing new is saved, and nothing saved is used.</p>') +
        '<ul class="' + (on ? '' : 'off') + '">' + M.map(function (m, k) {
          var body = editing === k ? '<input type="text" value="' + esc(m.t) + '" data-edit-input aria-label="Edit memory"><span class="mm-acts"><button type="button" class="app-btn small" data-save="' + k + '">Save</button></span>' :
            '<span class="mm-t">' + esc(m.t) + '</span><span class="mm-from">' + m.from + '</span>' +
            (m.review ? '<span class="mm-review">' + WARN + 'Learned in passing. Keep it? <button type="button" class="app-link" data-keep="' + k + '">Keep</button><button type="button" class="app-link" data-del="' + k + '">Forget</button></span>' :
              '<span class="mm-acts"><button type="button" class="app-link" data-edit="' + k + '">Edit</button><button type="button" class="app-link" data-del="' + k + '">Delete</button></span>');
          return '<li class="' + (fresh === k ? 'fresh' : '') + '">' + body + '</li>';
        }).join('') + '</ul>' + (M.length ? '' : '<p class="app-hint">Nothing remembered.</p>');
    }
    function paintChips() {
      chips.innerHTML = SAY.map(function (t, k) { return said[k] ? '' : '<button type="button" class="app-chip" data-say="' + k + '">' + t + '</button>'; }).join('');
    }
    body.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var d = b.dataset;
      if (d.say) {
        var k = +d.say; said[k] = true;
        chat.insertAdjacentHTML('beforeend', you(SAY[k]));
        if (k === 0) {
          if (on) { M.unshift({ t: 'Dana Romero wants texts, never calls.', from: 'From your message today' }); fresh = 0; chat.insertAdjacentHTML('beforeend', bot('Saved. I’ll text Dana and never call her.', 'ok')); }
          else chat.insertAdjacentHTML('beforeend', bot('Memory is paused, so I didn’t save that. Turn memory back on and ask again.'));
        }
        if (k === 1) chat.insertAdjacentHTML('beforeend', bot('I’m sorry to hear that. I’ll handle the morning bookings and send you a summary at 10.') + '<p class="mm-note">Not saved. Personal details aren’t remembered unless you ask.</p>');
        if (k === 2) {
          var r = M.filter(function (m) { return /Rahul/.test(m.t); });
          chat.insertAdjacentHTML('beforeend', bot(!on ? 'Memory is paused, so I’m not using anything I remember right now.' : r.length ? 'One thing: “' + esc(r[0].t) + '” <span class="mm-src">' + r[0].from + '</span>' : 'Nothing right now.'));
        }
        paintChips(); paintList(); return;
      }
      if (d.edit) editing = +d.edit;
      if (d.save) { var v = $(list, '[data-edit-input]').value.trim(); if (v) { M[+d.save].t = v; M[+d.save].from = 'Edited by you today'; } editing = -1; }
      if (d.del) { M.splice(+d.del, 1); editing = -1; fresh = -1; }
      if (d.keep) { delete M[+d.keep].review; }
      paintList();
    });
    list.addEventListener('change', function (e) { if (e.target.hasAttribute('data-on')) { on = e.target.checked; paintList(); } });
    chat.innerHTML = bot('Hi Maya. Tell me something to remember, or ask what I know.');
    paintList(); paintChips();
  };

  // Numbered pins on the parts of each prototype that the numbered notes beside it talk about.
  // [number, selector, 'in' (default) or 'after']. A pin shows up when its part is on screen.
  var PINS = {
    plan: [[1, '.pl-steps > li:first-child .pl-step > span'], [2, '.pl-warn, .pl-pick > span'], [3, '[data-run]', 'after']],
    progress: [[1, '.pg-count'], [2, '.pg-problem b'], [3, '[data-away], .pg-chip', 'after']],
    steer: [[1, '[data-pause]', 'after'], [2, '[data-redo]', 'after'], [3, '.st-tag', 'after']],
    permission: [[1, '.pm-levels > div:first-child > b'], [2, '.pm-q'], [3, '.pm-rule, .pm-rules .app-label']],
    undo: [[1, '.app-body > .app-label'], [2, '.un-fixed', 'after'], [3, '.un-warn > span:not(.app-actions)']],
    confidence: [[1, '.cf-flag'], [2, '.app-body > .app-label'], [3, '[data-accept], .cf-surehead .cf-cat', 'after']],
    sources: [[1, '.app-cite', 'after'], [2, '[data-ask-sam]', 'after']],
    handoff: [[1, '.ho-tag', 'after'], [2, '.ho-status'], [3, '.ho-sum > li:first-child']],
    memory: [[1, '.mm-top .app-label'], [2, '.mm-switch'], [3, '.mm-note, .mm-review']]
  };

  var SUBS = {
    plan: 'Owner · Maya', progress: 'Owner · Maya', steer: 'Owner · Maya', permission: 'Owner · Maya', undo: 'Activity',
    confidence: 'Owner · Maya', sources: 'Owner · Maya', handoff: 'Customer chat', memory: 'Owner · Maya'
  };
  document.querySelectorAll('[data-pattern]').forEach(function (root) {
    var id = root.dataset.pattern;
    if (P[id]) frame(root, SUBS[id], P[id]);
    if (PINS[id] && window.labPins) window.labPins(root, PINS[id]);
  });
})();
