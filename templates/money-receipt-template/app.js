KP.mount(function (root) {
  KP.tpl(root, { key: 'receipt', title: 'Money receipt', file: 'Money-receipt', langs: [['en', 'English'], ['bn', 'বাংলা']], fields: [
    { k: 'org', label: { en: 'Business / your name', bn: 'প্রতিষ্ঠান / আপনার নাম' }, value: 'Your Business Name' }, { k: 'addr', label: { en: 'Address and phone', bn: 'ঠিকানা ও ফোন' }, value: 'Dhaka · 01XXXXXXXXX' },
    { k: 'no', label: { en: 'Receipt no.', bn: 'রশিদ নং' }, value: '001' }, { k: 'date', label: { en: 'Date', bn: 'তারিখ' }, type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'from', label: { en: 'Received from', bn: 'যার কাছ থেকে গ্রহণ' }, value: 'Mr. Karim' }, { k: 'amount', label: { en: 'Amount', bn: 'টাকার পরিমাণ' }, type: 'number', value: 5000 },
    { k: 'words', label: { en: 'Amount in words', bn: 'কথায়' }, value: 'Five thousand taka only', hint: 'Tip: use our Number to Words tool.' },
    { k: 'for', label: { en: 'For (purpose)', bn: 'বাবদ' }, value: 'House rent for December 2026' }, { k: 'mode', label: { en: 'Paid by', bn: 'পরিশোধের মাধ্যম' }, value: 'Cash' }],
  render: function (v, e, lang) {
    var bn = lang === 'bn', amt = Number(v.amount || 0).toLocaleString(bn ? 'bn-BD' : 'en-IN');
    var L = bn ? ['মানি রিসিট', 'রশিদ নং', 'তারিখ', 'গ্রহণ করা হলো', 'এর নিকট হতে', 'টাকা', 'কথায়', 'বাবদ', 'মাধ্যম', 'গ্রহীতার স্বাক্ষর', 'প্রদানকারীর স্বাক্ষর'] : ['MONEY RECEIPT', 'Receipt no.', 'Date', 'Received with thanks from', '', 'Taka', 'In words', 'For', 'Paid by', 'Received by', 'Paid by (signature)'];
    return '<div style="border:2px solid #333;padding:20px"><p style="text-align:center"><b style="font-size:1.3rem">' + e('org') + '</b><br>' + e('addr') + '<br><b style="letter-spacing:.1em">' + L[0] + '</b></p>' +
      '<p>' + L[1] + ': ' + e('no') + '<span style="float:right">' + L[2] + ': ' + e.date('date') + '</span></p>' +
      '<p>' + L[3] + ' <b>' + e('from') + '</b> ' + L[4] + '</p><p style="font-size:1.25rem"><b>' + L[5] + ' ' + amt + '/-</b></p><p>' + L[6] + ': ' + e('words') + '</p><p>' + L[7] + ': ' + e('for') + '</p><p>' + L[8] + ': ' + e('mode') + '</p>' +
      '<table style="border:0;margin-top:50px"><tr><td style="border:0">______________<br>' + L[10] + '</td><td style="border:0;text-align:right">______________<br>' + L[9] + '</td></tr></table></div>';
  } });
});
