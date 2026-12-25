/* Read aloud for study guides and high-yield pages. This file only turns Stahl's content into plain text;
   the player itself is the shared one at https://isaymotion.github.io/isabella-voice/voice.js (same for every app).
   After changing guide or high-yield wording, re-record that section with the isabella-voice repo's tools/make_audio.py.
   Until then the app reads the changed section with the device voice, so listeners never hear old text. */
(function () {
  'use strict';
  var SP = window.SP, A = SP && SP._app;
  if (!A) return;
  var plain = A.plain, BOX = { pearl: 'Clinical pearl', exam: 'Exam tip', caution: 'Watch for', analogy: 'Stahl’s analogy', mnemonic: 'Memory hook', key: 'Take-home point' };
  function dot(s) { s = plain(s).trim(); return !s || /[.!?:]$/.test(s) ? s : s + '.'; }
  function blockItems(b) {
    var out = [], add = function (s) { s = dot(s); if (s) out.push(s); };
    switch (b.type) {
      case 'p': case 'h': add(b.text); break;
      case 'list': if (b.title) add(b.title); b.items.forEach(add); break;
      case 'defs': if (b.title) add(b.title); b.items.forEach(function (d) { add(plain(d[0]) + ': ' + plain(d[1])); }); break;
      case 'callout': add(b.title || BOX[b.kind]); add(b.text); break;
      case 'update': add('Post-publication update' + (b.year ? ', ' + b.year : '') + '. This is not from the 2021 book'); if (b.title) add(b.title); add(b.text); add('Confirm against current labeling'); break;
      case 'steps': case 'flow': if (b.title) add(b.title); (b.items || b.steps).forEach(function (s) { add(dot(s[0]) + ' ' + plain(s[1] || '')); }); if (b.note) add(b.note); break;
      case 'compare': if (b.title) add(b.title); b.items.forEach(function (it) { add(it.title); it.points.forEach(add); }); break;
      case 'case': add(b.title); add(b.text); if (b.point) add('Teaching point: ' + plain(b.point)); break;
      case 'table': case 'timeline': var cap = plain(b.caption || b.title || '').replace(/^(?:Figures?|Tables?) [^:]*(?::\s*|$)/, ''); add('There is a table here to read on the screen' + (cap ? ': ' + cap : '')); break;
      case 'diagram': add('There is a diagram here to look at on the screen' + (b.label ? ': ' + plain(b.label) : '')); break;
    }
    return out;
  }
  function track(ch, kind) {
    var t;
    if (kind === 'guide') {
      t = { key: ch.id + '/guide', title: 'Chapter ' + ch.number + ' study guide', sections: [{ id: 'intro', title: 'Introduction', items: [dot('Chapter ' + ch.number + ': ' + plain(ch.title)), dot(ch.guide.intro)].concat(ch.guide.objectives ? ['By the end of this chapter you should be able to:'].concat(ch.guide.objectives.map(dot)) : []) }] };
      ch.guide.parts.forEach(function (p) { p.sections.forEach(function (s) { t.sections.push({ id: s.id, title: plain(s.title), items: s.blocks.reduce(function (a, b) { return a.concat(blockItems(b)); }, []) }); }); });
    } else {
      t = { key: ch.id + '/high-yield', title: 'Chapter ' + ch.number + ' high yield', sections: ch.highYield.map(function (h) { return { id: h.id, title: plain(h.topic), items: h.items.map(dot) }; }) };
    }
    return t;
  }
  /* The player is loaded from here, not from index.html, so a slow or missing player never holds up the app.
     Offline on a first visit it never arrives, and nothing below runs. */
  if (window.IsabellaVoice) return start(window.IsabellaVoice);
  var tag = document.createElement('script');
  tag.src = 'https://isaymotion.github.io/isabella-voice/voice.js';
  tag.onload = function () { if (window.IsabellaVoice) start(window.IsabellaVoice); };
  document.head.appendChild(tag);

  function start(V) {
  var cur = {};
  A.voiceTrack = track;   // for the recording tools, which wait for it: set only once the player is in
  V.init({ app: 'stahl', get: A.store.get, set: A.store.set, tabbar: '.tabbar' });
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round"/></svg>';
  function label(key) { return cur.key !== key ? 'Listen' : cur.playing ? 'Pause' : 'Resume'; }
  A.listenBtn = function (ch, kind) {
    var key = ch.id + '/' + kind;
    return '<button type="button" class="btn listen-btn" data-listen="' + key + '">' + ICON + '<span>' + label(key) + '</span></button>';
  };
  document.addEventListener('isabellavoice', function (e) {
    cur = e.detail;
    document.querySelectorAll('[data-listen]').forEach(function (b) { var l = label(b.getAttribute('data-listen')), s = b.querySelector('span'); if (s.textContent !== l) s.textContent = l; });
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-listen]');
    if (b) { var k = b.getAttribute('data-listen').split('/'); V.toggle(track(A.chapter(k[0]), k[1])); }
    if (e.target.closest('[data-more="voice"]')) setTimeout(V.settings, 0);
  });
  /* The page and the menu may have been drawn before the player arrived. If not, the app adds both itself,
     and A.chapter() must not be called yet: it would keep an empty copy of every chapter. */
  if (!A.ready) return;
  A.buildNav();
  var m = /^#\/c\/([^\/]+)\/(guide|high-yield)/.exec(location.hash), ch = m && A.chapter(m[1]), at = null;
  if (ch) ({ guide: ['.g-present a'], 'high-yield': ['#hy-teach'] })[m[2]].forEach(function (q) { at = at || document.querySelector('main ' + q); });
  if (at && !document.querySelector('main .listen-btn')) at.insertAdjacentHTML('afterend', A.listenBtn(ch, m[2]));
  }
})();
