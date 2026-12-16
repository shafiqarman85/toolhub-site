KP.mount(function (root) {
  KP.tpl(root, { key: 'invoice', title: 'Invoice', file: 'Invoice', fields: [
    { k: 'from', label: 'Your business name and address', type: 'textarea', rows: 3, value: 'Your Business Name\nAddress line\nPhone · email' }, { k: 'to', label: 'Bill to', type: 'textarea', rows: 3, value: 'Client Name\nClient address' },
    { k: 'no', label: 'Invoice number', value: 'INV-0001' }, { k: 'date', label: 'Invoice date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }, { k: 'due', label: 'Due date', type: 'date', value: '' },
    { k: 'cur', label: 'Currency', value: 'BDT' }, { k: 'tax', label: 'Tax / VAT %', type: 'number', value: 0 }, { k: 'disc', label: 'Discount (amount)', type: 'number', value: 0 },
    { k: 'notes', label: 'Payment details / notes', type: 'textarea', value: 'Bank: Example Bank, A/C name: Your Business, A/C no: 0000000000\nThank you for your business!' }],
  rows: { k: 'items', label: 'Items', cols: [{ k: 'd', label: 'Description', flex: 3 }, { k: 'q', label: 'Qty', type: 'number' }, { k: 'p', label: 'Price', type: 'number' }], value: [{ d: 'Website design', q: 1, p: 25000 }, { d: 'Logo design', q: 1, p: 5000 }] },
  render: function (v, e) {
    var esc = KP.tplEsc, sub = 0, f = function (n) { return Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    var rows = (v.items || []).map(function (r) { var t = (+r.q || 0) * (+r.p || 0); sub += t; return '<tr><td>' + esc(r.d) + '</td><td class="r">' + esc(r.q) + '</td><td class="r">' + f(r.p) + '</td><td class="r">' + f(t) + '</td></tr>'; }).join('');
    var disc = +v.disc || 0, tax = (sub - disc) * (+v.tax || 0) / 100, total = sub - disc + tax;
    return '<table style="border:0"><tr><td style="border:0;vertical-align:top">' + e.nl('from') + '</td><td style="border:0;text-align:right;vertical-align:top"><h1>INVOICE</h1>No: ' + e('no') + '<br>Date: ' + e.date('date') + (v.due ? '<br>Due: ' + e.date('due') : '') + '</td></tr></table>' +
      '<h2>Bill to</h2><p>' + e.nl('to') + '</p><table><tr><th>Description</th><th class="r">Qty</th><th class="r">Price</th><th class="r">Amount</th></tr>' + rows +
      '<tr><td colspan="3" class="r">Subtotal</td><td class="r">' + f(sub) + '</td></tr>' + (disc ? '<tr><td colspan="3" class="r">Discount</td><td class="r">−' + f(disc) + '</td></tr>' : '') + (tax ? '<tr><td colspan="3" class="r">Tax / VAT (' + e('tax') + '%)</td><td class="r">' + f(tax) + '</td></tr>' : '') +
      '<tr><td colspan="3" class="r"><b>Total (' + e('cur') + ')</b></td><td class="r"><b>' + f(total) + '</b></td></tr></table><h2>Notes</h2><p>' + e.nl('notes') + '</p>';
  } });
});
