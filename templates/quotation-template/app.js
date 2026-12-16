KP.mount(function (root) {
  function today() { return new Date().toISOString().slice(0, 10); }
  KP.tpl(root, { key: 'quotation', title: 'Quotation', file: 'Quotation', fields: [
    { k: 'from', label: 'Your business name and address', type: 'textarea', rows: 3, value: 'Your Business Name\nAddress line\nPhone · email' }, { k: 'to', label: 'Quotation for (client)', type: 'textarea', rows: 3, value: 'Client Name\nCompany\nAddress' },
    { k: 'no', label: 'Quotation number', value: 'QT-0001' }, { k: 'date', label: 'Date', type: 'date', value: today }, { k: 'valid', label: 'Valid for (days)', type: 'number', value: 30 },
    { k: 'subject', label: 'Subject', value: 'Quotation for office furniture' },
    { k: 'cur', label: 'Currency', value: 'BDT' }, { k: 'tax', label: 'Tax / VAT %', type: 'number', value: 0 }, { k: 'disc', label: 'Discount (amount)', type: 'number', value: 0 },
    { k: 'terms', label: 'Terms and conditions', type: 'textarea', rows: 4, value: '50% advance with the work order, balance on delivery.\nDelivery within 10 working days after the order.\nPrices include delivery inside the city.' },
    { k: 'sign', label: 'Name and title of the person signing', value: 'Your Name, Sales Manager' }],
  rows: { k: 'items', label: 'Items', cols: [{ k: 'd', label: 'Description', flex: 3 }, { k: 'q', label: 'Qty', type: 'number' }, { k: 'u', label: 'Unit' }, { k: 'p', label: 'Unit price', type: 'number' }], value: [{ d: 'Office chair, mesh back', q: 10, u: 'pcs', p: 6500 }, { d: 'Office desk 4 × 2 ft', q: 5, u: 'pcs', p: 12000 }] },
  render: function (v, e) {
    var esc = KP.tplEsc, sub = 0, f = function (n) { return Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var rows = (v.items || []).map(function (r, i) { var t = (+r.q || 0) * (+r.p || 0); sub += t; return '<tr><td>' + (i + 1) + '</td><td>' + esc(r.d) + '</td><td class="r">' + esc(r.q) + ' ' + esc(r.u) + '</td><td class="r">' + f(r.p) + '</td><td class="r">' + f(t) + '</td></tr>'; }).join('');
    var disc = +v.disc || 0, tax = (sub - disc) * (+v.tax || 0) / 100, total = sub - disc + tax, until = '';
    if (v.date && +v.valid > 0) { var d = new Date(v.date + 'T12:00:00'); d.setDate(d.getDate() + (+v.valid)); until = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
    return '<table style="border:0"><tr><td style="border:0;vertical-align:top">' + e.nl('from') + '</td><td style="border:0;text-align:right;vertical-align:top"><h1>QUOTATION</h1>No: ' + e('no') + '<br>Date: ' + e.date('date') + (until ? '<br>Valid until: ' + until : '') + '</td></tr></table>' +
      '<h2>To</h2><p>' + e.nl('to') + '</p><p><b>Subject: ' + e('subject') + '</b></p><p>Thank you for your enquiry. We are pleased to quote as follows:</p>' +
      '<table><tr><th>#</th><th>Description</th><th class="r">Qty</th><th class="r">Unit price</th><th class="r">Amount</th></tr>' + rows +
      '<tr><td colspan="4" class="r">Subtotal</td><td class="r">' + f(sub) + '</td></tr>' + (disc ? '<tr><td colspan="4" class="r">Discount</td><td class="r">−' + f(disc) + '</td></tr>' : '') + (tax ? '<tr><td colspan="4" class="r">Tax / VAT (' + e('tax') + '%)</td><td class="r">' + f(tax) + '</td></tr>' : '') +
      '<tr><td colspan="4" class="r"><b>Total (' + e('cur') + ')</b></td><td class="r"><b>' + f(total) + '</b></td></tr></table>' +
      '<h2>Terms and conditions</h2><p>' + e.nl('terms') + '</p><p>We look forward to working with you.</p><p class="sig">____________________<br>' + e('sign') + '</p>';
  } });
});
