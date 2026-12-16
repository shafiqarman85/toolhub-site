KP.mount(function (root) {
  KP.tpl(root, { key: 'cv', title: 'CV', file: 'CV', fields: [
    { k: 'name', label: 'Full name', value: 'Ayesha Rahman' }, { k: 'title', label: 'Job title / headline', value: 'Junior Accountant' },
    { k: 'phone', label: 'Phone', value: '+880 1XXX-XXXXXX' }, { k: 'email', label: 'Email', value: 'ayesha@example.com' }, { k: 'city', label: 'City, country', value: 'Dhaka, Bangladesh' }, { k: 'link', label: 'LinkedIn or website (optional)', value: '' },
    { k: 'summary', label: 'Profile summary', type: 'textarea', value: 'Detail-oriented commerce graduate with internship experience in bookkeeping and VAT returns. Quick learner, good with Excel and Tally, and comfortable working to deadlines.' },
    { k: 'exp', label: 'Experience (one job per paragraph: Role | Company | Dates, then bullet lines starting with -)', type: 'textarea', rows: 7, value: 'Accounts Intern | ABC Traders Ltd, Dhaka | Jan 2026 – Jun 2026\n- Recorded daily sales and expenses in Tally\n- Prepared monthly VAT working papers\n- Reconciled bank statements' },
    { k: 'edu', label: 'Education (one per line: Degree | Institution | Year | Result)', type: 'textarea', value: 'BBA in Accounting | University of Dhaka | 2025 | CGPA 3.45\nHSC (Business Studies) | Viqarunnisa Noon College | 2020 | GPA 5.00' },
    { k: 'skills', label: 'Skills (comma separated)', value: 'MS Excel, Tally ERP, Bookkeeping, VAT returns, English & Bangla communication' },
    { k: 'extra', label: 'Languages, certificates, activities (one per line)', type: 'textarea', value: 'Languages: Bangla (native), English (fluent)\nCertificate: Excel for Accountants (online, 2025)' },
    { k: 'ref', label: 'References', value: 'Available on request' }],
  render: function (v, e) {
    var esc = KP.tplEsc, exp = String(v.exp || '').split(/\n\s*\n/).map(function (b) { var L = b.split('\n'), head = L.shift().split('|').map(function (s) { return esc(s.trim()); });
      return '<p><b>' + (head[0] || '') + '</b>' + (head[1] ? ' — ' + head[1] : '') + (head[2] ? '<br><span class="muted">' + head[2] + '</span>' : '') + '</p><ul>' + L.filter(function (x) { return x.trim(); }).map(function (x) { return '<li>' + esc(x.replace(/^\s*[-•]\s*/, '')) + '</li>'; }).join('') + '</ul>'; }).join('');
    var edu = String(v.edu || '').split('\n').filter(function (x) { return x.trim(); }).map(function (l) { var c = l.split('|').map(function (s) { return esc(s.trim()); }); return '<tr><td><b>' + (c[0] || '') + '</b><br>' + (c[1] || '') + '</td><td>' + (c[2] || '') + '</td><td>' + (c[3] || '') + '</td></tr>'; }).join('');
    return '<h1>' + e('name') + '</h1><p><b>' + e('title') + '</b></p><p class="muted">' + [e('phone'), e('email'), e('city'), e('link')].filter(Boolean).join(' · ') + '</p>' +
      '<h2>Profile</h2><p>' + e.nl('summary') + '</p>' + (exp ? '<h2>Experience</h2>' + exp : '') + (edu ? '<h2>Education</h2><table>' + edu + '</table>' : '') +
      '<h2>Skills</h2><p>' + e('skills') + '</p>' + (v.extra ? '<h2>Other</h2><p>' + e.nl('extra') + '</p>' : '') + '<h2>References</h2><p>' + e('ref') + '</p>';
  } });
});
