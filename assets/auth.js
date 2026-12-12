/* Deutsch Komplett — الحساب والمزامنة
   Supabase Auth (إيميل + كلمة سر) + صف واحد لكل مستخدم في جدول dk_progress.
   الملف ده مسؤول عن: تسجيل الدخول/الخروج، قراءة التقدّم من السحابة، رفعه، ودمج
   اللي على الجهاز مع اللي على الحساب. الواجهة بتستدعيه من app.js. */
(function () {
  var CFG = window.DK_CONFIG || {};
  var TABLE = CFG.table || "dk_progress";

  var client = null, session = null, uid = null, booted = false;
  var listeners = [];
  var syncState = "idle";          /* idle | saving | saved | error | off */
  var syncListeners = [];
  var pending = null, timer = null, retryTimer = null, retries = 0;

  var DEFAULTS = { unlocked: false, done: {}, exams: {}, drafts: {}, dts: {}, reps: {} };

  function copy(o) { return JSON.parse(JSON.stringify(o || {})); }
  function stateOf(o) {
    var s = Object.assign({}, DEFAULTS, o || {});
    s.done = s.done || {}; s.exams = s.exams || {}; s.drafts = s.drafts || {};
    s.dts = s.dts || {}; s.reps = s.reps || {};
    return s;
  }

  function lib() { return typeof window.supabase !== "undefined" && window.supabase && window.supabase.createClient; }

  function getClient() {
    if (client) return client;
    if (!lib() || !CFG.supabaseUrl || !CFG.supabaseKey) return null;
    client = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce",
        storageKey: "dk.auth"
      }
    });
    return client;
  }

  function setSync(s) {
    if (syncState === s) return;
    syncState = s;
    syncListeners.forEach(function (f) { try { f(s); } catch (e) {} });
  }

  function fire(kind) {
    /* بننفّذ بره كولباك supabase عشان مايحصلش deadlock */
    setTimeout(function () {
      listeners.forEach(function (f) { try { f(kind, session); } catch (e) { console.error(e); } });
    }, 0);
  }

  /* ---------- دمج تقدّم الجهاز مع تقدّم الحساب ---------- */
  function mergeState(a, b) {
    a = stateOf(a); b = stateOf(b);
    var out = { unlocked: !!(a.unlocked || b.unlocked), done: {}, exams: {}, drafts: {}, dts: {}, reps: {} };
    var k;
    for (k in b.done) out.done[k] = true;
    for (k in a.done) out.done[k] = true;

    for (k in b.exams) out.exams[k] = b.exams[k];
    for (k in a.exams) {
      var x = a.exams[k] || {}, y = out.exams[k] || null;
      if (!y || (x.score || 0) > (y.score || 0)) out.exams[k] = x;
    }

    for (k in b.reps) out.reps[k] = Object.assign({}, b.reps[k] || {});
    for (k in a.reps) out.reps[k] = Object.assign({}, out.reps[k] || {}, a.reps[k] || {});

    var keys = {}, d;
    for (k in b.drafts) keys[k] = 1;
    for (k in a.drafts) keys[k] = 1;
    for (k in keys) {
      var ta = (a.dts && a.dts[k]) || 0, tb = (b.dts && b.dts[k]) || 0;
      var va = a.drafts[k] || "", vb = b.drafts[k] || "";
      if (ta > tb) d = va;
      else if (tb > ta) d = vb;
      else d = (va.length >= vb.length ? va : vb);
      out.drafts[k] = d;
      out.dts[k] = Math.max(ta, tb);
    }
    return out;
  }

  /* ---------- السحابة ---------- */
  function pull() {
    var c = getClient();
    if (!c || !uid) return Promise.resolve(null);
    return c.from(TABLE).select("data").eq("user_id", uid).maybeSingle().then(function (r) {
      if (r.error) throw r.error;
      return (r.data && r.data.data) ? r.data.data : null;
    });
  }

  function push(state) {
    var c = getClient();
    if (!c || !uid) return Promise.resolve(false);
    return c.from(TABLE).upsert({ user_id: uid, data: copy(state) }, { onConflict: "user_id" }).then(function (r) {
      if (r.error) throw r.error;
      return true;
    });
  }

  function syncNow(state) {
    if (!uid || !getClient()) { setSync("off"); return Promise.resolve(false); }
    clearTimeout(timer); timer = null;
    clearTimeout(retryTimer); retryTimer = null;
    var payload = copy(state || pending || {});
    setSync("saving");
    return push(payload).then(function () {
      retries = 0; setSync("saved");
      return true;
    }).catch(function (err) {
      console.warn("sync failed", err && err.message);
      setSync("error");
      pending = payload;
      if (retries < 5) {
        retries++;
        retryTimer = setTimeout(function () { syncNow(pending); }, 8000 * retries);
      }
      return false;
    });
  }

  function scheduleSync(state) {
    if (!uid || !getClient()) return;
    pending = copy(state);
    clearTimeout(timer);
    timer = setTimeout(function () { syncNow(pending); }, 700);
  }

  /* ---------- الحساب ---------- */
  function signUp(email, password) {
    var c = getClient();
    if (!c) return Promise.reject({ code: "no_lib", message: "no library" });
    return c.auth.signUp({ email: email, password: password }).then(function (r) {
      if (r.error) throw r.error;
      if (!r.data.session) return { needsConfirm: true };
      return { ok: true };
    });
  }

  function signIn(email, password) {
    var c = getClient();
    if (!c) return Promise.reject({ code: "no_lib", message: "no library" });
    return c.auth.signInWithPassword({ email: email, password: password }).then(function (r) {
      if (r.error) throw r.error;
      return { ok: true };
    });
  }

  function signOut() {
    var c = getClient();
    if (!c) return Promise.resolve();
    return c.auth.signOut().then(function () { /* الحالة هتتحدث من onAuthStateChange */ });
  }

  function resetPassword(email) {
    var c = getClient();
    if (!c) return Promise.reject({ code: "no_lib", message: "no library" });
    var back = CFG.siteUrl || (location.origin + location.pathname);
    return c.auth.resetPasswordForEmail(email, { redirectTo: back }).then(function (r) {
      if (r.error) throw r.error;
      return { ok: true };
    });
  }

  function updatePassword(password) {
    var c = getClient();
    if (!c) return Promise.reject({ code: "no_lib", message: "no library" });
    return c.auth.updateUser({ password: password }).then(function (r) {
      if (r.error) throw r.error;
      return { ok: true };
    });
  }

  function boot() {
    var c = getClient();
    if (!c) { booted = true; setSync("off"); return; }
    c.auth.getSession().then(function (r) {
      session = (r.data && r.data.session) || null;
      uid = session && session.user ? session.user.id : null;
      booted = true;
      fire("init");
    }).catch(function () { booted = true; fire("init"); });

    c.auth.onAuthStateChange(function (event, s) {
      var prev = uid;
      session = s || null;
      uid = session && session.user ? session.user.id : null;
      if (event === "PASSWORD_RECOVERY") { fire("recovery"); return; }
      if (!booted) return;                       /* أول إشعار بيتبعت من getSession */
      if (prev !== uid || event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") fire("auth");
    });
  }

  window.DKAuth = {
    ready: function () { return booted; },
    available: function () { return !!getClient(); },
    uid: function () { return uid; },
    email: function () { return session && session.user ? session.user.email : null; },
    merge: mergeState,
    onChange: function (fn) { listeners.push(fn); },
    onSync: function (fn) { syncListeners.push(fn); fn(syncState); },
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    resetPassword: resetPassword,
    updatePassword: updatePassword,
    pull: pull,
    syncNow: syncNow,
    scheduleSync: scheduleSync,
    syncState: function () { return syncState; }
  };

  boot();
})();
