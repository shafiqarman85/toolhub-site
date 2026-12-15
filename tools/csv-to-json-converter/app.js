KP.mount(function (root) {
  var h = KP.h, a = h('textarea', { class: 'kp-in kp-ta', rows: 9 }), b = h('textarea', { class: 'kp-in kp-ta', rows: 9 }), msg = h('p', { class: 'kp-note' });
  var delim = KP.select([[',', 'Comma'], [';', 'Semicolon'], ['\t', 'Tab'], ['|', 'Pipe']]), header = h('input', { type: 'checkbox', checked: true }), nums = h('input', { type: 'checkbox', checked: true });
  a.value = 'name,country,visits\nAisha,Bangladesh,12\nTom,UK,7\n"Lee, Min",Korea,3';
  function parseCSV(t, d) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < t.length; i++) { var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true; else if (c === d) { row.push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; } else f += c; }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1 || r[0] !== ''; });
  }
  function cast(v) { return nums.checked && v !== '' && !isNaN(v) && /^-?\d*\.?\d+(e[+-]?\d+)?$/i.test(v.trim()) ? +v : v; }
  function toJSON() {
    try { var rows = parseCSV(a.value, delim.value), out;
      if (header.checked) { var keys = rows.shift() || []; out = rows.map(function (r) { var o = {}; keys.forEach(function (k, i) { o[k] = cast(r[i] == null ? '' : r[i]); }); return o; }); }
      else out = rows.map(function (r) { return r.map(cast); });
      b.value = JSON.stringify(out, null, 2); msg.textContent = out.length + ' rows converted.';
    } catch (e) { msg.textContent = 'Error: ' + e.message; }
  }
  function toCSV() {
    try { var data = JSON.parse(b.value); if (!Array.isArray(data)) data = [data];
      var d = delim.value, esc = function (v) { v = v == null ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v)); return /["\n\r]/.test(v) || v.indexOf(d) >= 0 ? '"' + v.replace(/"/g, '""') + '"' : v; };
      var keys = []; data.forEach(function (o) { if (o && typeof o === 'object' && !Array.isArray(o)) Object.keys(o).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
      var lines = keys.length ? [keys.map(esc).join(d)].concat(data.map(function (o) { return keys.map(function (k) { return esc(o[k]); }).join(d); })) : data.map(function (r) { return [].concat(r).map(esc).join(d); });
      a.value = lines.join('\n'); msg.textContent = data.length + ' rows converted.';
    } catch (e) { msg.textContent = 'JSON error: ' + e.message; }
  }
  root.appendChild(KP.card([KP.row([KP.field('CSV', a), KP.field('JSON', b)], 'kp-two'), KP.row([KP.field('Delimiter', delim), h('label', {}, [header, ' First row is the header']), h('label', {}, [nums, ' Turn numbers into numbers'])]),
    KP.row([KP.btn('CSV → JSON', toJSON), KP.btn('JSON → CSV', toCSV), KP.btn('Download JSON', function () { KP.download(b.value, 'data.json', 'application/json'); }, 'ghost'), KP.btn('Download CSV', function () { KP.download(a.value, 'data.csv', 'text/csv'); }, 'ghost')]),
    KP.drop({ accept: '.csv,.json,.txt', label: 'Or open a .csv or .json file', onfiles: function (f) { f[0].text().then(function (t) { if (/\.json$/i.test(f[0].name)) { b.value = t; toCSV(); } else { a.value = t; toJSON(); } }); } }), msg]));
  toJSON();
});
