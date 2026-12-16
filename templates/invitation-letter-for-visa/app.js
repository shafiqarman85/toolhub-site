KP.mount(function (root) {
  KP.tpl(root, { key: 'invite', title: 'Invitation letter for visa', file: 'Invitation-letter', fields: [
    { k: 'host', label: 'Host name', value: 'Sara Ahmed' }, { k: 'haddr', label: 'Host address', type: 'textarea', rows: 2, value: '25 Example Street\nToronto, ON M5V 0A1, Canada' }, { k: 'hstatus', label: 'Host status in that country', value: 'Canadian citizen' },
    { k: 'hjob', label: 'Host occupation', value: 'Software Engineer' }, { k: 'hphone', label: 'Host phone and email', value: '+1 000 000 0000 · sara@example.com' }, { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } },
    { k: 'consulate', label: 'Addressed to', value: 'Visa Section, High Commission of Canada' }, { k: 'guest', label: 'Guest full name', value: 'Rahim Uddin' }, { k: 'dob', label: 'Guest date of birth', value: '01 January 1960' }, { k: 'pass', label: 'Guest passport no.', value: 'A00000000' },
    { k: 'rel', label: 'Relationship', value: 'father' }, { k: 'reason', label: 'Reason for visit', value: 'to visit me and attend my graduation ceremony' }, { k: 'from', label: 'Visit from', type: 'date', value: '' }, { k: 'to', label: 'Visit to', type: 'date', value: '' },
    { k: 'stay', label: 'Accommodation and costs', type: 'textarea', value: 'He will stay at my home at the address above. I will pay for his food and local travel during the visit.' }],
  render: function (v, e) {
    return '<p>' + e('host') + '<br>' + e.nl('haddr') + '<br>' + e('hphone') + '</p><p>' + e.date('date') + '</p><p>' + e('consulate') + '</p>' +
      '<p><b>Subject: Letter of invitation for ' + e('guest') + '</b></p><p>Dear Visa Officer,</p>' +
      '<p>I, ' + e('host') + ', a ' + e('hstatus') + ' working as a ' + e('hjob') + ', am writing to invite my ' + e('rel') + ', <b>' + e('guest') + '</b> (born ' + e('dob') + ', passport no. ' + e('pass') + '), ' + e('reason') + '.</p>' +
      '<p>The planned visit is from ' + (v.from ? e.date('from') : '[date]') + ' to ' + (v.to ? e.date('to') : '[date]') + '. ' + e.nl('stay') + '</p>' +
      '<p>I confirm that ' + e('guest') + ' will leave before the end of the authorised stay. Copies of my identity document and proof of address are attached. Please contact me if you need anything else.</p>' +
      '<p class="sig">Sincerely,<br><br>' + e('host') + '</p>';
  } });
});
