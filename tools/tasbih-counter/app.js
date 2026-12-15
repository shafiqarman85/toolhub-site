KP.mount(function (root) {
  var h = KP.h, st = KP.store.get('tasbih', { n: 0, target: 33, total: 0, dhikr: 'SubhanAllah' });
  var big = h('button', { type: 'button', class: 'kp-tasbih', 'aria-label': 'Count' }), info = h('p', { class: 'kp-note' }), tgt = KP.select([[33, '33'], [99, '99'], [100, '100'], [1000, '1000'], [0, 'No limit']]), dh = KP.select(['SubhanAllah', 'Alhamdulillah', 'Allahu Akbar', 'La ilaha illallah', 'Astaghfirullah', 'Custom']);
  tgt.value = st.target; dh.value = st.dhikr;
  function show() { big.innerHTML = '<b>' + st.n + '</b><small>' + (st.target ? 'of ' + st.target : 'tap to count') + '</small>'; info.textContent = st.dhikr + ' · total today: ' + st.total; KP.store.set('tasbih', st); }
  function tap() { st.n++; st.total++; if (navigator.vibrate) navigator.vibrate(st.target && st.n % st.target === 0 ? [80, 60, 80] : 15); if (st.target && st.n >= st.target) { big.classList.add('kp-done'); setTimeout(function () { big.classList.remove('kp-done'); }, 700); st.n = 0; } show(); }
  big.addEventListener('click', tap);
  document.addEventListener('keydown', function (e) { if ((e.code === 'Space' || e.key === 'Enter') && e.target === document.body) { e.preventDefault(); tap(); } });
  tgt.addEventListener('change', function () { st.target = +tgt.value; st.n = 0; show(); }); dh.addEventListener('change', function () { st.dhikr = dh.value; show(); });
  root.appendChild(KP.card([KP.row([KP.field('Dhikr', dh), KP.field('Target', tgt)]), big, info, KP.row([KP.btn('Undo', function () { if (st.n > 0) { st.n--; st.total--; } show(); }, 'ghost'), KP.btn('Reset count', function () { st.n = 0; show(); }, 'ghost'), KP.btn('Reset total', function () { st.n = 0; st.total = 0; show(); }, 'ghost')])]));
  show();
});
