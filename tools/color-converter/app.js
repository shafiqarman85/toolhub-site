KP.mount(function (root) {
  var h = KP.h, pick = KP.input({ type: 'color', value: '#1f9e93' }), hex = KP.input({ value: '#1f9e93' }), rgb = KP.input({}), hsl = KP.input({}), cmyk = KP.input({ readonly: true });
  var sw = h('div', { class: 'kp-swatch' }), shades = h('div', { class: 'kp-shades' }), contrast = h('p', { class: 'kp-note' });
  function clamp(x, a, b) { return Math.min(b, Math.max(a, x)); }
  function toHex(r, g, b) { return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(clamp(v, 0, 255)).toString(16)).slice(-2); }).join(''); }
  function rgb2hsl(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, hh = 0, d = mx - mn;
    if (d) { s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; } return [hh, s * 100, l * 100]; }
  function hsl2rgb(hh, s, l) { s /= 100; l /= 100; var k = function (n) { return (n + hh / 30) % 12; }, a = s * Math.min(l, 1 - l), f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); }; return [f(0) * 255, f(8) * 255, f(4) * 255]; }
  function lum(r, g, b) { var c = [r, g, b].map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function set(r, g, b, from) {
    var x = toHex(r, g, b), l = rgb2hsl(r, g, b);
    if (from !== 'hex') hex.value = x; pick.value = x;
    if (from !== 'rgb') rgb.value = 'rgb(' + [r, g, b].map(Math.round).join(', ') + ')';
    if (from !== 'hsl') hsl.value = 'hsl(' + Math.round(l[0]) + ', ' + Math.round(l[1]) + '%, ' + Math.round(l[2]) + '%)';
    var k = 1 - Math.max(r, g, b) / 255, c = k < 1 ? (1 - r / 255 - k) / (1 - k) : 0, m = k < 1 ? (1 - g / 255 - k) / (1 - k) : 0, yy = k < 1 ? (1 - b / 255 - k) / (1 - k) : 0;
    cmyk.value = 'cmyk(' + [c, m, yy, k].map(function (v) { return Math.round(v * 100) + '%'; }).join(', ') + ')';
    sw.style.background = x;
    var L = lum(r, g, b), cw = (1.05) / (L + .05), cb = (L + .05) / .05;
    contrast.textContent = 'Contrast with white text: ' + cw.toFixed(2) + ':1 · with black text: ' + cb.toFixed(2) + ':1 (4.5:1 or more is good for body text).';
    shades.innerHTML = '';
    [90, 75, 60, 45, 30, 15].forEach(function (lv) { var c2 = hsl2rgb(l[0], l[1], lv), hx = toHex(c2[0], c2[1], c2[2]); var d = h('button', { type: 'button', class: 'kp-shade', title: hx, style: { background: hx }, onclick: function () { KP.copy(hx); set(c2[0], c2[1], c2[2]); } }); shades.appendChild(d); });
  }
  function pHex(v) { v = v.trim().replace('#', ''); if (v.length === 3) v = v.replace(/./g, '$&$&'); if (!/^[0-9a-f]{6}$/i.test(v)) return null; return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)]; }
  hex.addEventListener('input', function () { var c = pHex(hex.value); if (c) set(c[0], c[1], c[2], 'hex'); });
  pick.addEventListener('input', function () { var c = pHex(pick.value); set(c[0], c[1], c[2]); });
  rgb.addEventListener('input', function () { var m = rgb.value.match(/\d+(\.\d+)?/g); if (m && m.length >= 3) set(+m[0], +m[1], +m[2], 'rgb'); });
  hsl.addEventListener('input', function () { var m = hsl.value.match(/\d+(\.\d+)?/g); if (m && m.length >= 3) { var c = hsl2rgb(+m[0], +m[1], +m[2]); set(c[0], c[1], c[2], 'hsl'); } });
  function cp(inp) { var b = KP.btn('Copy', function () { KP.copy(inp.value, b); }, 'ghost'); return b; }
  root.appendChild(KP.card([KP.row([sw, KP.field('Pick a colour', pick)]), KP.row([KP.field('HEX', hex), cp(hex)]), KP.row([KP.field('RGB', rgb), cp(rgb)]), KP.row([KP.field('HSL', hsl), cp(hsl)]), KP.row([KP.field('CMYK (approx.)', cmyk), cp(cmyk)]), contrast, h('b', { text: 'Lighter and darker shades (click to use and copy)' }), shades]));
  set(31, 158, 147);
});
