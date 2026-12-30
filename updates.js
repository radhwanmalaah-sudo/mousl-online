/* شنو الجديد — قائمة التحديثات حسب نوع الصفحة (#61)
   كل سطر: id فريد، date، for = أنواع الصفحات (index, shop, seller, venue, debts, links, panel)
   ومع shop يمكن أيضاً: sales, services, venue (نوع الإعلان). الأحدث أولاً. */
(function () {
  var UPDATES = [
    { id: 'srt-1', date: '2026-12-30', for: ['debts', 'stock'], t: 'مواد المخزن مرتبة أبجدياً', d: 'المواد داخل كل مخزن صارت مرتبة بالأحرف الأبجدية (بالقائمة والتقرير والطباعة وExcel وقائمة اختيار المادة عند البيع).' },
    { id: 'stk-1', date: '2026-12-30', for: ['stock'], t: 'برنامج المخازن 📦', d: 'مخازن مستقلة بدون ديون: مخازن ومواد ووارد وصادر ونقل وتقارير وExcel. العملة دولار (أو دينار) وتقدر تثبّت سعر الصرف حتى تشوف المبالغ بالعملتين، وزر لتبديل أيّها يظهر أولاً.' },
    { id: 'skin-1', date: '2026-12-28', for: ['index', 'shop', 'seller', 'venue', 'debts', 'links', 'panel', 'stock'], t: 'ثيمات الصفحات 🎨', d: 'زر 🎨 بجانب «شنو الجديد» يفتح اختيار الشكل: كلاسيك، ناعم، رسمي، جريء. الشكل يغيّر الخط وزوايا البطاقات والأزرار والظلال (مو بس اللون)، ويتحفظ على جهازك.' },
    { id: 'dup-1', date: '2026-12-25', for: ['debts'], t: 'تحذير التكرار صار أذكى', d: 'التحذير «يوجد دين مفتوح لنفس الزبون» يطلع هسة فقط إذا نفس الزبون ونفس المادة ونفس المبلغ. بيع جديد لزبون عنده دين بمادة ثانية أو مبلغ ثاني يمشي بدون تحذير.' },
    { id: 'ho-1', date: '2026-12-21', for: ['debts'], t: 'استلام الدفتر ووضع المساعدة', d: 'إذا عرضت عليك الإدارة «استلام الدفتر» تكدر تستلمه نهائياً: بياناتك تصير لك وحدك وما تظهر للإدارة. تضع كلمة استرجاع من عندك، وتدخل بها من جهاز جديد. وإذا احتجت مساعدة تفتح «وضع المساعدة» لمدة محدودة وينقطع لحاله. الخيار بتبويب «تقرير».' },
    { id: 'ui-1', date: '2026-12-21', for: ['index', 'shop', 'seller', 'venue', 'debts', 'links', 'panel'], t: 'أزرار أصغر', d: 'زرّي «شنو الجديد» و«كيف يشتغل» صاروا أيقونتين صغيرتين (🆕 و ؟): بشريط الصفحة العلوي إذا موجود، أو بزاوية الشاشة. ويختفون لما تفتح أي نافذة حتى ما يغطّون الحقول والأزرار.' },
    { id: 'stk-sum', date: '2026-12-20', for: ['debts'], t: 'مجموع المخازن', d: 'بأعلى تبويب المخازن يطلع مجموع قيمة كل المخازن بسعر الشراء والبيع والربح المتوقع، وكل مخزن يبين قيمته بالسعرين.' },
    { id: 'ro-1', date: '2026-12-20', for: ['debts'], t: 'الجهاز الثاني للعرض فقط', d: 'إذا دفترك مسموح له جهازين: الجهاز الرئيسي يعدّل ويضيف، والجهاز الثاني يعرض فقط (تقارير وديون ومخازن) حتى ما يصير تضارب. الإدارة تكدر تخليه تعديل كامل أو تبدّل الرئيسي.' },
    { id: 'imp-1', date: '2026-12-20', for: ['debts'], t: 'استيراد Excel وطباعة', d: 'تقدر تستورد المواد والمخازن والديون من ملف Excel بنفس أعمدة التصدير (أو من «نموذج» فاضي). قبل الحفظ تطلع معاينة بالجديد والمكرر والأخطاء. وأضفنا زر طباعة لقائمة المواد وموجودات المخازن.' },
    { id: 'cat-2', date: '2026-12-20', for: ['debts'], t: 'تعريف المواد مع المخازن', d: 'عند تعريف مادة تختار «بدون مخزن» أو تخزنها بمخزن مع الكمية. قائمة المواد مرتبة أبجدياً بعناوين الحروف، وعند البحث عن مادة يطلع الموجود بكل مخزن والمجموع. وبالمخزن تظهر لك أسماء التعريف كاقتراح.' },
    { id: 'cat-1', date: '2026-12-19', for: ['debts'], t: 'تعريف المواد', d: 'تبويب «المواد»: عرّف المادة بسعر الوكيل وسعر الجملة وسعر المفرد وابحث عنها. وعند البيع اختر المادة ونوع السعر والكمية وينكتب السعر تلقائياً. نوع سعر كل زبون ينتذكّر.' },
    { id: 'stock-1', date: '2026-12-18', for: ['debts'], t: 'المخازن', d: 'إذا فعّلتها الإدارة لك يطلع تبويب «المخازن»: مخازن متعددة، موادها، وارد وصادر ونقل بين المخازن، تقرير الموجودات، وعند البيع تختار «من المحل» أو «من مخزن» والكمية تنقص تلقائياً.' },
    { id: 'pay-1', date: '2026-12-17', for: ['debts'], t: 'حساب التسديد وحفظ الكود', d: 'سجّل رقم حسابك مرة وحدة (من تبويب «تقرير») وينكتب برسائل المطالبة وكشف الحساب. وزر «احفظ كود الدخول» حتى ما يضيع الكود. وقائمة «طلبات» صارت محفوظة بالسحابة.' },
    { id: 'week-1', date: '2026-12-16', for: ['debts'], t: 'مطالبات الأسبوع', d: 'كل خميس يطلع صندوق «مطالبات الأسبوع» بالزبائن اللي عليهم دين أكثر من 7 أيام مع زر تذكير واتساب، وتنبيه يوصلك إذا فعّلت الإشعار.' },
    { id: 'stmt-1', date: '2026-12-15', for: ['debts'], t: 'كشف الحساب وصور القوائم', d: 'بعد كل تسديد يطلع كشف حساب جاهز للإرسال للزبون (صورة أو نص). وتقدر تصوّر قائمة المبيعات وتحفظها مع دين الزبون.' },
    { id: 'seller-1', date: '2026-12-09', for: ['seller'], t: 'حسابي: الديون والتقرير', d: 'تبويب «حسابي» فيه اليوم والتقرير والديون والزبائن الموثوقين. وزر «اقبل وطلعت» واحد، ومؤقت لمّ الاستكانات ينبّهك بإشعار.' },
    { id: 'shop-1', date: '2026-12-09', for: ['shop:sales'], t: 'الزبائن الموثوقين', d: 'الطلبات من زبائن موثوقين تطلع ✅ ومن غيرهم ⚠️، وتقدر تضيف الزبون للموثوقين بضغطة بعد الطلب.' },
    { id: 'shop-2', date: '2026-12-06', for: ['shop:sales', 'shop:services'], t: 'شوف إعلانك عند الزبون', d: 'زر يفتح إعلانك مثل ما يشوفه الزبون، مع حالة الإعلان ورابط للنسخ. وصور المواد تطلع للزبون.' },
    { id: 'idx-1', date: '2026-12-07', for: ['index'], t: 'البرامج المتوفرة', d: 'زر «🧩 البرامج» بالأعلى يعرض كل البرامج المتوفرة وتقدر تطلب الانضمام منها.' }
  ];
  var sc = document.currentScript, PAGE = (sc && sc.dataset.page) || '', SUB = '', BOT = (sc && sc.dataset.bottom) || '92';
  var KEY = 'mousl-upd-seen-' + PAGE;
  function tags() { return [PAGE, PAGE + ':' + SUB, SUB].filter(function (x) { return x && x.slice(-1) !== ':'; }); }
  function mine() { var t = tags(); return UPDATES.filter(function (u) { return u.for.some(function (f) { return t.indexOf(f) >= 0; }); }); }
  function seenId() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function unseen() {
    var list = mine(), sid = seenId(), i = list.map(function (u) { return u.id; }).indexOf(sid);
    if (i >= 0) return list.slice(0, i);
    var cut = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);   // بدون سجل: الأحدث من أسبوع فقط
    return list.filter(function (u) { return u.date >= cut; });
  }
  var btn = null, dot = null, dock = null;
  function refresh() {
    var list = mine();
    if (!btn) return;
    btn.hidden = !list.length;
    dot.hidden = !unseen().length;
  }
  function open() {
    var list = mine(), un = unseen().map(function (u) { return u.id; });
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:inherit';
    var box = document.createElement('div');
    box.style.cssText = 'background:var(--surface,#fff);color:var(--ink,#17201D);width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px;box-sizing:border-box';
    var h = document.createElement('div');
    h.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:10px';
    var ht = document.createElement('b'); ht.textContent = '🆕 شنو الجديد'; ht.style.fontSize = '18px';
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '✕ إغلاق';
    x.style.cssText = 'border:1px solid var(--line,#D1D9D4);background:transparent;color:inherit;border-radius:12px;padding:8px 12px;font:inherit;cursor:pointer';
    h.appendChild(ht); h.appendChild(x); box.appendChild(h);
    list.forEach(function (u) {
      var c = document.createElement('div');
      c.style.cssText = 'border:1px solid var(--line,#D1D9D4);border-radius:14px;padding:12px;margin-bottom:8px;display:grid;gap:4px';
      var t = document.createElement('b'); t.textContent = (un.indexOf(u.id) >= 0 ? '🔴 ' : '') + u.t;
      var d = document.createElement('div'); d.textContent = u.d; d.style.cssText = 'font-size:14px;line-height:1.6;opacity:.9';
      var dt = document.createElement('div'); dt.textContent = u.date; dt.style.cssText = 'font-size:12px;opacity:.6';
      c.appendChild(t); c.appendChild(d); c.appendChild(dt); box.appendChild(c);
    });
    if (!list.length) { var e = document.createElement('div'); e.textContent = 'ماكو تحديثات.'; box.appendChild(e); }
    ov.appendChild(box); document.body.appendChild(ov);
    function close() { ov.remove(); }
    x.onclick = close; ov.onclick = function (ev) { if (ev.target === ov) close(); };
    if (list.length) { try { localStorage.setItem(KEY, list[0].id); } catch (e2) {} }
    refresh();
  }
  var SRC = (sc && sc.src) || '';
  function loadSkins() {
    if (window.MSkin || document.getElementById('mskin-js') || !SRC) return;
    var j = document.createElement('script'); j.id = 'mskin-js'; j.src = SRC.replace(/updates\.js(\?.*)?$/, 'themes.js'); document.head.appendChild(j);
  }
  loadSkins();
  function mount() {
    if (!PAGE || btn) return;
    btn = document.createElement('button'); btn.type = 'button'; btn.id = 'mupd-btn';
    btn.setAttribute('aria-label', 'شنو الجديد'); btn.title = 'شنو الجديد';
    btn.style.cssText = 'position:relative;flex:none;width:34px;height:34px;padding:0;border:1px solid var(--line,#D1D9D4);background:var(--surface,#fff);color:var(--ink,#17201D);border-radius:50%;font:16px/32px inherit;font-family:inherit;text-align:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.15)';
    btn.textContent = '🆕';
    dot = document.createElement('span');
    dot.style.cssText = 'position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:#D62828;border:2px solid #fff';
    btn.appendChild(dot);
    btn.onclick = open;
    // الأيقونتان (شنو الجديد + كيف يشتغل) بحاوية وحدة: بالهيدر إذا موجود، وإلا بالزاوية وتختفي مع النوافذ
    dock = document.createElement('span'); dock.id = 'mupd-dock';
    var host = document.querySelector('header.top');
    if (host) { dock.style.cssText = 'display:inline-flex;gap:6px;align-items:center;flex:none;margin-inline-start:8px'; host.appendChild(dock);
      // نخلي الاسم يتقلص بدل ما يزيح الأيقونات خارج الشاشة
      var br = host.querySelector('.brand'); if (br) { br.style.minWidth = '0'; br.style.flex = '0 1 auto'; br.style.overflow = 'hidden'; var sp = br.querySelector('span'); if (sp) { sp.style.overflow = 'hidden'; sp.style.textOverflow = 'ellipsis'; sp.style.whiteSpace = 'nowrap'; } }
    }
    else { dock.style.cssText = 'position:fixed;left:10px;bottom:' + BOT + 'px;z-index:2147482000;display:inline-flex;gap:6px;align-items:center;direction:rtl'; document.body.appendChild(dock); }
    dock.appendChild(btn);
    var sk = document.createElement('button'); sk.type = 'button'; sk.id = 'mskin-btn'; sk.textContent = '🎨';
    sk.setAttribute('aria-label', 'شكل الصفحة'); sk.title = 'شكل الصفحة';
    sk.style.cssText = 'flex:none;width:34px;height:34px;padding:0;border:1px solid var(--line,#D1D9D4);background:var(--surface,#fff);color:var(--ink,#17201D);border-radius:50%;font:16px/32px inherit;font-family:inherit;text-align:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.15)';
    sk.onclick = function () { if (window.MSkin) window.MSkin.open(); else loadSkins(); };
    dock.appendChild(sk);
    refresh();
    function grabQ() {
      var q = document.querySelector('.mi-q');
      if (!q || q.parentNode === dock) return !!q;
      var acc = q.style.getPropertyValue('--mi') || '#0E6B5F';
      q.style.cssText = 'position:static;flex:none;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:' + acc + ';color:#fff;font:700 17px/34px inherit;font-family:inherit;text-align:center;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2)';
      q.textContent = '؟'; q.setAttribute('aria-label', 'كيف يشتغل'); q.title = 'كيف يشتغل';
      dock.appendChild(q); return true;
    }
    var n = 0, iv = setInterval(function () { if (grabQ() || ++n > 20) clearInterval(iv); }, 300);
    // إخفاء الأيقونات العائمة لما تنفتح نافذة تغطي الشاشة
    function modalOpen() {
      var sel = '#mdl,.mi,dialog[open],[role=dialog],[aria-modal=true],[class*=mdl],[class*=modal],[class*=sheet],[class*=overlay],[class*=dlg],[class*=popup],[class*=backdrop],[id*=modal],[id*=sheet],[id*=overlay],[id*=dlg]';
      var vw = window.innerWidth, vh = window.innerHeight, list = document.querySelectorAll(sel);
      for (var i = 0; i < list.length; i++) {
        var e = list[i]; if (dock.contains(e) || e.contains(dock) || e.hidden) continue;
        var cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position !== 'fixed' || Number(cs.opacity) === 0) continue;
        var r = e.getBoundingClientRect(); if (r.width >= vw * .6 && r.height >= vh * .25 && r.bottom > 0 && r.top < vh) return true;
      }
      return false;
    }
    var raf = 0;
    function check() { raf = 0; if (host) return; dock.style.display = modalOpen() ? 'none' : 'inline-flex'; }
    function soon() { if (!raf) raf = requestAnimationFrame(check); }
    if (!host) {
      try { new MutationObserver(soon).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'style', 'open'] }); } catch (e) {}
      setInterval(check, 700); window.addEventListener('resize', soon);
    }
  }
  window.MUpd = { setType: function (t) { SUB = String(t || ''); refresh(); }, refresh: refresh };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
