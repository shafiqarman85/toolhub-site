KP.mount(function (root) {
  var h = KP.h;
  function isW(c) { return !!c && /[A-Za-z0-9_$\\\u0080-\uffff]/.test(c); }
  // ---- JavaScript: safe minify (comments, indentation, extra spaces, blank lines). Strings, template literals and regex literals are kept as they are.
  function minJS(src) {
    var out = '', i = 0, n = src.length, last = '', lastWord = '', pend = '';
    function sig() { var t = out.replace(/\s+$/, ''); return t.slice(-1); }
    function regexOK() { var c = sig(); if (!c) return true; if (/[(,=:[!&|?{};+\-*%<>~^]/.test(c)) return true; return /(?:^|[^\w$])(return|typeof|case|do|else|in|of|void|yield|await|delete|throw|new)$/.test(out.replace(/\s+$/, '')); }
    function emit(tok) {
      if (pend) {
        var p = out.slice(-1), q = tok[0];
        if (pend === '\n') { if (/[{;,([]/.test(p) || /[})\],;.]/.test(q) || !out) {} else out += '\n'; }
        else if ((isW(p) && isW(q)) || (/[+\-]/.test(p) && /[+\-]/.test(q)) || (p === '/' && q === '/')) out += ' ';
        pend = '';
      }
      out += tok;
    }
    while (i < n) {
      var c = src[i], d = src[i + 1];
      if (c === '/' && d === '/') { while (i < n && src[i] !== '\n') i++; continue; }
      if (c === '/' && d === '*') { var e = src.indexOf('*/', i + 2); var body = src.slice(i, e < 0 ? n : e + 2); if (/^\/\*!/.test(body)) emit(body); i = e < 0 ? n : e + 2; if (!pend) pend = ' '; continue; }
      if (/\s/.test(c)) { var nl = false; while (i < n && /\s/.test(src[i])) { if (src[i] === '\n') nl = true; i++; } pend = nl ? '\n' : (pend || ' '); continue; }
      if (c === '"' || c === "'" || c === '`') {
        var j = i + 1, depth = 0;
        while (j < n) {
          if (src[j] === '\\') { j += 2; continue; }
          if (c === '`' && src[j] === '$' && src[j + 1] === '{') { depth++; j += 2; continue; }
          if (c === '`' && depth && src[j] === '}') { depth--; j++; continue; }
          if (src[j] === c && !depth) break;
          if (c !== '`' && src[j] === '\n') break;
          j++;
        }
        emit(src.slice(i, j + 1)); i = j + 1; continue;
      }
      if (c === '/' && regexOK()) {
        var k = i + 1, cls = false;
        while (k < n && src[k] !== '\n') { if (src[k] === '\\') { k += 2; continue; } if (src[k] === '[') cls = true; else if (src[k] === ']') cls = false; else if (src[k] === '/' && !cls) break; k++; }
        k++; while (k < n && /[a-z]/i.test(src[k])) k++;
        emit(src.slice(i, k)); i = k; continue;
      }
      if (isW(c)) { var m = i; while (m < n && isW(src[m])) m++; emit(src.slice(i, m)); i = m; continue; }
      emit(c); i++;
    }
    return out.trim();
  }
  // ---- CSS
  function minCSS(src) {
    var out = '', i = 0, n = src.length;
    while (i < n) {
      var c = src[i];
      if (c === '/' && src[i + 1] === '*') { var e = src.indexOf('*/', i + 2); var b = src.slice(i, e < 0 ? n : e + 2); if (/^\/\*!/.test(b)) out += b; i = e < 0 ? n : e + 2; continue; }
      if (c === '"' || c === "'") { var j = i + 1; while (j < n && src[j] !== c) { if (src[j] === '\\') j++; j++; } out += src.slice(i, j + 1); i = j + 1; continue; }
      if (/\s/.test(c)) { while (i < n && /\s/.test(src[i])) i++; out += ' '; continue; }
      out += c; i++;
    }
    // remove spaces around safe punctuation (not + or -, which matter inside calc())
    var res = '', q = null;
    for (var k = 0; k < out.length; k++) {
      var ch = out[k];
      if (q) { res += ch; if (ch === '\\') { res += out[++k] || ''; } else if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; res += ch; continue; }
      if (ch === ' ') { var p = res.slice(-1), nx = out[k + 1]; if (!p || /[{};,>~:(]/.test(p) || /[{};,>~)!]/.test(nx || '')) continue; }
      res += ch;
    }
    return res.replace(/;}/g, '}').replace(/(^|[^\w.-])0(?:px|em|rem|%|pt)(?=[;}\s,)])/g, '$10').trim();
  }
  // ---- HTML
  function minHTML(src, inner) {
    var keep = [], s = src.replace(/<(pre|textarea|script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, function (m, tag) {
      if (inner && /^(script|style)$/i.test(tag)) {
        var mm = m.match(/^(<[^>]+>)([\s\S]*?)(<\/[^>]+>)$/), body = mm[2], open = mm[1];
        if (/^style/i.test(tag)) body = minCSS(body);
        else if (!/type=["']?(?!text\/javascript|module|application\/javascript)[^"'\s>]+/i.test(open) && !/\bsrc=/i.test(open)) body = minJS(body);
        m = open + body + mm[3];
      }
      keep.push(m); return '\u0000' + (keep.length - 1) + '\u0000';
    });
    s = s.replace(/<!--(?!\[if)[\s\S]*?-->/g, '').replace(/\s+/g, ' ').replace(/>\s+</g, '><').replace(/\s+(\/?>)/g, '$1').trim();
    return s.replace(/\u0000(\d+)\u0000/g, function (m, k) { return keep[+k]; });
  }
  var type = KP.select([['html', 'HTML'], ['css', 'CSS'], ['js', 'JavaScript']]), inner = h('input', { type: 'checkbox', checked: true });
  var src = h('textarea', { class: 'kp-in kp-ta', rows: 12, spellcheck: 'false', placeholder: 'Paste your HTML, CSS or JavaScript here…', style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } });
  var out = h('textarea', { class: 'kp-in kp-ta', rows: 10, readonly: true, spellcheck: 'false', style: { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' } }), stats = h('div', { class: 'kp-stats' });
  var saved = KP.store.get('minify', null); if (saved) { src.value = saved.src || ''; type.value = saved.type || 'html'; }
  else src.value = '<!-- Example -->\n<div class="card">\n    <h2>  Hello   world </h2>\n    <p>This is   a test.</p>\n</div>\n<style>\n  .card { padding : 0px 12px ; color: #333333; }\n</style>\n<script>\n  // say hi\n  function hi(name) {\n    return "Hi, " + name;\n  }\n</script>';
  function guess(t) { if (/^\s*</.test(t)) return 'html'; if (/^[\s\S]{0,200}[.#@a-z][^{]*\{[^}]*:[^}]*\}/i.test(t) && !/function|=>|var |let |const /.test(t)) return 'css'; return 'js'; }
  function run() {
    var t = src.value, r = '';
    try { r = type.value === 'css' ? minCSS(t) : type.value === 'js' ? minJS(t) : minHTML(t, inner.checked); } catch (e) { r = 'Sorry, this code could not be minified: ' + e.message; }
    out.value = r; KP.store.set('minify', { src: t.length < 200000 ? t : '', type: type.value });
    var a = new Blob([t]).size, b = new Blob([r]).size; stats.innerHTML = '';
    [[KP.bytes(a), 'Before'], [KP.bytes(b), 'After'], [a ? Math.round((1 - b / a) * 100) + '%' : '0%', 'Saved']].forEach(function (x) { stats.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: x[0] }), h('span', { text: x[1] })])); });
  }
  src.addEventListener('input', function () { run(); }); type.addEventListener('change', run); inner.addEventListener('change', run);
  src.addEventListener('paste', function () { setTimeout(function () { type.value = guess(src.value); run(); }, 0); });
  root.appendChild(KP.row([KP.field('Code type', type), h('label', { style: { display: 'flex', gap: '6px', alignItems: 'center', paddingBottom: '12px' } }, [inner, 'Also minify <style> and <script> inside HTML'])]));
  root.appendChild(KP.field('Your code', src));
  root.appendChild(KP.drop({ accept: '.html,.htm,.css,.js,.mjs,text/*', label: 'Or open a .html, .css or .js file', onfiles: function (f) { f[0].text().then(function (t) { src.value = t; var x = f[0].name.split('.').pop().toLowerCase(); type.value = x === 'css' ? 'css' : /^m?js$/.test(x) ? 'js' : 'html'; run(); }); } }));
  root.appendChild(stats); root.appendChild(KP.field('Minified code', out));
  var cb = KP.btn('Copy', function () { KP.copy(out.value, cb); });
  root.appendChild(KP.row([cb, KP.btn('⬇ Download', function () { KP.download(out.value, 'minified.' + (type.value === 'js' ? 'js' : type.value), 'text/plain'); }, 'ghost')]));
  root.appendChild(h('p', { class: 'kp-note', text: 'This is a safe, simple minifier: it removes comments, indents and extra spaces but does not rename variables. Comments starting with /*! (licence notes) are kept. Always test the result and keep your original file.' }));
  run();
});
