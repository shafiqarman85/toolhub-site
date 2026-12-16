KP.mount(function (root) {
  var h = KP.h;
  var md = h('textarea', { class: 'kp-in kp-ta', rows: 16, spellcheck: false, 'aria-label': 'Markdown' });
  md.value = KP.store.get('md2html', '# Hello, Markdown\n\nWrite **bold**, *italic* and `code`.\n\n## A list\n\n- Fast\n- Free\n- Private\n\n1. First\n2. Second\n\n> A short quote.\n\n| Tool | Price |\n|------|-------|\n| KitPearl | Free |\n\n[Visit KitPearl](https://kitpearl.com)\n');
  var out = h('textarea', { class: 'kp-in kp-ta', rows: 16, readonly: true, spellcheck: false, 'aria-label': 'HTML' });
  var frame = h('iframe', { sandbox: '', title: 'Preview', style: { width: '100%', height: '360px', border: '1px solid var(--kp-line)', borderRadius: '12px', background: '#fff' } });
  var gfm = h('input', { type: 'checkbox', checked: true }), br = h('input', { type: 'checkbox' });
  var view = KP.select([['preview', 'Preview'], ['html', 'HTML code']]), stat = h('small');
  function run() {
    KP.store.set('md2html', md.value);
    var html = window.marked.parse(md.value, { gfm: gfm.checked, breaks: br.checked });
    out.value = html;
    frame.srcdoc = '<meta charset="utf-8"><style>body{font:16px/1.6 system-ui,sans-serif;padding:10px 16px;color:#111}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}code{background:#f3f3f3;padding:1px 4px;border-radius:4px}pre{background:#f3f3f3;padding:10px;overflow:auto}blockquote{border-left:4px solid #1f9e93;margin:0;padding-left:12px;color:#555}img{max-width:100%}</style>' + html;
    stat.textContent = md.value.length + ' characters of Markdown → ' + html.length + ' characters of HTML';
    frame.style.display = view.value === 'preview' ? '' : 'none'; out.style.display = view.value === 'html' ? '' : 'none';
  }
  [md, gfm, br, view].forEach(function (e) { e.addEventListener('input', run); e.addEventListener('change', run); });
  root.appendChild(h('div', { class: 'kp-two' }, [h('div', {}, [KP.field('Markdown', md)]), h('div', {}, [KP.field('Show', view), frame, out])]));
  root.appendChild(KP.row([h('label', {}, [gfm, ' GitHub-style tables and lists']), h('label', {}, [br, ' Turn single line breaks into <br>'])]));
  root.appendChild(KP.row([
    KP.btn('Copy HTML', function (ev) { KP.copy(out.value, ev.target); }),
    KP.btn('⬇ Download .html', function () { KP.download('<!doctype html>\n<html><head><meta charset="utf-8"><title>Document</title></head><body>\n' + out.value + '</body></html>\n', 'document.html', 'text/html'); }, 'ghost'),
    KP.btn('Open .md file', function () { var f = h('input', { type: 'file', accept: '.md,.markdown,.txt,text/*' }); f.onchange = function () { f.files[0].text().then(function (t) { md.value = t; run(); }); }; f.click(); }, 'ghost'),
    KP.btn('Clear', function () { md.value = ''; run(); }, 'ghost')
  ]));
  root.appendChild(stat);
  run();
});
