/* ثيمات الصفحات (#71) — شكل كامل (خط + زوايا + بطاقات + أزرار + ظلال)، فوق لون التطبيق وفاتح/غامق.
   يُحمَّل تلقائياً من updates.js. الاختيار محفوظ بجهاز المستخدم فقط (localStorage: mousl-skin). */
(function () {
  var KEY = 'mousl-skin';
  var SKINS = [
    { id: 'classic', n: 'كلاسيك', d: 'الشكل الأصلي', pv: 'border-radius:12px;border:1px solid #bbb' },
    { id: 'soft', n: 'ناعم', d: 'زوايا مدورة وظلال خفيفة', pv: 'border-radius:22px;border:1px solid #ddd;box-shadow:0 6px 14px rgba(0,0,0,.18)' },
    { id: 'formal', n: 'رسمي', d: 'زوايا حادة وخطوط واضحة، شكل دفتر', pv: 'border-radius:3px;border:2px solid #555' },
    { id: 'bold', n: 'جريء', d: 'حدود سميكة وظل صلب', pv: 'border-radius:16px;border:3px solid #111;box-shadow:4px 4px 0 #111' }
  ];
  var FONTS = {
    soft: 'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&display=swap',
    formal: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;700&display=swap',
    bold: 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap'
  };
  var CARDS = '.card,.stat,.ad,.adc,.order,.empty,.rep-item,.weekbox,.bkbox,.bkwarn,.invite,.pv,.mrow,.avail,.gform,form.g,.near,.seller,.cset,.note-box,.qr-card';
  var BTNS = '.btn,.btn-line,.btn-ok,.btn-inv,.tab,.tabs button,.ptabs button,.seg button,.seg3 button,.seg4 button';
  var FIELDS = '.in,input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea';
  var SHEETS = '.mdl-box,.sheet';
  function S(id, rules) { return rules.replace(/@/g, 'html[data-skin="' + id + '"] '); }
  var CSS = [
    S('soft',
      'html[data-skin="soft"]{--font-body:"Tajawal","IBM Plex Sans Arabic",sans-serif;--font-display:"Tajawal","Lalezar",sans-serif}' +
      '@' + CARDS.split(',').join(',@') + '{border-radius:26px!important;border-color:transparent!important;box-shadow:0 8px 22px rgba(0,0,0,.10)}' +
      '@' + BTNS.split(',').join(',@') + '{border-radius:999px!important}' +
      '@' + FIELDS.split(',').join(',@') + '{border-radius:18px!important}' +
      '@' + SHEETS.split(',').join(',@') + '{border-radius:30px 30px 0 0!important}'),
    S('formal',
      'html[data-skin="formal"]{--font-body:"Noto Naskh Arabic","IBM Plex Sans Arabic",serif;--font-display:"Noto Naskh Arabic","Lalezar",serif}' +
      '@body{font-size:16px}' +
      '@' + CARDS.split(',').join(',@') + '{border-radius:3px!important;border:1.5px solid var(--ink-2)!important;box-shadow:none!important}' +
      '@' + BTNS.split(',').join(',@') + '{border-radius:3px!important;font-weight:700}' +
      '@' + FIELDS.split(',').join(',@') + '{border-radius:2px!important;border:1.5px solid var(--ink-2)!important}' +
      '@' + SHEETS.split(',').join(',@') + '{border-radius:4px 4px 0 0!important;border-top:3px double var(--ink-2)!important}'),
    S('bold',
      'html[data-skin="bold"]{--font-body:"Cairo","IBM Plex Sans Arabic",sans-serif;--font-display:"Cairo","Lalezar",sans-serif}' +
      '@body{font-weight:600}' +
      '@' + CARDS.split(',').join(',@') + '{border-radius:18px!important;border:3px solid var(--ink)!important;box-shadow:5px 5px 0 var(--ink)!important}' +
      '@' + BTNS.split(',').join(',@') + '{border-radius:14px!important;border:3px solid var(--ink)!important;box-shadow:3px 3px 0 var(--ink);font-weight:800}' +
      '@' + FIELDS.split(',').join(',@') + '{border-radius:12px!important;border:3px solid var(--ink)!important}' +
      '@' + SHEETS.split(',').join(',@') + '{border-radius:24px 24px 0 0!important;border:3px solid var(--ink)!important;border-bottom:0!important}')
  ].join('\n');

  function get() { try { var v = localStorage.getItem(KEY); if (SKINS.some(function (s) { return s.id === v; })) return v; } catch (e) {} return 'classic'; }
  function loadFont(id) {
    var u = FONTS[id]; if (!u || document.getElementById('mskin-font-' + id)) return;
    var l = document.createElement('link'); l.id = 'mskin-font-' + id; l.rel = 'stylesheet'; l.href = u; document.head.appendChild(l);
  }
  function apply(id) {
    var el = document.getElementById('mskin-css');
    if (!el) { el = document.createElement('style'); el.id = 'mskin-css'; el.textContent = CSS; document.head.appendChild(el); }
    if (id === 'classic') document.documentElement.removeAttribute('data-skin'); else document.documentElement.setAttribute('data-skin', id);
    loadFont(id);
  }
  function set(id) { try { localStorage.setItem(KEY, id); } catch (e) {} apply(id); }
  function open() {
    var cur = get();
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:inherit';
    var box = document.createElement('div');
    box.style.cssText = 'background:var(--surface,#fff);color:var(--ink,#17201D);width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box';
    var h = document.createElement('div'); h.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:6px';
    var ht = document.createElement('b'); ht.textContent = '🎨 شكل الصفحة'; ht.style.fontSize = '18px';
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '✕ إغلاق';
    x.style.cssText = 'border:1px solid var(--line,#D1D9D4);background:transparent;color:inherit;border-radius:12px;padding:8px 12px;font:inherit;cursor:pointer';
    h.appendChild(ht); h.appendChild(x); box.appendChild(h);
    var note = document.createElement('div'); note.textContent = 'يتغير الشكل بهذا الجهاز فقط، واللون يبقى حسب لون التطبيق.';
    note.style.cssText = 'font-size:13px;opacity:.7;margin-bottom:10px'; box.appendChild(note);
    var btns = [];
    SKINS.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button';
      function paint() { b.style.cssText = 'display:flex;gap:12px;align-items:center;width:100%;text-align:right;margin-bottom:8px;padding:12px;background:transparent;color:inherit;font:inherit;cursor:pointer;border-radius:14px;border:2px solid ' + (get() === s.id ? 'var(--tea,#0E6B5F)' : 'var(--line,#D1D9D4)'); }
      var pv = document.createElement('span'); pv.style.cssText = 'flex:none;width:54px;height:40px;background:#fff;' + s.pv;
      var tx = document.createElement('span'); tx.style.cssText = 'display:grid;gap:2px';
      var a = document.createElement('b'); a.textContent = (get() === s.id ? '✔ ' : '') + s.n;
      var d = document.createElement('span'); d.textContent = s.d; d.style.cssText = 'font-size:13px;opacity:.75';
      tx.appendChild(a); tx.appendChild(d); b.appendChild(pv); b.appendChild(tx); paint(); btns.push([b, paint, a, s]);
      b.onclick = function () { set(s.id); btns.forEach(function (r) { r[1](); r[2].textContent = (get() === r[3].id ? '✔ ' : '') + r[3].n; }); };
      box.appendChild(b);
    });
    ov.appendChild(box); document.body.appendChild(ov);
    function close() { ov.remove(); } x.onclick = close; ov.onclick = function (ev) { if (ev.target === ov) close(); };
  }
  window.MSkin = { list: SKINS, get: get, set: set, open: open };
  apply(get());
})();
