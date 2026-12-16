KP.mount(function (root) {
  var h = KP.h, ua = navigator.userAgent, isWin = /Windows/.test(ua), isMob = /Android|iPhone|iPad/.test(ua);
  var OFF = 'https://www.microsoft.com/software-download/windows11';
  var ways = [
    ['🧭', 'Installation Assistant', 'Upgrade this Windows 10 PC to Windows 11, keeping your files and apps.', 'Best for: upgrading the PC you are using now.'],
    ['💾', 'Media Creation Tool (USB)', 'Make a bootable USB drive (8 GB or more) to install or reinstall Windows 11 on any PC.', 'Best for: a clean install or a new PC.'],
    ['📀', 'Disk image (ISO)', 'Download the ISO file for virtual machines, or to make a USB with Rufus or Ventoy.', 'Best for: advanced users and VMs.']
  ];
  var note = h('div', { class: 'kp-box ' + (isMob ? 'kp-warn' : '') }, [h('b', { text: isMob ? 'You are on a phone. Open this page on the Windows PC you want to install on.' : (isWin ? 'You are on Windows. Pick the way that fits you below.' : 'You are not on Windows. You can still download the ISO from Microsoft.') })]);
  root.appendChild(note);
  var grid = h('div', { class: 'kp-sw-grid' });
  ways.forEach(function (w) {
    grid.appendChild(h('div', { class: 'kp-sw' }, [h('div', { class: 'kp-sw-top' }, [h('b', { text: w[0] + ' ' + w[1] }), h('span', { class: 'kp-tag', text: 'Official' })]), h('p', { text: w[2] }), h('p', { text: w[3] }), h('a', { class: 'kp-btn', href: OFF, target: '_blank', rel: 'noopener', text: 'Open Microsoft download page ↗' })]));
  });
  root.appendChild(grid);
  var reqs = [['Processor', '1 GHz or faster, 2+ cores, 64-bit, on Microsoft\'s supported list'], ['RAM', '4 GB or more'], ['Storage', '64 GB or more'], ['Firmware', 'UEFI with Secure Boot capable'], ['TPM', 'Trusted Platform Module 2.0'], ['Graphics', 'DirectX 12 compatible, WDDM 2.0 driver'], ['Display', '720p, 9 inches or larger']];
  var t = h('table', { class: 'kp-table' }); reqs.forEach(function (r) { t.appendChild(h('tr', {}, [h('td', { text: r[0] }), h('td', { text: r[1] })])); });
  root.appendChild(KP.card([h('b', { text: 'Minimum requirements (from Microsoft)' }), t, h('p', { class: 'kp-note', text: 'Check your PC with Microsoft\'s free PC Health Check app before upgrading.' }), h('a', { class: 'kp-btn ghost', href: 'https://support.microsoft.com/windows/how-to-use-the-pc-health-check-app-9c8abd9b-03ba-4e67-81ef-36f37caa7844', target: '_blank', rel: 'noopener', text: 'PC Health Check ↗' })]));
  root.appendChild(h('p', { class: 'kp-note', text: 'Windows is free to download but needs a valid licence (product key or digital licence) to activate. Avoid "activators", cracked ISOs and unofficial download sites: they often contain malware.' }));
});
