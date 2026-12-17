KP.mount(function (root) {
  var h = KP.h, K = [21.422487, 39.826206], R = Math.PI / 180, lat = 23.8103, lon = 90.4125, qib = 0, head = null;
  var C = [['Dhaka, Bangladesh', 23.8103, 90.4125], ['Chattogram, Bangladesh', 22.3569, 91.7832], ['Sylhet, Bangladesh', 24.8949, 91.8687], ['Rajshahi, Bangladesh', 24.3745, 88.6042], ['Khulna, Bangladesh', 22.8456, 89.5403], ['Barishal, Bangladesh', 22.701, 90.3535], ['Rangpur, Bangladesh', 25.7439, 89.2752], ['Mymensingh, Bangladesh', 24.7471, 90.4203], ['Cox\'s Bazar, Bangladesh', 21.4272, 92.0058],
    ['Kolkata, India', 22.5726, 88.3639], ['Delhi, India', 28.6139, 77.209], ['Karachi, Pakistan', 24.8607, 67.0011], ['Lahore, Pakistan', 31.5204, 74.3587], ['Kuala Lumpur, Malaysia', 3.139, 101.6869], ['Singapore', 1.3521, 103.8198], ['Jakarta, Indonesia', -6.2088, 106.8456],
    ['Dubai, UAE', 25.2048, 55.2708], ['Riyadh, Saudi Arabia', 24.7136, 46.6753], ['Doha, Qatar', 25.2854, 51.531], ['Kuwait City, Kuwait', 29.3759, 47.9774], ['Muscat, Oman', 23.588, 58.3829], ['Istanbul, Türkiye', 41.0082, 28.9784], ['Cairo, Egypt', 30.0444, 31.2357],
    ['London, UK', 51.5074, -0.1278], ['Birmingham, UK', 52.4862, -1.8904], ['Manchester, UK', 53.4808, -2.2426], ['Paris, France', 48.8566, 2.3522], ['Berlin, Germany', 52.52, 13.405], ['Rome, Italy', 41.9028, 12.4964], ['Madrid, Spain', 40.4168, -3.7038], ['Stockholm, Sweden', 59.3293, 18.0686],
    ['New York, USA', 40.7128, -74.006], ['Chicago, USA', 41.8781, -87.6298], ['Los Angeles, USA', 34.0522, -118.2437], ['Toronto, Canada', 43.6532, -79.3832], ['Sydney, Australia', -33.8688, 151.2093], ['Melbourne, Australia', -37.8136, 144.9631], ['Tokyo, Japan', 35.6762, 139.6503], ['Seoul, South Korea', 37.5665, 126.978]];
  var city = KP.select(C.map(function (c, i) { return [i, c[0]]; })), la = KP.input({ type: 'number', step: 'any', value: lat }), lo = KP.input({ type: 'number', step: 'any', value: lon });
  var out = h('div', { class: 'kp-box', style: { textAlign: 'center' } }), status = h('p', { class: 'kp-note', 'aria-live': 'polite' });
  var NS = 'http://www.w3.org/2000/svg';
  function s(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  var svg = s('svg', { viewBox: '-110 -110 220 220', width: '100%', style: 'max-width:320px;display:block;margin:0 auto' }), dial = s('g', {}), arrow = s('g', {});
  dial.appendChild(s('circle', { r: 100, fill: '#0b2b2f', stroke: '#d8b16a', 'stroke-width': 4 }));
  for (var i = 0; i < 72; i++) { var a = i * 5 * R, L = i % 18 === 0 ? 14 : i % 2 ? 4 : 8; dial.appendChild(s('line', { x1: 92 * Math.sin(a), y1: -92 * Math.cos(a), x2: (92 - L) * Math.sin(a), y2: -(92 - L) * Math.cos(a), stroke: '#7fe3d4', 'stroke-width': i % 18 ? 1 : 2.5 })); }
  [['N', 0, '#ff6b6b'], ['E', 90], ['S', 180], ['W', 270]].forEach(function (d) { var t = s('text', { x: 66 * Math.sin(d[1] * R), y: -66 * Math.cos(d[1] * R) + 6, 'text-anchor': 'middle', fill: d[2] || '#fff', 'font-size': 18, 'font-weight': 700, 'font-family': 'system-ui' }); t.textContent = d[0]; dial.appendChild(t); });
  arrow.appendChild(s('path', { d: 'M0 -84 L12 -50 L4 -50 L4 30 L-4 30 L-4 -50 L-12 -50 Z', fill: '#d8b16a' }));
  var kb = s('rect', { x: -11, y: -106, width: 22, height: 22, rx: 3, fill: '#111', stroke: '#d8b16a', 'stroke-width': 3 }); arrow.appendChild(kb);
  dial.appendChild(arrow); svg.appendChild(dial); svg.appendChild(s('circle', { r: 6, fill: '#d8b16a' }));
  function calc() {
    lat = +la.value; lon = +lo.value; if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) { out.textContent = 'Enter a valid latitude (−90 to 90) and longitude (−180 to 180).'; return; }
    var p1 = lat * R, p2 = K[0] * R, dl = (K[1] - lon) * R;
    qib = (Math.atan2(Math.sin(dl), Math.cos(p1) * Math.tan(p2) - Math.sin(p1) * Math.cos(dl)) / R + 360) % 360;
    var d = 6371 * Math.acos(Math.min(1, Math.sin(p1) * Math.sin(p2) + Math.cos(p1) * Math.cos(p2) * Math.cos(dl)));
    var dirs = ['north', 'north-north-east', 'north-east', 'east-north-east', 'east', 'east-south-east', 'south-east', 'south-south-east', 'south', 'south-south-west', 'south-west', 'west-south-west', 'west', 'west-north-west', 'north-west', 'north-north-west'];
    out.innerHTML = ''; out.appendChild(h('small', { text: 'Qibla direction from true north' }));
    out.appendChild(h('div', { text: qib.toFixed(1) + '°', style: { fontSize: '2.6rem', fontWeight: 800 } }));
    out.appendChild(h('p', { text: 'About ' + dirs[Math.round(qib / 22.5) % 16] + ' · ' + KP.fmt(d, 0) + ' km (' + KP.fmt(d * 0.621371, 0) + ' miles) to the Kaaba in Makkah' }));
    turn();
  }
  function turn() { dial.setAttribute('transform', 'rotate(' + (head == null ? 0 : -head) + ')'); arrow.setAttribute('transform', 'rotate(' + qib + ')'); }
  city.addEventListener('change', function () { var c = C[+city.value]; la.value = c[1]; lo.value = c[2]; calc(); });
  [la, lo].forEach(function (e) { e.addEventListener('input', calc); });
  function locate() {
    if (!navigator.geolocation) { status.textContent = 'Location is not available in this browser. Choose a city instead.'; return; }
    status.textContent = 'Finding your location…';
    navigator.geolocation.getCurrentPosition(function (p) { la.value = p.coords.latitude.toFixed(5); lo.value = p.coords.longitude.toFixed(5); status.textContent = 'Using your current location (it stays on your device).'; calc(); }, function () { status.textContent = 'Location permission was refused. Choose a city or type your coordinates.'; }, { enableHighAccuracy: true, timeout: 15000 });
  }
  function onOri(e) {
    var hd = e.webkitCompassHeading != null ? e.webkitCompassHeading : (e.absolute && e.alpha != null ? 360 - e.alpha : null);
    if (hd == null) return; head = hd; turn();
    var diff = ((qib - hd + 540) % 360) - 180; status.textContent = Math.abs(diff) < 4 ? '✅ You are facing the Qibla.' : 'Turn ' + (diff > 0 ? 'right' : 'left') + ' ' + Math.round(Math.abs(diff)) + '°. Hold the phone flat, away from metal and magnets.';
  }
  function compass() {
    var D = window.DeviceOrientationEvent; if (!D) { status.textContent = 'This device has no compass sensor. Use the angle above with a normal compass.'; return; }
    function on() { window.addEventListener('deviceorientationabsolute', onOri, true); window.addEventListener('deviceorientation', onOri, true); status.textContent = 'Compass on. Lay the phone flat; move it in a figure 8 if the reading jumps.'; setTimeout(function () { if (head == null) status.textContent = 'No compass reading. This device or browser may not share its compass – use the angle with a normal compass.'; }, 3000); }
    if (D.requestPermission) D.requestPermission().then(function (r) { if (r === 'granted') on(); else status.textContent = 'Compass permission was refused.'; }).catch(function () { status.textContent = 'Compass permission was refused.'; }); else on();
  }
  root.appendChild(KP.row([KP.btn('📍 Use my location', locate), KP.btn('🧭 Live compass (phone)', compass, 'ghost')]));
  root.appendChild(h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: '10px' } }, [KP.field('Or choose a city', city), KP.field('Latitude', la), KP.field('Longitude', lo)]));
  root.appendChild(status); root.appendChild(svg); root.appendChild(out);
  root.appendChild(h('p', { class: 'kp-note', text: 'The angle is calculated with the great-circle formula, measured clockwise from true north. Phone compasses point to magnetic north and can be several degrees off, so check with a trusted mosque or local scholar for an exact direction.' }));
  calc();
});
