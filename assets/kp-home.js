/* KitPearl home hero: a floating iridescent pearl on a pedestal, with tool chips orbiting it.
   three.js is loaded on demand from jsDelivr. Falls back to a CSS pearl if WebGL is missing. */
(function () {
  var hero = document.querySelector('.kp-hero3d'), canvas = hero && hero.querySelector('.kp-hero-canvas');
  if (!hero || !canvas) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fallback() { hero.classList.add('kp-hero-fallback'); }
  try { var test = document.createElement('canvas'); if (!(test.getContext('webgl2') || test.getContext('webgl'))) return fallback(); } catch (e) { return fallback(); }

  var THREE_URL = window.KP_THREE_URL || 'https://cdn.jsdelivr.net/npm/three@0.187.0/+esm';
  import(THREE_URL).then(start).catch(function (e) { if (window.console) console.warn('KitPearl 3D off:', e); fallback(); });

  // Device tier: phones, small CPUs and low memory get a lighter scene at 30 fps.
  var dpr = window.devicePixelRatio || 1, coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var LOW = coarse || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || innerWidth < 800;
  function start(THREE) {
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: !LOW && dpr < 1.5, alpha: true, powerPreference: LOW ? 'low-power' : 'high-performance' });
    renderer.setPixelRatio(LOW ? 1 : Math.min(dpr, 1.25));
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    // Soft studio environment built in code (no files to download).
    var envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0b2b2f);
    function panel(color, intensity, w, h, x, y, z, ry) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.rotation.y = ry || 0; m.lookAt(0, 0, 0); envScene.add(m);
    }
    panel(0xfff4e0, 6, 6, 8, -6, 4, 4); panel(0x9fe9dc, 3, 8, 6, 7, 2, 2); panel(0xffffff, 4, 10, 2, 0, 8, 0); panel(0xd8b16a, 2, 6, 4, 0, -2, -8);
    var pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    var key = new THREE.DirectionalLight(0xfff2dc, 2.2); key.position.set(-3, 6, 4); 
    scene.add(key, new THREE.AmbientLight(0x6fb3aa, 0.35));
    var rim = new THREE.PointLight(0x7fe3d4, 30, 12); rim.position.set(3, 1.5, -2); scene.add(rim);

    // Pedestal.
    var pedMat = new THREE.MeshStandardMaterial({ color: 0xece5d8, roughness: 0.55, metalness: 0 });
    var ped = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.6, LOW ? 40 : 64), pedMat);
    ped.position.y = -2.05; ped.receiveShadow = true; ped.castShadow = true; scene.add(ped);
    var lip = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.03, 8, LOW ? 48 : 80), new THREE.MeshStandardMaterial({ color: 0xd8b16a, metalness: 1, roughness: 0.25 }));
    lip.rotation.x = Math.PI / 2; lip.position.y = -0.75; scene.add(lip);

    // The pearl.
    var pearlMat = LOW ? new THREE.MeshPhysicalMaterial({ color: 0xf3ece0, roughness: 0.15, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.1 }) : new THREE.MeshPhysicalMaterial({
      color: 0xf3ece0, roughness: 0.12, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08,
      sheen: 1, sheenColor: new THREE.Color(0xb8f0e6), sheenRoughness: 0.25,
      iridescence: 1, iridescenceIOR: 1.9, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 520
    });
    var pearl = new THREE.Mesh(new THREE.SphereGeometry(0.78, LOW ? 40 : 64, LOW ? 28 : 48), pearlMat);
    pearl.castShadow = true; pearl.position.y = 0.35; scene.add(pearl);

    // Orbiting tool chips: rounded tiles with emoji faces drawn on a canvas.
    var icons = ['🧮', '🖼️', '🎮', '📄', '🔑', '🔳', '📐', '🎓'];
    function roundedBox(w, h, d, r) {
      var s = new THREE.Shape(), x = -w / 2, y = -h / 2;
      s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
      s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
      var g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: LOW ? 2 : 3, curveSegments: LOW ? 4 : 6 });
      g.center(); return g;
    }
    function face(emoji) {
      var c = document.createElement('canvas'); c.width = c.height = 256;
      var x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = '150px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.fillText(emoji, 128, 138);
      var t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
    }
    var chipGeo = roundedBox(0.62, 0.62, 0.12, 0.16);
    var chipMat = new THREE.MeshStandardMaterial({ color: 0x0f3b3f, roughness: 0.3, metalness: 0.25 });
    var faceGeo = new THREE.PlaneGeometry(0.44, 0.44);
    var chips = icons.map(function (e, i) {
      var g = new THREE.Group(), body = new THREE.Mesh(chipGeo, chipMat);
      body.castShadow = true; g.add(body);
      var f = new THREE.Mesh(faceGeo, new THREE.MeshBasicMaterial({ map: face(e), transparent: true }));
      f.position.z = 0.11; g.add(f);
      g.userData = { a: i / icons.length * Math.PI * 2, r: 1.7 + (i % 2) * 0.3, y: (i % 3 - 1) * 0.5 + 0.35, s: 0.72 + (i % 3) * 0.1, spin: (i % 2 ? 1 : -1) * (0.3 + i * 0.03) };
      g.scale.setScalar(g.userData.s); scene.add(g); return g;
    });

    // Floor shadow catcher.
    var sc = document.createElement('canvas'); sc.width = sc.height = 128; var sx = sc.getContext('2d'), gr = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(0,0,0,0.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sx.fillStyle = gr; sx.fillRect(0, 0, 128, 128);
    var floor = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -3.34; scene.add(floor);

    var mouse = { x: 0, y: 0, tx: 0, ty: 0 }, scrollK = 0, visible = true, t0 = performance.now();
    window.addEventListener('pointermove', function (e) { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; }, { passive: true });
    window.addEventListener('scroll', function () { if (!visible) return; var r = hero.getBoundingClientRect(); scrollK = Math.min(1, Math.max(0, -r.top / r.height)); }, { passive: true });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && visible) loop(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) loop(); }).observe(hero);

    function size() {
      var w = hero.clientWidth, h = hero.clientHeight, narrow = w < 800;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.position.set(0, narrow ? 0.9 : 0.6, narrow ? 10.5 : 8.6);
      camera.updateProjectionMatrix();
      var halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
      scene.position.x = narrow ? 0 : halfW * 0.44; scene.position.y = narrow ? 0.35 : 0;
    }
    size(); window.addEventListener('resize', size);

    var running = false, lastF = 0, minDt = LOW ? 32 : 0;
    function frame(now) {
      if (!visible || document.hidden) { running = false; return; }
      if (minDt && now - lastF < minDt) { requestAnimationFrame(frame); return; } lastF = now;
      var t = (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      var bob = reduce ? 0 : Math.sin(t * 1.1) * 0.12;
      pearl.position.y = 0.35 + bob + scrollK * 1.2;
      pearl.rotation.y = t * 0.25; pearl.rotation.x = Math.sin(t * 0.4) * 0.15;
      chips.forEach(function (g, i) {
        var u = g.userData, a = u.a + (reduce ? 0 : t * 0.22) + scrollK * 1.5;
        g.position.set(Math.cos(a) * u.r, u.y + Math.sin(t * 0.9 + i) * 0.12 + scrollK * (0.6 + i * 0.08), Math.sin(a) * u.r * 0.55);
        g.rotation.set(Math.sin(t * 0.7 + i) * 0.25, -a + Math.PI / 2 + Math.sin(t * u.spin) * 0.35, Math.cos(t * 0.5 + i) * 0.12);
      });
      camera.position.x = mouse.x * 0.9; camera.lookAt(0, 0.1 + mouse.y * -0.3 + scrollK * 0.5, 0);
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    }
    function loop() { if (!running) { running = true; requestAnimationFrame(frame); } }
    loop();
    hero.classList.add('kp-hero-ready');
  }
})();
