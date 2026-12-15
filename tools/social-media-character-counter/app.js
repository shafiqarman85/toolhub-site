KP.mount(function (root) {
  var h = KP.h, ta = h('textarea', { class: 'kp-in kp-ta', rows: 7, placeholder: 'Write your post, bio, title or description' });
  ta.value = KP.store.get('scc', '');
  var L = [['X (Twitter) post', 280], ['Threads post', 500], ['Instagram caption', 2200], ['Instagram bio', 150], ['Facebook post (shown before "See more")', 125], ['LinkedIn post', 3000], ['TikTok caption', 4000], ['YouTube title', 100], ['YouTube description', 5000], ['Google title (approx.)', 60], ['Meta description (approx.)', 155], ['SMS (1 message, plain)', 160]];
  var list = h('div', {}), meta = h('p', { class: 'kp-note' });
  function len(s) { return Array.from(s).length; }
  function run() {
    var s = ta.value, n = len(s); KP.store.set('scc', s);
    meta.textContent = n + ' characters · ' + (s.trim() ? s.trim().split(/\s+/).length : 0) + ' words · ' + (s.match(/#[\p{L}\p{N}_]+/gu) || []).length + ' hashtags';
    list.innerHTML = '';
    L.forEach(function (l) {
      var p = Math.min(100, n / l[1] * 100), over = n > l[1];
      list.appendChild(h('div', { class: 'kp-meter' + (over ? ' over' : '') }, [h('div', { class: 'kp-meter-top' }, [h('span', { text: l[0] }), h('b', { text: n + ' / ' + l[1] + (over ? '  (' + (n - l[1]) + ' over)' : '') })]), h('div', { class: 'kp-meter-bar' }, [h('i', { style: { width: p + '%' } })])]));
    });
  }
  ta.addEventListener('input', run);
  root.appendChild(KP.card([ta, meta, list])); run();
});
