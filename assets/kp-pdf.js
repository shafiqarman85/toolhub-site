/* KitPearl PDF helpers on top of pdf-lib (window.PDFLib). */
(function () {
  KP.pdf = {
    load: function (file) { return file.arrayBuffer().then(function (b) { return PDFLib.PDFDocument.load(b, { ignoreEncryption: true }); }); },
    save: function (doc, name) { return doc.save().then(function (bytes) { KP.download(new Blob([bytes], { type: 'application/pdf' }), name); return bytes.length; }); },
    base: function (name) { return (name || 'file').replace(/\.pdf$/i, ''); },
    // "1-3, 5, 8-" -> [0,1,2,4,7,...] (zero-based, in order, no repeats)
    ranges: function (txt, n) {
      var out = [], seen = {};
      String(txt || '').split(/[,;\s]+/).forEach(function (p) {
        if (!p) return; var m = p.match(/^(\d*)\s*-\s*(\d*)$/), a, b;
        if (m) { a = m[1] ? +m[1] : 1; b = m[2] ? +m[2] : n; } else if (/^\d+$/.test(p)) { a = b = +p; } else throw new Error('Cannot read "' + p + '". Use numbers like 1-3, 5');
        if (a > b) { var t = a; a = b; b = t; }
        for (var i = Math.max(1, a); i <= Math.min(n, b); i++) if (!seen[i]) { seen[i] = 1; out.push(i - 1); }
      });
      return out;
    },
    status: function () { return KP.h('p', { class: 'kp-note', 'aria-live': 'polite' }); },
    busy: function (btn, on) { btn.disabled = on; btn.classList.toggle('kp-busy', on); }
  };
})();
