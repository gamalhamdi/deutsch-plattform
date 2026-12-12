/* A1 — محتوى كامل: 6 موديولات + امتحان 24 سؤال */
window.DATA_A1 = {
  id: "a1", label: "A1", ar: "مبتدئ تام", tag: "من الصفر",
  intro: "أساسيات اللغة: تعرّف نفسك، تتكلم عن عيلتك وأكلك وبيتك وشغلك، وتفهم محادثة قصيرة.",
  modules: [
    /* ================= 1 ================= */
    {
      id: "a1-m1", n: "01", de: "Begrüßung & Vorstellung", ar: "التحيات والتعريف بالنفس",
      goal: "تعرّف نفسك وتسأل غيرك أسئلة بسيطة: الاسم، البلد، السن، الشغل.",
      free: true,
      hoeren: {
        title: "Im Sprachkurs", titleAr: "في كورس اللغة",
        introAr: "محادثة أول يوم في كورس ألماني. اسمعها مرة كاملة، وبعدين جاوب. تقدر تفتح النص لو احتجت.",
        lines: [
          { who: "Lena", de: "Guten Tag! Ich heiße Lena Weber. Und wie heißen Sie?", ar: "نهارك سعيد! أنا اسمي لينا فيبر. واسمك إيه؟" },
          { who: "Omar", de: "Guten Tag, Frau Weber. Ich heiße Omar Hassan.", ar: "نهارك سعيد يا مدام فيبر. أنا اسمي عمر حسن." },
          { who: "Lena", de: "Woher kommen Sie, Herr Hassan?", ar: "حضرتك منين يا أستاذ عمر؟" },
          { who: "Omar", de: "Ich komme aus Ägypten, aus Kairo.", ar: "أنا من مصر، من القاهرة." },
          { who: "Lena", de: "Und wie alt sind Sie?", ar: "وعندك كام سنة؟" },
          { who: "Omar", de: "Ich bin vierundzwanzig Jahre alt.", ar: "أنا عندي ٢٤ سنة." },
          { who: "Lena", de: "Was machen Sie? Studieren Sie?", ar: "بتشتغل إيه؟ بتدرس؟" },
          { who: "Omar", de: "Ja, ich studiere Informatik. Ich wohne seit zwei Jahren in Berlin.", ar: "أيوه، بدرس حاسبات. وساكن في برلين من سنتين." },
          { who: "Lena", de: "Sprechen Sie gut Deutsch?", ar: "بتتكلم ألماني كويس؟" },
          { who: "Omar", de: "Es geht. Ich lerne jeden Tag.", ar: "ماشية. بتعلم كل يوم." }
        ],
        questions: [
          { q: "Wie heißt die Frau?", qAr: "اسم الست إيه؟", options: ["Lena Weber", "Lena Werner", "Anna Weber"], answer: 0, why: "قالت بنفسها: «Ich heiße Lena Weber»." },
          { q: "Woher kommt Herr Hassan?", qAr: "هو جاي منين؟", options: ["Aus Ägypten.", "Aus Deutschland.", "Aus Österreich."], answer: 0, why: "«Ich komme aus Ägypten, aus Kairo»." },
          { q: "Wie alt ist Herr Hassan?", qAr: "عنده كام سنة؟", options: ["Zweiundzwanzig.", "Vierundzwanzig.", "Sechsundzwanzig."], answer: 1, why: "«Ich bin vierundzwanzig Jahre alt» — ٢٤." },
          { q: "Was studiert er?", qAr: "بيدرس إيه؟", options: ["Informatik", "Medizin", "Jura"], answer: 0, why: "«Ich studiere Informatik»." },
          { q: "Seit wann wohnt er in Berlin?", qAr: "ساكن في برلين من إمتى؟", options: ["Seit zwei Jahren.", "Seit zwei Monaten.", "Seit zehn Jahren."], answer: 0, why: "«seit zwei Jahren» = من سنتين. لاحظ: seit + Dativ." }
        ]
      },
      lesen: {
        title: "Sara aus Marokko", titleAr: "سارة من المغرب",
        introAr: "نص قصير ٨٠ كلمة تقريبًا. اقرأه مرة بسرعة، ومرة تانية وأنت بتدور على الأجوبة.",
        text: [
          "Hallo! Ich bin Sara und ich bin einundzwanzig Jahre alt. Ich komme aus Marokko, aber ich wohne jetzt in Hamburg. Ich arbeite in einem Café. Die Arbeit beginnt um acht Uhr und endet um vier Uhr. Am Abend lerne ich Deutsch. Meine Lehrerin heißt Frau Klein. Sie ist sehr freundlich. Am Wochenende treffe ich meine Freunde. Wir trinken Tee und sprechen viel. Ich möchte später Medizin studieren."
        ],
        glossary: [
          { de: "die Arbeit", ar: "الشغل" }, { de: "beginnen", ar: "يبدأ" }, { de: "enden", ar: "ينتهي" },
          { de: "am Abend", ar: "بالليل / بعد الضهر" }, { de: "freundlich", ar: "ودود / طيب" },
          { de: "am Wochenende", ar: "في الويك إند" }, { de: "später", ar: "بعدين / مستقبلًا" }
        ],
        questions: [
          { q: "Wo wohnt Sara?", qAr: "سارة ساكنة فين؟", options: ["In Hamburg", "In Marokko", "In München"], answer: 0, why: "«ich wohne jetzt in Hamburg»." },
          { q: "Wann beginnt die Arbeit?", qAr: "الشغل بيبدأ إمتى؟", options: ["Um acht Uhr", "Um vier Uhr", "Um neun Uhr"], answer: 0, why: "«Die Arbeit beginnt um acht Uhr»." },
          { q: "Was macht Sara am Abend?", qAr: "بتعمل إيه بالليل؟", options: ["Sie lernt Deutsch.", "Sie arbeitet im Café.", "Sie trifft ihre Lehrerin."], answer: 0, why: "«Am Abend lerne ich Deutsch»." },
          { q: "Wie ist die Lehrerin?", qAr: "المدرسة إزاي؟", options: ["Sehr freundlich", "Sehr streng", "Sehr müde"], answer: 0, why: "«Sie ist sehr freundlich»." },
          { q: "Was möchte Sara später machen?", qAr: "عايزة تعمل إيه بعدين؟", options: ["Medizin studieren", "In einem Café arbeiten", "Nach Marokko fahren"], answer: 0, why: "«Ich möchte später Medizin studieren»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٤ إلى ٦ جمل تعرّف فيها بنفسك: اسمك، سنك، بلدك، سكنك، دراستك أو شغلك، وإنك بتتعلم ألماني. استخدم الأفعال اللي اتعلمتها: heißen, kommen, wohnen, arbeiten, studieren, lernen.",
        minWords: 30,
        checklist: [
          { labelAr: "الاسم (heiße / mein Name ist)", match: ["heiße", "heisse", "mein name"] },
          { labelAr: "السن (… Jahre alt)", match: ["jahre alt"] },
          { labelAr: "البلد (komme aus / aus)", match: ["komme aus", "aus "] },
          { labelAr: "السكن (wohne in)", match: ["wohne in", "wohne "] },
          { labelAr: "الدراسة أو الشغل (studiere / arbeite / Student)", match: ["studiere", "arbeite", "student", "schüler", "arbeitslos"] },
          { labelAr: "تعلّم الألماني (lerne Deutsch / Deutschkurs)", match: ["deutsch"] }
        ],
        model: {
          de: "Hallo! Ich heiße Omar Hassan und ich bin vierundzwanzig Jahre alt. Ich komme aus Ägypten und ich wohne jetzt in Berlin. Ich studiere Informatik an der Universität. Am Abend lerne ich Deutsch in einem Sprachkurs. Meine Lehrerin ist sehr freundlich.",
          ar: "أهلًا! أنا اسمي عمر حسن وعندي ٢٤ سنة. أنا من مصر وساكن حاليًا في برلين. بدرس حاسبات في الجامعة. بالليل بتعلم ألماني في كورس. مدرستي طيبة جدًا."
        },
        tipsAr: [
          "الفعل في الجملة العادية بييجي تاني عنصر: Ich (١) heiße (٢) Omar (٣).",
          "لو بدأت بالزمن، الفعل بيقف قبل الفاعل: Am Abend (١) lerne (٢) ich (٣) Deutsch.",
          "كل الأسماء في الألماني بحرف كبير: Deutsch, Informatik, Universität — حتى في وسط الجملة."
        ]
      },
      nachsprechen: {
        introAr: "اسمع الجملة، كرّرها بصوت عالي ٣ مرات، وبعدين سجّل نفسك وقارن. ركّز على الـ ch والـ ü والـ ß.",
        items: [
          { de: "Guten Tag, ich heiße Omar.", ar: "نهارك سعيد، أنا اسمي عمر.", hintAr: "«Tag» تنطق «تاج» بالجيم المصرية الخفيفة، مش «تاق»." },
          { de: "Ich komme aus Ägypten.", ar: "أنا من مصر.", hintAr: "«Ägypten» = إيجيبتن، الـ Ä زي الفتحة الممالة." },
          { de: "Ich wohne in Berlin.", ar: "أنا ساكن في برلين.", hintAr: "الـ w تنطق v: «ڤونِه»." },
          { de: "Wie heißen Sie?", ar: "حضرتك اسمك إيه؟", hintAr: "الـ ß تنطق س قوية: «هايسِن»." },
          { de: "Ich lerne jeden Tag Deutsch.", ar: "بتعلم ألماني كل يوم.", hintAr: "الـ ch في «ich» خفيفة زي «ش» مضمومة، مش «ك»." }
        ]
      },
      umgangssprache: {
        introAr: "اللي بتسمعه في الشارع مش نفس اللي في الكتب. دي أشهر الجمل اللي هتسمعها كل يوم.",
        items: [
          { std: "Wie geht es dir?", coll: "Na, wie geht's?", ar: "إزيك؟ إيه الأخبار؟", noteAr: "«Na» افتتاحية عامية جدًا، معناها تقريبًا «طيب». التصقير geht's = geht es." },
          { std: "Auf Wiedersehen.", coll: "Tschüss! / Mach's gut!", ar: "سلام! / خليك بخير", noteAr: "«Tschüss» هي الوداع اليومي، «Auf Wiedersehen» رسمية." },
          { std: "Einen Moment, bitte.", coll: "Moment mal!", ar: "استنى لحظة!", noteAr: "«mal» بتلطّف الأمر وتخليه عامي." },
          { std: "Ich verstehe das nicht.", coll: "Ich check das nicht.", ar: "أنا مش فاهم ده", noteAr: "checken فعل عامي شائع جدًا بين الشباب." },
          { std: "Das ist sehr gut.", coll: "Das ist echt super.", ar: "ده تمام جدًا", noteAr: "«echt» = بجد، بتزود التأكيد في الكلام العامي." },
          { std: "Es tut mir leid.", coll: "Sorry, mein Fehler.", ar: "معلش، غلطتي", noteAr: "الألمان بيستخدموا Sorry كتير، خصوصًا في الشغل." }
        ]
      }
    },
    /* ================= 2 ================= */
    {
      id: "a1-m2", n: "02", de: "Familie & Freunde", ar: "العيلة وأصحابك",
      goal: "تتكلم عن عيلتك وأصحابك: عددهم، أعمارهم، شغلهم، واللي بتعملوه مع بعض.",
      hoeren: {
        title: "Das ist mein Bruder", titleAr: "ده أخويا",
        introAr: "اتنين أصحاب بيتكلموا عن عيلتهم. خد بالك من أدوات الملكية mein / meine.",
        lines: [
          { who: "Nina", de: "Hallo Karim! Ist das dein Bruder?", ar: "أهلًا كريم! ده أخوك؟" },
          { who: "Karim", de: "Ja, das ist mein Bruder Tarek. Er ist zweiundzwanzig.", ar: "أيوه، ده أخويا طارق. عنده ٢٢ سنة." },
          { who: "Nina", de: "Und wer ist die Frau dort?", ar: "والست اللي هناك دي مين؟" },
          { who: "Karim", de: "Das ist meine Schwester. Sie heißt Mona.", ar: "دي أختي. اسمها منى." },
          { who: "Nina", de: "Habt ihr noch Geschwister?", ar: "عندكم إخوات تانيين؟" },
          { who: "Karim", de: "Nein, wir sind nur drei Kinder. Und du?", ar: "لأ، إحنا تلاتة بس. وأنتي؟" },
          { who: "Nina", de: "Ich habe einen Bruder und zwei Schwestern. Wir sind vier Kinder.", ar: "عندي أخ واتنين أخوات. إحنا أربعة." },
          { who: "Karim", de: "Das ist eine große Familie!", ar: "دي عيلة كبيرة!" }
        ],
        questions: [
          { q: "Wer ist Tarek?", qAr: "طارق مين؟", options: ["Karims Bruder", "Ninas Bruder", "Monas Vater"], answer: 0, why: "«das ist mein Bruder Tarek» — كريم هو اللي بيتكلم." },
          { q: "Wie alt ist Tarek?", qAr: "طارق عنده كام سنة؟", options: ["Zweiundzwanzig", "Zwölf", "Zweiunddreißig"], answer: 0, why: "«Er ist zweiundzwanzig»." },
          { q: "Wie heißt die Schwester?", qAr: "اسم الأخت إيه؟", options: ["Mona", "Nina", "Marta"], answer: 0, why: "«Sie heißt Mona»." },
          { q: "Wie viele Kinder sind in Karims Familie?", qAr: "كام طفل في عيلة كريم؟", options: ["Drei", "Vier", "Zwei"], answer: 0, why: "«wir sind nur drei Kinder» — كريم وطارق ومنى." },
          { q: "Wie viele Geschwister hat Nina?", qAr: "نيني عندها كام أخ/أخت؟", options: ["Einen Bruder und zwei Schwestern", "Zwei Brüder", "Keine Geschwister"], answer: 0, why: "«Ich habe einen Bruder und zwei Schwestern»." }
        ]
      },
      lesen: {
        title: "Meine Familie", titleAr: "عيلتي",
        introAr: "نص عن عيلة يوناس في كاسل. لاحظ الفرق بين mein و meine.",
        text: [
          "Meine Familie ist nicht groß. Ich heiße Jonas und ich bin neunzehn Jahre alt. Mein Vater arbeitet in einer Bank, meine Mutter ist Lehrerin. Ich habe eine Schwester. Sie ist fünfzehn und geht noch zur Schule. Wir wohnen in einem kleinen Haus in Kassel. Meine Großmutter wohnt auch bei uns.",
          "Am Sonntag essen wir zusammen. Meine Mutter kocht dann Reis mit Hähnchen, und mein Vater macht einen Salat. Nach dem Essen spielen wir Karten oder wir sehen fern. Ich liebe meine Familie sehr."
        ],
        glossary: [
          { de: "die Bank", ar: "البنك" }, { de: "die Lehrerin", ar: "المدرسة" }, { de: "zur Schule gehen", ar: "يروح المدرسة" },
          { de: "bei uns", ar: "معانا في البيت" }, { de: "kochen", ar: "يطبخ" }, { de: "fernsehen", ar: "يتفرج على التلفزيون" }
        ],
        questions: [
          { q: "Wie alt ist Jonas?", qAr: "يوناس عنده كام سنة؟", options: ["Neunzehn", "Neun", "Neunzig"], answer: 0, why: "«ich bin neunzehn Jahre alt»." },
          { q: "Was macht der Vater?", qAr: "أبوه بيشتغل إيه؟", options: ["Er arbeitet in einer Bank.", "Er ist Lehrer.", "Er kocht."], answer: 0, why: "«Mein Vater arbeitet in einer Bank»." },
          { q: "Wie alt ist die Schwester?", qAr: "أخته عندها كام سنة؟", options: ["Fünfzehn", "Neunzehn", "Fünf"], answer: 0, why: "«Sie ist fünfzehn»." },
          { q: "Wo wohnen sie?", qAr: "ساكنين فين؟", options: ["In einem kleinen Haus in Kassel", "In einer Wohnung in Berlin", "Bei der Großmutter in Köln"], answer: 0, why: "«Wir wohnen in einem kleinen Haus in Kassel»." },
          { q: "Was macht die Familie am Sonntag?", qAr: "بيعملوا إيه يوم الحد؟", options: ["Sie isst zusammen.", "Sie fährt ans Meer.", "Sie arbeitet."], answer: 0, why: "«Am Sonntag essen wir zusammen»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٥ إلى ٧ جمل عن عيلتك: كام فرد، أبوك وأمك بيشتغلوا إيه، إخواتك وأعمارهم، ساكنين فين، وحاجة بتعملوها مع بعض.",
        minWords: 40,
        checklist: [
          { labelAr: "أفراد العيلة (Vater / Mutter / Bruder / Schwester)", match: ["vater", "mutter", "bruder", "schwester", "familie"] },
          { labelAr: "العدد (wir sind … / ich habe …)", match: ["wir sind", "ich habe"] },
          { labelAr: "عمر حد فيهم (… Jahre alt)", match: ["jahre alt"] },
          { labelAr: "شغل حد فيهم (arbeitet / ist … von Beruf)", match: ["arbeitet", "von beruf", "ist lehrer", "ist arzt"] },
          { labelAr: "السكن (wohnen in)", match: ["wohnen in", "wohne in"] },
          { labelAr: "حاجة بتعملوها مع بعض (zusammen)", match: ["zusammen"] }
        ],
        model: {
          de: "Meine Familie ist klein. Wir sind vier Personen: mein Vater, meine Mutter, mein Bruder und ich. Mein Vater ist Ingenieur und meine Mutter arbeitet in einem Büro. Mein Bruder ist sechzehn Jahre alt und geht zur Schule. Wir wohnen in Tanta in einer Wohnung. Am Freitag essen wir zusammen und sehen fern.",
          ar: "عيلتي صغيرة. إحنا أربعة: أبويا وأمي وأخويا وأنا. أبويا مهندس وأمي بتشتغل في مكتب. أخويا عنده ١٦ سنة ويروح المدرسة. ساكنين في طنطا في شقة. يوم الجمعة بناكل مع بعض ونتفرج على التلفزيون."
        },
        tipsAr: [
          "أداة الملكية بتاخد نفس نهاية الـ ein: mein Vater (مذكر) / meine Mutter (مؤنث) / meine Eltern (جمع).",
          "الفعل مع wir بيبقى نفس المصدر: wir wohnen, wir essen.",
          "زمن الجملة: «Am Freitag essen wir zusammen» — بدأت بالزمن فالفعل جه قبل الفاعل."
        ]
      },
      nachsprechen: {
        introAr: "كرّر كل جملة ٣ مرات. ركّز على نهايات الكلمات (Bruder / Schwester) والـ eu في «Freunde».",
        items: [
          { de: "Das ist mein Bruder Tarek.", ar: "ده أخويا طارق.", hintAr: "«Bruder» = برودَر، الـ u قصيرة." },
          { de: "Meine Schwester heißt Mona.", ar: "أختي اسمها منى.", hintAr: "«Schwester» = شڤيستَر، الـ w = v." },
          { de: "Wir sind vier Kinder.", ar: "إحنا أربعة أطفال.", hintAr: "«vier» = فير، الـ v = f." },
          { de: "Meine Großmutter wohnt bei uns.", ar: "جدتي ساكنة معانا.", hintAr: "«Groß» = جروس، الـ o طويلة." },
          { de: "Ich liebe meine Familie.", ar: "أنا بحب عيلتي.", hintAr: "«Familie» = فاميليِه، الـ ie تنطق ي طويلة." }
        ]
      },
      umgangssprache: {
        introAr: "كلام العيلة والأصحاب في الشارع.",
        items: [
          { std: "Das ist mein Freund.", coll: "Das ist mein Kumpel.", ar: "ده صاحبي", noteAr: "«Kumpel» عامية للصاحب، بتستخدم أكتر بين الشباب." },
          { std: "Meine Mutter", coll: "Meine Mama", ar: "ماما", noteAr: "«Mama» و«Papa» في الكلام اليومي، «Mutter/Vater» في الرسمي." },
          { std: "Wie geht es deiner Familie?", coll: "Alles klar bei deiner Familie?", ar: "كل حاجة تمام مع عيلتك؟", noteAr: "«Alles klar?» أشهر تحية عامية." },
          { std: "Ich habe keine Geschwister.", coll: "Ich bin Einzelkind.", ar: "أنا وحيد/وحيدة", noteAr: "«Einzelkind» كلمة واحدة بتغني عن جملة كاملة." },
          { std: "Wir treffen uns oft.", coll: "Wir hängen oft ab.", ar: "بنقعد مع بعض كتير", noteAr: "«abhängen» فعل عامي = يتسكع / يقعد مع أصحابه." },
          { std: "Bis später!", coll: "Bis dann!", ar: "أشوفك بعدين", noteAr: "«Bis dann» أسرع وأكثر استخدامًا يوميًا." }
        ]
      }
    }
,
    /* ================= 3 ================= */
    {
      id: "a1-m3", n: "03", de: "Essen, Trinken & Einkaufen", ar: "الأكل والشرب والتسوّق",
      goal: "تشتري أكل، تسأل عن السعر، وتطلب في كافيه أو مطعم.",
      hoeren: {
        title: "Auf dem Markt", titleAr: "في السوق",
        introAr: "محادثة شراء قصيرة. ركّز على الأرقام والكميات (ein Kilo, drei Äpfel).",
        lines: [
          { who: "Verkäufer", de: "Guten Tag! Was möchten Sie?", ar: "نهارك سعيد! تحب تاخد إيه؟" },
          { who: "Kunde", de: "Ich möchte bitte ein Kilo Tomaten und drei Äpfel.", ar: "عايز كيلو طماطم وتلات تفاحات، لو سمحت." },
          { who: "Verkäufer", de: "Sonst noch etwas?", ar: "حاجة تانية؟" },
          { who: "Kunde", de: "Ja, haben Sie frisches Brot?", ar: "أيوه، عندك عيش طازة؟" },
          { who: "Verkäufer", de: "Ja, natürlich. Ein Brot oder zwei?", ar: "أيوه طبعًا. رغيف واحد ولا اتنين؟" },
          { who: "Kunde", de: "Ein Brot, bitte. Was kostet das alles zusammen?", ar: "رغيف واحد لو سمحت. كله بكام مع بعض؟" },
          { who: "Verkäufer", de: "Zusammen sechs Euro vierzig.", ar: "كله ٦ يورو و٤٠ سنت." },
          { who: "Kunde", de: "Hier bitte. Stimmt so.", ar: "اتفضل. خلّي الباقي." },
          { who: "Verkäufer", de: "Vielen Dank! Einen schönen Tag noch!", ar: "شكرًا جزيلًا! يوم سعيد!" }
        ],
        questions: [
          { q: "Was kauft der Kunde?", qAr: "الزبون اشترى إيه؟", options: ["Tomaten, Äpfel und ein Brot", "Nur Tomaten", "Fisch und Brot"], answer: 0, why: "كيلو طماطم + ٣ تفاحات + رغيف عيش." },
          { q: "Was kostet alles zusammen?", qAr: "كله بكام؟", options: ["Sechs Euro vierzig", "Vier Euro sechzig", "Zehn Euro"], answer: 0, why: "«Zusammen sechs Euro vierzig» — ٦٫٤٠ يورو." },
          { q: "Was fragt der Kunde noch?", qAr: "الزبون سأل عن إيه كمان؟", options: ["Ob es frisches Brot gibt", "Ob es Fisch gibt", "Wann der Markt schließt"], answer: 0, why: "«haben Sie frisches Brot?»" },
          { q: "Was bedeutet «Stimmt so»?", qAr: "«Stimmt so» معناها إيه؟", options: ["Der Kunde möchte kein Wechselgeld.", "Der Kunde möchte einen Rabatt.", "Der Kunde zahlt später."], answer: 0, why: "«Stimmt so» = الباقي ليك. جملة أساسية في أي دفع في ألمانيا." }
        ]
      },
      lesen: {
        title: "Familie Yilmaz auf dem Markt", titleAr: "عيلة يلماز في السوق",
        introAr: "نص عن يوم سبت في السوق. خد بالك من أسعار ومواعيد.",
        text: [
          "Am Samstag geht Familie Yilmaz auf den Markt. Der Markt ist im Zentrum und er ist jeden Samstag von sieben bis dreizehn Uhr geöffnet. Frau Yilmaz kauft Gemüse: ein Kilo Kartoffeln, zwei Zwiebeln und einen Kopfsalat. Ihr Mann kauft Fisch. Der Fisch kostet zwölf Euro, das ist nicht billig, aber er ist sehr frisch.",
          "Die Kinder möchten ein Eis, aber die Mutter sagt: «Erst das Essen, dann das Eis.» Danach trinken alle einen Kaffee oder einen Tee. Um zwei Uhr gehen sie nach Hause."
        ],
        glossary: [
          { de: "der Markt", ar: "السوق" }, { de: "geöffnet", ar: "مفتوح" }, { de: "das Gemüse", ar: "الخضار" },
          { de: "die Zwiebel", ar: "البصلة" }, { de: "billig / teuer", ar: "رخيص / غالي" }, { de: "frisch", ar: "طازة" }
        ],
        questions: [
          { q: "Wann ist der Markt geöffnet?", qAr: "السوق بيفتح إمتى؟", options: ["Von sieben bis dreizehn Uhr", "Von acht bis zwölf Uhr", "Von zehn bis achtzehn Uhr"], answer: 0, why: "«von sieben bis dreizehn Uhr» = من ٧ الصبح لـ ١ الضهر." },
          { q: "Was kauft Frau Yilmaz?", qAr: "مدام يلماز اشترت إيه؟", options: ["Gemüse", "Fisch", "Brot"], answer: 0, why: "«Frau Yilmaz kauft Gemüse» — والخضار: بطاطس وبصل وخس." },
          { q: "Was kostet der Fisch?", qAr: "السمك بكام؟", options: ["Zwölf Euro", "Zwei Euro", "Zwanzig Euro"], answer: 0, why: "«Der Fisch kostet zwölf Euro»." },
          { q: "Was möchten die Kinder?", qAr: "العيال عايزين إيه؟", options: ["Ein Eis", "Einen Kaffee", "Fisch"], answer: 0, why: "«Die Kinder möchten ein Eis»." },
          { q: "Wann gehen sie nach Hause?", qAr: "بيرجعوا البيت إمتى؟", options: ["Um zwei Uhr", "Um sieben Uhr", "Um dreizehn Uhr"], answer: 0, why: "«Um zwei Uhr gehen sie nach Hause» — بعد الضهر." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٥ إلى ٦ جمل: هتشتري إيه النهاردة، الكميات، الأسعار، من فين، وإيه الأكل اللي بتحبه.",
        minWords: 35,
        checklist: [
          { labelAr: "كمية (ein Kilo / eine Flasche / sechs Eier)", match: ["kilo", "gramm", "flasche", "packung", "liter", "stück", "eier"] },
          { labelAr: "سعر (kostet / Euro)", match: ["kostet", "euro", "cent"] },
          { labelAr: "مكان (Markt / Supermarkt / Bäcker)", match: ["markt", "supermarkt", "bäcker", "baecker", "laden"] },
          { labelAr: "تفضيل (gern / mag / liebe)", match: ["gern", "gern ", "mag ", "liebe"] },
          { labelAr: "فعل شراء (kaufe / kaufen)", match: ["kaufe", "kaufen"] }
        ],
        model: {
          de: "Am Samstag gehe ich auf den Markt. Ich kaufe ein Kilo Kartoffeln und sechs Eier. Die Eier kosten zwei Euro fünfzig. Ich kaufe auch Brot beim Bäcker. Ich trinke gern Tee, aber ich mag keinen Kaffee. Zum Frühstück esse ich Käse mit Tomaten.",
          ar: "يوم السبت بروح السوق. بشتري كيلو بطاطس و٦ بيضات. البيض بـ ٢٫٥٠ يورو. بشتري كمان عيش من الفرن. بحب أشرب شاي، بس مش بحب القهوة. على الفطار بكل جبنة مع طماطم."
        },
        tipsAr: [
          "بعد «ich möchte» أو «ich kaufe» الاستخدام بيبقى Akkusativ: einen Apfel (مذكر)، eine Flasche (مؤنث)، ein Brot (محايد).",
          "النفي مع الأسماء بـ kein: ich mag keinen Kaffee / ich habe keine Zeit.",
          "السعر: «Das kostet drei Euro fünfzig» — بتقراها «drei Euro fünfzig»."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ ö في «möchte» والـ ch في «Küche».",
        items: [
          { de: "Ich möchte ein Kilo Tomaten, bitte.", ar: "عايز كيلو طماطم لو سمحت.", hintAr: "«möchte» = ميرشتِه، الـ ö بين الضمة والفتحة." },
          { de: "Was kostet das zusammen?", ar: "ده بكام مع بعض؟", hintAr: "«zusammen» = تسوزامن." },
          { de: "Haben Sie frisches Brot?", ar: "عندك عيش طازة؟", hintAr: "«frisches» = فريشِس." },
          { de: "Das ist mir zu teuer.", ar: "ده غالي عليّا.", hintAr: "«teuer» = تويَر، الـ eu = أوي." },
          { de: "Ich trinke gern Tee mit Milch.", ar: "بحب أشرب شاي بلبن.", hintAr: "«Milch» = ميلش، الـ ch خفيفة." }
        ]
      },
      umgangssprache: {
        introAr: "في المطعم والكافيه والسوبر ماركت.",
        items: [
          { std: "Das schmeckt sehr gut.", coll: "Das ist echt lecker!", ar: "ده لذيذ جدًا", noteAr: "«lecker» هي الكلمة اليومية للأكل الحلو." },
          { std: "Ich habe großen Hunger.", coll: "Ich habe einen Riesenhunger.", ar: "أنا جعان جدًا", noteAr: "«Riesen-» بادئة بتزود المعنى: ضخم." },
          { std: "Ich bin satt.", coll: "Ich bin pappsatt.", ar: "أنا شبعان خالص", noteAr: "«pappsatt» مبالغة عامية للشبع." },
          { std: "Die Rechnung, bitte.", coll: "Zahlen, bitte!", ar: "الحساب لو سمحت", noteAr: "في المطاعم بيقولوا «Zahlen, bitte» أو «Wir möchten zahlen»." },
          { std: "Einen Kaffee zum Mitnehmen.", coll: "Einen Kaffee to go.", ar: "قهوة تيك أواي", noteAr: "«to go» إنجليزي مستخدم في كل الكافيهات." },
          { std: "Das ist günstig.", coll: "Das ist ein Schnäppchen!", ar: "ده سعر لقطة", noteAr: "«Schnäppchen» = صفقة رخيصة." }
        ]
      }
    },
    /* ================= 4 ================= */
    {
      id: "a1-m4", n: "04", de: "Wohnen & Zuhause", ar: "السكن والبيت",
      goal: "تدوّر على شقة، توصف بيتك وأوضتك، وتتكلم عن الأثاث.",
      hoeren: {
        title: "Die Wohnung", titleAr: "الشقة",
        introAr: "مكالمة تليفون عن شقة للإيجار. ركّز على الأرقام: الغرف، المساحة، الإيجار.",
        lines: [
          { who: "Ahmed", de: "Hallo, ich rufe wegen der Wohnung an. Ist sie noch frei?", ar: "أهلًا، أنا بتصل بخصوص الشقة. لسه فاضية؟" },
          { who: "Frau Lang", de: "Ja, die Wohnung ist noch frei. Sie hat zwei Zimmer, eine Küche und ein Bad.", ar: "أيوه، الشقة لسه فاضية. فيها أوضتين ومطبخ وحمام." },
          { who: "Ahmed", de: "Wie groß ist sie?", ar: "مساحتها قد إيه؟" },
          { who: "Frau Lang", de: "Sie ist fünfundfünfzig Quadratmeter groß. Die Miete kostet sechshundert Euro.", ar: "٥٥ متر. الإيجار ٦٠٠ يورو." },
          { who: "Ahmed", de: "Ist die Wohnung möbliert?", ar: "الشقة مفروشة؟" },
          { who: "Frau Lang", de: "Nein, sie ist nicht möbliert. Aber die Küche ist neu.", ar: "لأ، مش مفروشة. بس المطبخ جديد." },
          { who: "Ahmed", de: "Und wie weit ist es bis zur U-Bahn?", ar: "وبعيدة قد إيه عن المترو؟" },
          { who: "Frau Lang", de: "Nur fünf Minuten zu Fuß.", ar: "٥ دقايق مشي بس." },
          { who: "Ahmed", de: "Gut. Kann ich die Wohnung am Freitag sehen?", ar: "تمام. أقدر أشوف الشقة يوم الجمعة؟" },
          { who: "Frau Lang", de: "Ja, gern. Um vier Uhr. Bringen Sie bitte Ihre Papiere mit.", ar: "أيوه بكل سرور. الساعة ٤. هات أوراقك معاك لو سمحت." }
        ],
        questions: [
          { q: "Wie viele Zimmer hat die Wohnung?", qAr: "الشقة فيها كام أوضة؟", options: ["Zwei", "Drei", "Vier"], answer: 0, why: "«Sie hat zwei Zimmer, eine Küche und ein Bad»." },
          { q: "Wie groß ist die Wohnung?", qAr: "مساحتها قد إيه؟", options: ["55 Quadratmeter", "65 Quadratmeter", "35 Quadratmeter"], answer: 0, why: "«fünfundfünfzig Quadratmeter» = ٥٥ متر مربع." },
          { q: "Wie hoch ist die Miete?", qAr: "الإيجار بكام؟", options: ["600 Euro", "160 Euro", "6000 Euro"], answer: 0, why: "«Die Miete kostet sechshundert Euro»." },
          { q: "Ist die Wohnung möbliert?", qAr: "الشقة مفروشة؟", options: ["Nein, sie ist nicht möbliert.", "Ja, sie ist möbliert.", "Nur die Küche ist möbliert."], answer: 0, why: "«Nein, sie ist nicht möbliert. Aber die Küche ist neu.»" },
          { q: "Wann kann Ahmed die Wohnung sehen?", qAr: "هيشوف الشقة إمتى؟", options: ["Am Freitag um vier", "Am Montag um fünf", "Am Freitag um zehn"], answer: 0, why: "«am Freitag … Um vier Uhr»." }
        ]
      },
      lesen: {
        title: "Meine Wohnung", titleAr: "شقتي",
        introAr: "وصف شقة صغيرة. لاحظ حروف الجر المكانية: in, auf, an.",
        text: [
          "Ich wohne in einer kleinen Wohnung im dritten Stock. Die Wohnung hat ein Schlafzimmer, ein Wohnzimmer, eine Küche und ein Bad. Mein Lieblingsplatz ist das Fenster im Wohnzimmer, denn von dort sehe ich die Bäume und die Straße.",
          "Im Wohnzimmer stehen ein Sofa, ein Tisch und ein Regal mit vielen Büchern. In der Küche gibt es keinen Geschirrspüler, deshalb spüle ich das Geschirr mit der Hand. Das ist nicht schlimm. Am Abend sitze ich auf dem Balkon und trinke Tee."
        ],
        glossary: [
          { de: "der Stock", ar: "الدور" }, { de: "das Wohnzimmer", ar: "الصالة" }, { de: "das Regal", ar: "الرف / المكتبة" },
          { de: "der Geschirrspüler", ar: "غسالة الأطباق" }, { de: "spülen", ar: "يغسل المواعين" }, { de: "der Balkon", ar: "البلكونة" }
        ],
        questions: [
          { q: "In welchem Stock wohnt er?", qAr: "ساكن في الدور الكام؟", options: ["Im dritten Stock", "Im ersten Stock", "Im Erdgeschoss"], answer: 0, why: "«im dritten Stock» = الدور التالت." },
          { q: "Was ist sein Lieblingsplatz?", qAr: "مكانه المفضل إيه؟", options: ["Das Fenster im Wohnzimmer", "Der Balkon", "Die Küche"], answer: 0, why: "«Mein Lieblingsplatz ist das Fenster im Wohnzimmer»." },
          { q: "Was steht im Wohnzimmer?", qAr: "في الصالة إيه؟", options: ["Ein Sofa, ein Tisch und ein Regal", "Ein Bett und ein Schrank", "Nur ein Tisch"], answer: 0, why: "«Im Wohnzimmer stehen ein Sofa, ein Tisch und ein Regal»." },
          { q: "Warum spült er mit der Hand?", qAr: "بيغسل المواعين بإيده ليه؟", options: ["Weil es keinen Geschirrspüler gibt", "Weil er kein Geld hat", "Weil die Küche neu ist"], answer: 0, why: "«gibt es keinen Geschirrspüler, deshalb spüle ich … mit der Hand»." },
          { q: "Was macht er am Abend?", qAr: "بيعمل إيه بالليل؟", options: ["Er sitzt auf dem Balkon und trinkt Tee.", "Er kocht in der Küche.", "Er geht früh ins Bett."], answer: 0, why: "«Am Abend sitze ich auf dem Balkon und trinke Tee»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٥ إلى ٧ جمل توصف فيها سكنك: شقة ولا بيت، الدور، الأوض، الأثاث، ومكانك المفضل.",
        minWords: 40,
        checklist: [
          { labelAr: "نوع السكن (Wohnung / Haus)", match: ["wohnung", "haus"] },
          { labelAr: "الدور أو المكان (Stock / Zentrum / in …)", match: ["stock", "zentrum", "wohne in", "wohnen in"] },
          { labelAr: "عدد الأوض (Zimmer)", match: ["zimmer"] },
          { labelAr: "أثاث (Tisch / Sofa / Bett / Schrank)", match: ["tisch", "sofa", "bett", "schrank", "regal", "stuhl"] },
          { labelAr: "مكان مفضل (mein Lieblingsplatz / ich sitze …)", match: ["lieblingsplatz", "ich sitze", "am liebsten"] }
        ],
        model: {
          de: "Ich wohne in einer Wohnung im zweiten Stock. Die Wohnung hat drei Zimmer, eine Küche und ein Bad. Im Wohnzimmer stehen ein Sofa und ein kleiner Tisch. Mein Schlafzimmer ist nicht groß, aber es ist sehr ruhig. Mein Lieblingsplatz ist der Balkon. Am Abend sitze ich dort und lese ein Buch.",
          ar: "ساكن في شقة في الدور التاني. الشقة فيها ٣ أوض ومطبخ وحمام. في الصالة كنبة وترابيزة صغيرة. أوضتي مش كبيرة بس هادية جدًا. مكاني المفضل البلكونة. بالليل بقعد هناك وأقرا كتاب."
        },
        tipsAr: [
          "المكان الثابت بـ Dativ: in der Küche, im Wohnzimmer (in + dem = im), auf dem Balkon.",
          "الحركة بـ Akkusativ: ich gehe in die Küche.",
          "لو الأثاث أكتر من حاجة، الفعل بيبقى جمع: Im Wohnzimmer stehen ein Sofa und ein Tisch."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ ü في «fünf» والـ ch في «Küche» و«Tisch».",
        items: [
          { de: "Die Wohnung hat zwei Zimmer und eine Küche.", ar: "الشقة فيها أوضتين ومطبخ.", hintAr: "«Zimmer» = تسيمَر، الـ Z = تس." },
          { de: "Die Miete kostet sechshundert Euro.", ar: "الإيجار ٦٠٠ يورو.", hintAr: "«sechshundert» = زكس هوندَرت." },
          { de: "Ich wohne im dritten Stock.", ar: "ساكن في الدور التالت.", hintAr: "«im» = إن + ديم، بتتقال «إم»." },
          { de: "Mein Lieblingsplatz ist der Balkon.", ar: "مكاني المفضل البلكونة.", hintAr: "«Lieblingsplatz» كلمة طويلة: ليب لينجز بلاتس." },
          { de: "In der Küche gibt es keinen Geschirrspüler.", ar: "المطبخ مفيهوش غسالة أطباق.", hintAr: "«gibt es» = جيبت إس، تعبير أساسي للموجود." }
        ]
      },
      umgangssprache: {
        introAr: "كلام السكن مع أصحابك والسماسرة.",
        items: [
          { std: "Die Wohnung ist sehr schön.", coll: "Die Wohnung ist echt schick.", ar: "الشقة تحفة", noteAr: "«schick» = شيك / أنيق، عامية شائعة." },
          { std: "Ich wohne zur Miete.", coll: "Ich bin Mieter.", ar: "أنا مستأجر", noteAr: "«Mieter» = المستأجر، و«Vermieter» = المالك." },
          { std: "Es ist sehr weit.", coll: "Das ist voll weit.", ar: "ده بعيد خالص", noteAr: "«voll» عامية بمعنى «خالص / جدًا»." },
          { std: "Wir suchen eine WG.", coll: "Wir suchen eine WG.", ar: "بندور على شقة بالمشاركة", noteAr: "«WG» = Wohngemeinschaft، سكن مشترك — كلمة أساسية في ألمانيا." },
          { std: "Die Nebenkosten sind inklusive.", coll: "Die Nebenkosten sind inklusive.", ar: "المصاريف الإضافية داخلة في الإيجار", noteAr: "«Warmmiete» = إيجار شامل، «Kaltmiete» = إيجار أساسي." },
          { std: "Ich möchte den Vertrag sehen.", coll: "Zeig mir mal den Vertrag.", ar: "وريني العقد", noteAr: "«mal» بتلطّف الطلب." }
        ]
      }
    }
,
    /* ================= 5 ================= */
    {
      id: "a1-m5", n: "05", de: "Arbeit & Tagesablauf", ar: "الشغل ويومك",
      goal: "تحكي يومك بالساعة، وتتكلم عن شغلك ومواعيدك.",
      hoeren: {
        title: "Ein ganz normaler Tag", titleAr: "يوم عادي",
        introAr: "زميلين بيتكلموا عن يومهم. خد بالك من الساعة بالألماني — دي أكتر حاجة بتلخبط المصريين.",
        lines: [
          { who: "Nadia", de: "Wann stehst du morgens auf?", ar: "بتصحى الصبح إمتى؟" },
          { who: "Tom", de: "Um halb sieben. Dann dusche ich und frühstücke.", ar: "٦ ونص. بعدها بستحمى وبفطر." },
          { who: "Nadia", de: "Und wie kommst du zur Arbeit?", ar: "وبتوصل الشغل إزاي؟" },
          { who: "Tom", de: "Ich fahre mit dem Fahrrad. Das dauert zwanzig Minuten.", ar: "بروح بالعجلة. بياخد ٢٠ دقيقة." },
          { who: "Nadia", de: "Wann fängt deine Arbeit an?", ar: "شغلك بيبدأ إمتى؟" },
          { who: "Tom", de: "Um acht Uhr. Ich arbeite bis vier.", ar: "الساعة ٨. بشتغل لحد ٤." },
          { who: "Nadia", de: "Machst du eine Pause?", ar: "بتاخد بريك؟" },
          { who: "Tom", de: "Ja, eine halbe Stunde um zwölf. Danach esse ich in der Kantine.", ar: "أيوه، نص ساعة الساعة ١٢. بعدها بأكل في الكانتين." },
          { who: "Nadia", de: "Und was machst du am Abend?", ar: "وبتعمل إيه بالليل؟" },
          { who: "Tom", de: "Ich gehe einkaufen, koche und sehe ein bisschen fern. Um elf gehe ich ins Bett.", ar: "بروح أشتري، وأطبخ، وأتفرج على التلفزيون شوية. الساعة ١١ بنام." }
        ],
        questions: [
          { q: "Wann steht Tom auf?", qAr: "توم بيصحى إمتى؟", options: ["Um halb sieben", "Um sieben Uhr", "Um halb sechs"], answer: 0, why: "«halb sieben» = ٦:٣٠. في الألماني «halb» معناها «نص لـ»، يعني نص ساعة قبل الساعة اللي بعدها." },
          { q: "Wie fährt er zur Arbeit?", qAr: "بيروح الشغل إزاي؟", options: ["Mit dem Fahrrad", "Mit dem Bus", "Zu Fuß"], answer: 0, why: "«Ich fahre mit dem Fahrrad»." },
          { q: "Wann beginnt die Arbeit?", qAr: "الشغل بيبدأ إمتى؟", options: ["Um acht Uhr", "Um halb sieben", "Um vier Uhr"], answer: 0, why: "«Wann fängt deine Arbeit an? — Um acht Uhr»." },
          { q: "Wie lange ist die Pause?", qAr: "البريك مدته قد إيه؟", options: ["Eine halbe Stunde", "Eine Stunde", "Zwanzig Minuten"], answer: 0, why: "«eine halbe Stunde um zwölf» = نص ساعة." },
          { q: "Was macht er am Abend?", qAr: "بيعمل إيه بالليل؟", options: ["Er kauft ein, kocht und sieht fern.", "Er geht ins Kino.", "Er arbeitet bis elf."], answer: 0, why: "«Ich gehe einkaufen, koche und sehe ein bisschen fern»." }
        ]
      },
      lesen: {
        title: "Ein Tag im Krankenhaus", titleAr: "يوم في المستشفى",
        introAr: "نص عن يوم ممرضة في كولونيا. الأفعال المنفصلة (aufstehen, einkaufen) بتبان هنا كتير.",
        text: [
          "Aisha arbeitet in einem Krankenhaus in Köln. Sie steht jeden Tag um fünf Uhr auf, denn ihre Schicht beginnt um sechs. Sie frühstückt schnell: ein Brot mit Käse und einen Kaffee. Mit dem Bus braucht sie fünfundzwanzig Minuten zur Arbeit.",
          "In der Klinik arbeitet sie acht Stunden. Um zwölf Uhr macht sie eine Pause und isst mit ihren Kollegen. Nach der Arbeit geht sie oft noch einkaufen. Zu Hause kocht sie nicht jeden Tag; manchmal isst sie in einem kleinen Restaurant in der Nähe. Am Wochenende hat sie frei. Dann schläft sie lange und besucht ihre Schwester."
        ],
        glossary: [
          { de: "das Krankenhaus", ar: "المستشفى" }, { de: "die Schicht", ar: "الوردية" }, { de: "die Pause", ar: "البريك" },
          { de: "die Kollegen", ar: "الزمايل" }, { de: "in der Nähe", ar: "قريب" }, { de: "frei haben", ar: "يبقى عنده أجازة" }
        ],
        questions: [
          { q: "Wo arbeitet Aisha?", qAr: "عايشة بتشتغل فين؟", options: ["In einem Krankenhaus", "In einer Schule", "In einem Restaurant"], answer: 0, why: "«Aisha arbeitet in einem Krankenhaus in Köln»." },
          { q: "Wann steht sie auf?", qAr: "بتصحى إمتى؟", options: ["Um fünf Uhr", "Um sechs Uhr", "Um zwölf Uhr"], answer: 0, why: "«Sie steht jeden Tag um fünf Uhr auf»." },
          { q: "Wie lange arbeitet sie?", qAr: "بتشتغل كام ساعة؟", options: ["Acht Stunden", "Sechs Stunden", "Zwölf Stunden"], answer: 0, why: "«In der Klinik arbeitet sie acht Stunden»." },
          { q: "Was macht sie am Wochenende?", qAr: "بتعمل إيه في الويك إند؟", options: ["Sie schläft lange und besucht ihre Schwester.", "Sie arbeitet auch am Wochenende.", "Sie fährt ans Meer."], answer: 0, why: "«Am Wochenende hat sie frei. Dann schläft sie lange und besucht ihre Schwester»." },
          { q: "Wie fährt sie zur Arbeit?", qAr: "بتروح الشغل إزاي؟", options: ["Mit dem Bus", "Mit dem Fahrrad", "Mit dem Auto"], answer: 0, why: "«Mit dem Bus braucht sie fünfundzwanzig Minuten»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٥ إلى ٧ جمل عن يومك: بتصحى إمتى، بتفطر إيه، بتروح إزاي، بتشتغل/بتدرس من إمتى لإمتى، وبتعمل إيه بالليل.",
        minWords: 40,
        checklist: [
          { labelAr: "وقت بالساعة (um … Uhr)", match: ["uhr"] },
          { labelAr: "الصحيان (stehe … auf / wache … auf)", match: ["stehe", "steh ", "auf", "wache"] },
          { labelAr: "الفطار (frühstücke / esse)", match: ["frühstücke", "fruehstuecke", "esse"] },
          { labelAr: "المواصلات (fahre mit / gehe zu Fuß)", match: ["fahre", "mit dem", "zu fuß", "zu fuss"] },
          { labelAr: "بالليل (am Abend / danach)", match: ["am abend", "danach", "abends"] }
        ],
        model: {
          de: "Ich stehe jeden Tag um sieben Uhr auf. Zuerst dusche ich, dann frühstücke ich Brot mit Käse und trinke einen Tee. Um acht Uhr fahre ich mit dem Bus zur Universität. Ich studiere bis vier Uhr. Am Abend koche ich mit meinem Mitbewohner und wir sehen ein bisschen fern. Um halb zwölf gehe ich ins Bett.",
          ar: "بصحى كل يوم الساعة ٧. الأول بستحمى، بعدها بفطر عيش بجبنة وأشرب شاي. الساعة ٨ بروح الجامعة بالأتوبيس. بدرس لحد ٤. بالليل بطبخ مع اللي ساكن معايا ونتفرج على التلفزيون شوية. الساعة ١١:٣٠ بنام."
        },
        tipsAr: [
          "الأفعال المنفصلة: aufstehen → ich stehe … auf. المقطع (auf) بيروح آخر الجملة.",
          "الساعة: um acht Uhr، um halb acht (٧:٣٠)، um Viertel nach acht (٨:١٥)، um Viertel vor acht (٧:٤٥).",
          "«zuerst … dann … danach» ترتيب زمني بيخلي الحكي سهل."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ r في «Uhr» والـ ch في «nach».",
        items: [
          { de: "Ich stehe um sieben Uhr auf.", ar: "بصحى الساعة ٧.", hintAr: "«auf» في الآخر هي جزء الفعل، لازم تنطقها." },
          { de: "Ich fahre mit dem Bus zur Arbeit.", ar: "بروح الشغل بالأتوبيس.", hintAr: "«zur» = تسور، اختصار zu der." },
          { de: "Wann fängt die Arbeit an?", ar: "الشغل بيبدأ إمتى؟", hintAr: "«fängt … an» فعل منفصل: فِنجت … آن." },
          { de: "Am Abend sehe ich fern.", ar: "بالليل بتفرج على التلفزيون.", hintAr: "«fernsehen» → sehe … fern." },
          { de: "Um halb zwölf gehe ich ins Bett.", ar: "الساعة ١١:٣٠ بنام.", hintAr: "«halb zwölf» = ١١:٣٠، مش ١٢:٣٠." }
        ]
      },
      umgangssprache: {
        introAr: "كلام الشغل والزحمة اليومية.",
        items: [
          { std: "Ich bin sehr müde.", coll: "Ich bin total kaputt.", ar: "أنا مهدود خالص", noteAr: "«kaputt» بتتقال عن الإنسان بمعنى مهدود، وعن الحاجة بمعنى باظت." },
          { std: "Ich habe viel Arbeit.", coll: "Ich hab mega viel zu tun.", ar: "عندي شغل كتير جدًا", noteAr: "«mega» = جدًا، عامية شبابية." },
          { std: "Ich gehe jetzt zur Arbeit.", coll: "Ich muss los.", ar: "لازم أمشي", noteAr: "«los sein / losmüssen» = لازم يتحرك دلوقتي." },
          { std: "Ich habe keine Lust.", coll: "Kein Bock.", ar: "مش نافس / مش حابب", noteAr: "«Bock haben» عامية جدًا بين الشباب، متقولهاش في مقابلة شغل." },
          { std: "Ich mache eine kurze Pause.", coll: "Ich mach mal kurz Pause.", ar: "هاخد بريك صغير", noteAr: "«mal» بتلطّف الجملة." },
          { std: "Gute Nacht!", coll: "Schlaf gut!", ar: "تصبح على خير", noteAr: "«Schlaf gut» أدفأ وأكثر استخدامًا بين الأصحاب." }
        ]
      }
    },
    /* ================= 6 ================= */
    {
      id: "a1-m6", n: "06", de: "Freizeit & Reisen", ar: "الوقت الفاضي والسفر",
      goal: "تخطط خروجة أو سفر، تسأل عن المواعيد، وتحكي عن أجازة فاتت.",
      hoeren: {
        title: "Was machst du am Wochenende?", titleAr: "بتعمل إيه في الويك إند؟",
        introAr: "صاحبين بيخططوا للويك إند. خد بالك من «mitkommen» و«losfahren».",
        lines: [
          { who: "Sami", de: "Was machst du am Wochenende?", ar: "بتعمل إيه في الويك إند؟" },
          { who: "Julia", de: "Am Samstag spiele ich Fußball mit meinen Freunden.", ar: "يوم السبت بلعب كورة مع أصحابي." },
          { who: "Sami", de: "Und am Sonntag?", ar: "ويوم الحد؟" },
          { who: "Julia", de: "Am Sonntag fahren wir an den See. Kommst du mit?", ar: "يوم الحد بنروح البحيرة. تيجي معانا؟" },
          { who: "Sami", de: "Gern! Wann fahren wir los?", ar: "بكل سرور! بنتحرك إمتى؟" },
          { who: "Julia", de: "Um neun Uhr morgens. Wir nehmen den Zug.", ar: "الساعة ٩ الصبح. هناخد القطر." },
          { who: "Sami", de: "Was soll ich mitbringen?", ar: "أجيب معايا إيه؟" },
          { who: "Julia", de: "Bring etwas zu trinken mit und eine Decke.", ar: "هات حاجة تشربها وبطانية." },
          { who: "Sami", de: "Wie lange bleiben wir dort?", ar: "هنقعد هناك قد إيه؟" },
          { who: "Julia", de: "Bis sechs Uhr abends. Danach essen wir zusammen in einem Restaurant.", ar: "لحد ٦ بالليل. بعدها بناكل مع بعض في مطعم." },
          { who: "Sami", de: "Super, ich freue mich!", ar: "جامد، أنا مستمتع جدًا!" }
        ],
        questions: [
          { q: "Was macht Julia am Samstag?", qAr: "جوليا بتعمل إيه يوم السبت؟", options: ["Sie spielt Fußball.", "Sie fährt an den See.", "Sie arbeitet."], answer: 0, why: "«Am Samstag spiele ich Fußball mit meinen Freunden»." },
          { q: "Wohin fahren sie am Sonntag?", qAr: "بيروحوا فين يوم الحد؟", options: ["An den See", "In die Berge", "Ins Kino"], answer: 0, why: "«Am Sonntag fahren wir an den See»." },
          { q: "Wann fahren sie los?", qAr: "بيتحركوا إمتى؟", options: ["Um neun Uhr morgens", "Um sechs Uhr abends", "Um zwölf Uhr"], answer: 0, why: "«Um neun Uhr morgens»." },
          { q: "Was soll Sami mitbringen?", qAr: "سامي هيجيب إيه؟", options: ["Etwas zu trinken und eine Decke", "Brot und Käse", "Einen Ball"], answer: 0, why: "«Bring etwas zu trinken mit und eine Decke»." },
          { q: "Was machen sie danach?", qAr: "بيعملوا إيه بعد كده؟", options: ["Sie essen zusammen in einem Restaurant.", "Sie fahren nach Hause.", "Sie gehen schwimmen."], answer: 0, why: "«Danach essen wir zusammen in einem Restaurant»." }
        ]
      },
      lesen: {
        title: "Urlaub in den Bergen", titleAr: "أجازة في الجبل",
        introAr: "حكي عن أجازة فاتت. هنا بيظهر الـ Perfekt (haben/sein + Partizip) — لاحظ الفرق.",
        text: [
          "Letztes Jahr war ich mit meiner Familie in den Bergen. Wir haben in einer kleinen Pension gewohnt. Das Wetter war nicht immer gut: am ersten Tag hat es geregnet. Aber wir sind trotzdem gewandert. Der Weg war lang und steil, und meine Schwester war sehr müde.",
          "Am Abend haben wir in der Pension gegessen. Die Besitzerin hat uns einen Kuchen gebacken. Am letzten Tag war die Sonne endlich da, und wir haben viele Fotos gemacht. Nächstes Jahr möchten wir ans Meer fahren."
        ],
        glossary: [
          { de: "die Berge", ar: "الجبال" }, { de: "die Pension", ar: "بيت ضيافة صغير" }, { de: "regnen", ar: "تمطر" },
          { de: "wandern", ar: "يمشي في الجبل" }, { de: "steil", ar: "طلع/منحدر" }, { de: "endlich", ar: "أخيرًا" }
        ],
        questions: [
          { q: "Wo war die Familie?", qAr: "العيلة كانت فين؟", options: ["In den Bergen", "Am Meer", "In einer großen Stadt"], answer: 0, why: "«war ich mit meiner Familie in den Bergen»." },
          { q: "Wo haben sie gewohnt?", qAr: "سكنوا فين؟", options: ["In einer kleinen Pension", "In einem Hotel", "Bei Freunden"], answer: 0, why: "«Wir haben in einer kleinen Pension gewohnt»." },
          { q: "Wie war das Wetter am ersten Tag?", qAr: "الجو كان إزاي أول يوم؟", options: ["Es hat geregnet.", "Es war sonnig.", "Es hat geschneit."], answer: 0, why: "«am ersten Tag hat es geregnet» = أول يوم شتّت." },
          { q: "Was hat die Besitzerin gemacht?", qAr: "صاحبة البيت عملت إيه؟", options: ["Sie hat einen Kuchen gebacken.", "Sie hat Fotos gemacht.", "Sie ist mitgewandert."], answer: 0, why: "«Die Besitzerin hat uns einen Kuchen gebacken»." },
          { q: "Wohin möchten sie nächstes Jahr fahren?", qAr: "عايزين يروحوا فين السنة الجاية؟", options: ["Ans Meer", "In die Berge", "Nach Berlin"], answer: 0, why: "«Nächstes Jahr möchten wir ans Meer fahren»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ٥ إلى ٧ جمل عن أجازة فاتت أو عن خطة ويك إند: فين، مع مين، عملت إيه، الجو كان إزاي، ورأيك.",
        minWords: 40,
        checklist: [
          { labelAr: "ماضي (war / habe … gemacht / sind … gefahren)", match: ["war", "habe", "haben", "sind", "bin"] },
          { labelAr: "مكان (in / an den / nach)", match: [" in ", "an den", "ans ", "nach "] },
          { labelAr: "مع مين (mit meiner / mit meinen / allein)", match: ["mit meiner", "mit meinen", "mit meinem", "allein"] },
          { labelAr: "نشاط (gemacht / besichtigt / geschwommen)", match: ["gemacht", "besichtigt", "geschwommen", "gewandert", "gesehen", "gegessen"] },
          { labelAr: "رأي (schön / toll / gut)", match: ["schön", "schoen", "toll", "gut", "super"] }
        ],
        model: {
          de: "Letzten Sommer war ich mit zwei Freunden in Wien. Wir sind mit dem Zug gefahren, die Fahrt hat vier Stunden gedauert. Am ersten Tag haben wir die Stadt besichtigt und viel fotografiert. Das Wetter war warm und sonnig. Am Abend haben wir in einem kleinen Restaurant gegessen. Die Reise war nicht teuer und sehr schön.",
          ar: "الصيف اللي فات كنت مع صاحبين في فيينا. رحنا بالقطر، والرحلة خدت ٤ ساعات. أول يوم لفّينا البلد وصورنا كتير. الجو كان دافي وشمس. بالليل أكلنا في مطعم صغير. الرحلة كانت مش غالية وكانت جميلة جدًا."
        },
        tipsAr: [
          "الـ Perfekt: haben + Partizip II للأغلبية (ich habe gemacht)، وsein + Partizip مع الحركة والتغير (ich bin gefahren).",
          "«an den See» حركة (Akkusativ)، «am See» مكان ثابت (Dativ).",
          "«letzten Sommer / letztes Jahr» — الوقت في الأول، وبعده الفعل فورًا."
        ]
      },
      nachsprechen: {
        introAr: "كرّر ٣ مرات. ركّز على الـ eu في «Freunde» والـ ä في «spät».",
        items: [
          { de: "Am Wochenende spiele ich Fußball.", ar: "في الويك إند بلعب كورة.", hintAr: "«Wochenende» = ڤوخِن إندِه." },
          { de: "Wir fahren an den See.", ar: "بنروح البحيرة.", hintAr: "«See» = زيه، لو مذكر (der See) = بحيرة، لو مؤنث (die See) = بحر." },
          { de: "Wann fahren wir los?", ar: "بنتحرك إمتى؟", hintAr: "«los» = لوس، جزء من الفعل losfahren." },
          { de: "Ich freue mich sehr.", ar: "أنا مبسوط جدًا.", hintAr: "«freue» = فرويَه، الـ eu = أوي." },
          { de: "Letztes Jahr war ich in den Bergen.", ar: "السنة اللي فاتت كنت في الجبل.", hintAr: "«Bergen» = بيرجِن، الـ g = ج مصرية." }
        ]
      },
      umgangssprache: {
        introAr: "كلام الخروجات والأجازات مع أصحابك.",
        items: [
          { std: "Das ist sehr schön.", coll: "Das ist der Hammer!", ar: "ده تحفة!", noteAr: "«der Hammer» مبالغة عامية جدًا شائعة." },
          { std: "Lass uns gehen.", coll: "Komm, wir hauen ab.", ar: "يلا نمشي", noteAr: "«abhauen» = يمشي بسرعة، عامية." },
          { std: "Wie war es?", coll: "Und, wie war's?", ar: "إزاي كان؟", noteAr: "التصقير wie war's = wie war es." },
          { std: "Es war lustig.", coll: "Es war echt witzig.", ar: "كان مضحك جدًا", noteAr: "«witzig» = مضحك، مش «wütend» (غضبان)." },
          { std: "Ich bin einverstanden.", coll: "Klar, gerne!", ar: "أكيد، بكل سرور", noteAr: "«Klar» = طبعًا، رد يومي سريع." },
          { std: "Ich habe keine Zeit.", coll: "Ich schaff das nicht.", ar: "مش هلحق", noteAr: "«schaffen» = يخلّص/يلحق، فعل يومي مهم." }
        ]
      }
    }
  ],
  exam: {
    title: "Prüfung A1 — امتحان المستوى الأول",
    introAr: "٢٤ سؤال على كل اللي اتعلمته في الستة موديولات: قواعد، كلمات، وترتيب جملة. النتيجة بتطلع فورًا مع مراجعة كل سؤال.",
    minutes: 25,
    passMark: 60,
    questions: [
      { type: "mcq", de: "___ heißt du?", ar: "اسمك إيه؟", options: ["Wie", "Wo", "Was", "Wer"], answer: 0, why: "السؤال عن الاسم بـ wie: Wie heißt du?" },
      { type: "mcq", de: "Ich ___ aus Ägypten.", ar: "أنا من مصر.", options: ["komme", "kommt", "kommen", "kommst"], answer: 0, why: "مع ich الفعل بيبقى komme (شيل -en وحط -e)." },
      { type: "fill", de: "Er ___ Lehrer. (sein)", ar: "هو مدرس.", accept: ["ist"], why: "sein مع er = ist." },
      { type: "mcq", de: "___ Wohnung ist klein.", ar: "الشقة صغيرة.", options: ["Die", "Der", "Das", "Den"], answer: 0, why: "Wohnung مؤنث → die، وفي حالة الفاعل تفضل die." },
      { type: "mcq", de: "Ich trinke ___ Kaffee.", ar: "بشرب قهوة.", options: ["einen", "ein", "eine", "einem"], answer: 0, why: "Kaffee مذكر + مفعول به (Akkusativ) → einen." },
      { type: "fill", de: "Wir ___ in Berlin. (wohnen)", ar: "إحنا ساكنين في برلين.", accept: ["wohnen"], why: "مع wir الفعل بيبقى نفس المصدر: wohnen." },
      { type: "mcq", de: "Heute ___ ich zu Hause.", ar: "النهاردة هقعد في البيت.", options: ["bleibe", "ich bleibe", "bleiben", "bleibst"], answer: 0, why: "بدأنا بالزمن (Heute) فالفعل تاني: Heute bleibe ich …" },
      { type: "mcq", de: "Ich habe ___ Zeit.", ar: "معنديش وقت.", options: ["keine", "kein", "keinen", "nicht"], answer: 0, why: "Zeit مؤنث → keine. النفي مع الأسماء بـ kein مش nicht." },
      { type: "mcq", de: "Das ist ___ Apfel.", ar: "ده تفاحة.", options: ["ein", "eine", "einen", "einem"], answer: 0, why: "Apfel مذكر، وهنا خبر (Nominativ) → ein." },
      { type: "fill", de: "Am Montag ___ ich zum Arzt. (gehen)", ar: "يوم الاتنين بروح للدكتور.", accept: ["gehe"], why: "gehen مع ich = gehe." },
      { type: "mcq", de: "Wie viel ___ das?", ar: "ده بكام؟", options: ["kostet", "kosten", "kostest", "kostete"], answer: 0, why: "das (مفرد) → kostet." },
      { type: "mcq", de: "Ich fahre ___ Bus zur Arbeit.", ar: "بروح الشغل بالأتوبيس.", options: ["mit dem", "mit der", "mit den", "mit das"], answer: 0, why: "Bus مذكر، وmit بتاخد Dativ → mit dem Bus." },
      { type: "mcq", de: "Sie wohnt ___ Hamburg.", ar: "هي ساكنة في هامبورج.", options: ["in", "im", "am", "an"], answer: 0, why: "المدن بتاخد in من غير أداة: in Hamburg." },
      { type: "fill", de: "Ich ___ zwanzig Jahre alt. (sein)", ar: "عندي ٢٠ سنة.", accept: ["bin"], why: "sein مع ich = bin." },
      { type: "mcq", de: "Meine Schwester ___ Medizin.", ar: "أختي بتدرس طب.", options: ["studiert", "studieren", "studierst", "studiere"], answer: 0, why: "مع sie (هي) الفعل بياخد -t: studiert." },
      { type: "mcq", de: "___ du gern Musik?", ar: "بتحب تسمع موسيقى؟", options: ["Hörst", "Hört", "Hören", "Höre"], answer: 0, why: "مع du الفعل بياخد -st: hörst." },
      { type: "fill", de: "Guten Tag, wie ___ Sie? (heißen)", ar: "نهارك سعيد، حضرتك اسمك إيه؟", accept: ["heißen"], why: "مع Sie الرسمية الفعل بيرجع للمصدر: heißen." },
      { type: "mcq", de: "Das Buch liegt ___ Tisch.", ar: "الكتاب على الترابيزة.", options: ["auf dem", "auf den", "auf der", "auf die"], answer: 0, why: "مكان ثابت (فين؟) → Dativ: Tisch مذكر → auf dem Tisch." },
      { type: "mcq", de: "Ich ___ gestern Fußball gespielt.", ar: "أنا لعبت كورة امبارح.", options: ["habe", "bin", "hat", "haben"], answer: 0, why: "الـ Perfekt مع spielen بـ haben، ومع ich → habe." },
      { type: "fill", de: "Sie ___ heute keine Zeit. (haben)", ar: "هي معندهاش وقت النهاردة.", accept: ["hat"], why: "haben مع sie (هي) = hat." },
      { type: "mcq", de: "Ich stehe ___ sieben Uhr auf.", ar: "بصحى الساعة ٧.", options: ["um", "am", "im", "in"], answer: 0, why: "الساعات بتاخد um: um sieben Uhr." },
      { type: "mcq", de: "Ich bleibe zu Hause, ___ ich krank bin.", ar: "هقعد في البيت عشان أنا عيان.", options: ["weil", "denn", "aber", "oder"], answer: 0, why: "weil بتحط الفعل في آخر الجملة: … weil ich krank bin. مع denn الفعل بييجي عادي: denn ich bin krank." },
      { type: "match", de: "Ordne die Wörter zu.", ar: "وصّل الكلمة الألمانية بمعناها.", pairs: [{ l: "der Kühlschrank", r: "التلاجة" }, { l: "die Küche", r: "المطبخ" }, { l: "das Bett", r: "السرير" }, { l: "der Schrank", r: "الدولاب" }], why: "der = مذكر، die = مؤنث، das = محايد. الكلمة بتيجي مع أداتها، احفظهم مع بعض." },
      { type: "match", de: "Ordne die Fragen und Antworten zu.", ar: "وصّل كل سؤال بالإجابة المناسبة.", pairs: [{ l: "Woher kommst du?", r: "Aus Ägypten." }, { l: "Wie alt bist du?", r: "Zweiundzwanzig." }, { l: "Was machst du?", r: "Ich studiere." }, { l: "Wo wohnst du?", r: "In Kairo." }], why: "woher = منين، wie alt = كام سنة، was = إيه، wo = فين." }
    ]
  }
};
