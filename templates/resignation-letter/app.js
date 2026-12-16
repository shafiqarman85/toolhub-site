KP.mount(function (root) {
  KP.tpl(root, { key: 'resign', title: 'Resignation letter', file: 'Resignation-letter', fields: [
    { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }, { k: 'mgr', label: 'Manager name', value: 'Mr. Hasan' }, { k: 'mtitle', label: 'Manager title', value: 'Head of Operations' }, { k: 'company', label: 'Company', value: 'ABC Company Ltd.' },
    { k: 'name', label: 'Your name', value: 'Nadia Islam' }, { k: 'role', label: 'Your position', value: 'Senior Executive' }, { k: 'last', label: 'Last working day', type: 'date', value: '' }, { k: 'notice', label: 'Notice period', value: 'one month' },
    { k: 'thanks', label: 'Something you are thankful for', type: 'textarea', value: 'I am grateful for the support and the chance to grow my skills over the past three years.' }],
  render: function (v, e) {
    return '<p>' + e.date('date') + '</p><p>' + e('mgr') + '<br>' + e('mtitle') + '<br>' + e('company') + '</p><p><b>Subject: Resignation from the position of ' + e('role') + '</b></p><p>Dear ' + e('mgr') + ',</p>' +
      '<p>Please accept this letter as formal notice of my resignation from my position as ' + e('role') + ' at ' + e('company') + '. In line with my ' + e('notice') + ' notice period, my last working day will be ' + (v.last ? e.date('last') : '[date]') + '.</p>' +
      '<p>' + e.nl('thanks') + '</p><p>I will do everything I can to make the handover smooth, including documenting my tasks and helping train my replacement.</p><p>Thank you again. I wish the team and the company continued success.</p><p class="sig">Sincerely,<br><br>' + e('name') + '</p>';
  } });
});
