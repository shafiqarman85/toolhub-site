/* Shared image helpers for KitPearl image tools. */
(function () {
  var KP = window.KP;
  KP.img = {
    load: function (file) {
      return new Promise(function (res, rej) {
        var url = URL.createObjectURL(file), im = new Image();
        im.onload = function () { res({ img: im, url: url, w: im.naturalWidth, h: im.naturalHeight }); };
        im.onerror = function () { URL.revokeObjectURL(url); rej(new Error('This browser cannot open ' + file.name + '. Try a JPG, PNG or WebP file.')); };
        im.src = url;
      });
    },
    draw: function (img, w, h, fill) {
      var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
      var x = c.getContext('2d');
      if (fill) { x.fillStyle = fill; x.fillRect(0, 0, c.width, c.height); }
      x.imageSmoothingQuality = 'high'; x.drawImage(img, 0, 0, c.width, c.height);
      return c;
    },
    blob: function (canvas, type, q) { return new Promise(function (res) { canvas.toBlob(function (b) { res(b); }, type, q); }); },
    ext: function (type) { return type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg'; },
    base: function (name) { return name.replace(/\.[^.]+$/, ''); }
  };
})();
