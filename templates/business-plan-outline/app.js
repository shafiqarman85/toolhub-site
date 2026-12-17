KP.mount(function (root) {
  var S = [
    ['summary', '1. Executive summary', 'In one page: what the business does, who it serves, why it will win, how much money you need and what you will use it for.', 'GreenBasket is an online grocery delivery service for busy families in Dhaka. We deliver fresh vegetables and daily needs within 2 hours. We are asking for BDT 15 lakh to buy two delivery vans and build our app.'],
    ['problem', '2. Problem and solution', 'What problem do customers have today, and how does your product solve it?', 'Working parents have little time to visit the market. Existing services are slow or expensive. We source directly from farmers and deliver within 2 hours at market prices.'],
    ['market', '3. Market and customers', 'Who exactly are your customers? How many are there? What do they buy today?', 'Target: 40,000 middle-income households in Mirpur and Uttara who shop online at least once a month.'],
    ['competition', '4. Competition', 'Who else solves this problem? What makes you different?', 'Large supermarkets (wide range, slower delivery) and local shops (close but limited range). Our edge: speed, fresh produce from farms, simple app in Bangla and English.'],
    ['product', '5. Products and pricing', 'What do you sell and at what price? What is your margin?', 'Fresh produce, groceries and household items. Average order BDT 1,800; gross margin about 18%. Delivery fee BDT 40, free above BDT 2,000.'],
    ['marketing', '6. Marketing and sales', 'How will customers find you and buy from you?', 'Facebook and Instagram posts, referral discounts, flyers in apartment buildings and partnerships with schools.'],
    ['operations', '7. Operations', 'Location, suppliers, equipment, technology and the day-to-day process.', 'Small warehouse in Mirpur, contracts with 15 farmers, two vans and four motorbike riders. Orders come through the app and WhatsApp.'],
    ['team', '8. Team and management', 'Who runs the business and what experience do they bring? Who do you still need to hire?', 'Founder: 6 years in retail supply chain. Co-founder: software developer. Hiring: operations manager and customer care staff.'],
    ['finance', '9. Financial plan', 'Start-up costs, monthly costs, sales forecast, break-even point and the funding you need.', 'Start-up cost BDT 15 lakh. Monthly fixed costs BDT 3.2 lakh. Break-even at about 600 orders a month, expected in month 9.'],
    ['risks', '10. Risks and plan B', 'What could go wrong and how will you handle it?', 'Price rises, traffic delays, competition. Plans: multiple suppliers, delivery zones, keeping fixed costs low.'],
    ['milestones', '11. Milestones', 'Key goals with dates for the next 12–24 months.', 'Month 1: launch in Mirpur. Month 4: 300 orders a month. Month 9: break-even. Month 12: open Uttara hub.']
  ];
  var fields = [{ k: 'name', label: 'Business name', value: 'GreenBasket' }, { k: 'owner', label: 'Prepared by', value: 'Your Name, Founder' }, { k: 'contact', label: 'Contact (email / phone)', value: 'hello@example.com' }, { k: 'date', label: 'Date', type: 'date', value: function () { return new Date().toISOString().slice(0, 10); } }];
  S.forEach(function (s) { fields.push({ k: s[0], label: s[1], type: 'textarea', rows: 4, hint: s[2], value: s[3] }); });
  KP.tpl(root, { key: 'bizplan', title: 'Business Plan', file: 'Business-Plan', fields: fields,
    rows: { k: 'costs', label: 'Start-up costs', cols: [{ k: 'd', label: 'Item', flex: 3 }, { k: 'a', label: 'Amount', type: 'number' }], value: [{ d: 'Two delivery vans (used)', a: 900000 }, { d: 'App and website', a: 250000 }, { d: 'Warehouse deposit and set-up', a: 200000 }, { d: 'Opening stock', a: 100000 }, { d: 'Marketing launch', a: 50000 }] },
    render: function (v, e) {
      var esc = KP.tplEsc, tot = 0, f = function (n) { return Number(n || 0).toLocaleString(); };
      var cost = (v.costs || []).map(function (r) { tot += +r.a || 0; return '<tr><td>' + esc(r.d) + '</td><td class="r">' + f(r.a) + '</td></tr>'; }).join('');
      var body = S.map(function (s) { return v[s[0]] ? '<h2>' + esc(s[1]) + '</h2><p>' + e.nl(s[0]) + '</p>' + (s[0] === 'finance' && cost ? '<table><tr><th>Start-up cost</th><th class="r">Amount</th></tr>' + cost + '<tr><td><b>Total</b></td><td class="r"><b>' + f(tot) + '</b></td></tr></table>' : '') : ''; }).join('');
      return '<h1>' + e('name') + ' – Business Plan</h1><p class="muted">Prepared by ' + e('owner') + ' · ' + e('contact') + ' · ' + e.date('date') + '</p>' + body;
    } });
});
