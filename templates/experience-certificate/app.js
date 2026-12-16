KP.mount(function (root) {
  KP.tpl(root, { key: 'expcert', title: 'Experience certificate', file: 'Experience-certificate', fields: [
    { k: 'company', label: 'Company name', value: 'ABC Company Ltd.' }, { k: 'caddr', label: 'Company address', value: 'House 12, Road 5, Dhanmondi, Dhaka' }, { k: 'ref', label: 'Reference no.', value: 'ABC/HR/2026/045' }, { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'name', label: 'Employee name', value: 'Md. Rakib Hasan' }, { k: 'role', label: 'Designation', value: 'Graphic Designer' }, { k: 'dept', label: 'Department', value: 'Marketing' },
    { k: 'from', label: 'Joined', type: 'date', value: '2023-02-01' }, { k: 'to', label: 'Left', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'duties', label: 'Main duties (short)', type: 'textarea', value: 'designing social media posts, brochures and packaging, and supporting product photo shoots' },
    { k: 'signer', label: 'Signed by (name)', value: 'Farzana Ahmed' }, { k: 'stitle', label: 'Signer title', value: 'HR Manager' }],
  render: function (v, e) {
    return '<p style="text-align:center"><b style="font-size:1.3rem">' + e('company') + '</b><br>' + e('caddr') + '</p><p>Ref: ' + e('ref') + '<span style="float:right">Date: ' + e.date('date') + '</span></p>' +
      '<h1 style="text-align:center;font-size:1.25rem;text-decoration:underline">TO WHOM IT MAY CONCERN</h1>' +
      '<p>This is to certify that <b>' + e('name') + '</b> worked with ' + e('company') + ' as <b>' + e('role') + '</b> in the ' + e('dept') + ' department from ' + e.date('from') + ' to ' + e.date('to') + '.</p>' +
      '<p>During this period, his/her duties included ' + e('duties') + '. We found him/her sincere, hardworking and honest. His/her conduct and character were good.</p><p>We wish him/her every success in the future.</p>' +
      '<p class="sig">______________________<br>' + e('signer') + '<br>' + e('stitle') + '<br>' + e('company') + '</p>';
  } });
});
