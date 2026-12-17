KP.mount(function (root) {
  function iso(x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  function d(n) { var x = new Date(); x.setDate(x.getDate() + n); return iso(x); }
  var L = function (en, bn) { return { en: en, bn: bn }; };
  KP.tpl(root, { key: 'rent-bd', title: 'House Rent Agreement', file: 'House-Rent-Agreement', langs: [['en', 'English'], ['bn', 'বাংলা']], fields: [
    { k: 'date', label: L('Agreement date', 'চুক্তির তারিখ'), type: 'date', value: function () { return d(0); } },
    { k: 'place', label: L('Place of signing', 'স্বাক্ষরের স্থান'), value: 'Dhaka' },
    { k: 'll', label: L('Landlord name', 'বাড়িওয়ালার নাম'), value: 'Md. Landlord Name' },
    { k: 'llf', label: L('Landlord father\'s / husband\'s name', 'বাড়িওয়ালার পিতা/স্বামীর নাম'), value: 'Father\'s Name' },
    { k: 'lla', label: L('Landlord address', 'বাড়িওয়ালার ঠিকানা'), type: 'textarea', rows: 2, value: 'House 00, Road 00, Dhanmondi, Dhaka 1209' },
    { k: 'lln', label: L('Landlord NID number', 'বাড়িওয়ালার এনআইডি নম্বর'), value: '0000000000' },
    { k: 'tn', label: L('Tenant name', 'ভাড়াটিয়ার নাম'), value: 'Tenant Full Name' },
    { k: 'tnf', label: L('Tenant father\'s / husband\'s name', 'ভাড়াটিয়ার পিতা/স্বামীর নাম'), value: 'Father\'s Name' },
    { k: 'tna', label: L('Tenant permanent address', 'ভাড়াটিয়ার স্থায়ী ঠিকানা'), type: 'textarea', rows: 2, value: 'Village, Upazila, District' },
    { k: 'tnn', label: L('Tenant NID number', 'ভাড়াটিয়ার এনআইডি নম্বর'), value: '0000000000' },
    { k: 'prop', label: L('Rented property (flat, floor, address)', 'ভাড়া দেওয়া সম্পত্তি (ফ্ল্যাট, তলা, ঠিকানা)'), type: 'textarea', rows: 2, value: 'Flat 4B (4th floor), House 00, Road 00, Dhanmondi, Dhaka 1209' },
    { k: 'rooms', label: L('Description (rooms, fittings)', 'বিবরণ (কক্ষ, আসবাব/ফিটিংস)'), value: '3 bedrooms, 2 bathrooms, kitchen, drawing-dining, 1 balcony, ceiling fans and lights' },
    { k: 'use', label: L('Use', 'ব্যবহার'), type: 'select', options: [['family', 'Family residence / পারিবারিক বাসা'], ['bachelor', 'Bachelor residence / ব্যাচেলর বাসা'], ['office', 'Office / অফিস'], ['shop', 'Shop / দোকান']], value: 'family' },
    { k: 'rent', label: L('Monthly rent (Tk)', 'মাসিক ভাড়া (টাকা)'), type: 'number', value: '25000' },
    { k: 'svc', label: L('Service charge per month (Tk, 0 if none)', 'মাসিক সার্ভিস চার্জ (টাকা, না থাকলে ০)'), type: 'number', value: '3000' },
    { k: 'adv', label: L('Advance / security deposit (Tk)', 'অগ্রিম / জামানত (টাকা)'), type: 'number', value: '50000' },
    { k: 'advr', label: L('How the advance is settled', 'অগ্রিম কীভাবে সমন্বয় হবে'), type: 'select', options: [['refund', 'Refunded when the tenant leaves'], ['adjust', 'Adjusted against the last months\' rent']], value: 'refund' },
    { k: 'start', label: L('Tenancy starts', 'ভাড়া শুরুর তারিখ'), type: 'date', value: function () { var x = new Date(); x.setMonth(x.getMonth() + 1, 1); return iso(x); } },
    { k: 'months', label: L('Term (months)', 'মেয়াদ (মাস)'), type: 'number', value: '12' },
    { k: 'due', label: L('Rent due by day of month', 'প্রতি মাসের কত তারিখের মধ্যে ভাড়া'), type: 'number', value: '7' },
    { k: 'pay', label: L('Payment method', 'পরিশোধের মাধ্যম'), value: 'bank transfer / bKash / cash against a signed receipt' },
    { k: 'util', label: L('Bills paid by the tenant', 'ভাড়াটিয়া যেসব বিল দেবেন'), value: 'electricity (prepaid meter), gas, water and internet' },
    { k: 'notice', label: L('Notice period (months)', 'নোটিশের মেয়াদ (মাস)'), type: 'number', value: '2' },
    { k: 'inc', label: L('Rent increase on renewal', 'নবায়নে ভাড়া বৃদ্ধি'), value: 'by mutual agreement in writing' },
    { k: 'extra', label: L('Other terms (one per line)', 'অন্যান্য শর্ত (প্রতি লাইনে একটি)'), type: 'textarea', rows: 3, value: '' },
    { k: 'w1', label: L('Witness 1 (name, address)', 'সাক্ষী ১ (নাম, ঠিকানা)'), value: '' }, { k: 'w2', label: L('Witness 2 (name, address)', 'সাক্ষী ২ (নাম, ঠিকানা)'), value: '' }],
  render: function (v, e, lang) {
    var bn = lang === 'bn', tk = function (k) { var n = +v[k] || 0; return n.toLocaleString(bn ? 'bn-BD' : 'en-IN'); }, num = function (k) { return bn ? String(v[k]).replace(/\d/g, function (x) { return '০১২৩৪৫৬৭৮৯'[x]; }) : e(k); };
    var end = ''; if (v.start && +v.months) { var x = new Date(v.start + 'T12:00:00'); x.setMonth(x.getMonth() + +v.months); x.setDate(x.getDate() - 1); end = x.toLocaleDateString(bn ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
    var use = { family: ['family residence', 'পারিবারিক বাসস্থান'], bachelor: ['residence', 'বাসস্থান'], office: ['office', 'অফিস'], shop: ['shop', 'দোকান'] }[v.use] || ['residence', 'বাসস্থান'];
    var extra = (v.extra || '').split('\n').filter(function (s) { return s.trim(); });
    var T = bn ? [
      'ভাড়াটিয়া প্রতি মাসের ' + num('due') + ' তারিখের মধ্যে মাসিক ভাড়া ' + tk('rent') + ' টাকা' + (+v.svc ? ' এবং সার্ভিস চার্জ ' + tk('svc') + ' টাকা' : '') + ' ' + e('pay') + ' মাধ্যমে পরিশোধ করবেন। বাড়িওয়ালা প্রতিটি পরিশোধের লিখিত রসিদ দেবেন।',
      'ভাড়াটিয়া জামানত/অগ্রিম হিসেবে ' + tk('adv') + ' টাকা দিয়েছেন, যা ' + (v.advr === 'adjust' ? 'শেষ মাসগুলোর ভাড়ার সাথে সমন্বয় করা হবে।' : 'বাসা ছাড়ার সময় কোনো বকেয়া বা ক্ষতি থাকলে তা বাদ দিয়ে ফেরত দেওয়া হবে।'),
      'চুক্তির মেয়াদ ' + num('months') + ' মাস, ' + e.date('start') + ' থেকে ' + end + ' পর্যন্ত। উভয় পক্ষের সম্মতিতে নবায়ন করা যাবে; ভাড়া বৃদ্ধি হবে ' + e('inc') + '।',
      'সম্পত্তিটি শুধু ' + use[1] + ' হিসেবে ব্যবহার হবে। বাড়িওয়ালার লিখিত অনুমতি ছাড়া ভাড়াটিয়া সাবলেট দেবেন না বা কাঠামোগত পরিবর্তন করবেন না।',
      'ভাড়াটিয়া ' + e('util') + ' বিল সময়মতো নিজে পরিশোধ করবেন।',
      'যেকোনো পক্ষ ' + num('notice') + ' মাসের লিখিত নোটিশ দিয়ে চুক্তি শেষ করতে পারবেন।',
      'ভাড়াটিয়া সম্পত্তি পরিষ্কার ও ভালো অবস্থায় রাখবেন এবং ছোটখাটো মেরামত নিজে করবেন; বড় মেরামত ও কাঠামোগত সমস্যা বাড়িওয়ালার দায়িত্ব।',
      'ভাড়াটিয়া ভবনের নিয়ম মেনে চলবেন, প্রতিবেশীদের অসুবিধা করবেন না এবং কোনো বেআইনি কাজে সম্পত্তি ব্যবহার করবেন না।',
      'বাড়িওয়ালা যুক্তিসঙ্গত সময়ে আগে জানিয়ে সম্পত্তি পরিদর্শন করতে পারবেন।',
      'ভাড়াটিয়ার তথ্য স্থানীয় থানা/কর্তৃপক্ষের নির্ধারিত ভাড়াটিয়া তথ্য ফরমে প্রয়োজন অনুযায়ী জমা দেওয়া হবে।'] : [
      'The Tenant shall pay a monthly rent of Tk ' + tk('rent') + (+v.svc ? ' and a service charge of Tk ' + tk('svc') : '') + ' by the ' + e('due') + ' day of each month by ' + e('pay') + '. The Landlord shall give a written receipt for every payment.',
      'The Tenant has paid an advance / security deposit of Tk ' + tk('adv') + ', which ' + (v.advr === 'adjust' ? 'shall be adjusted against the rent of the last months of the tenancy.' : 'shall be refunded when the Tenant leaves, less any unpaid rent, bills or damage beyond normal wear and tear.'),
      'The term is ' + e('months') + ' months, from ' + e.date('start') + ' to ' + end + '. It may be renewed by mutual agreement; any rent increase shall be ' + e('inc') + '.',
      'The premises shall be used only as a ' + use[0] + '. The Tenant shall not sublet or make structural changes without the Landlord\'s written permission.',
      'The Tenant shall pay the ' + e('util') + ' bills on time.',
      'Either party may end this agreement by giving ' + e('notice') + ' month(s) written notice.',
      'The Tenant shall keep the premises clean and in good condition and pay for minor repairs; major repairs and structural problems are the Landlord\'s responsibility.',
      'The Tenant shall follow the building rules, not disturb neighbours and not use the premises for any unlawful purpose.',
      'The Landlord may inspect the premises at a reasonable time after giving notice.',
      'The Tenant\'s details shall be submitted on the tenant information form required by the local police station or authority, where applicable.'];
    T = T.concat(extra.map(function (s) { return KP.tplEsc(s); }));
    var sig = function (a, b) { return '<td style="border:0;width:50%;padding-top:40pt">____________________<br>' + a + '<br>' + b + '</td>'; };
    return '<h1 style="text-align:center">' + (bn ? 'বাড়ি ভাড়ার চুক্তিপত্র' : 'House Rent Agreement') + '</h1>' +
      '<p>' + (bn ? 'এই চুক্তিপত্র ' + e.date('date') + ' তারিখে ' + e('place') + '-এ নিম্নলিখিত পক্ষদ্বয়ের মধ্যে সম্পাদিত হলো:' : 'This agreement is made on ' + e.date('date') + ' at ' + e('place') + ' between:') + '</p>' +
      '<p><b>' + (bn ? 'প্রথম পক্ষ (বাড়িওয়ালা): ' : 'First party (Landlord): ') + e('ll') + '</b>, ' + (bn ? 'পিতা/স্বামী: ' : 'son/daughter/wife of ') + e('llf') + ', ' + e('lla') + ', NID ' + e('lln') + '.</p>' +
      '<p><b>' + (bn ? 'দ্বিতীয় পক্ষ (ভাড়াটিয়া): ' : 'Second party (Tenant): ') + e('tn') + '</b>, ' + (bn ? 'পিতা/স্বামী: ' : 'son/daughter/wife of ') + e('tnf') + ', ' + e('tna') + ', NID ' + e('tnn') + '.</p>' +
      '<p>' + (bn ? 'প্রথম পক্ষ তাঁর মালিকানাধীন নিম্নোক্ত সম্পত্তি দ্বিতীয় পক্ষকে নিচের শর্তে ভাড়া দিতে সম্মত হয়েছেন: ' : 'The Landlord agrees to let, and the Tenant agrees to take, the following premises on the terms below: ') + '<b>' + e('prop') + '</b> (' + e('rooms') + ').</p>' +
      '<h2>' + (bn ? 'শর্তাবলি' : 'Terms') + '</h2><ol>' + T.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
      '<p>' + (bn ? 'উভয় পক্ষ সুস্থ মস্তিষ্কে, স্বেচ্ছায় এবং কারও প্ররোচনা ছাড়া এই চুক্তি পড়ে, বুঝে স্বাক্ষর করলেন।' : 'Both parties have read and understood this agreement and sign it of their own free will.') + '</p>' +
      '<table style="border:0;width:100%"><tr>' + sig(bn ? 'প্রথম পক্ষ (বাড়িওয়ালা)' : 'Landlord', e('ll')) + sig(bn ? 'দ্বিতীয় পক্ষ (ভাড়াটিয়া)' : 'Tenant', e('tn')) + '</tr>' +
      '<tr>' + sig(bn ? 'সাক্ষী ১' : 'Witness 1', e('w1')) + sig(bn ? 'সাক্ষী ২' : 'Witness 2', e('w2')) + '</tr></table>' +
      '<p class="muted" style="font-size:9pt;margin-top:18pt">' + (bn ? 'নমুনা চুক্তিপত্র – আইনি পরামর্শ নয়। স্বাক্ষরের আগে একজন আইনজীবীর পরামর্শ নিন এবং প্রয়োজনীয় মূল্যের নন-জুডিশিয়াল স্ট্যাম্পে প্রিন্ট করুন।' : 'Sample agreement – not legal advice. Ask a lawyer before signing and print it on non-judicial stamp paper of the required value.') + '</p>';
  } });
});
