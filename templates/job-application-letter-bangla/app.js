KP.mount(function (root) {
  KP.tpl(root, { key: 'jobbn', title: 'চাকরির আবেদনপত্র', file: 'Job-application', fields: [
    { k: 'date', label: 'তারিখ', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }, { k: 'to', label: 'বরাবর (পদবি)', value: 'ব্যবস্থাপনা পরিচালক' }, { k: 'org', label: 'প্রতিষ্ঠান', value: 'এবিসি গ্রুপ' }, { k: 'addr', label: 'ঠিকানা', value: 'মতিঝিল, ঢাকা-১০০০' },
    { k: 'post', label: 'পদের নাম', value: 'অফিস সহকারী' }, { k: 'ad', label: 'বিজ্ঞপ্তির সূত্র', value: 'দৈনিক প্রথম আলো, ১০ ডিসেম্বর ২০২৬' },
    { k: 'name', label: 'নাম', value: 'মোঃ করিম হোসেন' }, { k: 'father', label: 'পিতার নাম', value: 'মোঃ আব্দুল হক' }, { k: 'mother', label: 'মাতার নাম', value: 'রহিমা বেগম' },
    { k: 'present', label: 'বর্তমান ঠিকানা', value: 'মিরপুর-১০, ঢাকা' }, { k: 'perm', label: 'স্থায়ী ঠিকানা', value: 'গ্রাম: চরপাড়া, ডাকঘর: সদর, জেলা: কুমিল্লা' }, { k: 'dob', label: 'জন্ম তারিখ', value: '০১ জানুয়ারি ২০০০' },
    { k: 'nat', label: 'জাতীয়তা ও ধর্ম', value: 'বাংলাদেশী, ইসলাম' }, { k: 'phone', label: 'মোবাইল', value: '০১XXXXXXXXX' },
    { k: 'edu', label: 'শিক্ষাগত যোগ্যতা (প্রতি লাইনে: পরীক্ষা | বোর্ড/বিশ্ববিদ্যালয় | সাল | ফলাফল)', type: 'textarea', value: 'এসএসসি | কুমিল্লা বোর্ড | ২০১৬ | জিপিএ ৫.০০\nএইচএসসি | কুমিল্লা বোর্ড | ২০১৮ | জিপিএ ৪.৮৩\nবিএ (পাস) | জাতীয় বিশ্ববিদ্যালয় | ২০২২ | দ্বিতীয় শ্রেণি' },
    { k: 'exp', label: 'অভিজ্ঞতা', value: 'কম্পিউটার অফিস অ্যাপ্লিকেশনে ৬ মাসের প্রশিক্ষণ' }],
  render: function (v, e) {
    var esc = KP.tplEsc, rows = String(v.edu || '').split('\n').filter(function (x) { return x.trim(); }).map(function (l) { return '<tr>' + l.split('|').map(function (c) { return '<td>' + esc(c.trim()) + '</td>'; }).join('') + '</tr>'; }).join('');
    return '<p>তারিখ: ' + e.date('date') + '</p><p>বরাবর,<br>' + e('to') + '<br>' + e('org') + '<br>' + e('addr') + '</p><p><b>বিষয়: "' + e('post') + '" পদে চাকরির জন্য আবেদন।</b></p><p>জনাব,</p>' +
      '<p>বিশ্বস্ত সূত্রে (' + e('ad') + ') জানতে পারলাম যে, আপনার প্রতিষ্ঠানে "' + e('post') + '" পদে কিছু লোক নিয়োগ করা হবে। আমি উক্ত পদের একজন প্রার্থী হিসেবে আমার জীবনবৃত্তান্ত আপনার সদয় বিবেচনার জন্য পেশ করছি।</p>' +
      '<table><tr><td>নাম</td><td>' + e('name') + '</td></tr><tr><td>পিতার নাম</td><td>' + e('father') + '</td></tr><tr><td>মাতার নাম</td><td>' + e('mother') + '</td></tr><tr><td>বর্তমান ঠিকানা</td><td>' + e('present') + '</td></tr><tr><td>স্থায়ী ঠিকানা</td><td>' + e('perm') + '</td></tr><tr><td>জন্ম তারিখ</td><td>' + e('dob') + '</td></tr><tr><td>জাতীয়তা ও ধর্ম</td><td>' + e('nat') + '</td></tr><tr><td>মোবাইল</td><td>' + e('phone') + '</td></tr></table>' +
      '<h2>শিক্ষাগত যোগ্যতা</h2><table><tr><th>পরীক্ষা</th><th>বোর্ড/বিশ্ববিদ্যালয়</th><th>সাল</th><th>ফলাফল</th></tr>' + rows + '</table><h2>অভিজ্ঞতা</h2><p>' + e('exp') + '</p>' +
      '<p>অতএব, বিনীত প্রার্থনা এই যে, আমাকে উক্ত পদে নিয়োগ দিয়ে আপনার সেবা করার সুযোগ দানে বাধিত করবেন।</p><p class="sig">বিনীত নিবেদক,<br><br>' + e('name') + '</p>';
  } });
});
