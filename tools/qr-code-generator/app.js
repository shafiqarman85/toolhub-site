KP.mount(function (root) {
  var h = KP.h;
  var kind = KP.select([['text', 'Website link or text'], ['wifi', 'Wi-Fi network'], ['phone', 'Phone number'], ['sms', 'SMS message'], ['email', 'Email'], ['whatsapp', 'WhatsApp chat']]);
  var a = KP.input({ placeholder: 'https://example.com' }), b = KP.input(), c = KP.select([['WPA', 'WPA/WPA2'], ['WEP', 'WEP'], ['nopass', 'No password']]);
  var fa = KP.field('Link or text', a), fb = KP.field('', b), fc = KP.field('Security', c);
  var size = KP.select([['256', 'Small (256 px)'], ['512', 'Medium (512 px)'], ['1024', 'Large (1024 px)']]); size.value = '512';
  var fg = KP.input({ type: 'color', value: '#0f2a3d' }), bgc = KP.input({ type: 'color', value: '#ffffff' });
  var ec = KP.select([['M', 'Normal'], ['Q', 'High'], ['H', 'Highest (works if printed small or damaged)']]);
  var canvas = h('canvas', { style: { maxWidth: '280px', width: '100%', display: 'block', margin: '10px auto', borderRadius: '12px' } });
  var msg = h('p', { style: { textAlign: 'center' } });
  function esc(s) { return s.replace(/([\;,:"])/g, '\\$1'); }
  function payload() {
    var k = kind.value;
    if (k === 'text') return a.value;
    if (k === 'wifi') return a.value ? 'WIFI:T:' + c.value + ';S:' + esc(a.value) + ';P:' + (c.value === 'nopass' ? '' : esc(b.value)) + ';;' : '';
    if (k === 'phone') return a.value ? 'tel:' + a.value.replace(/[^\d+]/g, '') : '';
    if (k === 'sms') return a.value ? 'SMSTO:' + a.value.replace(/[^\d+]/g, '') + ':' + b.value : '';
    if (k === 'email') return a.value ? 'mailto:' + a.value + (b.value ? '?subject=' + encodeURIComponent(b.value) : '') : '';
    if (k === 'whatsapp') return a.value ? 'https://wa.me/' + a.value.replace(/\D/g, '') + (b.value ? '?text=' + encodeURIComponent(b.value) : '') : '';
  }
  function labels() {
    var k = kind.value, L = { text: ['Link or text', null], wifi: ['Network name (SSID)', 'Password'], phone: ['Phone number', null], sms: ['Phone number', 'Message'], email: ['Email address', 'Subject'], whatsapp: ['Phone with country code, e.g. 8801XXXXXXXXX', 'Message (optional)'] }[k];
    fa.querySelector('label').textContent = L[0]; fb.style.display = L[1] ? '' : 'none'; if (L[1]) fb.querySelector('label').textContent = L[1];
    fc.style.display = k === 'wifi' ? '' : 'none'; a.placeholder = k === 'text' ? 'https://example.com' : '';
    draw();
  }
  function draw() {
    var data = payload();
    var x = canvas.getContext('2d');
    if (!data) { canvas.width = canvas.height = 0; msg.textContent = 'Fill in the box above to make your QR code.'; return; }
    if (typeof qrcode !== 'function') { msg.textContent = 'Loading…'; setTimeout(draw, 300); return; }
    var q;
    try { q = qrcode(0, ec.value); q.addData(unescape(encodeURIComponent(data))); q.make(); }
    catch (e) { msg.textContent = 'That is too much text for one QR code. Please shorten it.'; return; }
    var n = q.getModuleCount(), px = +size.value, quiet = 4, cell = px / (n + quiet * 2);
    canvas.width = canvas.height = px;
    x.fillStyle = bgc.value; x.fillRect(0, 0, px, px); x.fillStyle = fg.value;
    for (var r = 0; r < n; r++) for (var cc = 0; cc < n; cc++) if (q.isDark(r, cc)) x.fillRect(Math.floor((cc + quiet) * cell), Math.floor((r + quiet) * cell), Math.ceil(cell), Math.ceil(cell));
    msg.textContent = 'Scan it with your phone camera to test before printing.';
  }
  [a, b, c, size, fg, bgc, ec].forEach(function (e) { e.addEventListener('input', draw); e.addEventListener('change', draw); });
  kind.addEventListener('change', labels);
  root.appendChild(KP.field('QR code for', kind));
  root.appendChild(KP.row([fa, fb, fc]));
  root.appendChild(KP.row([KP.field('Size', size), KP.field('Colour', fg), KP.field('Background', bgc), KP.field('Error correction', ec)]));
  root.appendChild(canvas); root.appendChild(msg);
  root.appendChild(KP.row([KP.btn('Download PNG', function () { if (canvas.width) canvas.toBlob(function (bl) { KP.download(bl, 'qr-code.png'); }); })], 'kp-out'));
  labels();
});
