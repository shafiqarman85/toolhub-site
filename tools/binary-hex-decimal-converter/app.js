KP.mount(function (root) {
  var h = KP.h, bases = [[2, 'Binary'], [8, 'Octal'], [10, 'Decimal'], [16, 'Hexadecimal']], inputs = {}, msg = h('p', { class: 'kp-note' });
  var custom = KP.input({ type: 'number', min: 2, max: 36, value: 36 }), cOut = KP.input({ readonly: true });
  var val = 255n;
  function show(skip) {
    bases.forEach(function (b) { if (b[0] !== skip) inputs[b[0]].value = val.toString(b[0]).toUpperCase(); });
    var cb = Math.min(36, Math.max(2, +custom.value || 36)); cOut.value = val.toString(cb).toUpperCase();
  }
  function parse(str, base) {
    str = str.trim().replace(/[\s_]/g, '').replace(/^0[xbo]/i, ''); if (!str) return null;
    var neg = str[0] === '-'; if (neg) str = str.slice(1);
    var digits = '0123456789abcdefghijklmnopqrstuvwxyz'.slice(0, base), r = 0n, B = BigInt(base);
    for (var i = 0; i < str.length; i++) { var d = digits.indexOf(str[i].toLowerCase()); if (d < 0) throw new Error('"' + str[i] + '" is not a valid ' + base + '-base digit'); r = r * B + BigInt(d); }
    return neg ? -r : r;
  }
  var rows = bases.map(function (b) {
    var inp = KP.input({ 'aria-label': b[1], spellcheck: 'false' }); inputs[b[0]] = inp;
    inp.addEventListener('input', function () { try { var v = parse(inp.value, b[0]); if (v === null) return; val = v; msg.textContent = ''; show(b[0]); } catch (e) { msg.textContent = e.message; } });
    var c = KP.btn('Copy', function () { KP.copy(inp.value, c); }, 'ghost');
    return KP.row([KP.field(b[1] + ' (base ' + b[0] + ')', inp), c]);
  });
  custom.addEventListener('input', function () { show(); });
  root.appendChild(KP.card(rows.concat([msg, KP.row([KP.field('Any base (2–36)', custom), KP.field('Result', cOut)])])));
  show();
});
