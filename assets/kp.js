/* KitPearl core helpers. Every tool and game uses these. */
(function () {
  var KP = window.KP = window.KP || {};

  KP.h = function (tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    }
    (kids || []).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return el;
  };

  KP.mount = function (fn) {
    function go() {
      var root = document.getElementById('kp-app');
      if (!root) return;
      root.innerHTML = '';
      try { fn(root); } catch (e) {
        root.innerHTML = '<p class="kp-err">Sorry, this tool could not start. Please refresh the page.</p>';
        if (window.console) console.error(e);
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  };

  KP.field = function (label, input, hint) {
    var id = input.id || ('kp' + Math.random().toString(36).slice(2, 8));
    input.id = id;
    return KP.h('div', { class: 'kp-field' }, [KP.h('label', { for: id, text: label }), input, hint ? KP.h('small', { text: hint }) : null]);
  };
  KP.input = function (attrs) { return KP.h('input', Object.assign({ class: 'kp-in' }, attrs || {})); };
  KP.select = function (options, attrs) {
    var s = KP.h('select', Object.assign({ class: 'kp-in' }, attrs || {}));
    options.forEach(function (o) {
      var val = Array.isArray(o) ? o[0] : o, lab = Array.isArray(o) ? o[1] : o;
      s.appendChild(KP.h('option', { value: val, text: lab }));
    });
    return s;
  };
  KP.btn = function (text, onclick, cls) { return KP.h('button', { type: 'button', class: 'kp-btn ' + (cls || ''), text: text, onclick: onclick }); };
  KP.row = function (kids, cls) { return KP.h('div', { class: 'kp-row ' + (cls || '') }, kids); };
  KP.card = function (kids, cls) { return KP.h('div', { class: 'kp-box ' + (cls || '') }, kids); };
  KP.out = function () { return KP.h('div', { class: 'kp-out', 'aria-live': 'polite' }); };

  KP.copy = function (text, btn) {
    function done() { if (btn) { var t = btn.textContent; btn.textContent = 'Copied!'; setTimeout(function () { btn.textContent = t; }, 1200); } }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() {
      var ta = KP.h('textarea', { style: { position: 'fixed', left: '-9999px' } }); ta.value = text;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  };

  KP.download = function (data, filename, type) {
    var blob = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain' });
    var a = KP.h('a', { href: URL.createObjectURL(blob), download: filename });
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  };

  KP.num = function (v) { var n = parseFloat(String(v).replace(/,/g, '')); return isFinite(n) ? n : NaN; };
  KP.fmt = function (n, d) {
    if (!isFinite(n)) return '—';
    return Number(n).toLocaleString(undefined, { maximumFractionDigits: d == null ? 2 : d });
  };
  KP.bytes = function (b) {
    if (b < 1024) return b + ' B';
    if (b < 1048576) return (b / 1024).toFixed(1) + ' KB';
    return (b / 1048576).toFixed(2) + ' MB';
  };

  KP.drop = function (opts) {
    // opts: accept, multiple, onfiles(files), label
    var input = KP.h('input', { type: 'file', accept: opts.accept || '', multiple: !!opts.multiple, class: 'kp-file' });
    var zone = KP.h('label', { class: 'kp-drop' }, [
      KP.h('span', { class: 'kp-drop-ico', text: '⬆' }),
      KP.h('b', { text: opts.label || 'Choose files or drop them here' }),
      KP.h('small', { text: 'Files stay on your device. Nothing is uploaded.' }),
      input
    ]);
    input.addEventListener('change', function () { if (input.files.length) opts.onfiles([].slice.call(input.files)); input.value = ''; });
    ['dragover', 'dragenter'].forEach(function (e) { zone.addEventListener(e, function (ev) { ev.preventDefault(); zone.classList.add('on'); }); });
    ['dragleave', 'drop'].forEach(function (e) { zone.addEventListener(e, function () { zone.classList.remove('on'); }); });
    zone.addEventListener('drop', function (ev) { ev.preventDefault(); if (ev.dataTransfer.files.length) opts.onfiles([].slice.call(ev.dataTransfer.files)); });
    return zone;
  };

  KP.store = {
    get: function (k, d) { try { var v = localStorage.getItem('kp:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('kp:' + k, JSON.stringify(v)); } catch (e) {} }
  };

  // Search boxes on hub and home pages.
  document.addEventListener('input', function (e) {
    var box = e.target;
    if (!box.classList || !box.classList.contains('kp-search')) return;
    var q = box.value.trim().toLowerCase();
    var scope = box.closest('.kp-hub, .kp-home') || document;
    scope.querySelectorAll('.kp-card').forEach(function (c) {
      c.style.display = !q || (c.getAttribute('data-search') || '').indexOf(q) !== -1 ? '' : 'none';
    });
    scope.querySelectorAll('.kp-group').forEach(function (g) {
      var any = [].some.call(g.querySelectorAll('.kp-card'), function (c) { return c.style.display !== 'none'; });
      g.style.display = any ? '' : 'none';
    });
  });
})();
