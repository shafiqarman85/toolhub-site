KP.mount(function (root) {
  var h = KP.h, big = h('div', { class: 'kp-big', style: { textAlign: 'center' } }), sub = h('p', { style: { textAlign: 'center' } }), stats = h('div', { class: 'kp-stats' }), tbl = h('div');
  function ua() {
    var u = navigator.userAgent, b = 'Unknown browser', o = 'Unknown system', m;
    var brands = navigator.userAgentData && navigator.userAgentData.brands ? navigator.userAgentData.brands.filter(function (x) { return !/Not.?A.?Brand|Chromium/i.test(x.brand); }) : [];
    if (brands.length) b = brands[0].brand + ' ' + brands[0].version;
    else if ((m = u.match(/Edg\/([\d.]+)/))) b = 'Microsoft Edge ' + m[1];
    else if ((m = u.match(/OPR\/([\d.]+)/))) b = 'Opera ' + m[1];
    else if ((m = u.match(/SamsungBrowser\/([\d.]+)/))) b = 'Samsung Internet ' + m[1];
    else if ((m = u.match(/Firefox\/([\d.]+)/))) b = 'Firefox ' + m[1];
    else if ((m = u.match(/Chrome\/([\d.]+)/))) b = 'Chrome ' + m[1];
    else if ((m = u.match(/Version\/([\d.]+).*Safari/))) b = 'Safari ' + m[1];
    if (/Windows NT 10/.test(u)) o = 'Windows 10 or 11'; else if ((m = u.match(/Windows NT ([\d.]+)/))) o = 'Windows NT ' + m[1];
    else if ((m = u.match(/Android ([\d.]+)/))) o = 'Android ' + m[1];
    else if ((m = u.match(/(iPhone|iPad).*OS ([\d_]+)/))) o = m[1] + ' (iOS ' + m[2].replace(/_/g, '.') + ')';
    else if ((m = u.match(/Mac OS X ([\d_.]+)/))) o = 'macOS ' + m[1].replace(/_/g, '.');
    else if (/CrOS/.test(u)) o = 'ChromeOS'; else if (/Linux/.test(u)) o = 'Linux';
    return [b, o];
  }
  function name(w, hh) {
    var a = Math.max(w, hh), b = Math.min(w, hh), N = { '1280x720': 'HD (720p)', '1366x768': 'HD laptop', '1920x1080': 'Full HD (1080p)', '2560x1440': 'QHD (1440p)', '3840x2160': '4K UHD', '1440x900': 'WXGA+', '1536x864': 'common laptop (125% scaling)', '1600x900': 'HD+', '2560x1600': 'WQXGA', '1280x800': 'WXGA', '1680x1050': 'WSXGA+', '3440x1440': 'Ultrawide QHD', '5120x2880': '5K' };
    return N[a + 'x' + b] || '';
  }
  function ratio(w, hh) { function g(a, b) { return b ? g(b, a % b) : a; } var d = g(w, hh), x = w / d, y = hh / d; if (x > 50) { var r = w / hh; return r.toFixed(2) + ':1'; } return x + ':' + y; }
  function draw() {
    var s = screen, dpr = window.devicePixelRatio || 1, w = s.width, hh = s.height, pw = Math.round(w * dpr), ph = Math.round(hh * dpr), info = ua();
    big.textContent = w + ' × ' + hh;
    sub.textContent = 'Your screen size in CSS pixels' + (dpr !== 1 ? ' · real (physical) pixels about ' + pw + ' × ' + ph : '') + (name(pw, ph) ? ' · ' + name(pw, ph) : '');
    stats.innerHTML = '';
    [[window.innerWidth + ' × ' + window.innerHeight, 'Browser window (viewport)'], [KP.fmt(dpr, 2), 'Device pixel ratio'], [ratio(w, hh), 'Aspect ratio'], [s.colorDepth + '-bit', 'Colour depth']].forEach(function (x) { stats.appendChild(h('div', { class: 'kp-stat' }, [h('b', { text: x[0] }), h('span', { text: x[1] })])); });
    var o = (s.orientation && s.orientation.type) || (hh > w ? 'portrait' : 'landscape');
    var rows = [['Screen resolution (CSS pixels)', w + ' × ' + hh], ['Physical pixels (approx.)', pw + ' × ' + ph], ['Available screen (without taskbar)', s.availWidth + ' × ' + s.availHeight], ['Browser window outer size', window.outerWidth + ' × ' + window.outerHeight], ['Viewport (page area)', window.innerWidth + ' × ' + window.innerHeight], ['Orientation', o.replace('-primary', '').replace('-secondary', ' (upside down)')], ['Browser', info[0]], ['Operating system', info[1]], ['Language', navigator.language || '—'], ['Time zone', (Intl.DateTimeFormat().resolvedOptions().timeZone) || '—'], ['Touch screen', (navigator.maxTouchPoints > 0 ? 'Yes (' + navigator.maxTouchPoints + ' touch points)' : 'No')], ['CPU threads', navigator.hardwareConcurrency || '—'], ['Device memory', navigator.deviceMemory ? '≈ ' + navigator.deviceMemory + ' GB' : 'Not shared by this browser'], ['Dark mode', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'On' : 'Off'], ['Cookies enabled', navigator.cookieEnabled ? 'Yes' : 'No'], ['Online', navigator.onLine ? 'Yes' : 'No'], ['User agent', navigator.userAgent]];
    var t = h('table', { class: 'kp-table' }); rows.forEach(function (r) { t.appendChild(h('tr', {}, [h('th', { text: r[0] }), h('td', { text: String(r[1]), style: { wordBreak: 'break-word' } })])); });
    tbl.innerHTML = ''; tbl.appendChild(t);
    tbl._rows = rows;
  }
  root.appendChild(big); root.appendChild(sub); root.appendChild(stats); root.appendChild(tbl);
  var cb = KP.btn('Copy all details', function () { KP.copy(tbl._rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n'), cb); });
  root.appendChild(KP.row([cb, KP.btn('Refresh', draw, 'ghost')]));
  root.appendChild(h('p', { class: 'kp-note', text: 'These details are read by your own browser and shown only to you. Nothing is sent or stored. Resize the window or rotate your phone and the numbers update.' }));
  window.addEventListener('resize', draw); draw();
});
