KP.mount(function (root) {
  KP.tpl(root, { key: 'leave', title: 'Leave application', file: 'Leave-application', langs: [['en', 'English'], ['bn', 'বাংলা']], fields: [
    { k: 'kind', label: { en: 'For', bn: 'কোথায়' }, type: 'select', options: [['office', 'Office / অফিস'], ['school', 'School or college / স্কুল-কলেজ']], value: 'office' },
    { k: 'to', label: { en: 'To (title)', bn: 'বরাবর (পদবি)' }, value: 'The Manager' }, { k: 'org', label: { en: 'Organisation / school', bn: 'প্রতিষ্ঠানের নাম' }, value: 'ABC Company Ltd.' }, { k: 'place', label: { en: 'Address / city', bn: 'ঠিকানা' }, value: 'Dhaka' },
    { k: 'name', label: { en: 'Your name', bn: 'আপনার নাম' }, value: 'Rahim Uddin' }, { k: 'role', label: { en: 'Designation / class and roll', bn: 'পদবি / শ্রেণি ও রোল' }, value: 'Executive, Accounts' },
    { k: 'reason', label: { en: 'Reason', bn: 'কারণ' }, value: 'a family wedding in my village' }, { k: 'from', label: { en: 'From', bn: 'শুরু' }, type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }, { k: 'days', label: { en: 'Number of days', bn: 'কত দিন' }, type: 'number', value: 3 },
    { k: 'date', label: { en: 'Date of application', bn: 'আবেদনের তারিখ' }, type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }],
  render: function (v, e, lang) {
    var school = v.kind === 'school';
    if (lang === 'bn') return '<p>তারিখ: ' + e.date('date') + '</p><p>বরাবর,<br>' + e('to') + '<br>' + e('org') + '<br>' + e('place') + '</p>' +
      '<p><b>বিষয়: ' + e('days') + ' দিনের ছুটির জন্য আবেদন।</b></p><p>' + (school ? 'জনাব,' : 'জনাব/জনাবা,') + '</p>' +
      '<p>সবিনয় নিবেদন এই যে, আমি ' + e('name') + ', ' + e('role') + '। ' + e('reason') + ' কারণে আমি আগামী ' + e.date('from') + ' তারিখ থেকে ' + e('days') + ' দিন ' + (school ? 'বিদ্যালয়ে উপস্থিত' : 'অফিসে উপস্থিত') + ' থাকতে পারব না।</p>' +
      '<p>অতএব, বিনীত প্রার্থনা এই যে, আমাকে উক্ত ' + e('days') + ' দিনের ছুটি মঞ্জুর করে বাধিত করবেন।</p><p class="sig">বিনীত নিবেদক,<br><br>' + e('name') + '<br>' + e('role') + '</p>';
    return '<p>Date: ' + e.date('date') + '</p><p>To<br>' + e('to') + '<br>' + e('org') + '<br>' + e('place') + '</p><p><b>Subject: Application for ' + e('days') + ' days’ leave</b></p><p>' + (school ? 'Respected Sir/Madam,' : 'Dear Sir/Madam,') + '</p>' +
      '<p>With due respect, I, ' + e('name') + ' (' + e('role') + '), would like to request leave for ' + e('days') + ' days from ' + e.date('from') + ' because of ' + e('reason') + '.</p>' +
      '<p>' + (school ? 'I will make up the lessons I miss.' : 'I will make sure my work is handed over before I leave and I will be reachable by phone if needed.') + '</p><p>I kindly request you to grant me leave for the above days.</p><p class="sig">Yours ' + (school ? 'obediently' : 'sincerely') + ',<br><br>' + e('name') + '<br>' + e('role') + '</p>';
  } });
});
