KP.mount(function (root) {
  var h = KP.h;
  function map(s, up, lo, dg) {
    return Array.from(s).map(function (c) {
      var k = c.charCodeAt(0);
      if (k >= 65 && k <= 90 && up) return String.fromCodePoint(up + k - 65);
      if (k >= 97 && k <= 122 && lo) return String.fromCodePoint(lo + k - 97);
      if (k >= 48 && k <= 57 && dg) return String.fromCodePoint(dg + k - 48);
      return c;
    }).join('');
  }
  var fix = { 0x1D455: 'ℎ', 0x1D49D: 'ℬ', 0x1D4A0: 'ℰ', 0x1D4A1: 'ℱ', 0x1D4A3: 'ℋ', 0x1D4A4: 'ℐ', 0x1D4A7: 'ℒ', 0x1D4A8: 'ℳ', 0x1D4AD: 'ℛ', 0x1D4BA: 'ℯ', 0x1D4BC: 'ℊ', 0x1D4C4: 'ℴ', 0x1D506: 'ℭ', 0x1D50B: 'ℌ', 0x1D50C: 'ℑ', 0x1D515: 'ℜ', 0x1D51D: 'ℨ', 0x1D53A: 'ℂ', 0x1D53F: 'ℍ', 0x1D545: 'ℕ', 0x1D547: 'ℙ', 0x1D548: 'ℚ', 0x1D549: 'ℝ', 0x1D551: 'ℤ' };
  function clean(s) { return Array.from(s).map(function (c) { return fix[c.codePointAt(0)] || c; }).join(''); }
  var styles = [
    ['Bold', function (s) { return map(s, 0x1D400, 0x1D41A, 0x1D7CE); }],
    ['Italic', function (s) { return clean(map(s, 0x1D434, 0x1D44E)); }],
    ['Bold italic', function (s) { return map(s, 0x1D468, 0x1D482); }],
    ['Script', function (s) { return clean(map(s, 0x1D49C, 0x1D4B6)); }],
    ['Bold script', function (s) { return map(s, 0x1D4D0, 0x1D4EA); }],
    ['Gothic', function (s) { return clean(map(s, 0x1D504, 0x1D51E)); }],
    ['Double-struck', function (s) { return clean(map(s, 0x1D538, 0x1D552, 0x1D7D8)); }],
    ['Sans bold', function (s) { return map(s, 0x1D5D4, 0x1D5EE, 0x1D7EC); }],
    ['Monospace', function (s) { return map(s, 0x1D670, 0x1D68A, 0x1D7F6); }],
    ['Fullwidth', function (s) { return Array.from(s).map(function (c) { var k = c.charCodeAt(0); return k > 32 && k < 127 ? String.fromCharCode(k + 0xFEE0) : c; }).join(''); }],
    ['Circled', function (s) { return map(s, 0x24B6, 0x24D0); }],
    ['Squared', function (s) { return map(s.toUpperCase(), 0x1F130); }],
    ['Small caps', function (s) { var t = 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ'; return s.replace(/[a-z]/gi, function (c) { return t[c.toLowerCase().charCodeAt(0) - 97]; }); }],
    ['Strikethrough', function (s) { return Array.from(s).map(function (c) { return c + '̶'; }).join(''); }],
    ['Underline', function (s) { return Array.from(s).map(function (c) { return c + '̲'; }).join(''); }],
    ['Upside down', function (s) { var a = 'abcdefghijklmnopqrstuvwxyz', b = 'ɐqɔpǝɟƃɥᴉɾʞlɯuodbɹsʇnʌʍxʎz'; return Array.from(s.toLowerCase()).reverse().map(function (c) { var i = a.indexOf(c); return i >= 0 ? b[i] : c; }).join(''); }],
    ['Bubbles', function (s) { return Array.from(s).join(' '); }],
    ['Sparkles', function (s) { return '✨ ' + s + ' ✨'; }]
  ];
  var inp = KP.input({ value: KP.store.get('fancy', 'KitPearl'), placeholder: 'Type your text' }), list = h('div', { class: 'kp-fancy' });
  function run() {
    KP.store.set('fancy', inp.value); list.innerHTML = '';
    styles.forEach(function (st) {
      var t = st[1](inp.value || 'Your text'), b = KP.btn('Copy', function () { KP.copy(t, b); }, 'ghost');
      list.appendChild(h('div', { class: 'kp-fancy-row' }, [h('small', { text: st[0] }), h('div', { class: 'kp-fancy-t', text: t }), b]));
    });
  }
  inp.addEventListener('input', run);
  root.appendChild(KP.card([KP.field('Your text', inp), list])); run();
});
