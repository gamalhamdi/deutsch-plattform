/* Deutsch Komplett — تطبيق الموقع (بدون أي مكتبات خارجية) */
(function () {
  var LEVELS = [window.DATA_A1, window.DATA_A2, window.DATA_B1, window.DATA_B2, window.DATA_C1];
  var SEC = [
    { id: "hoeren", de: "Hören", ar: "السمع", icon: "ear" },
    { id: "lesen", de: "Lesen", ar: "القراءة", icon: "book" },
    { id: "schreiben", de: "Schreiben", ar: "الكتابة", icon: "pen" },
    { id: "nachsprechen", de: "Nachsprechen", ar: "النطق", icon: "mic" },
    { id: "umgangssprache", de: "Umgangssprache", ar: "العامية", icon: "chat" }
  ];
  var CODE = "DEUTSCH";
  var view = document.getElementById("view");

  /* ---------- الحالة ---------- */
  var DEF = { unlocked: false, done: {}, exams: {}, drafts: {}, dts: {}, reps: {} };
  function loadFrom(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  function localKey() { var u = window.DKAuth && window.DKAuth.uid(); return u ? "dk.v1:u:" + u : "dk.v1"; }
  function load() { return loadFrom(localKey()); }
  function stateOf(o) {
    var s = Object.assign({}, DEF, o || {});
    s.done = s.done || {}; s.exams = s.exams || {}; s.drafts = s.drafts || {};
    s.dts = s.dts || {}; s.reps = s.reps || {};
    return s;
  }
  var S = stateOf(load());
  function save() {
    try { localStorage.setItem(localKey(), JSON.stringify(S)); } catch (e) {}
    if (window.DKAuth) window.DKAuth.scheduleSync(S);
  }

  function levelById(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i]; return null; }
  function modById(lv, id) { for (var i = 0; i < lv.modules.length; i++) if (lv.modules[i].id === id) return lv.modules[i]; return null; }
  function isLocked(lv, mod) { if (S.unlocked) return false; return !(lv.id === "a1" && mod && mod.free); }
  function examLocked(lv) { return !S.unlocked && lv.id !== "a1"; }
  function doneCount(lv) {
    var n = 0;
    lv.modules.forEach(function (m) { SEC.forEach(function (s) { if (S.done[m.id + ":" + s.id]) n++; }); });
    return n;
  }

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2400);
  }
  var ICO = {
    play: '<svg viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.6v8.8L10 6z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 6l-6 6 6 6"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 13l4 4L19 7"/></svg>'
  };

  /* ---------- الصوت ---------- */
  var voice = null, speakingBtn = null;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = window.speechSynthesis.getVoices() || [];
    voice = vs.filter(function (v) { return /^de([-_]|$)/i.test(v.lang); })[0] || null;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
  }
  function speak(text, btn) {
    if (!("speechSynthesis" in window)) { toast("المتصفح ده مش بيدعم النطق"); return; }
    window.speechSynthesis.cancel();
    if (speakingBtn) speakingBtn.classList.remove("speaking");
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE"; if (voice) u.voice = voice; u.rate = 0.92;
    if (btn) {
      speakingBtn = btn; btn.classList.add("speaking");
      u.onend = u.onerror = function () { btn.classList.remove("speaking"); speakingBtn = null; };
    }
    window.speechSynthesis.speak(u);
  }
  function playSeq(lines) {
    if (!("speechSynthesis" in window)) { toast("المتصفح ده مش بيدعم النطق"); return; }
    window.speechSynthesis.cancel();
    lines.forEach(function (t) {
      var u = new SpeechSynthesisUtterance(t);
      u.lang = "de-DE"; if (voice) u.voice = voice; u.rate = 0.9;
      window.speechSynthesis.speak(u);
    });
  }

  /* ---------- النافذة ---------- */
  var modal = document.getElementById("modal"), modalBody = document.getElementById("modalBody");
  function openModal(html) { modalBody.innerHTML = html; modal.hidden = false; document.body.style.overflow = "hidden"; }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
  document.getElementById("modalX").onclick = closeModal;
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  function codeModal(reason) {
    openModal(
      '<h3>افتح المنصة كاملة</h3>' +
      '<p>' + esc(reason || "الموديول الأول في A1 مفتوح للكل. باقي الموديولات والامتحانات بتتفتح بكود.") + '</p>' +
      '<p style="font-size:12.5px">اكتب كومنت فيه كلمة <b style="font-family:var(--f-de)">Deutsch</b> على البوست، وهنبعتلك الكود. مفيش دفع على الموقع — الكود بس.</p>' +
      '<div class="row"><input class="inp de" id="codeInput" placeholder="الكود" autocomplete="off"><button class="btn btn-solid" id="codeGo" type="button">فتح</button></div>' +
      '<p style="margin-top:12px;font-size:11.5px;color:var(--faint)">الكود بيتخزن على جهازك، ولو سجّلت دخول بيتحفظ على حسابك ويمشي معاك على أي جهاز.</p>'
    );
    var inp = document.getElementById("codeInput");
    inp.focus();
    var go = function () {
      if (inp.value.trim().toUpperCase() === CODE) {
        S.unlocked = true; save(); closeModal(); toast("اتفتح. كل المستويات متاحة ✓"); route();
      } else { toast("الكود مش صح"); inp.select(); }
    };
    document.getElementById("codeGo").onclick = go;
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
  }
  document.getElementById("codeBtn").onclick = function () {
    if (S.unlocked) {
      openModal('<h3>النسخة الكاملة مفتوحة ✓</h3><p>كل المستويات والموديولات والامتحانات متاحة على الجهاز ده.</p><div class="row"><button class="btn btn-ghost" id="relock" type="button">اقفل تاني (تجربة)</button><button class="btn btn-solid" id="okBtn" type="button">تمام</button></div>');
      document.getElementById("relock").onclick = function () { S.unlocked = false; save(); closeModal(); route(); toast("اتقفل. النسخة المجانية بس."); };
      document.getElementById("okBtn").onclick = closeModal;
    } else codeModal();
  };

  /* ---------- الحساب ---------- */
  function acctLabel() {
    var b = document.getElementById("acctBtn");
    if (!b) return;
    var email = window.DKAuth && window.DKAuth.email();
    b.textContent = email ? "حسابي" : "تسجيل الدخول";
    b.classList.toggle("on", !!email);
  }

  function authErr(e) {
    var code = (e && e.code) || "", msg = (e && e.message) || "";
    if (code === "invalid_credentials" || /invalid login/i.test(msg)) return "الإيميل أو كلمة السر مش صح.";
    if (code === "user_already_exists" || /already registered/i.test(msg)) return "الإيميل ده عليه حساب بالفعل — سجّل دخول.";
    if (code === "weak_password" || /password should be|weak/i.test(msg)) return "كلمة السر ضعيفة — خليها ٨ حروف على الأقل.";
    if (code === "email_address_invalid" || /invalid email/i.test(msg)) return "اكتب إيميل صحيح.";
    if (code === "email_not_confirmed") return "لازم تأكّد الإيميل الأول — شوف بريدك.";
    if (code === "over_email_send_rate_limit" || /rate limit/i.test(msg)) return "بعتنالك رسايل كتير — استنى شوية وجرّب تاني.";
    if (code === "no_lib") return "مكتبة الحساب مش محمّلة — حدّث الصفحة.";
    if (/fetch|network/i.test(msg)) return "مفيش اتصال بالنت. جرّب تاني.";
    return "حصلت مشكلة: " + (msg || "جرّب تاني");
  }

  function syncText(st) {
    if (st === "saved") return "تقدّمك محفوظ على حسابك ✓";
    if (st === "saving") return "بيتحفظ…";
    if (st === "error") return "فيه مشكلة في الحفظ — بنعيد المحاولة";
    if (st === "off") return "مش متزامن";
    return "جاهز";
  }

  function acctModal(mode, note) {
    if (!window.DKAuth || !window.DKAuth.available()) {
      openModal('<h3>الحساب</h3><p>مكتبة الحساب مش محمّلة. حدّث الصفحة وجرّب تاني.</p>' +
        '<button class="btn btn-solid btn-block" id="acctClose" type="button">تمام</button>');
      document.getElementById("acctClose").onclick = closeModal;
      return;
    }
    var email = window.DKAuth.email();
    if (email) return acctSignedIn(email, mode, note);
    return acctSignedOut(mode, note);
  }

  function acctSignedOut(mode, note) {
    var tab = mode === "up" ? "up" : "in";
    openModal(
      '<h3>' + (tab === "up" ? "حساب جديد" : "تسجيل الدخول") + '</h3>' +
      '<p>سجّل دخولك، وتقدّمك ونتايج امتحاناتك ونصوص الكتابة تتحفظ على حسابك وتمشي معاك على أي جهاز.</p>' +
      '<div class="auth-tabs">' +
        '<button type="button" data-tab="in" class="' + (tab === "in" ? "on" : "") + '">دخول</button>' +
        '<button type="button" data-tab="up" class="' + (tab === "up" ? "on" : "") + '">حساب جديد</button>' +
      '</div>' +
      '<label class="auth-lbl" for="acctEmail">الإيميل</label>' +
      '<input class="inp de" id="acctEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@example.com">' +
      '<label class="auth-lbl" for="acctPass">كلمة السر</label>' +
      '<input class="inp de" id="acctPass" type="password" autocomplete="' + (tab === "up" ? "new-password" : "current-password") + '" placeholder="••••••••">' +
      '<div class="auth-msg" id="acctMsg">' + esc(note || "") + '</div>' +
      '<button class="btn btn-solid btn-block" id="acctGo" type="button">' + (tab === "up" ? "اعمل الحساب" : "دخول") + '</button>' +
      '<button class="btn btn-quiet btn-block" id="acctForgot" type="button">نسيت كلمة السر؟</button>'
    );

    [].forEach.call(modalBody.querySelectorAll("[data-tab]"), function (b) {
      b.onclick = function () { acctSignedOut(b.dataset.tab, note); };
    });

    var go = function () {
      var em = (document.getElementById("acctEmail").value || "").trim();
      var pw = document.getElementById("acctPass").value || "";
      var msg = document.getElementById("acctMsg");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = "اكتب إيميل صحيح."; return; }
      if (pw.length < 6) { msg.textContent = "كلمة السر ٦ حروف على الأقل — والأحسن ٨ أو أكتر."; return; }
      var btn = document.getElementById("acctGo");
      btn.disabled = true; btn.textContent = "لحظة…"; msg.textContent = "";
      var p = tab === "up" ? window.DKAuth.signUp(em, pw) : window.DKAuth.signIn(em, pw);
      p.then(function (r) {
        if (r && r.needsConfirm) { closeModal(); toast("بعتنا لينك تأكيد على الإيميل — افتحه وارجع سجّل دخول."); return; }
        closeModal();
        toast(tab === "up" ? "تم إنشاء الحساب ✓" : "أهلاً بيك ✓");
      }).catch(function (e) {
        btn.disabled = false; btn.textContent = tab === "up" ? "اعمل الحساب" : "دخول";
        msg.textContent = authErr(e);
      });
    };
    document.getElementById("acctGo").onclick = go;
    document.getElementById("acctPass").addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    document.getElementById("acctForgot").onclick = function () {
      var em = (document.getElementById("acctEmail").value || "").trim();
      var msg = document.getElementById("acctMsg");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { msg.textContent = "اكتب إيميلك الأول عشان نبعتلك لينك التغيير."; return; }
      msg.textContent = "بنبعت…";
      window.DKAuth.resetPassword(em).then(function () {
        msg.textContent = "بعتنا لينك على " + em + " — افتحه من نفس الجهاز ده.";
      }).catch(function (e) { msg.textContent = authErr(e); });
    };
  }

  function acctSignedIn(email, mode, note) {
    var st = window.DKAuth.syncState();
    var html = '<h3>حسابك</h3>' +
      '<p dir="ltr" style="font-family:var(--f-de);direction:ltr;text-align:left;color:var(--ink);word-break:break-all">' + esc(email) + '</p>' +
      '<div class="auth-status ' + st + '" id="acctStatus">' + syncText(st) + '</div>';
    if (mode === "pass" || mode === "newpass") {
      html += '<label class="auth-lbl" for="acctPass">كلمة سر جديدة</label>' +
        '<input class="inp de" id="acctPass" type="password" autocomplete="new-password" placeholder="••••••••">' +
        '<div class="auth-msg" id="acctMsg">' + esc(note || "") + '</div>' +
        '<button class="btn btn-solid btn-block" id="acctSavePw" type="button">احفظ كلمة السر</button>' +
        '<button class="btn btn-quiet btn-block" id="acctBack" type="button">رجوع</button>';
    } else {
      html += '<button class="btn btn-ghost btn-block" id="acctOut" type="button">تسجيل الخروج</button>' +
        '<button class="btn btn-quiet btn-block" id="acctPw" type="button">تغيير كلمة السر</button>';
    }
    openModal(html);

    var out = document.getElementById("acctOut");
    if (out) out.onclick = function () {
      out.disabled = true; out.textContent = "بنخرج…";
      window.DKAuth.signOut().then(function () { closeModal(); toast("خرجت. تقدّمك على الجهاز زي ما هو."); });
    };
    var pwBtn = document.getElementById("acctPw");
    if (pwBtn) pwBtn.onclick = function () { acctSignedIn(email, "pass"); };
    var back = document.getElementById("acctBack");
    if (back) back.onclick = function () { acctSignedIn(email); };
    var savePw = document.getElementById("acctSavePw");
    if (savePw) savePw.onclick = function () {
      var pw = document.getElementById("acctPass").value || "";
      var msg = document.getElementById("acctMsg");
      if (pw.length < 6) { msg.textContent = "كلمة السر ٦ حروف على الأقل."; return; }
      savePw.disabled = true; savePw.textContent = "بيتحفظ…";
      window.DKAuth.updatePassword(pw).then(function () { closeModal(); toast("كلمة السر اتغيرت ✓"); })
        .catch(function (e) { savePw.disabled = false; savePw.textContent = "احفظ كلمة السر"; msg.textContent = authErr(e); });
    };
  }

  if (window.DKAuth) window.DKAuth.onSync(function (st) {
    var el = document.getElementById("acctStatus");
    if (!el) return;
    el.className = "auth-status " + st;
    el.textContent = syncText(st);
  });

  /* ---------- مكوّنات ---------- */
  function levelPills(activeId) {
    return '<div class="levels" role="tablist" aria-label="المستويات">' + LEVELS.map(function (l) {
      return '<a class="lvl" href="#/' + l.id + '" role="tab" aria-current="' + (l.id === activeId) + '">' +
        '<b>' + l.label + '</b><span>' + esc(l.ar) + '</span></a>';
    }).join("") + '</div>';
  }

  function modCard(lv, m, idx) {
    var locked = isLocked(lv, m);
    var doneN = SEC.filter(function (s) { return S.done[m.id + ":" + s.id]; }).length;
    var allDone = doneN === SEC.length;
    var href = locked ? "javascript:void 0" : ("#/" + lv.id + "/" + m.id + "/hoeren");
    return '<a class="mod' + (locked ? " locked" : "") + '" href="' + href + '" data-lock="' + locked + '" data-mod="' + m.id + '">' +
      (locked ? '<span class="lock-badge">' + ICO.lock + '</span>' : (allDone ? '<span class="done-badge">مكتمل ✓</span>' : '')) +
      '<div class="mod-top"><span class="mod-n">' + esc(m.n) + '</span><span class="mod-de">' + esc(m.de) + '</span></div>' +
      '<h3>' + esc(m.ar) + '</h3>' +
      '<p>' + esc(m.goal) + '</p>' +
      '<div class="mod-foot">' +
      (m.free && !S.unlocked ? '<span class="tag gold">مجاني</span>' : '') +
      '<span class="tag">' + doneN + '/5 أجزاء</span>' +
      (locked ? '<span class="tag">مقفول</span>' : '<span class="mod-go">ابدأ ' + ICO.arrow + '</span>') +
      '</div></a>';
  }

  function examCard(lv) {
    var qn = lv.exam.questions.length, best = S.exams[lv.id];
    var locked = examLocked(lv);
    return '<div class="exam-card"><div>' +
      '<span class="kicker">Prüfung ' + lv.label + '</span>' +
      '<h3>امتحان ' + lv.label + ' — ' + qn + ' سؤال</h3>' +
      '<p>أسئلة مختلطة (اختيار، ملء الفراغ، توصيل)، بتتصحّح في ثانية، ومراجعة سؤال بسؤال مع شرح كل إجابة.</p>' +
      '<div class="exam-facts"><span><b>' + qn + '</b> سؤال</span><span><b>' + lv.exam.minutes + '</b> دقيقة</span><span>النجاح <b>' + lv.exam.passMark + '%</b></span>' +
      (best ? '<span>أفضل نتيجة <b>' + best.score + '%</b></span>' : '') + '</div></div>' +
      (locked
        ? '<button class="btn btn-gold" type="button" data-lock-exam="' + lv.id + '">افتح بالكود</button>'
        : '<a class="btn btn-gold" href="#/' + lv.id + '/exam">ابدأ الامتحان</a>') +
      '</div>';
  }

  /* ---------- الصفحة الرئيسية ---------- */
  function renderHome() {
    var totalMods = LEVELS.reduce(function (a, l) { return a + l.modules.length; }, 0);
    var totalQ = LEVELS.reduce(function (a, l) { return a + l.exam.questions.length; }, 0);
    var html =
      '<section class="hero"><div class="wrap hero-in"><div>' +
      '<span class="eyebrow"><span class="dot"></span> A1 → C1 · Hören · Lesen · Schreiben · Nachsprechen</span>' +
      '<h1 style="margin-top:16px">اتعلّم ألماني <span class="accent">صح</span>.<br>من أول A1 لحد C1.</h1>' +
      '<p class="hero-lead">منصة واحدة فيها <b>السمع والقراءة والكتابة والنُطق</b>، مع <b>اللغة العامية</b> اللي بتسمعها في الشارع، وامتحانات بتتصحّح في ثانية. كل جزء معاه <b>PDF</b> تحمّله وتطبعه.</p>' +
      '<div class="hero-cta"><a class="btn btn-gold btn-lg" href="#/a1/a1-m1/hoeren">ابدأ مجاناً — A1.1</a><a class="btn btn-ghost btn-lg" href="#/a1">شوف المنهج</a></div>' +
      '<div class="hero-meta"><span>' + ICO.check + ' تصحيح كتابة فوري</span><span>' + ICO.check + ' امتحان بنتيجة لحظية</span><span>' + ICO.check + ' PDF لكل جزء</span></div>' +
      '</div>' +
      '<div class="hero-card">' +
      '<div class="hc-top"><span class="pill">A1 · اختبار سريع</span><span>Prüfung A1 · 2/24</span></div>' +
      '<div class="hc-q">Ich <em>___</em> aus Ägypten.</div>' +
      '<div class="hc-opt" id="heroOpts">' +
      '<div data-i="0"><span class="k">A</span><span>komme</span></div>' +
      '<div data-i="1"><span class="k">B</span><span>kommt</span></div>' +
      '<div data-i="2"><span class="k">C</span><span>kommen</span></div>' +
      '</div>' +
      '<div class="hc-foot"><span id="heroMsg">دوس على إجابة وشوف التصحيح فورًا</span><span class="score" id="heroScore"></span></div>' +
      '</div></div>' +
      '<div class="wrap"><div class="stats">' +
      '<div><b>' + totalMods + '</b><span>موديول في ٥ مستويات</span></div>' +
      '<div><b>5</b><span>مهارات + امتحان لكل مستوى</span></div>' +
      '<div><b>' + totalQ + '</b><span>سؤال امتحان بإجابات</span></div>' +
      '<div><b>PDF</b><span>لكل جزء تحمّله</span></div>' +
      '</div></div></section>' +

      '<section class="sec" id="levels"><div class="wrap">' +
      '<div class="sec-head"><div><span class="kicker">المنهج</span><h2>اختار مستواك</h2><p>كل مستوى فيه موديولات، وكل موديول فيه الأجزاء الخمسة + امتحان.</p></div></div>' +
      levelPills("a1") +
      '<div class="mods" id="homeMods">' + LEVELS[0].modules.map(function (m, i) { return modCard(LEVELS[0], m, i); }).join("") + '</div>' +
      '<div style="margin-top:22px" id="homeExam">' + examCard(LEVELS[0]) + '</div>' +
      '</div></section>' +

      '<section class="sec" id="why"><div class="wrap">' +
      '<div class="sec-head"><div><span class="kicker">ليه المنصة دي</span><h2>مش فيديوهات. تدريب وتصحيح.</h2></div></div>' +
      '<div class="why">' +
      '<div class="why-item"><div class="ico">' + ICO.check + '</div><h3>تصحيح كتابة حقيقي وفوري</h3><p>اكتب نصك، والنظام يعدّ الكلمات، يشيّك على العناصر المطلوبة، ويطلّع أخطاء القواعد: الأسماء بحرف كبير، ترتيب الفعل، المادة والاسم، حروف الجر. وبيقولك صريح: ده فحص آلي مش مصحح بشري.</p></div>' +
      '<div class="why-item"><div class="ico">' + ICO.check + '</div><h3>امتحان بنتيجة في ثانية</h3><p>٢٠+ سؤال لكل مستوى: اختيار، ملء فراغ، وتوصيل. النتيجة بتطلع على طول، ومراجعة كل سؤال بشرح عربي ليه إجابتك صح أو غلط.</p></div>' +
      '<div class="why-item"><div class="ico">' + ICO.check + '</div><h3>عامية مش في الكتب</h3><p>جزء Umgangssprache بيعلمك اللي الألمان بيقولوه فعلاً: «Kein Ding»، «Passt schon»، «Ich hab die Nase voll» — مع المقابل الفصيح.</p></div>' +
      '<div class="why-item"><div class="ico">' + ICO.check + '</div><h3>PDF لكل جزء</h3><p>كل جزء فيه زرار تحميل PDF: الحوار أو النص، الكلمات، الأسئلة، ومفتاح الإجابة — جاهز للطبع والمذاكرة من غير نت.</p></div>' +
      '</div></div></section>';

    view.innerHTML = html;

    var opts = document.getElementById("heroOpts");
    opts.addEventListener("click", function (e) {
      var d = e.target.closest("[data-i]"); if (!d) return;
      var i = +d.dataset.i;
      [].forEach.call(opts.children, function (c) { c.classList.remove("ok"); c.style.opacity = ""; });
      if (i === 0) {
        d.classList.add("ok");
        document.getElementById("heroMsg").textContent = "صح ✓ — مع ich الفعل بيبقى komme";
        document.getElementById("heroScore").textContent = "1 / 1";
      } else {
        d.style.opacity = ".55";
        opts.children[0].classList.add("ok");
        document.getElementById("heroMsg").textContent = "لأ — الصح: komme (مع ich)";
        document.getElementById("heroScore").textContent = "0 / 1";
      }
    });
    bindLock(document);
    document.getElementById("homeMods").addEventListener("click", function (e) {
      var a = e.target.closest(".mod"); if (!a || a.dataset.lock !== "true") return;
      e.preventDefault(); codeModal();
    });
  }

  function bindLock(root) {
    [].forEach.call(root.querySelectorAll("[data-lock-exam]"), function (b) {
      b.onclick = function () { codeModal("الامتحانات بتتفتح مع النسخة الكاملة."); };
    });
    [].forEach.call(root.querySelectorAll(".mod[data-lock='true']"), function (a) {
      a.addEventListener("click", function (e) { e.preventDefault(); codeModal(); });
    });
  }

  /* ---------- صفحة المستوى ---------- */
  function renderLevel(lv) {
    var total = lv.modules.length * SEC.length, done = doneCount(lv);
    var pct = total ? Math.round(done / total * 100) : 0;
    view.innerHTML =
      '<div class="wrap">' +
      '<nav class="crumbs"><a href="#/">الرئيسية</a><span class="sep">/</span><span>المستوى ' + lv.label + '</span></nav>' +
      '<div class="mod-head"><div class="mod-de">' + esc(lv.tag) + '</div>' +
      '<h1>' + lv.label + ' — ' + esc(lv.ar) + '</h1>' +
      '<p class="goal">' + esc(lv.intro) + '</p></div>' +
      levelPills(lv.id) +
      '<div class="progress"><span>' + done + ' من ' + total + ' جزء</span><div class="bar"><i style="width:' + pct + '%"></i></div><span>' + pct + '%</span></div>' +
      '<div class="mods">' + lv.modules.map(function (m, i) { return modCard(lv, m, i); }).join("") + '</div>' +
      '<div style="margin-top:22px">' + examCard(lv) + '</div>' +
      '</div>';
    bindLock(view);
  }

  /* ---------- صفحة الموديول ---------- */
  function renderLocked(lv, m) {
    view.innerHTML = '<div class="wrap"><div class="locked-wrap">' +
      '<div class="locked-ico">' + ICO.lock + '</div>' +
      '<h1>الجزء ده في النسخة الكاملة</h1>' +
      '<p>الموديول الأول في A1 مفتوح للكل، وفيه نفس الأجزاء الخمسة اللي في باقي المنصة — جرّبه الأول.</p>' +
      '<a class="btn btn-gold" href="#/a1/a1-m1/hoeren">جرّب الموديول المجاني</a>' +
      '<button class="btn btn-ghost" style="margin-inline-start:8px" type="button" id="lkCode">عندي كود</button>' +
      '</div></div>';
    document.getElementById("lkCode").onclick = function () { codeModal(); };
  }

  function sectionPanel(lv, m, secId) {
    var s = m[secId], html = "";
    if (!s) return '<div class="panel"><div class="card">المحتوى ده لسه مش متاح.</div></div>';

    var head = function (title, sub) {
      return '<div class="panel-head"><div><h2>' + title + '</h2><p>' + esc(sub || "") + '</p></div>' +
        '<div class="panel-actions">' + (secId === "hoeren" ? '<button class="btn btn-ghost btn-sm" type="button" id="playAll">▶ اسمع الكل</button>' : '') +
        '<button class="btn btn-ghost btn-sm" type="button" id="pdfBtn">' + ICO.pdf + ' PDF</button></div></div>';
    };

    if (secId === "hoeren") {
      html += head("Hören — السمع", s.introAr);
      html += '<div class="card"><div class="card-h"><h3>' + esc(s.title) + ' · ' + esc(s.titleAr) + '</h3><span class="hint">اضغط ▶ على أي جملة</span></div><div class="dlg">';
      s.lines.forEach(function (l) {
        html += '<div class="line"><span class="who">' + esc(l.who) + '</span><div class="say">' +
          '<div class="de" style="display:flex;gap:8px;align-items:flex-start">' +
          '<button class="play" type="button" aria-label="اسمع" data-speak="' + esc(l.de) + '">' + ICO.play + '</button>' +
          '<span>' + esc(l.de) + '</span></div>' +
          '<div class="ar">' + esc(l.ar) + '</div></div></div>';
      });
      html += '</div></div>';
      html += '<div class="card"><div class="card-h"><h3>الأسئلة</h3><span class="hint">' + s.questions.length + ' أسئلة</span></div><div id="qbox">' + qsHtml(s.questions) + '</div></div>';
    }

    if (secId === "lesen") {
      html += head("Lesen — القراءة", s.introAr);
      html += '<div class="card"><div class="card-h"><h3>' + esc(s.title) + ' · ' + esc(s.titleAr) + '</h3></div><div class="read">' +
        s.text.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '</div>';
      if (s.glossary && s.glossary.length) {
        html += '<div class="gloss">' + s.glossary.map(function (g) {
          return '<div><b>' + esc(g.de) + '</b><span>' + esc(g.ar) + '</span></div>';
        }).join("") + '</div>';
      }
      html += '</div>';
      html += '<div class="card"><div class="card-h"><h3>أسئلة الفهم</h3><span class="hint">' + s.questions.length + ' أسئلة</span></div><div id="qbox">' + qsHtml(s.questions) + '</div></div>';
    }

    if (secId === "schreiben") {
      html += head("Schreiben — الكتابة", "اكتب هنا وهتشوف تصحيح فوري: الطول، العناصر المطلوبة، وأخطاء القواعد. ده فحص آلي بالقواعد — مش مصحح بشري.");
      html += '<div class="card"><div class="card-h"><h3>المطلوب</h3></div><p style="font-size:14px;line-height:1.8">' + esc(s.promptAr) + '</p>' +
        '<div class="checklist" id="clPreview">' + s.checklist.map(function (c) {
          return '<div class="cl-item"><span class="box">✓</span><span>' + esc(c.labelAr) + '</span></div>';
        }).join("") + '</div></div>';
      html += '<div class="card"><div class="card-h"><h3>نصك</h3><span class="hint" id="wcHint">0 كلمة</span></div>' +
        '<textarea class="inp" id="writeBox" placeholder="اكتب بالألماني هنا…" spellcheck="false"></textarea>' +
        '<div class="panel-actions" style="margin-top:12px"><button class="btn btn-solid" type="button" id="checkBtn">صحّح نصي</button>' +
        '<button class="btn btn-ghost" type="button" id="modelBtn">نموذج إجابة</button></div>' +
        '<div id="modelBox" hidden style="margin-top:14px"></div></div>';
      html += '<div id="fbBox"></div>';
    }

    if (secId === "nachsprechen") {
      html += head("Nachsprechen — النطق", s.introAr);
      html += '<div class="card">' + s.items.map(function (it, i) {
        return '<div class="speak-item"><div class="speak-row">' +
          '<button class="play" type="button" aria-label="اسمع" data-speak="' + esc(it.de) + '">' + ICO.play + '</button>' +
          '<span class="de">' + esc(it.de) + '</span></div>' +
          '<div class="ar" style="font-size:12.5px;color:var(--muted)">' + esc(it.ar) + '</div>' +
          '<span class="speak-hint">' + esc(it.hintAr) + '</span>' +
          '<div class="speak-actions"><button class="chip" type="button" data-rep="' + i + '">كررت ٣ مرات ✓</button></div>' +
          '</div>';
      }).join("") + '</div>';
    }

    if (secId === "umgangssprache") {
      html += head("Umgangssprache — العامية", s.introAr);
      html += '<div class="card"><div class="coll">' + s.items.map(function (it) {
        return '<div class="coll-pair"><div class="std">' + esc(it.std) + '</div>' +
          '<div style="display:flex;gap:8px;align-items:center"><button class="play" type="button" aria-label="اسمع" data-speak="' + esc(it.coll) + '">' + ICO.play + '</button>' +
          '<div class="collo">' + esc(it.coll) + '</div></div>' +
          '<div class="ar">' + esc(it.ar) + '</div><div class="note">' + esc(it.noteAr) + '</div></div>';
      }).join("") + '</div>' +
        '<div style="margin-top:16px"><button class="btn btn-ghost btn-sm" type="button" id="doneBtn">علّم الجزء كمقروء ✓</button></div></div>';
    }
    return '<div class="panel">' + html + '</div>';
  }

  function qsHtml(qs) {
    return qs.map(function (q, i) {
      return '<div class="q" data-q="' + i + '"><div class="q-t"><span class="n">' + (i + 1) + '</span><div>' +
        '<span class="de">' + esc(q.q) + '</span>' +
        '<div style="font-size:12.5px;color:var(--muted);font-weight:400;margin-top:1px">' + esc(q.qAr) + '</div></div></div>' +
        '<div class="opts">' + q.options.map(function (o, k) {
          return '<button class="opt" type="button" data-k="' + k + '"><span class="k">' + "ABCD"[k] + '</span><span class="txt"><span class="de">' + esc(o) + '</span></span></button>';
        }).join("") + '</div><div class="fb"></div></div>';
    }).join("");
  }

  function renderModule(lv, m, secId) {
    if (isLocked(lv, m)) return renderLocked(lv, m);
    if (SEC.map(function (x) { return x.id; }).indexOf(secId) < 0) secId = "hoeren";
    var done = SEC.filter(function (s) { return S.done[m.id + ":" + s.id]; }).length;

    view.innerHTML = '<div class="wrap">' +
      '<nav class="crumbs"><a href="#/">الرئيسية</a><span class="sep">/</span><a href="#/' + lv.id + '">' + lv.label + '</a><span class="sep">/</span><span>موديول ' + esc(m.n) + '</span></nav>' +
      '<div class="mod-head"><div class="mod-de">' + esc(m.de) + '</div><h1>' + esc(m.ar) + '</h1><p class="goal">' + esc(m.goal) + '</p></div>' +
      '<div class="tabs" role="tablist">' + SEC.map(function (s) {
        return '<a class="tab' + (S.done[m.id + ":" + s.id] ? " is-done" : "") + '" role="tab" aria-current="' + (s.id === secId) + '" href="#/' + lv.id + '/' + m.id + '/' + s.id + '">' +
          '<span class="ck">✓</span><span class="t-de">' + s.de + '</span><span style="font-size:12px;color:var(--faint)">' + s.ar + '</span></a>';
      }).join("") + '</div>' +
      '<div id="panelWrap">' + sectionPanel(lv, m, secId) + '</div>' +
      '<div style="padding:26px 0 10px"><span style="font-size:12px;color:var(--faint);font-weight:700">أجزاء الموديول: ' + done + '/5</span></div>' +
      '</div>';

    var key = m.id + ":" + secId;
    var wrap = document.getElementById("panelWrap");

    wrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-speak]");
      if (b) speak(b.dataset.speak, b);
    });
    var pa = document.getElementById("playAll");
    if (pa) pa.onclick = function () { playSeq(m.hoeren.lines.map(function (l) { return l.de; })); };

    var pb = document.getElementById("pdfBtn");
    if (pb) pb.onclick = function () { downloadPdf(lv, m, secId, pb); };

    var qbox = document.getElementById("qbox");
    if (qbox) {
      var answered = {};
      var qs = (secId === "hoeren" ? m.hoeren : m.lesen).questions;
      qbox.addEventListener("click", function (e) {
        var btn = e.target.closest(".opt"); if (!btn) return;
        var q = btn.closest(".q"), idx = +q.dataset.q, k = +btn.dataset.k;
        if (q.dataset.locked === "1") return;
        var data = qs[idx];
        q.dataset.locked = "1";
        [].forEach.call(q.querySelectorAll(".opt"), function (o, i) {
          if (i === data.answer) o.dataset.state = "correct";
          else if (i === k) o.dataset.state = "wrong";
          o.disabled = true;
        });
        var fb = q.querySelector(".fb");
        fb.className = "fb show " + (k === data.answer ? "ok" : "no");
        fb.innerHTML = (k === data.answer ? "<b>صح ✓</b> " : "<b>لأ.</b> الصح: <b style='font-family:var(--f-de)'>" + esc(data.options[data.answer]) + "</b> — ") + esc(data.why);
        answered[idx] = 1;
        if (Object.keys(answered).length === qs.length) markDone(key, lv, m);
      });
    }

    var wb = document.getElementById("writeBox");
    if (wb) {
      wb.value = S.drafts[key] || "";
      var wc = document.getElementById("wcHint");
      var upd = function () { wc.textContent = (wb.value.trim() ? wb.value.trim().split(/\s+/).length : 0) + " كلمة"; };
      upd();
      wb.addEventListener("input", function () { S.drafts[key] = wb.value; S.dts[key] = Date.now(); upd(); });
      document.getElementById("checkBtn").onclick = function () {
        S.drafts[key] = wb.value; S.dts[key] = Date.now(); save();
        var r = window.GermanCheck.analyse(wb.value, m.schreiben);
        document.getElementById("fbBox").innerHTML = fbHtml(r);
        if (r.enough) markDone(key, lv, m);
      };
      var mb = document.getElementById("modelBtn"), mbox = document.getElementById("modelBox");
      mb.onclick = function () {
        if (!mbox.hidden) { mbox.hidden = true; return; }
        mbox.hidden = false;
        mbox.innerHTML = '<div class="card" style="background:var(--card-2)"><div class="card-h"><h3>نموذج إجابة</h3></div>' +
          '<div class="read" style="font-size:15.5px">' + esc(m.schreiben.model.de).replace(/\n/g, "<br>") + '</div>' +
          '<div class="ar" style="font-size:12.5px;color:var(--muted);margin-top:10px;line-height:1.8">' + esc(m.schreiben.model.ar) + '</div>' +
          (m.schreiben.tipsAr ? '<div style="margin-top:14px;border-top:1px dashed var(--line-2);padding-top:12px">' +
            m.schreiben.tipsAr.map(function (t) { return '<div style="font-size:12.5px;color:var(--ink-2);margin-bottom:6px">• ' + esc(t) + '</div>'; }).join("") + '</div>' : '') +
          '</div>';
      };
    }

    var reps = S.reps[key] || {};
    var repBtns = wrap.querySelectorAll("[data-rep]");
    [].forEach.call(repBtns, function (b) {
      if (reps[b.dataset.rep]) b.classList.add("on");
      b.onclick = function () {
        b.classList.toggle("on");
        reps[b.dataset.rep] = b.classList.contains("on") ? 1 : 0;
        S.reps[key] = reps; save();
        var all = [].every.call(repBtns, function (x) { return x.classList.contains("on"); });
        if (all) markDone(key, lv, m);
      };
    });

    var db = document.getElementById("doneBtn");
    if (db) db.onclick = function () { markDone(key, lv, m); };
  }

  function markDone(key, lv, m) {
    if (S.done[key]) return;
    S.done[key] = true; save();
    var tab = document.querySelector('.tab[href="#/' + lv.id + '/' + m.id + '/' + key.split(":")[1] + '"]');
    if (tab) tab.classList.add("is-done");
    toast("الجزء خلص ✓");
  }

  function fbHtml(r) {
    var cls = r.score >= 75 ? "ok" : r.score >= 50 ? "tip" : "no";
    var h = '<div class="card"><div class="card-h"><h3>نتيجة الفحص الآلي</h3><span class="hint">' + r.score + '/100</span></div>';
    h += '<div class="metrics"><div class="metric"><b>' + r.words + '</b><span>كلمة</span></div>' +
      '<div class="metric"><b>' + r.sentences + '</b><span>جملة</span></div>' +
      '<div class="metric"><b>' + r.avg + '</b><span>متوسط الجملة</span></div></div>';
    h += '<div class="fb show ' + cls + '" style="margin-top:12px">' +
      (r.enough ? "<b>الطول كويس.</b> " : "<b>النص قصير.</b> المطلوب " + r.minWords + " كلمة على الأقل. ") +
      (r.errs === 0 ? "مفيش أخطاء ظاهرة في الفحص الآلي." : "لقينا " + r.errs + " خطأ و" + r.warns + " ملاحظة.") + '</div>';

    h += '<div style="margin-top:14px"><div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:8px">العناصر المطلوبة</div><div class="checklist">' +
      r.checklist.map(function (c) {
        return '<div class="cl-item' + (c.ok ? " on" : "") + '"><span class="box">✓</span><span>' + esc(c.label) + '</span></div>';
      }).join("") + '</div></div>';

    if (r.issues.length) {
      h += '<div style="margin-top:16px"><div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:8px">ملاحظات</div><div class="issues">' +
        r.issues.map(function (i) {
          return '<div class="issue ' + (i.sev === "err" ? "err" : "warn") + '"><div class="hd"><span class="sev">' + (i.sev === "err" ? "خطأ" : "تحسين") + '</span>' + esc(i.title) + '</div>' +
            '<div><span class="bad">' + esc(i.found) + '</span>' + (i.sug ? ' <span style="color:var(--faint)">←</span> <span class="sug">' + esc(i.sug) + '</span>' : '') + '</div>' +
            '<div style="font-size:12px;color:var(--muted);margin-top:4px">' + esc(i.why) + '</div></div>';
        }).join("") + '</div></div>';
    }
    h += '<p class="disclaimer">ده فحص آلي بالقواعد (طول النص، العناصر المطلوبة، الأسماء بحرف كبير، ترتيب الفعل، توافق المادة والاسم، حروف الجر، وأخطاء شائعة). مش تصحيح بشري، ومش بديل عن مراجعة مدرّس.</p></div>';
    return h;
  }

  /* ---------- PDF ---------- */
  function pdfSpec(lv, m, secId) {
    var s = m[secId], blocks = [];
    var secLabel = (SEC.filter(function (x) { return x.id === secId; })[0] || {}).de || "";
    var secAr = (SEC.filter(function (x) { return x.id === secId; })[0] || {}).ar || "";
    if (secId === "hoeren") {
      blocks.push({ type: "label", text: "الحوار · " + s.title });
      s.lines.forEach(function (l) {
        blocks.push({ type: "de", text: l.who + ": " + l.de });
        blocks.push({ type: "ar", text: l.ar });
      });
    } else if (secId === "lesen") {
      blocks.push({ type: "label", text: "النص · " + s.title });
      s.text.forEach(function (p) { blocks.push({ type: "de", text: p }); });
      if (s.glossary) {
        blocks.push({ type: "label", text: "الكلمات" });
        s.glossary.forEach(function (g) { blocks.push({ type: "kv", k: g.de, v: g.ar }); });
      }
    } else if (secId === "schreiben") {
      blocks.push({ type: "label", text: "المطلوب" });
      blocks.push({ type: "ar", text: s.promptAr });
      blocks.push({ type: "label", text: "العناصر المطلوبة" });
      s.checklist.forEach(function (c) { blocks.push({ type: "ar", text: "• " + c.labelAr }); });
      blocks.push({ type: "label", text: "نموذج إجابة" });
      blocks.push({ type: "de", text: s.model.de });
      blocks.push({ type: "ar", text: s.model.ar });
      if (s.tipsAr) {
        blocks.push({ type: "label", text: "ملاحظات" });
        s.tipsAr.forEach(function (t) { blocks.push({ type: "ar", text: "• " + t }); });
      }
    } else if (secId === "nachsprechen") {
      blocks.push({ type: "label", text: "جمل التدريب" });
      s.items.forEach(function (it) {
        blocks.push({ type: "de", text: it.de });
        blocks.push({ type: "ar", text: it.ar + " — " + it.hintAr });
      });
    } else {
      blocks.push({ type: "label", text: "فصيح ← عامي" });
      s.items.forEach(function (it) {
        blocks.push({ type: "de", text: it.std + "  →  " + it.coll });
        blocks.push({ type: "ar", text: it.ar + " — " + it.noteAr });
      });
    }
    if (s.questions) {
      blocks.push({ type: "rule" });
      blocks.push({ type: "h", text: "الأسئلة + مفتاح الإجابة" });
      s.questions.forEach(function (q, i) {
        blocks.push({ type: "q", n: i + 1, de: q.q, ar: q.qAr, options: q.options, answer: q.answer, why: q.why });
      });
    }
    return {
      levelLabel: lv.label, sectionLabel: secLabel + " · " + secAr,
      titleAr: m.ar, titleDe: m.de, sub: m.goal, blocks: blocks
    };
  }

  function examPdfSpec(lv) {
    var blocks = [{ type: "ar", text: lv.exam.introAr }, { type: "rule" }];
    lv.exam.questions.forEach(function (q, i) {
      if (q.type === "match") {
        blocks.push({ type: "q", n: i + 1, de: q.de, ar: q.ar, options: q.pairs.map(function (p) { return p.l + "  =  " + p.r; }), answer: -1, why: q.why });
      } else {
        var opts = q.type === "fill" ? ["الإجابة: " + q.accept.join(" / ")] : q.options;
        blocks.push({ type: "q", n: i + 1, de: q.de, ar: q.ar, options: opts, answer: q.type === "fill" ? 0 : q.answer, why: q.why });
      }
    });
    return { levelLabel: lv.label, sectionLabel: "Prüfung · امتحان", titleAr: lv.exam.title, titleDe: "Prüfung " + lv.label, sub: lv.exam.introAr, blocks: blocks };
  }

  async function downloadPdf(lv, m, secId, btn) {
    if (!window.PdfGen) return;
    var old = btn ? btn.innerHTML : "";
    if (btn) { btn.disabled = true; btn.innerHTML = "بنجهز…"; }
    try {
      var blob = await window.PdfGen.generate(pdfSpec(lv, m, secId));
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "deutsch-" + lv.id + "-" + m.id + "-" + secId + ".pdf";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      toast("الـ PDF اتحمّل ✓");
    } catch (e) {
      toast("حصلت مشكلة في توليد الـ PDF");
      console.error(e);
    }
    if (btn) { btn.disabled = false; btn.innerHTML = old; }
  }

  /* ---------- الامتحان ---------- */
  var EX = null;
  function norm(s) {
    return String(s || "").toLowerCase().trim().replace(/\s+/g, " ").replace(/[.,!?;:"'`´]/g, "");
  }
  function renderExam(lv) {
    if (examLocked(lv)) {
      view.innerHTML = '<div class="wrap"><div class="locked-wrap"><div class="locked-ico">' + ICO.lock + '</div>' +
        '<h1>امتحان ' + lv.label + ' في النسخة الكاملة</h1>' +
        '<p>' + lv.exam.questions.length + ' سؤال مختلط، نتيجة فورية، ومراجعة كل سؤال بشرح. الموديول الأول في A1 مفتوح للتجربة.</p>' +
        '<a class="btn btn-gold" href="#/a1/a1-m1/hoeren">جرّب الموديول المجاني</a>' +
        '<button class="btn btn-ghost" style="margin-inline-start:8px" type="button" id="lkCode2">عندي كود</button></div></div>';
      document.getElementById("lkCode2").onclick = function () { codeModal("الامتحانات بتتفتح مع النسخة الكاملة."); };
      return;
    }
    EX = { lv: lv, i: 0, ans: {} };
    drawExam();
  }

  function drawExam() {
    var lv = EX.lv, qs = lv.exam.questions, i = EX.i, q = qs[i];
    var pct = Math.round((i + 1) / qs.length * 100);
    var body = "";
    if (q.type === "mcq") {
      body = '<div class="opts">' + q.options.map(function (o, k) {
        var sel = EX.ans[i] === k;
        return '<button class="opt" type="button" data-k="' + k + '"' + (sel ? ' data-state="chosen"' : '') + '><span class="k">' + "ABCD"[k] + '</span><span class="txt"><span class="de">' + esc(o) + '</span></span></button>';
      }).join("") + '</div>';
    } else if (q.type === "fill") {
      body = '<input class="inp de" id="fillInp" placeholder="…" autocomplete="off" spellcheck="false" value="' + esc(EX.ans[i] || "") + '">' +
        '<p style="font-size:11.5px;color:var(--faint);margin-top:8px">اكتب الكلمة الناقصة بس.</p>';
    } else {
      var rights = EX.rights || (EX.rights = {});
      if (!rights[i]) {
        var arr = q.pairs.map(function (p) { return p.r; });
        for (var k2 = arr.length - 1; k2 > 0; k2--) { var j = Math.floor(Math.random() * (k2 + 1)); var t = arr[k2]; arr[k2] = arr[j]; arr[j] = t; }
        rights[i] = arr;
      }
      var cur = EX.ans[i] || {};
      body = '<div class="match-grid">' + q.pairs.map(function (p, pi) {
        return '<div class="match-row"><span class="l">' + esc(p.l) + '</span><select data-m="' + pi + '"><option value="">— اختار —</option>' +
          rights[i].map(function (r) { return '<option' + (cur[pi] === r ? " selected" : "") + '>' + esc(r) + '</option>'; }).join("") + '</select></div>';
      }).join("") + '</div>';
    }

    view.innerHTML = '<div class="wrap exam-shell">' +
      '<nav class="crumbs"><a href="#/">الرئيسية</a><span class="sep">/</span><a href="#/' + lv.id + '">' + lv.label + '</a><span class="sep">/</span><span>الامتحان</span></nav>' +
      '<div class="exam-top"><div><h1>' + esc(lv.exam.title) + '</h1>' +
      '<p style="font-size:13px;color:var(--muted);margin-top:6px;direction:rtl">' + qs.length + ' سؤال · ' + lv.exam.minutes + ' دقيقة · النجاح ' + lv.exam.passMark + '%</p></div>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="exPdf" style="margin-inline-start:auto">' + ICO.pdf + ' PDF</button></div>' +
      '<div class="exam-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="qcard"><div class="qmeta"><span>سؤال ' + (i + 1) + ' من ' + qs.length + '</span><span>·</span><span>' +
      (q.type === "mcq" ? "اختيار من متعدد" : q.type === "fill" ? "ملء الفراغ" : "توصيل") + '</span></div>' +
      '<div class="qde">' + esc(q.de) + '</div>' +
      (q.ar ? '<div style="font-size:13px;color:var(--muted);margin:-8px 0 12px">' + esc(q.ar) + '</div>' : '') +
      body + '</div>' +
      '<div class="exam-nav"><button class="btn btn-ghost btn-sm" type="button" id="prevQ"' + (i === 0 ? " disabled" : "") + '>السابق</button>' +
      (i < qs.length - 1 ? '<button class="btn btn-solid btn-sm" type="button" id="nextQ">التالي</button>' :
        '<button class="btn btn-gold btn-sm" type="button" id="submitQ">سلّم وشوف النتيجة</button>') +
      '<span class="count">' + Object.keys(EX.ans).length + ' إجابة مسجّلة</span></div>' +
      '</div>';

    document.getElementById("exPdf").onclick = async function () {
      var b = this; b.disabled = true; b.textContent = "…";
      var blob = await window.PdfGen.generate(examPdfSpec(lv));
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "deutsch-" + lv.id + "-pruefung.pdf"; document.body.appendChild(a); a.click(); a.remove();
      b.disabled = false; b.innerHTML = ICO.pdf + " PDF";
    };

    var qc = view.querySelector(".qcard");
    qc.addEventListener("click", function (e) {
      var b = e.target.closest(".opt"); if (!b) return;
      EX.ans[EX.i] = +b.dataset.k;
      [].forEach.call(qc.querySelectorAll(".opt"), function (o) { o.removeAttribute("data-state"); });
      b.dataset.state = "chosen";
      view.querySelector(".count").textContent = Object.keys(EX.ans).length + " إجابة مسجّلة";
    });
    var fi = document.getElementById("fillInp");
    if (fi) {
      fi.addEventListener("input", function () { EX.ans[EX.i] = fi.value; view.querySelector(".count").textContent = Object.keys(EX.ans).length + " إجابة مسجّلة"; });
    }
    var sels = qc.querySelectorAll("select[data-m]");
    if (sels.length) {
      qc.addEventListener("change", function () {
        var cur2 = {};
        [].forEach.call(sels, function (s) { if (s.value) cur2[s.dataset.m] = s.value; });
        EX.ans[EX.i] = cur2;
        view.querySelector(".count").textContent = Object.keys(EX.ans).length + " إجابة مسجّلة";
      });
    }
    var prev = document.getElementById("prevQ");
    if (prev) prev.onclick = function () { EX.i = Math.max(0, EX.i - 1); drawExam(); };
    var next = document.getElementById("nextQ");
    if (next) next.onclick = function () { EX.i = Math.min(qs.length - 1, EX.i + 1); drawExam(); };
    var sub = document.getElementById("submitQ");
    if (sub) sub.onclick = function () { gradeExam(); };
  }

  function gradeExam() {
    var lv = EX.lv, qs = lv.exam.questions, pts = 0, review = [];
    qs.forEach(function (q, i) {
      var a = EX.ans[i], ok = false, given = "", right = "";
      if (q.type === "mcq") {
        ok = a === q.answer; given = a != null ? q.options[a] : "—"; right = q.options[q.answer];
      } else if (q.type === "fill") {
        var v = norm(a);
        ok = v && q.accept.some(function (x) { return norm(x) === v; });
        given = a || "—"; right = q.accept[0];
      } else {
        var cur = a || {};
        ok = q.pairs.every(function (p, pi) { return cur[pi] === p.r; });
        given = q.pairs.map(function (p, pi) { return cur[pi] || "—"; }).join(" · ");
        right = q.pairs.map(function (p) { return p.r; }).join(" · ");
      }
      if (ok) pts++;
      review.push({ q: q, ok: ok, given: given, right: right });
    });
    var pct = Math.round(pts / qs.length * 100);
    var pass = pct >= lv.exam.passMark;
    S.done[lv.id + ":exam"] = true;
    var best = S.exams[lv.id];
    if (!best || pct > best.score) S.exams[lv.id] = { score: pct, pts: pts, total: qs.length, at: Date.now() };
    save();

    view.innerHTML = '<div class="wrap exam-shell">' +
      '<div class="result-hero"><div class="result-score">' + pct + '%</div>' +
      '<h2>' + (pass ? "نجحت ✓" : "محتاج مراجعة") + '</h2>' +
      '<p>' + pts + ' من ' + qs.length + ' صح · النجاح ' + lv.exam.passMark + '%</p></div>' +
      '<div class="exam-nav" style="margin-top:18px"><button class="btn btn-solid btn-sm" type="button" id="again">جرّب تاني</button>' +
      '<a class="btn btn-ghost btn-sm" href="#/' + lv.id + '">رجوع للمستوى</a>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="resPdf" style="margin-inline-start:auto">' + ICO.pdf + ' PDF الامتحان</button></div>' +
      '<div class="review">' + review.map(function (r, i) {
        return '<div class="rev ' + (r.ok ? "ok" : "no") + '"><div class="rh"><span class="st">' + (r.ok ? "✓" : "✕") + '</span>سؤال ' + (i + 1) + '</div>' +
          '<div class="qde">' + esc(r.q.de) + '</div>' +
          '<div class="ans"><span>إجابتك: <b>' + esc(r.given) + '</b></span>' +
          (r.ok ? "" : '<span>الصح: <b style="color:var(--green)">' + esc(r.right) + '</b></span>') + '</div>' +
          '<div class="exp">' + esc(r.q.why) + '</div></div>';
      }).join("") + '</div></div>';

    document.getElementById("again").onclick = function () { EX = { lv: lv, i: 0, ans: {} }; drawExam(); };
    document.getElementById("resPdf").onclick = async function () {
      var blob = await window.PdfGen.generate(examPdfSpec(lv));
      var url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "deutsch-" + lv.id + "-pruefung.pdf"; document.body.appendChild(a); a.click(); a.remove();
    };
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------- التوجيه ---------- */
  function route() {
    var h = location.hash.replace(/^#/, "") || "/";
    var p = h.split("/").filter(Boolean);
    if (!p.length) { renderHome(); return; }
    var lv = levelById(p[0]);
    if (!lv) { renderHome(); return; }
    if (p[1] === "exam") { renderExam(lv); return; }
    if (!p[1]) { renderLevel(lv); return; }
    var m = modById(lv, p[1]);
    if (!m) { renderLevel(lv); return; }
    renderModule(lv, m, p[2] || "hoeren");
  }

  window.addEventListener("hashchange", function () { window.scrollTo(0, 0); route(); });
  window.addEventListener("scroll", function () {
    document.getElementById("siteHead").classList.toggle("stuck", window.scrollY > 6);
  });
  /* ---------- تشغيل الحساب ---------- */
  var acctBtn = document.getElementById("acctBtn");
  if (acctBtn) acctBtn.onclick = function () { acctModal(); };

  function bootAccount() {
    acctLabel();
    if (!window.DKAuth) return;
    window.DKAuth.onChange(function (kind) {
      acctLabel();
      if (kind === "recovery") { acctModal("newpass", "اختار كلمة سر جديدة لحسابك."); return; }
      var uid = window.DKAuth.uid();
      var acctOpen = !modal.hidden && modalBody.innerHTML.indexOf("auth-status") > -1;
      if (!uid) {
        S = stateOf(loadFrom("dk.v1"));
        route();
        if (acctOpen) acctModal();
        return;
      }
      var userKey = "dk.v1:u:" + uid;
      var local = loadFrom(userKey), anon = loadFrom("dk.v1");
      var stash = function (st) { try { localStorage.setItem(userKey, JSON.stringify(st)); } catch (e) {} };
      window.DKAuth.pull().then(function (remote) {
        S = stateOf(window.DKAuth.merge(window.DKAuth.merge(anon, local), remote || {}));
        stash(S);
        acctLabel(); route();
        if (acctOpen) acctModal();
        window.DKAuth.syncNow(S);
      }).catch(function (e) {
        console.warn("pull failed", e && e.message);
        S = stateOf(window.DKAuth.merge(anon, local));
        stash(S);
        acctLabel(); route();
        if (acctOpen) acctModal();
      });
    });
  }
  bootAccount();
  route();
})();
