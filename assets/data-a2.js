/* A2 — 4 موديولات + امتحان */
window.DATA_A2 = {
  id: "a2", label: "A2", ar: "ما بعد المبتدئ", tag: "بتتكلم وتتفاهم",
  intro: "تتعامل مع الحياة اليومية: مواعيد، شغل، سكن، صحة، سفر — وتعبّر عن رأيك بجمل مركبة.",
  modules: [
    /* ================= 1 ================= */
    {
      id: "a2-m1", n: "01", de: "Termine & Verabredungen", ar: "المواعيد والاتفاقات",
      goal: "تحجز ميعاد بالتليفون، تعتذر وتأجّل، وتستخدم الأفعال الناقصة (müssen, können, dürfen).",
      hoeren: {
        title: "Anmeldung in der Sprachschule", titleAr: "التسجيل في مدرسة اللغات",
        introAr: "مكالمة تسجيل في كورس. ركّز على الأيام والسعر واللي لازم تجيبه معاك.",
        lines: [
          { who: "Schule", de: "Sprachschule Lingua, guten Tag. Was kann ich für Sie tun?", ar: "مدرسة لينجوا للغات، نهارك سعيد. أقدر أساعدك إزاي؟" },
          { who: "Kunde", de: "Guten Tag. Ich möchte mich für einen Kurs anmelden.", ar: "نهارك سعيد. عايز أسجل في كورس." },
          { who: "Schule", de: "Welches Niveau haben Sie?", ar: "مستواك إيه؟" },
          { who: "Kunde", de: "Ich habe die A1-Prüfung gemacht. Ich möchte den A2-Kurs machen.", ar: "أنا عملت امتحان A1. عايز آخد كورس A2." },
          { who: "Schule", de: "Der Kurs beginnt am 5. September und ist zweimal pro Woche: montags und donnerstags von 18 bis 20 Uhr.", ar: "الكورس بيبدأ ٥ سبتمبر، مرتين في الأسبوع: الاتنين والخميس من ٦ لـ ٨ بالليل." },
          { who: "Kunde", de: "Wie viel kostet der Kurs?", ar: "الكورس بكام؟" },
          { who: "Schule", de: "Für drei Monate 240 Euro. Sie können in zwei Raten zahlen.", ar: "لمدة ٣ شهور ٢٤٠ يورو. تقدر تدفع على قسطين." },
          { who: "Kunde", de: "Gut. Muss ich einen Test machen?", ar: "تمام. لازم أعمل تست؟" },
          { who: "Schule", de: "Ja, einen kurzen Einstufungstest am ersten Tag. Und bringen Sie bitte Ihren Pass und ein Foto mit.", ar: "أيوه، تست تحديد مستوى قصير أول يوم. وهات معاك جواز سفرك وصورة." }
        ],
        questions: [
          { q: "Welchen Kurs möchte der Kunde machen?", qAr: "عايز ياخد كورس إيه؟", options: ["Den A2-Kurs", "Den A1-Kurs", "Den B1-Kurs"], answer: 0, why: "«Ich möchte den A2-Kurs machen» — هو خلص A1." },
          { q: "An welchen Tagen ist der Kurs?", qAr: "الكورس أيام إيه؟", options: ["Montags und donnerstags", "Dienstags und freitags", "Jeden Tag"], answer: 0, why: "«montags und donnerstags von 18 bis 20 Uhr»." },
          { q: "Wie viel kostet der Kurs?", qAr: "الكورس بكام؟", options: ["240 Euro", "204 Euro", "24 Euro pro Monat"], answer: 0, why: "«Für drei Monate 240 Euro»." },
          { q: "Muss der Kunde einen Test machen?", qAr: "لازم يعمل تست؟", options: ["Ja, einen Einstufungstest", "Nein, keinen Test", "Nur eine mündliche Prüfung"], answer: 0, why: "«Ja, einen kurzen Einstufungstest am ersten Tag»." },
          { q: "Was muss er mitbringen?", qAr: "لازم يجيب إيه؟", options: ["Pass und ein Foto", "Nur Geld", "Ein Zeugnis und zwei Fotos"], answer: 0, why: "«bringen Sie bitte Ihren Pass und ein Foto mit»." }
        ]
      },
      lesen: {
        title: "Leilas Woche", titleAr: "أسبوع ليلى",
        introAr: "نص عن تنظيم الوقت بين الشغل والدراسة. لاحظ الأفعال الناقصة (muss, darf, will).",
        text: [
          "Leila arbeitet seit einem Jahr in einem Supermarkt und macht gleichzeitig einen Deutschkurs. Ihr Tag ist voll: montags und mittwochs hat sie von neun bis fünf Arbeit, danach geht sie von sechs bis halb neun in die Schule. Am Dienstag hat sie frei, aber sie muss dann für die Prüfung lernen. Am Donnerstag trifft sie ihre Lerngruppe in der Bibliothek.",
          "«Manchmal bin ich sehr müde», sagt sie, «aber ich will die B1-Prüfung schaffen.» Ihr Chef ist zufrieden mit ihr. Nächsten Monat darf sie mehr Stunden arbeiten, dann verdient sie besser. Sie möchte aber nicht mehr als dreißig Stunden pro Woche arbeiten, weil sie Zeit zum Lernen braucht."
        ],
        glossary: [
          { de: "gleichzeitig", ar: "في نفس الوقت" }, { de: "die Lerngruppe", ar: "مجموعة المذاكرة" },
          { de: "zufrieden sein mit", ar: "يكون راضي عن" }, { de: "verdienen", ar: "يكسب (فلوس)" },
          { de: "die Rate", ar: "القسط" }, { de: "schaffen", ar: "ينجح / يخلّص" }
        ],
        questions: [
          { q: "Wo arbeitet Leila?", qAr: "ليلى بتشتغل فين؟", options: ["In einem Supermarkt", "In einer Bibliothek", "In einer Schule"], answer: 0, why: "«Leila arbeitet … in einem Supermarkt»." },
          { q: "Wann hat sie Deutschkurs?", qAr: "كورس الألماني إمتى؟", options: ["Montags und mittwochs abends", "Dienstags und donnerstags", "Am Wochenende"], answer: 0, why: "«montags und mittwochs … von sechs bis halb neun in die Schule»." },
          { q: "Was macht sie am Donnerstag?", qAr: "بتعمل إيه يوم الخميس؟", options: ["Sie trifft ihre Lerngruppe.", "Sie arbeitet im Supermarkt.", "Sie hat frei."], answer: 0, why: "«Am Donnerstag trifft sie ihre Lerngruppe in der Bibliothek»." },
          { q: "Was darf sie nächsten Monat?", qAr: "مسموح لها تعمل إيه الشهر الجاي؟", options: ["Mehr Stunden arbeiten", "Einen Monat Urlaub machen", "Zu Hause arbeiten"], answer: 0, why: "«Nächsten Monat darf sie mehr Stunden arbeiten» — dürfen = مسموح." },
          { q: "Warum will sie nicht mehr als 30 Stunden arbeiten?", qAr: "ليه مش عايزة تشتغل أكتر من ٣٠ ساعة؟", options: ["Weil sie Zeit zum Lernen braucht", "Weil sie krank ist", "Weil der Chef es nicht erlaubt"], answer: 0, why: "«weil sie Zeit zum Lernen braucht»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب إيميل قصير (٥ إلى ٧ جمل) لزميلك أو دكتورك: اعتذر عن ميعاد، اشرح السبب بجملة بـ weil، واقترح ميعاد تاني، واختم بشكل مناسب.",
        minWords: 45,
        checklist: [
          { labelAr: "بداية مناسبة (Liebe/Lieber … أو Sehr geehrte …)", match: ["liebe", "lieber", "sehr geehrte", "hallo"] },
          { labelAr: "اعتذار (leider / es tut mir leid / kann nicht)", match: ["leider", "es tut mir leid", "kann nicht", "kann leider"] },
          { labelAr: "سبب بجملة ثانوية (weil / denn)", match: ["weil", "denn"] },
          { labelAr: "اقتراح ميعاد (Können wir / Wie wäre es / Passt Ihnen)", match: ["können wir", "koennen wir", "wie wäre", "wie waere", "passt ihnen", "passt es dir", "würde"] },
          { labelAr: "خاتمة (Viele Grüße / Bis bald)", match: ["viele grüße", "viele gruesse", "bis bald", "mit freundlichen grüßen", "bis dann"] }
        ],
        model: {
          de: "Liebe Frau Klein,\nleider kann ich am Dienstag nicht zum Kurs kommen, weil ich einen Termin beim Arzt habe. Es tut mir leid, das ist sehr kurzfristig. Können wir den Termin auf Donnerstag verschieben? Um 18 Uhr passt es mir gut, aber 19 Uhr wäre auch möglich. Bitte sagen Sie mir kurz Bescheid. Viele Grüße, Omar",
          ar: "عزيزتي مدام كلاين، للأسف مش هقدر أجي الكورس يوم التلات لأن عندي ميعاد عند الدكتور. معلش، ده جاي في آخر لحظة. نقدر نأجّل الميعاد للخميس؟ ٦ بالليل مناسب ليّا، و٧ كمان ممكن. قوليلي بسرعة لو سمحتي. تحياتي، عمر"
        },
        tipsAr: [
          "في الإيميل الرسمي: Sehr geehrte Frau … / Sehr geehrter Herr … وفي الودّي: Liebe / Lieber.",
          "الجملة بـ weil بتحط الفعل في الآخر: weil ich einen Termin habe.",
          "«Könnten Sie / Könnten wir» ألطف من «Können» في الطلبات."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. الأفعال الناقصة بتبعت الفعل للمصدر في آخر الجملة — ركّز على الإيقاع.",
        items: [
          { de: "Ich muss bis zwölf Uhr arbeiten.", ar: "لازم أشتغل لحد ١٢.", hintAr: "muss … arbeiten: الفعل الأصلي في الآخر." },
          { de: "Kann ich einen Termin machen?", ar: "أقدر أحجز ميعاد؟", hintAr: "«Termin» = تِرمين، الـ T = ت." },
          { de: "Das passt mir gut.", ar: "ده مناسب ليّا.", hintAr: "«passt» = باست، تعبير أساسي للمواعيد." },
          { de: "Ich darf heute nicht kommen.", ar: "مسموحليش أجي النهاردة.", hintAr: "dürfen = مسموح، مش لازم (müssen)." },
          { de: "Wir müssen die Prüfung schaffen.", ar: "لازم ننجح في الامتحان.", hintAr: "«schaffen» = شافِن، الـ ff = ف مشددة." }
        ]
      },
      umgangssprache: {
        introAr: "كلام المواعيد في الشغل والجامعة.",
        items: [
          { std: "Das ist in Ordnung.", coll: "Passt schon.", ar: "تمام / مفيش مشكلة", noteAr: "«Passt schon» رد يومي جدًا معناه «مقبول»." },
          { std: "Ich schaffe es zeitlich nicht.", coll: "Ich schaff's nicht.", ar: "مش هلحق", noteAr: "التصقير schaff's = schaffe es." },
          { std: "Lass uns den Termin verschieben.", coll: "Lass uns das schieben.", ar: "خلينا نأجّل", noteAr: "«schieben» في الكلام العامي = يأجّل." },
          { std: "Es ist dringend.", coll: "Es brennt.", ar: "الموضوع مستعجل جدًا", noteAr: "في الشغل «es brennt» معناها في مشكلة مستعجلة." },
          { std: "Einverstanden.", coll: "Geht klar.", ar: "ماشي / تمام", noteAr: "«Geht klar» عامية شبابية للموافقة." },
          { std: "Ich komme etwas später.", coll: "Ich komm' gleich, sorry.", ar: "هجيبها بعد شوية، معلش", noteAr: "«gleich» = بعد لحظة، بتحل مواقف كتير." }
        ]
      }
    },
    /* ================= 2 ================= */
    {
      id: "a2-m2", n: "02", de: "Einkaufen & Reklamation", ar: "الشراء والاسترجاع",
      goal: "تشتري، تسترجع حاجة بايظة، وتقارن بين الأسعار والجودة.",
      hoeren: {
        title: "Im Geschäft", titleAr: "في المحل",
        introAr: "عميلة عايزة تسترجع جاكيت. خد بالك من السبب والطلب.",
        lines: [
          { who: "Kundin", de: "Guten Tag, ich möchte diese Jacke umtauschen.", ar: "نهارك سعيد، عايزة أستبدل الجاكيت دي." },
          { who: "Verkäufer", de: "Was ist denn das Problem?", ar: "المشكلة إيه؟" },
          { who: "Kundin", de: "Der Reißverschluss ist kaputt. Ich habe die Jacke erst letzte Woche gekauft.", ar: "السحّاب باظ. أنا شاريّة الجاكيت الأسبوع اللي فات بس." },
          { who: "Verkäufer", de: "Haben Sie den Kassenbon?", ar: "معاك الفاتورة؟" },
          { who: "Kundin", de: "Ja, hier bitte.", ar: "أيوه، اتفضل." },
          { who: "Verkäufer", de: "Möchten Sie das Geld zurück oder eine andere Jacke?", ar: "عايزة فلوسك ترجع ولا جاكيت تانية؟" },
          { who: "Kundin", de: "Ich hätte lieber eine andere Jacke. Haben Sie die gleiche in Schwarz?", ar: "أفضّل جاكيت تانية. عندك نفس الموديل بالأسود؟" },
          { who: "Verkäufer", de: "In Schwarz habe ich nur noch Größe M. Die ist etwas kleiner als Ihre.", ar: "بالأسود عندي مقاس M بس. ده أصغر شوية من مقاسك." },
          { who: "Kundin", de: "Kann ich sie anprobieren?", ar: "أقدر أقيسها؟" },
          { who: "Verkäufer", de: "Natürlich. Die Umkleidekabine ist dort hinten links.", ar: "طبعًا. غرفة القياس هناك ورا على الشمال." }
        ],
        questions: [
          { q: "Was ist kaputt?", qAr: "إيه اللي باظ؟", options: ["Der Reißverschluss", "Der Kragen", "Die Tasche"], answer: 0, why: "«Der Reißverschluss ist kaputt» = السحّاب باظ." },
          { q: "Wann hat sie die Jacke gekauft?", qAr: "اشترت الجاكيت إمتى؟", options: ["Letzte Woche", "Letzten Monat", "Heute"], answer: 0, why: "«erst letzte Woche gekauft»." },
          { q: "Was möchte sie?", qAr: "عايزة إيه؟", options: ["Eine andere Jacke", "Das Geld zurück", "Eine Reparatur"], answer: 0, why: "«Ich hätte lieber eine andere Jacke»." },
          { q: "Welche Größe gibt es in Schwarz noch?", qAr: "فيه أنهي مقاس بالأسود؟", options: ["M", "S", "L"], answer: 0, why: "«In Schwarz habe ich nur noch Größe M»." },
          { q: "Wo ist die Umkleidekabine?", qAr: "غرفة القياس فين؟", options: ["Hinten links", "Vorne rechts", "Im ersten Stock"], answer: 0, why: "«dort hinten links» = هناك ورا شمال." }
        ]
      },
      lesen: {
        title: "Online oder im Laden?", titleAr: "أونلاين ولا من المحل؟",
        introAr: "نص فيه مقارنة. لاحظ صيغة المقارنة: billiger, größer, besser.",
        text: [
          "Immer mehr Menschen kaufen Kleidung online. Das ist bequem, aber nicht immer besser. Im Internet sind die Preise oft niedriger und die Auswahl ist größer. Dafür kann man die Sachen nicht anprobieren. Viele schicken deshalb zwei Größen zurück.",
          "Im Laden ist es teurer, aber man sieht die Qualität sofort und bekommt eine bessere Beratung. Außerdem dauert die Lieferung online manchmal eine Woche. Wer schnell etwas braucht, geht also besser in die Stadt. Mein Tipp: Kleidung, die man oft trägt, kauft man besser im Geschäft. Alles andere kann man online bestellen."
        ],
        glossary: [
          { de: "bequem", ar: "مريح" }, { de: "die Auswahl", ar: "الاختيارات المتاحة" }, { de: "anprobieren", ar: "يقيس" },
          { de: "zurückschicken", ar: "يرجّع" }, { de: "die Beratung", ar: "النصيحة / خدمة العميل" }, { de: "die Lieferung", ar: "التوصيل" }
        ],
        questions: [
          { q: "Warum kaufen viele Menschen online?", qAr: "ليه ناس كتير بتشتري أونلاين؟", options: ["Weil es bequem ist", "Weil es immer besser ist", "Weil es schneller geht"], answer: 0, why: "«Das ist bequem, aber nicht immer besser»." },
          { q: "Was kann man online nicht machen?", qAr: "إيه اللي مش ممكن تعمله أونلاين؟", options: ["Anprobieren", "Bezahlen", "Zurückschicken"], answer: 0, why: "«Dafür kann man die Sachen nicht anprobieren»." },
          { q: "Was ist im Laden besser?", qAr: "إيه الأفضل في المحل؟", options: ["Die Qualität sieht man sofort", "Die Preise sind niedriger", "Die Auswahl ist größer"], answer: 0, why: "«man sieht die Qualität sofort und bekommt eine bessere Beratung»." },
          { q: "Was dauert online manchmal lange?", qAr: "إيه اللي بياخد وقت أونلاين؟", options: ["Die Lieferung", "Die Bezahlung", "Die Beratung"], answer: 0, why: "«dauert die Lieferung online manchmal eine Woche»." },
          { q: "Was rät der Autor?", qAr: "الكاتب بينصح بإيه؟", options: ["Oft getragene Kleidung im Geschäft kaufen", "Alles online kaufen", "Nie Kleidung kaufen"], answer: 0, why: "«Kleidung, die man oft trägt, kauft man besser im Geschäft»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٦ إلى ٨ جمل: إنت بتفضّل الشراء أونلاين ولا من المحل؟ ادّي سببين على الأقل واستخدم مقارنة (billiger / besser / teurer).",
        minWords: 50,
        checklist: [
          { labelAr: "رأي (Ich finde / Meiner Meinung nach)", match: ["ich finde", "meiner meinung nach", "ich denke", "ich glaube"] },
          { labelAr: "مقارنة (billiger / teurer / besser / schneller)", match: ["billiger", "teurer", "besser", "schneller", "größer", "groesser", "als "] },
          { labelAr: "سبب (weil / denn / deshalb)", match: ["weil", "denn", "deshalb", "darum"] },
          { labelAr: "مثال أو تجربة (zum Beispiel / letztes Mal)", match: ["zum beispiel", "letztes mal", "einmal", "ich habe … gekauft", "gekauft"] }
        ],
        model: {
          de: "Ich kaufe Kleidung lieber im Geschäft. Meiner Meinung nach ist das besser, weil ich die Qualität sofort sehe und alles anprobieren kann. Online ist es oft billiger, aber die Lieferung dauert manchmal eine Woche. Letztes Mal habe ich Schuhe online bestellt und sie waren zu klein. Im Laden bekommt man auch eine bessere Beratung. Für Bücher und kleine Sachen nutze ich aber das Internet, denn das ist bequemer.",
          ar: "أنا بفضّل أشتري الهدوم من المحل. في رأيي ده أفضل لأني بشوف الجودة على طول وأقدر أقيس كل حاجة. أونلاين أرخص كتير، بس التوصيل بياخد أسبوع أحيانًا. آخر مرة طلبت جزمة أونلاين وكانت صغيرة. وفي المحل بتاخد نصيحة أحسن. بس للكتب والحاجات الصغيرة بستخدم الإنترنت لأن ده أسهل."
        },
        tipsAr: [
          "المقارنة: billig → billiger → am billigsten. وbesser/gut شاذة: gut → besser → am besten.",
          "المقارنة بـ als: Online ist billiger als im Laden. والمساواة بـ wie: genauso teuer wie.",
          "«lieber» = بفضّل: Ich kaufe lieber im Geschäft."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ ß في «Größe» والـ eu في «teuer».",
        items: [
          { de: "Der Reißverschluss ist kaputt.", ar: "السحّاب باظ.", hintAr: "«Reißverschluss» = رايسفِرشلوس، كلمة طويلة بس منطقية." },
          { de: "Ich möchte die Jacke umtauschen.", ar: "عايز أستبدل الجاكيت.", hintAr: "«umtauschen» فعل منفصل: tausche … um." },
          { de: "Haben Sie den Kassenbon?", ar: "معاك الفاتورة؟", hintAr: "«Kassenbon» = كاسِن بون." },
          { de: "Online ist es billiger, aber im Laden ist es besser.", ar: "أونلاين أرخص، بس المحل أحسن.", hintAr: "لاحظ الإيقاع: billiger … besser." },
          { de: "Ich hätte lieber eine andere Größe.", ar: "أفضّل مقاس تاني.", hintAr: "«hätte lieber» = أسلوب مؤدب للاختيار." }
        ]
      },
      umgangssprache: {
        introAr: "كلام المحلات والأسعار.",
        items: [
          { std: "Das ist zu teuer.", coll: "Das ist mir zu happig.", ar: "ده غالي عليّا", noteAr: "«happig» عامية = مبالغ فيه." },
          { std: "Es passt gut.", coll: "Das sitzt perfekt.", ar: "قاعد على المقاس بالظبط", noteAr: "عن الهدوم «sitzen»، وعن المقاس «passen»." },
          { std: "Ich schaue mich nur um.", coll: "Ich guck mich nur um.", ar: "أنا بتفرج بس", noteAr: "«gucken» = يشوف، عامية بدل «schauen»." },
          { std: "Das ist ein gutes Angebot.", coll: "Das ist ein echter Deal.", ar: "ده عرض جامد", noteAr: "«Deal» إنجليزي مستخدم في الألماني العامي." },
          { std: "Ich nehme es.", coll: "Ich nehm's.", ar: "هاخده", noteAr: "التصقير nehm's = nehme es." },
          { std: "Kann ich mit Karte zahlen?", coll: "Kann ich mit Karte?", ar: "أقدر أدفع بالكارت؟", noteAr: "في الكلام اليومي بينزلوا الفعل: «Mit Karte?»" }
        ]
      }
    }
,
    /* ================= 3 ================= */
    {
      id: "a2-m3", n: "03", de: "Gesundheit & Körper", ar: "الصحة والجسم",
      goal: "تحكي عن تعبك للدكتور، تفهم التعليمات، وتدي نصايح بـ sollten.",
      hoeren: {
        title: "Ein Termin in der Praxis", titleAr: "ميعاد في العيادة",
        introAr: "مكالمة مع عيادة دكتور. ركّز على الشكوى والوقت الجديد.",
        lines: [
          { who: "Praxis", de: "Praxis Doktor Weber, guten Tag. Was kann ich für Sie tun?", ar: "عيادة دكتور فيبر، نهارك سعيد. أقدر أساعدك إزاي؟" },
          { who: "Patient", de: "Guten Tag. Ich möchte einen Termin machen. Ich habe seit drei Tagen Halsschmerzen.", ar: "نهارك سعيد. عايز أحجز ميعاد. عندي التهاب في الزور من ٣ أيام." },
          { who: "Praxis", de: "Haben Sie auch Fieber?", ar: "عندك سخونية كمان؟" },
          { who: "Patient", de: "Ja, gestern Abend hatte ich 38,5 Grad.", ar: "أيوه، امبارح بالليل كان عندي ٣٨٫٥." },
          { who: "Praxis", de: "Können Sie morgen um zehn Uhr kommen?", ar: "تقدر تيجي بكرة الساعة ١٠؟" },
          { who: "Patient", de: "Morgen um zehn kann ich leider nicht. Ich muss bis zwölf arbeiten.", ar: "بكرة ١٠ مش هقدر للأسف. لازم أشتغل لحد ١٢." },
          { who: "Praxis", de: "Dann um Viertel nach zwölf?", ar: "يبقى ١٢ وربع؟" },
          { who: "Patient", de: "Das passt gut. Muss ich etwas mitbringen?", ar: "ده مناسب. لازم أجيب حاجة معايا؟" },
          { who: "Praxis", de: "Ihre Versichertenkarte, bitte. Mehr brauchen Sie nicht.", ar: "كارت التأمين بتاعك لو سمحت. مش محتاج حاجة تانية." }
        ],
        questions: [
          { q: "Was hat der Patient?", qAr: "المريض عنده إيه؟", options: ["Halsschmerzen", "Bauchschmerzen", "Zahnschmerzen"], answer: 0, why: "«Ich habe seit drei Tagen Halsschmerzen»." },
          { q: "Wie hoch war das Fieber?", qAr: "السخونية كانت كام؟", options: ["38,5 Grad", "28,5 Grad", "40 Grad"], answer: 0, why: "«38,5 Grad» — بتتقال «achtunddreißig fünf»." },
          { q: "Warum kann er um zehn Uhr nicht?", qAr: "ليه مش هيقدر الساعة ١٠؟", options: ["Er muss bis zwölf arbeiten.", "Er ist im Urlaub.", "Er hat kein Auto."], answer: 0, why: "«Ich muss bis zwölf arbeiten»." },
          { q: "Wann ist der neue Termin?", qAr: "الميعاد الجديد إمتى؟", options: ["Um Viertel nach zwölf", "Um Viertel vor zwölf", "Um halb zwölf"], answer: 0, why: "«Viertel nach zwölf» = ١٢:١٥ (ربع بعد ١٢)." },
          { q: "Was muss er mitbringen?", qAr: "لازم يجيب إيه؟", options: ["Die Versichertenkarte", "Seinen Pass", "Ein Attest"], answer: 0, why: "«Ihre Versichertenkarte» = كارت التأمين الصحي." }
        ]
      },
      lesen: {
        title: "Gesund im Büro", titleAr: "صحتك في المكتب",
        introAr: "نص نصائح. لاحظ «sollte» — أسلوب النصيحة المهذب.",
        text: [
          "Viele Menschen sitzen acht Stunden am Tag. Das ist nicht gesund. Ärzte sagen: Man sollte jede Stunde kurz aufstehen und sich bewegen. Auch Trinken ist wichtig — mindestens zwei Liter Wasser pro Tag.",
          "Wer oft Kopfschmerzen hat, sollte weniger am Bildschirm arbeiten und öfter eine Pause machen. Und wer abends nicht schlafen kann, sollte vor dem Schlafengehen keinen Kaffee mehr trinken und das Handy weglegen.",
          "Sport muss nicht teuer sein: Treppe steigen statt Aufzug, mit dem Fahrrad zur Arbeit fahren, jeden Tag zwanzig Minuten spazieren gehen. Das ist besser als nichts."
        ],
        glossary: [
          { de: "sich bewegen", ar: "يتحرك" }, { de: "mindestens", ar: "على الأقل" }, { de: "der Bildschirm", ar: "الشاشة" },
          { de: "weglegen", ar: "يبعّد / يحط جانبًا" }, { de: "der Aufzug", ar: "الأسانسير" }, { de: "spazieren gehen", ar: "يتمشى" }
        ],
        questions: [
          { q: "Wie lange sitzen viele Menschen am Tag?", qAr: "ناس كتير بتقعد كام ساعة في اليوم؟", options: ["Acht Stunden", "Zwei Stunden", "Zwölf Stunden"], answer: 0, why: "«Viele Menschen sitzen acht Stunden am Tag»." },
          { q: "Was sollte man jede Stunde machen?", qAr: "لازم تعمل إيه كل ساعة؟", options: ["Aufstehen und sich bewegen", "Kaffee trinken", "Eine Stunde schlafen"], answer: 0, why: "«jede Stunde kurz aufstehen und sich bewegen»." },
          { q: "Wie viel Wasser sollte man pro Tag trinken?", qAr: "لازم تشرب مياه قد إيه في اليوم؟", options: ["Mindestens zwei Liter", "Einen halben Liter", "Fünf Liter"], answer: 0, why: "«mindestens zwei Liter Wasser pro Tag»." },
          { q: "Was hilft gegen Kopfschmerzen?", qAr: "إيه اللي بيساعد في الصداع؟", options: ["Weniger Bildschirm und mehr Pausen", "Mehr Kaffee", "Mehr Arbeit"], answer: 0, why: "«sollte weniger am Bildschirm arbeiten und öfter eine Pause machen»." },
          { q: "Was ist besser als nichts?", qAr: "إيه اللي أحسن من ولا حاجة؟", options: ["Jeden Tag zwanzig Minuten spazieren gehen", "Nur am Wochenende Sport machen", "Treppe statt Aufzug ist zu wenig"], answer: 0, why: "«jeden Tag zwanzig Minuten spazieren gehen. Das ist besser als nichts»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٦ إلى ٨ جمل: إنت تعبان (صداع، زور، إرهاق). اشرح للدكتور إمتى بدأ، إيه الأعراض، وإيه اللي جربته، واسأل عن نصيحة.",
        minWords: 50,
        checklist: [
          { labelAr: "الشكوى (Ich habe … / Es tut weh)", match: ["ich habe", "tut weh", "schmerzen", "fühle mich", "fuehle mich"] },
          { labelAr: "المدة (seit drei Tagen / seit einer Woche)", match: ["seit "] },
          { labelAr: "الأعراض (Fieber / Husten / Kopfschmerzen)", match: ["fieber", "husten", "kopfschmerzen", "halsschmerzen", "müde", "muede"] },
          { labelAr: "اللي جربته (Ich habe … genommen / versucht)", match: ["genommen", "versucht", "getrunken", "geschlafen"] },
          { labelAr: "سؤال أو نصيحة (Soll ich …? / Was soll ich …?)", match: ["soll ich", "was soll ich", "sollte ich", "können sie", "koennen sie"] }
        ],
        model: {
          de: "Guten Tag, ich fühle mich seit einer Woche nicht gut. Ich habe oft Kopfschmerzen und ich bin sehr müde. Seit drei Tagen tut auch mein Hals weh. Ich habe schon Tee getrunken und viel geschlafen, aber es ist nicht besser geworden. Ich arbeite acht Stunden am Bildschirm. Soll ich zu Hause bleiben? Und was soll ich gegen die Kopfschmerzen nehmen?",
          ar: "نهارك سعيد، أنا حاسس إني تعبان من أسبوع. عندي صداع كتير وتعبان جدًا. ومن ٣ أيام زوري بيوجعني. شربت شاي ونمت كتير بس مفيش تحسن. بشتغل ٨ ساعات على الشاشة. أقعد في البيت؟ وآخد إيه للصداع؟"
        },
        tipsAr: [
          "«seit» + Dativ: seit drei Tagen, seit einer Woche, seit einem Jahr.",
          "الألم: Ich habe Kopfschmerzen / Mein Kopf tut weh / Es tut mir weh.",
          "النصيحة: Sie sollten … + المصدر في الآخر. والطلب المهذب: Könnten Sie mir etwas empfehlen?"
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ ch في «Halsschmerzen» والـ ie في «Fieber».",
        items: [
          { de: "Ich habe seit drei Tagen Halsschmerzen.", ar: "عندي التهاب في الزور من ٣ أيام.", hintAr: "«Halsschmerzen» = هالس شميرتسن." },
          { de: "Ich fühle mich nicht gut.", ar: "أنا حاسس إني مش كويس.", hintAr: "«fühle» = فولَه، الـ ü بين الضمة والفتحة." },
          { de: "Soll ich zum Arzt gehen?", ar: "لازم أروح للدكتور؟", hintAr: "«zum Arzt» = تسوم أرست." },
          { de: "Nehmen Sie die Tabletten zweimal am Tag.", ar: "خد الأقراص مرتين في اليوم.", hintAr: "«Tabletten» = تابليتِن." },
          { de: "Gute Besserung!", ar: "ألف سلامة!", hintAr: "«Besserung» = بيسِرونج، ج خفيفة." }
        ]
      },
      umgangssprache: {
        introAr: "كلام التعب والصحة اليومي.",
        items: [
          { std: "Ich fühle mich schlecht.", coll: "Mir geht's mies.", ar: "أنا تعبان / حالي وحش", noteAr: "«mies» = وحش، عامية قوية." },
          { std: "Ich bin krank geschrieben.", coll: "Ich bin krankgeschrieben.", ar: "الدكتور مديّلي أجازة مرضية", noteAr: "«krankgeschrieben» كلمة واحدة، بتتقال كتير في الشغل." },
          { std: "Das tut weh.", coll: "Das tut echt weh.", ar: "ده بيوجع بجد", noteAr: "«echt» بتزود التأكيد." },
          { std: "Gute Besserung.", coll: "Werd schnell wieder gesund!", ar: "ألف سلامة عليك", noteAr: "الاتنين مستخدمين، التانية أدفأ." },
          { std: "Ich muss zum Arzt gehen.", coll: "Ich muss zum Doc.", ar: "لازم أروح للدكتور", noteAr: "«Doc» عامية من Doctor." },
          { std: "Ich brauche eine Pause.", coll: "Ich brauch mal 'ne Pause.", ar: "محتاج بريك", noteAr: "'ne = eine، تصقير عامي شائع." }
        ]
      }
    },
    /* ================= 4 ================= */
    {
      id: "a2-m4", n: "04", de: "Reisen & Unterkunft", ar: "السفر والإقامة",
      goal: "تحجز أوضة، تسأل عن الخدمات، وتحكي عن رحلة فاتت.",
      hoeren: {
        title: "An der Rezeption", titleAr: "في الاستقبال",
        introAr: "وصول لفندق. خد بالك من نوع الأوضة، عدد الليالي، والسعر.",
        lines: [
          { who: "Gast", de: "Guten Abend, ich habe ein Zimmer reserviert. Auf den Namen Farah Nabil.", ar: "مساء الخير، أنا حاجز أوضة. باسم فرح نبيل." },
          { who: "Rezeption", de: "Einen Moment, bitte … Ja, ein Einzelzimmer für zwei Nächte. Mit Frühstück?", ar: "لحظة لو سمحت… أيوه، أوضة فردية لمدة ليلتين. مع الفطار؟" },
          { who: "Gast", de: "Ja, genau. Ist das Zimmer ruhig? Ich muss früh aufstehen.", ar: "أيوه بالظبط. الأوضة هادية؟ لازم أصحى بدري." },
          { who: "Rezeption", de: "Ja, es liegt zum Hof. Die Straße ist auf der anderen Seite.", ar: "أيوه، بتطل على الفناء. الشارع في الناحية التانية." },
          { who: "Gast", de: "Gut. Wann gibt es Frühstück?", ar: "تمام. الفطار إمتى؟" },
          { who: "Rezeption", de: "Von sieben bis zehn Uhr im Erdgeschoss. Der Check-out ist um elf.", ar: "من ٧ لـ ١٠ في الدور الأرضي. الخروج الساعة ١١." },
          { who: "Gast", de: "Und gibt es WLAN?", ar: "وفيه واي فاي؟" },
          { who: "Rezeption", de: "Natürlich. Das Passwort steht auf dem Schlüssel.", ar: "طبعًا. الباسورد مكتوب على المفتاح." },
          { who: "Gast", de: "Perfekt. Wie viel kostet die Nacht?", ar: "تمام. الليلة بكام؟" },
          { who: "Rezeption", de: "89 Euro mit Frühstück.", ar: "٨٩ يورو مع الفطار." }
        ],
        questions: [
          { q: "Was für ein Zimmer hat sie reserviert?", qAr: "حاجزة أنهي نوع أوضة؟", options: ["Ein Einzelzimmer", "Ein Doppelzimmer", "Eine Suite"], answer: 0, why: "«ein Einzelzimmer für zwei Nächte»." },
          { q: "Wie viele Nächte bleibt sie?", qAr: "هتقعد كام ليلة؟", options: ["Zwei", "Drei", "Eine"], answer: 0, why: "«für zwei Nächte»." },
          { q: "Wann gibt es Frühstück?", qAr: "الفطار إمتى؟", options: ["Von sieben bis zehn Uhr", "Von acht bis elf Uhr", "Von sechs bis neun Uhr"], answer: 0, why: "«Von sieben bis zehn Uhr im Erdgeschoss»." },
          { q: "Wann ist der Check-out?", qAr: "الخروج إمتى؟", options: ["Um elf Uhr", "Um zehn Uhr", "Um zwölf Uhr"], answer: 0, why: "«Der Check-out ist um elf»." },
          { q: "Wie viel kostet die Nacht?", qAr: "الليلة بكام؟", options: ["89 Euro mit Frühstück", "98 Euro ohne Frühstück", "69 Euro mit Frühstück"], answer: 0, why: "«89 Euro mit Frühstück»." }
        ]
      },
      lesen: {
        title: "Mit dem Zug nach Wien", titleAr: "بالقطر لفيينا",
        introAr: "حكي سفر. لاحظ الماضي: بعض الأفعال في الـ Präteritum (dauerte, las, war).",
        text: [
          "Letzten Monat bin ich mit dem Zug von Berlin nach Wien gefahren. Ich hatte kein Auto und wollte auch nicht fliegen, weil ich die Landschaft sehen wollte. Die Fahrt dauerte etwa acht Stunden, aber sie war nie langweilig: Ich las ein Buch, trank Kaffee und unterhielt mich mit einer Frau aus Ungarn.",
          "In Wien blieb ich drei Tage. Ich wohnte in einem Hostel im Zentrum, das war günstiger als ein Hotel. Am ersten Tag regnete es, deshalb besuchte ich ein Museum. Am zweiten Tag machte ich eine Stadtführung, die sehr interessant war. Am letzten Abend aß ich in einem traditionellen Restaurant und probierte Wiener Schnitzel. Nächstes Mal möchte ich nach Prag fahren. Die Tickets sind billiger, wenn man sie früh kauft."
        ],
        glossary: [
          { de: "die Landschaft", ar: "المنظر الطبيعي" }, { de: "langweilig", ar: "ممل" }, { de: "die Stadtführung", ar: "جولة في المدينة" },
          { de: "günstig", ar: "رخيص / مناسب" }, { de: "probieren", ar: "يجرّب (أكل)" }, { de: "die Fahrt", ar: "الرحلة" }
        ],
        questions: [
          { q: "Wie ist er nach Wien gefahren?", qAr: "راح فيينا إزاي؟", options: ["Mit dem Zug", "Mit dem Auto", "Mit dem Flugzeug"], answer: 0, why: "«mit dem Zug von Berlin nach Wien gefahren»." },
          { q: "Warum ist er nicht geflogen?", qAr: "ليه مارحش بالطيارة؟", options: ["Weil er die Landschaft sehen wollte", "Weil es zu teuer war", "Weil es keine Flüge gab"], answer: 0, why: "«wollte auch nicht fliegen, weil ich die Landschaft sehen wollte»." },
          { q: "Wie lange dauerte die Fahrt?", qAr: "الرحلة خدت قد إيه؟", options: ["Etwa acht Stunden", "Etwa drei Stunden", "Etwa zwölf Stunden"], answer: 0, why: "«Die Fahrt dauerte etwa acht Stunden»." },
          { q: "Wo hat er gewohnt?", qAr: "سكن فين؟", options: ["In einem Hostel im Zentrum", "In einem Hotel am Bahnhof", "Bei Freunden"], answer: 0, why: "«Ich wohnte in einem Hostel im Zentrum»." },
          { q: "Was hat er am Regentag gemacht?", qAr: "عمل إيه في يوم المطر؟", options: ["Er hat ein Museum besucht.", "Er ist spazieren gegangen.", "Er ist nach Hause gefahren."], answer: 0, why: "«Am ersten Tag regnete es, deshalb besuchte ich ein Museum»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب إيميل حجز لبيت ضيافة أو فندق: التواريخ، عدد الأشخاص، نوع الأوضة، وسؤالين (الفطار؟ المواصلات؟).",
        minWords: 50,
        checklist: [
          { labelAr: "بداية (Sehr geehrte Damen und Herren / Guten Tag)", match: ["sehr geehrte", "guten tag", "hallo"] },
          { labelAr: "تواريخ (vom … bis …)", match: ["vom ", "bis ", "von "] },
          { labelAr: "عدد الأشخاص ونوع الأوضة (Einzelzimmer / Doppelzimmer)", match: ["einzelzimmer", "doppelzimmer", "personen", "zimmer für"] },
          { labelAr: "سؤال (Ist das Frühstück inklusive? / Wie komme ich …?)", match: ["inklusive", "wie komme ich", "gibt es", "ist das frühstück"] },
          { labelAr: "خاتمة (Mit freundlichen Grüßen)", match: ["mit freundlichen grüßen", "mit freundlichen gruessen", "viele grüße", "viele gruesse"] }
        ],
        model: {
          de: "Sehr geehrte Damen und Herren,\nich möchte ein Zimmer für zwei Personen reservieren, vom 12. bis zum 15. Mai. Wir brauchen ein Doppelzimmer mit Bad. Ist das Frühstück im Preis inklusive? Und wie komme ich am besten vom Bahnhof zu Ihnen? Wir kommen am Abend an, etwa um 21 Uhr. Bitte schicken Sie mir eine kurze Bestätigung.\nMit freundlichen Grüßen\nFarah Nabil",
          ar: "السادة الأفاضل، عايزة أحجز أوضة لشخصين من ١٢ لـ ١٥ مايو. محتاجين أوضة مزدوجة بحمام. الفطار داخل في السعر؟ وإيه أفضل طريقة أوصل من المحطة؟ هنوصل بالليل حوالي ٩. ابعتولي تأكيد قصير لو سمحتم. مع تحياتي، فرح نبيل"
        },
        tipsAr: [
          "التواريخ: vom 12. bis zum 15. Mai — vom = von + dem.",
          "في الإيميل الرسمي: Sehr geehrte Damen und Herren، والخاتمة Mit freundlichen Grüßen.",
          "السؤال المهذب: Könnten Sie mir bitte … schicken? / Ist … inklusive?"
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ z في «Zimmer» (تس) والـ ch في «Nacht».",
        items: [
          { de: "Ich habe ein Zimmer reserviert.", ar: "أنا حاجز أوضة.", hintAr: "«reserviert» = رِزِڤيرت." },
          { de: "Ist das Frühstück inklusive?", ar: "الفطار داخل في السعر؟", hintAr: "«inklusive» = إنكليزيڤَه." },
          { de: "Wie komme ich zum Bahnhof?", ar: "أوصل المحطة إزاي؟", hintAr: "«Bahnhof» = بان هوف." },
          { de: "Die Fahrt dauerte acht Stunden.", ar: "الرحلة خدت ٨ ساعات.", hintAr: "«dauerte» ماضي dauern." },
          { de: "Ich möchte eine Nacht verlängern.", ar: "عايز أمدّد ليلة.", hintAr: "«verlängern» = فِرشلينجَرن." }
        ]
      },
      umgangssprache: {
        introAr: "كلام الفنادق والمطارات.",
        items: [
          { std: "Ich möchte einchecken.", coll: "Ich will einchecken.", ar: "عايز أعمل شيك إن", noteAr: "«wollen» في الكلام اليومي بتحل محل «möchten» كتير." },
          { std: "Wie viel kostet das?", coll: "Was macht das?", ar: "ده بكام؟", noteAr: "«Was macht das?» سؤال سعر عامي شائع." },
          { std: "Es ist weit weg.", coll: "Das ist ein ganzes Stück weg.", ar: "ده بعيد شوية", noteAr: "«ein ganzes Stück» = مسافة محترمة." },
          { std: "Alles ist gut.", coll: "Alles bestens.", ar: "كل حاجة تمام", noteAr: "رد شائع جدًا في الخدمة." },
          { std: "Ich reise morgen ab.", coll: "Ich muss dann mal los.", ar: "لازم أمشي", noteAr: "«los müssen» = لازم يتحرك." },
          { std: "Können Sie mir helfen?", coll: "Können Sie mir kurz helfen?", ar: "ممكن تساعدني لحظة؟", noteAr: "«kurz» بتخلي الطلب أخف." }
        ]
      }
    }
  ],
  exam: {
    title: "Prüfung A2 — امتحان المستوى التاني",
    introAr: "٢٢ سؤال: ماضي (Perfekt)، أفعال ناقصة، مقارنة، جمل مركبة، وحروف جر. النتيجة فورية مع مراجعة.",
    minutes: 30,
    passMark: 60,
    questions: [
      { type: "mcq", de: "Ich ___ gestern im Kino gewesen.", ar: "أنا كنت في السينما امبارح.", options: ["bin", "habe", "war", "ist"], answer: 0, why: "gewesen (من sein) بياخد sein: ich bin gewesen." },
      { type: "mcq", de: "Wir ___ am Wochenende nach Köln gefahren.", ar: "إحنا رحنا كولونيا في الويك إند.", options: ["sind", "haben", "waren", "hat"], answer: 0, why: "fahren فعل حركة → Perfekt بـ sein: wir sind gefahren." },
      { type: "fill", de: "Er ___ die Hausaufgaben gemacht. (haben)", ar: "هو عمل الواجب.", accept: ["hat"], why: "haben مع er = hat." },
      { type: "mcq", de: "Ich muss heute länger ___.", ar: "لازم أشتغل وقت أطول النهاردة.", options: ["arbeiten", "arbeite", "arbeitet", "gearbeitet"], answer: 0, why: "بعد الفعل الناقص (muss) الفعل بيروح مصدر في الآخر." },
      { type: "mcq", de: "___ du mir bitte helfen?", ar: "ممكن تساعدني لو سمحت؟", options: ["Kannst", "Kann", "Können", "Konntest"], answer: 0, why: "مع du → kannst." },
      { type: "mcq", de: "Der Zug ist schneller ___ das Auto.", ar: "القطر أسرع من العربية.", options: ["als", "wie", "denn", "dann"], answer: 0, why: "المقارنة بـ als. «wie» للمساواة بس." },
      { type: "mcq", de: "Sie ist genauso alt ___ ich.", ar: "هي قدي بالظبط.", options: ["wie", "als", "so", "dann"], answer: 0, why: "genauso … wie = زي بالظبط." },
      { type: "fill", de: "Ich ___ morgen früh aufstehen. (müssen)", ar: "لازم أصحى بدري بكرة.", accept: ["muss"], why: "müssen مع ich = muss." },
      { type: "mcq", de: "Er kommt nicht, ___ er keine Zeit hat.", ar: "هو مش جاي لأن معندوش وقت.", options: ["weil", "denn", "aber", "oder"], answer: 0, why: "weil بتحط الفعل في الآخر: … weil er keine Zeit hat." },
      { type: "mcq", de: "Das ist das Buch, ___ ich gestern gekauft habe.", ar: "ده الكتاب اللي اشتريته امبارح.", options: ["das", "dass", "der", "den"], answer: 0, why: "Buch محايد ومفعول به → das. (dass بحرف s واحد = «إنّ».)" },
      { type: "mcq", de: "Ich interessiere mich ___ Sport.", ar: "أنا مهتم بالرياضة.", options: ["für", "an", "auf", "über"], answer: 0, why: "sich interessieren für + Akkusativ — لازم تحفظها مع الفعل." },
      { type: "mcq", de: "Ich freue mich ___ das Wochenende.", ar: "أنا مستني الويك إند بفارغ الصبر.", options: ["auf", "für", "an", "von"], answer: 0, why: "sich freuen auf = متحمس لحاجة جاية." },
      { type: "fill", de: "Wann ___ du geboren? (werden)", ar: "إنت اتولدت إمتى؟", accept: ["wurdest"], why: "werden في الماضي مع du = wurdest." },
      { type: "mcq", de: "Wenn ich Zeit ___, komme ich mit.", ar: "لو عندي وقت هاجي معاك.", options: ["habe", "haben", "hat", "hätte"], answer: 0, why: "الجملة الثانوية بـ wenn والفعل في الآخر: wenn ich Zeit habe." },
      { type: "mcq", de: "___ ich klein war, wohnten wir in Kairo.", ar: "لما كنت صغير كنا ساكنين في القاهرة.", options: ["Als", "Wenn", "Wann", "Ob"], answer: 0, why: "«als» لحدث واحد في الماضي، «wenn» لحدث متكرر." },
      { type: "fill", de: "Gestern ___ wir bis Mitternacht gearbeitet. (haben)", ar: "امبارح اشتغلنا لحد نص الليل.", accept: ["haben"], why: "haben مع wir = haben." },
      { type: "mcq", de: "Der Film war ___ als ich dachte.", ar: "الفيلم كان أحسن مما توقعت.", options: ["besser", "gut", "am besten", "mehr gut"], answer: 0, why: "gut → besser → am besten، والمقارنة بـ als." },
      { type: "mcq", de: "Ich lerne jeden Tag, ___ ich die Prüfung schaffe.", ar: "بتعلم كل يوم عشان أنجح في الامتحان.", options: ["damit", "weil", "dass", "wenn"], answer: 0, why: "damit = عشان/لكي + الفعل في الآخر." },
      { type: "mcq", de: "Kannst du mir sagen, wo ___?", ar: "تقدر تقولي المحطة فين؟", options: ["der Bahnhof ist", "ist der Bahnhof", "der Bahnhof sein", "war der Bahnhof"], answer: 0, why: "في السؤال غير المباشر الفعل بيروح الآخر: wo der Bahnhof ist." },
      { type: "match", de: "Ordne die Partizipien zu.", ar: "وصّل الفعل بالماضي (Partizip II).", pairs: [{ l: "sprechen", r: "gesprochen" }, { l: "nehmen", r: "genommen" }, { l: "fahren", r: "gefahren" }, { l: "schreiben", r: "geschrieben" }], why: "أفعال قوية بتغيّر جذرها في الـ Partizip — لازم تحفظها." },
      { type: "match", de: "Ordne die Gegenteile zu.", ar: "وصّل كل كلمة بعكسها.", pairs: [{ l: "teuer", r: "billig" }, { l: "groß", r: "klein" }, { l: "schnell", r: "langsam" }, { l: "schwer", r: "leicht" }], why: "الأضداد أسرع طريقة لتثبيت الكلمات." },
      { type: "mcq", de: "Ich habe Hunger, aber ich habe ___ Zeit.", ar: "أنا جعان، بس معنديش وقت.", options: ["keine", "kein", "nicht", "keinen"], answer: 0, why: "Zeit مؤنث → keine. النفي مع الأسماء بـ kein." }
    ]
  }
};
