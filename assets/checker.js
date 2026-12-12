/* تصحيح الكتابة: فحص آلي بالقواعد — مش تصحيح بشري */
(function () {
  var NOUNS = {
    tisch: "m", stuhl: "m", schrank: "m", kühlschrank: "m", herd: "m", teppich: "m", spiegel: "m",
    bus: "m", zug: "m", bahnhof: "m", flughafen: "m", markt: "m", supermarkt: "m", bäcker: "m", laden: "m",
    apfel: "m", kaffee: "m", tee: "m", käse: "m", fisch: "m", salat: "m", reis: "m", saft: "m", wein: "m",
    vater: "m", bruder: "m", sohn: "m", mann: "m", freund: "m", kollege: "m", nachbar: "m", arzt: "m",
    lehrer: "m", student: "m", schüler: "m", ingenieur: "m", chef: "m", kunde: "m", verkäufer: "m",
    tag: "m", morgen: "m", abend: "m", monat: "m", sommer: "m", winter: "m", herbst: "m", frühling: "m",
    film: "m", text: "m", brief: "m", name: "m", beruf: "m", job: "m", kurs: "m", termin: "m", plan: "m",
    hund: "m", ball: "m", weg: "m", stift: "m", computer: "m", kopf: "m", hals: "m", bauch: "m", arm: "m",
    fuß: "m", finger: "m", schlüssel: "m", garten: "m", park: "m", see: "m", berg: "m", regen: "m",
    schnee: "m", wind: "m", preis: "m", euro: "m", cent: "m", kuchen: "m", kühlschranks: "m",
    frau: "f", mutter: "f", schwester: "f", tochter: "f", oma: "f", großmutter: "f", tante: "f",
    wohnung: "f", küche: "f", tür: "f", wand: "f", lampe: "f", uhr: "f", stadt: "f", straße: "f",
    schule: "f", universität: "f", arbeit: "f", firma: "f", stelle: "f", aufgabe: "f", prüfung: "f",
    sprache: "f", frage: "f", antwort: "f", zeit: "f", stunde: "f", minute: "f", woche: "f", nacht: "f",
    milch: "f", butter: "f", suppe: "f", kartoffel: "f", tomate: "f", zwiebel: "f", banane: "f",
    tasche: "f", jacke: "f", hose: "f", farbe: "f", musik: "f", schule2: "f", familie: "f", freundin: "f",
    lehrerin: "f", ärztin: "f", studentin: "f", rechnung: "f", karte: "f", versicherung: "f", praxis: "f",
    kindheit: "f", erfahrung: "f", meinung: "f", lösung: "f", regel: "f", übung: "f", note: "f",
    haus: "n", zimmer: "n", bett: "n", sofa: "n", regal: "n", fenster: "n", bad: "n", buch: "n",
    brot: "n", ei: "n", wasser: "n", bier: "n", fleisch: "n", gemüse: "n", obst: "n", frühstück: "n",
    mittagessen: "n", abendessen: "n", kind: "n", mädchen: "n", baby: "n", auto: "n", fahrrad: "n",
    ticket: "n", geld: "n", jahr: "n", telefon: "n", handy: "n", foto: "n", glas: "n", messer: "n",
    kleid: "n", hemd: "n", problem: "n", beispiel: "n", wort: "n", land: "n", dorf: "n", meer: "n",
    wetter: "n", leben: "n", essen: "n", getränk: "n", gebäude: "n", zentrum: "n", kino: "n",
    restaurant: "n", hotel: "n", büro: "n", projekt: "n", team: "n", ziel: "n", thema: "n", interesse: "n",
    eltern: "pl", geschwister: "pl", leute: "pl", ferien: "pl", kosten: "pl", schuhe: "pl", augen: "pl",
    haare: "pl", kopfschmerzen: "pl", halsschmerzen: "pl", bauchschmerzen: "pl", zähne: "pl", hände: "pl"
  };
  var DEF = { m: ["der", "den", "dem", "des"], f: ["die", "der"], n: ["das", "dem", "des"], pl: ["die", "der", "den"] };
  var INDEF = { m: ["ein", "einen", "einem", "eines"], f: ["eine", "einer"], n: ["ein", "einem", "eines"], pl: ["eine"] };
  var NOM = { m: "der", f: "die", n: "das", pl: "die" };
  var NOMI = { m: "ein", f: "eine", n: "ein", pl: "eine" };
  var DAT_PREP = ["mit", "nach", "aus", "bei", "von", "zu", "seit", "gegenüber", "ab"];
  var AKK_PREP = ["für", "ohne", "gegen", "um", "durch", "bis", "entlang"];
  var POSS = ["mein", "dein", "sein", "ihr", "unser", "euer", "Ihr", "kein"];
  var FRONT = ["heute", "morgen", "gestern", "dann", "danach", "oft", "manchmal", "immer", "meistens",
    "normalerweise", "jetzt", "später", "zuerst", "danach", "abends", "morgens", "mittags", "nachts"];
  var SUBJ = ["ich", "du", "er", "sie", "es", "wir", "ihr", "man"];
  var FINITE = ["bin", "bist", "ist", "sind", "seid", "habe", "hast", "hat", "haben", "habt", "kann",
    "kannst", "können", "muss", "musst", "müssen", "will", "willst", "wollen", "möchte", "möchtest",
    "möchten", "werde", "wirst", "wird", "werden", "darf", "darfst", "dürfen", "soll", "sollst", "sollen"];

  function fold(s) {
    return s.toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
  }
  function lower(s) { return s.toLowerCase(); }
  function isNoun(tok) {
    var k = lower(tok);
    return NOUNS[k] || NOUNS[fold(tok)];
  }

  function analyse(text, mod) {
    var issues = [];
    var raw = (text || "").trim();
    var words = raw ? raw.split(/\s+/).filter(function (w) { return /[A-Za-zÄÖÜäöüß0-9]/.test(w); }) : [];
    var sents = raw ? raw.split(/(?<=[.!?…])\s+|\n+/).map(function (s) { return s.trim(); }).filter(Boolean) : [];
    var add = function (sev, title, found, sug, why) {
      issues.push({ sev: sev, title: title, found: found || "", sug: sug || "", why: why || "" });
    };

    /* 1. الحرف الأول */
    sents.forEach(function (s) {
      var m = s.match(/^([A-Za-zÄÖÜäöüß])/);
      if (m && m[1] === m[1].toLowerCase()) {
        var fw = (s.match(/^\S+/) || [""])[0];
        add("err", "بداية الجملة", fw, fw.charAt(0).toUpperCase() + fw.slice(1), "كل جملة ألمانية بتبدأ بحرف كبير.");
      }
      if (!/[.!?…:]$/.test(s)) {
        add("warn", "علامة آخر الجملة", s.slice(-24), s.slice(-24) + ".", "ناقص نقطة أو علامة استفهام في آخر الجملة.");
      }
    });

    /* 2. الأسماء بحرف صغير */
    var seen = {};
    words.forEach(function (w) {
      var clean = w.replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g, "");
      if (!clean || clean.length < 2) return;
      if (clean[0] !== clean[0].toLowerCase()) return;
      var g = isNoun(clean);
      if (g && !seen[clean]) {
        seen[clean] = 1;
        add("err", "اسم بحرف صغير", clean, clean.charAt(0).toUpperCase() + clean.slice(1),
          "الأسماء في الألماني كلها بحرف كبير، حتى في وسط الجملة.");
      }
    });

    /* 3. توافق المادة مع الاسم + حروف الجر */
    var toks = raw.split(/(\s+|[.,!?;:()«»"])/).filter(function (t) { return t && t.trim(); });
    for (var i = 0; i < toks.length; i++) {
      var t = toks[i], tl = lower(t.replace(/[.,!?;:]$/, ""));
      var isDef = DEF.m.concat(DEF.f, DEF.n).indexOf(tl) > -1;
      var isInd = ["ein", "eine", "einen", "einem", "einer", "eines"].indexOf(tl) > -1;
      if (!isDef && !isInd) continue;
      var nounTok = null, nounIdx = -1;
      for (var j = i + 1; j <= i + 3 && j < toks.length; j++) {
        var c = toks[j].replace(/[.,!?;:]$/, "");
        if (isNoun(c)) { nounTok = c; nounIdx = j; break; }
        if (/^[A-ZÄÖÜ]/.test(c) && !isNoun(c) && j > i + 1) break;
      }
      if (!nounTok) continue;
      var g2 = isNoun(nounTok);
      var prev = i > 0 ? lower(toks[i - 1].replace(/[.,!?;:]$/, "")) : "";
      var prepCase = DAT_PREP.indexOf(prev) > -1 ? "dat" : (AKK_PREP.indexOf(prev) > -1 ? "akk" : "");
      var ok = true, want = "";
      if (isDef) {
        ok = DEF[g2].indexOf(tl) > -1;
        if (ok && prepCase === "dat") {
          ok = (g2 === "m" || g2 === "n") ? tl === "dem" : (g2 === "f" ? tl === "der" : tl === "den");
          want = (g2 === "m" || g2 === "n") ? "dem" : (g2 === "f" ? "der" : "den");
        } else if (ok && prepCase === "akk") {
          ok = (g2 === "m") ? tl === "den" : (g2 === "f" || g2 === "pl" ? tl === "die" : tl === "das");
          want = (g2 === "m") ? "den" : (g2 === "f" || g2 === "pl" ? "die" : "das");
        }
        if (!ok) add("err", "المادة مش متطابقة", t + " " + nounTok,
          (prepCase === "dat" ? want : prepCase === "akk" ? want : NOM[g2]) + " " + nounTok,
          "«" + nounTok + "» " + (g2 === "m" ? "مذكر (der)" : g2 === "f" ? "مؤنث (die)" : g2 === "n" ? "محايد (das)" : "جمع (die)") +
          (prepCase ? "، ومع «" + prev + "» الحالة " + (prepCase === "dat" ? "Dativ" : "Akkusativ") + "." : "."));
      } else {
        ok = INDEF[g2].indexOf(tl) > -1;
        if (ok && prepCase === "akk" && g2 === "m") { ok = tl === "einen"; want = "einen"; }
        if (!ok) add("err", "أداة النكرة مش متطابقة", t + " " + nounTok, NOMI[g2] + " " + nounTok,
          "«" + nounTok + "» " + (g2 === "m" ? "مذكر" : g2 === "f" ? "مؤنث" : g2 === "n" ? "محايد" : "جمع") + "، فالأداة الصح " + NOMI[g2] + ".");
      }
    }

    /* 4. ترتيب الجملة: بعد ظرف الزمن */
    var reFront = new RegExp("^(" + FRONT.join("|") + ")\\s+(ich|du|er|sie|es|wir|ihr|man)\\b", "i");
    sents.forEach(function (s) {
      if (reFront.test(s)) {
        add("err", "ترتيب الجملة", s.slice(0, 30), "", "لما تبدأ بالزمن، الفعل لازم ييجي قبل الفاعل: «Heute gehe ich …» مش «Heute ich gehe …».");
      }
    });

    /* 5. الجملة الثانوية: الفعل في الآخر */
    var reSub = new RegExp("\\b(weil|dass|wenn|obwohl|als|damit|sobald|während)\\s+(" + SUBJ.join("|") + ")\\s+(" + FINITE.join("|") + ")\\b", "gi");
    var mm;
    while ((mm = reSub.exec(raw))) {
      add("err", "الجملة الثانوية", mm[0], mm[1] + " " + mm[2] + " … " + mm[3],
        "بعد " + mm[1] + " الفعل بييجي في آخر الجملة: «… " + mm[1] + " " + mm[2] + " … " + mm[3] + "».");
    }

    /* 6. ich بحرف كبير في وسط الجملة */
    if (/[a-zäöüß,;]\s+Ich\b/.test(raw)) {
      add("warn", "الضمير ich", "Ich", "ich", "«ich» بيتكتب بحرف صغير إلا لو أول الجملة.");
    }

    /* 7. حروف بدل الأوملاوت */
    var ascii = { fuer: "für", ueber: "über", koennen: "können", moechte: "möchte", schoen: "schön", gruesse: "Grüße", waehrend: "während", moeglich: "möglich", haeufig: "häufig", zurueck: "zurück" };
    words.forEach(function (w) {
      var c = lower(w.replace(/[^A-Za-zÄÖÜäöüß]/g, ""));
      if (ascii[c]) add("warn", "حرف ناقص", w, ascii[c], "الأوملاوت جزء من الكلمة — اكتبها ä/ö/ü مش ae/oe/ue.");
    });

    /* 8. اختصارات شائعة */
    var contr = [[/\bzu der\b/gi, "zur"], [/\bzu dem\b/gi, "zum"], [/\bin dem\b/gi, "im"], [/\ban dem\b/gi, "am"], [/\bvon dem\b/gi, "vom"], [/\bbei dem\b/gi, "beim"]];
    contr.forEach(function (p) {
      var m2 = raw.match(p[0]);
      if (m2) add("warn", "اختصار أفضل", m2[0], p[1], "الألماني بيفضّل الاختصار: " + p[1] + ".");
    });

    /* 9. أخطاء شائعة */
    var common = [
      [/\bich habe (gegangen|gefahren|gekommen|geblieben|geflogen)\b/gi, "ich bin $1", "أفعال الحركة والتغير بتاخد sein مش haben في الـ Perfekt."],
      [/\bich bin (\w+) jahre\b(?! alt)/gi, "ich bin $1 Jahre alt", "لازم كلمة «alt» في الآخر: Ich bin 24 Jahre alt."],
      [/\bseit (\w+) jahr\b/gi, "seit $1 Jahren", "«seit» بتاخد Dativ جمع: seit zwei Jahren."],
      [/\bzu hause gehen\b/gi, "nach Hause gehen", "«nach Hause» للحركة، و«zu Hause» للمكان الثابت."],
      [/\bich habe (\d+) jahre\b/gi, "ich bin $1 Jahre alt", "العمر بـ sein مش haben."],

    ];
    common.forEach(function (c) {
      var m3 = raw.match(c[0]);
      if (m3) add("err", "خطأ شائع", m3[0], m3[0].replace(c[0], c[1]), c[2]);
    });

    /* 10. الملكية */
    words.forEach(function (w, idx) {
      var c = w.replace(/[^A-Za-zÄÖÜäöüß]/g, "");
      var cl = lower(c);
      var base = null;
      POSS.forEach(function (p) {
        if (cl === lower(p) || cl === lower(p) + "e" || cl === lower(p) + "en" || cl === lower(p) + "em" || cl === lower(p) + "er") {
          if (!base || p.length > base.length) base = p;
        }
      });
      if (!base) return;
      var next = words[idx + 1];
      if (!next) return;
      var g3 = isNoun(next.replace(/[^A-Za-zÄÖÜäöüß]/g, ""));
      if (!g3) return;
      var suffix = cl.slice(lower(base).length);
      var good = (g3 === "f" || g3 === "pl") ? (suffix === "e" || suffix === "en" || suffix === "er") : (suffix === "" || suffix === "en" || suffix === "em" || suffix === "es");
      if (!good) {
        add("err", "الملكية مش متطابقة", c + " " + next, base + ((g3 === "f" || g3 === "pl") ? "e" : "") + " " + next,
          "«" + next + "» " + (g3 === "f" ? "مؤنث → meine" : g3 === "pl" ? "جمع → meine" : "مذكر/محايد → mein"));
      }
    });

    /* النتيجة */
    var errs = issues.filter(function (x) { return x.sev === "err"; }).length;
    var warns = issues.length - errs;
    var score = Math.max(0, Math.min(100, 100 - errs * 8 - warns * 2));
    if (words.length < 10) score = Math.min(score, 40);

    var checklist = (mod && mod.checklist ? mod.checklist : []).map(function (c) {
      var hay = fold(raw);
      var ok = (c.match || []).some(function (k) { return hay.indexOf(fold(k)) > -1; });
      return { label: c.labelAr, ok: ok };
    });

    var minW = (mod && mod.minWords) || 30;
    return {
      words: words.length, sentences: sents.length,
      avg: sents.length ? Math.round(words.length / sents.length) : 0,
      issues: issues, errs: errs, warns: warns, score: score,
      checklist: checklist, minWords: minW, enough: words.length >= minW
    };
  }

  window.GermanCheck = { analyse: analyse, NOUNS: NOUNS };
})();
