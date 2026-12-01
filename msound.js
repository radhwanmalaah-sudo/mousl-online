/* مصلاوي اون لاين — صوت تنبيه بسيط للصفحات (لوحة التحكم، الصالة). MSound.play('new'|'ok'|'done'), MSound.toggle(), MSound.on() */
(function () {
  var KEY = 'msnd-off', P = window.MSound = {}, AC = null, AUD = null, WAVS = {};
  var PAT = { 'new': { f: [880, 1175, 1568], g: 0.16, d: 0.22 }, ok: { f: [660, 880], g: 0.14, d: 0.2 }, done: { f: [523, 659, 784], g: 0.14, d: 0.22 } };
  var VIBE = { 'new': [200, 100, 200], ok: [120], done: [120, 60, 120] };
  var off = false; try { off = localStorage.getItem(KEY) === '1'; } catch (e) {}
  function wav(p) {
    var sr = 22050, n = Math.floor(sr * (p.f.length * p.g + p.d)), b = new Uint8Array(44 + n * 2), v = new DataView(b.buffer);
    function s(o, t) { for (var i = 0; i < t.length; i++) b[o + i] = t.charCodeAt(i); }
    s(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); s(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); s(36, 'data'); v.setUint32(40, n * 2, true);
    for (var i = 0; i < n; i++) {
      var t = i / sr, k = Math.min(p.f.length - 1, Math.floor(t / p.g)), lt = t - k * p.g, env = Math.min(1, lt / 0.01) * Math.max(0, 1 - lt / p.d);
      v.setInt16(44 + i * 2, Math.round(Math.sin(2 * Math.PI * p.f[k] * t) * env * 0.6 * 32767), true);
    }
    var bin = ''; for (var j = 0; j < b.length; j++) bin += String.fromCharCode(b[j]);
    return 'data:audio/wav;base64,' + btoa(bin);
  }
  function uri(k) { if (!WAVS[k]) WAVS[k] = wav(PAT[k]); return WAVS[k]; }
  function unlock() {
    try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {}
    try { if (!AUD) { AUD = new Audio(); AUD.src = uri('ok'); AUD.volume = 0; var pr = AUD.play(); if (pr && pr.then) pr.then(function () { AUD.pause(); AUD.volume = 1; }).catch(function () { AUD.volume = 1; }); } } catch (e) {}
  }
  ['pointerdown', 'click', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, unlock, { once: true, passive: true }); });
  function tones(p) {
    if (!AC) return;
    p.f.forEach(function (f, i) {
      var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + i * p.g;
      o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + p.d);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + p.d + 0.05);
    });
  }
  P.on = function () { return !off; };
  P.toggle = function () { off = !off; try { localStorage.setItem(KEY, off ? '1' : '0'); } catch (e) {} if (!off) { unlock(); P.play('ok'); } return !off; };
  P.play = function (k) {
    k = PAT[k] ? k : 'new';
    try { if (navigator.vibrate) navigator.vibrate(VIBE[k]); } catch (e) {}
    if (off) return;
    try { if (AUD) { AUD.src = uri(k); AUD.currentTime = 0; var pr = AUD.play(); if (pr && pr.catch) pr.catch(function () { tones(PAT[k]); }); return; } } catch (e) {}
    tones(PAT[k]);
  };
})();
