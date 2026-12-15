KP.mount(function (root) {
  var h = KP.h;
  var ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function en99(n) { return n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); }
  function en999(n) { var s = ''; if (n >= 100) { s = ONES[Math.floor(n / 100)] + ' hundred'; n %= 100; if (n) s += ' '; } return s + (n ? en99(n) : ''); }
  function enIntl(n) {
    if (n === 0) return 'zero';
    var units = ['', ' thousand', ' million', ' billion', ' trillion'], parts = [], i = 0;
    while (n > 0) { var c = n % 1000; if (c) parts.unshift(en999(c) + units[i]); n = Math.floor(n / 1000); i++; }
    return parts.join(' ');
  }
  function enIndian(n) {
    if (n === 0) return 'zero';
    var parts = [], crore = Math.floor(n / 1e7); n %= 1e7;
    if (crore) parts.push((crore >= 1000 ? enIndian(crore) : en999(crore)) + ' crore');
    var lakh = Math.floor(n / 1e5); n %= 1e5; if (lakh) parts.push(en99(lakh) + ' lakh');
    var th = Math.floor(n / 1000); n %= 1000; if (th) parts.push(en99(th) + ' thousand');
    if (n) parts.push(en999(n));
    return parts.join(' ');
  }
  var BN = 'শূন্য এক দুই তিন চার পাঁচ ছয় সাত আট নয় দশ এগারো বারো তেরো চৌদ্দ পনেরো ষোলো সতেরো আঠারো উনিশ বিশ একুশ বাইশ তেইশ চব্বিশ পঁচিশ ছাব্বিশ সাতাশ আটাশ ঊনত্রিশ ত্রিশ একত্রিশ বত্রিশ তেত্রিশ চৌত্রিশ পঁয়ত্রিশ ছত্রিশ সাঁইত্রিশ আটত্রিশ ঊনচল্লিশ চল্লিশ একচল্লিশ বিয়াল্লিশ তেতাল্লিশ চুয়াল্লিশ পঁয়তাল্লিশ ছেচল্লিশ সাতচল্লিশ আটচল্লিশ ঊনপঞ্চাশ পঞ্চাশ একান্ন বাহান্ন তিপ্পান্ন চুয়ান্ন পঞ্চান্ন ছাপ্পান্ন সাতান্ন আটান্ন ঊনষাট ষাট একষট্টি বাষট্টি তেষট্টি চৌষট্টি পঁয়ষট্টি ছেষট্টি সাতষট্টি আটষট্টি ঊনসত্তর সত্তর একাত্তর বাহাত্তর তিয়াত্তর চুয়াত্তর পঁচাত্তর ছিয়াত্তর সাতাত্তর আটাত্তর ঊনআশি আশি একাশি বিরাশি তিরাশি চুরাশি পঁচাশি ছিয়াশি সাতাশি আটাশি ঊননব্বই নব্বই একানব্বই বিরানব্বই তিরানব্বই চুরানব্বই পঁচানব্বই ছিয়ানব্বই সাতানব্বই আটানব্বই নিরানব্বই'.split(' ');
  function bn(n) {
    if (n === 0) return BN[0];
    var parts = [], crore = Math.floor(n / 1e7); n %= 1e7;
    if (crore) parts.push(bn(crore) + ' কোটি');
    var lakh = Math.floor(n / 1e5); n %= 1e5; if (lakh) parts.push(BN[lakh] + ' লক্ষ');
    var th = Math.floor(n / 1000); n %= 1000; if (th) parts.push(BN[th] + ' হাজার');
    var hu = Math.floor(n / 100); n %= 100; if (hu) parts.push(BN[hu] + 'শত');
    if (n) parts.push(BN[n]);
    return parts.join(' ');
  }
  var BD = '০১২৩৪৫৬৭৮৯';
  function toBnDigits(s) { return String(s).replace(/[0-9]/g, function (d) { return BD[d]; }); }
  var inp = KP.input({ inputmode: 'decimal', placeholder: 'e.g. 125000.50 or ১২৫০০০', value: '125000' });
  var cur = KP.select([['none', 'Plain number'], ['bdt', 'Taka (cheque style)'], ['usd', 'US dollars (cheque style)']]);
  var out = h('div');
  function line(label, text) {
    var b = KP.btn('Copy', function () { KP.copy(text, b); }, 'ghost');
    return KP.card([h('small', { text: label }), h('p', { style: { fontSize: '1.15rem', margin: '6px 0' }, text: text }), b]);
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function run() {
    out.innerHTML = '';
    var raw = inp.value.replace(/[০-৯]/g, function (d) { return BD.indexOf(d); }).replace(/[, ]/g, '');
    if (!/^\d+(\.\d+)?$/.test(raw)) { if (raw) out.appendChild(h('p', { class: 'kp-err', text: 'Please type digits only, e.g. 25000 or 1250.75' })); return; }
    var p = raw.split('.'), n = parseInt(p[0], 10);
    if (n > 999999999999999) { out.appendChild(h('p', { class: 'kp-err', text: 'That number is too large.' })); return; }
    var frac = p[1] ? parseInt((p[1] + '00').slice(0, 2), 10) : 0;
    var c = cur.value, ei = enIntl(n), eiI = enIndian(n), b = bn(n);
    if (c === 'bdt') {
      eiI = cap(eiI) + ' taka' + (frac ? ' and ' + en99(frac) + ' paisa' : '') + ' only';
      ei = cap(ei) + ' taka' + (frac ? ' and ' + en99(frac) + ' paisa' : '') + ' only';
      b = b + ' টাকা' + (frac ? ' ' + BN[frac] + ' পয়সা' : '') + ' মাত্র';
    } else if (c === 'usd') {
      ei = cap(ei) + ' dollars' + (frac ? ' and ' + en99(frac) + ' cents' : '') + ' only';
      eiI = cap(eiI) + ' dollars' + (frac ? ' and ' + en99(frac) + ' cents' : '') + ' only';
    } else if (frac) {
      var d = p[1].split('').map(function (x) { return ONES[+x] || 'zero'; }).join(' ');
      ei += ' point ' + d; eiI += ' point ' + d;
      b += ' দশমিক ' + p[1].split('').map(function (x) { return BN[+x]; }).join(' ');
    }
    out.appendChild(line('English (international: thousand, million)', ei));
    out.appendChild(line('English (South Asian: lakh, crore)', eiI));
    out.appendChild(line('বাংলায় কথায়', b));
    out.appendChild(line('বাংলা সংখ্যায়', toBnDigits(Number(n).toLocaleString('en-IN')) + (p[1] ? '.' + toBnDigits(p[1]) : '')));
  }
  inp.addEventListener('input', run); cur.addEventListener('change', run);
  root.appendChild(KP.row([KP.field('Number', inp), KP.field('Format', cur)])); root.appendChild(out); run();
});
