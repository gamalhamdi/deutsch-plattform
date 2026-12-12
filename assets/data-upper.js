/* B1 / B2 / C1 — محتوى حقيقي لكل مستوى */
window.DATA_B1 = {
  id: "b1", label: "B1", ar: "متوسط", tag: "تتعامل مع الحياة",
  intro: "تعبّر عن رأيك، تفهم نصوص أطول، وتتعامل مع الشغل والإدارة والمواقف المركبة.",
  modules: [
    /* ================= 1 ================= */
    {
      id: "b1-m1", n: "01", de: "Arbeit & Bewerbung", ar: "الشغل والتقديم",
      goal: "تقدم على وظيفة، تحكي عن خبرتك، وتفهم مقابلة شغل ألماني.",
      hoeren: {
        title: "Ein Vorstellungsgespräch", titleAr: "مقابلة عمل",
        introAr: "مقابلة شغل حقيقية. لاحظ الأدب الألماني: المباشرة والصراحة مطلوبة، مش عيب.",
        lines: [
          { who: "Chef", de: "Guten Tag, Frau Youssef. Danke, dass Sie gekommen sind. Erzählen Sie mir bitte kurz etwas über sich.", ar: "نهارك سعيد يا مدام يوسف. شكرًا إنك جيتي. احكيلي باختصار عن نفسك." },
          { who: "Bewerberin", de: "Gern. Ich habe Informatik in Kairo studiert und danach zwei Jahre als Softwareentwicklerin gearbeitet.", ar: "بكل سرور. أنا درست حاسبات في القاهرة وبعدها اشتغلت سنتين كمطوّرة برمجيات." },
          { who: "Chef", de: "Warum möchten Sie zu uns kommen?", ar: "ليه عايزة تيجي عندنا؟" },
          { who: "Bewerberin", de: "Ihre Firma entwickelt mobile Anwendungen, und genau das interessiert mich. Außerdem möchte ich mein Deutsch verbessern.", ar: "شركتكم بتطوّر تطبيقات موبايل، وده بالظبط اللي يهمني. وكمان عايزة أحسّن ألماني." },
          { who: "Chef", de: "Wie gut ist Ihr Deutsch?", ar: "ألماني بتاعك إيه مستواه؟" },
          { who: "Bewerberin", de: "Ich habe die B1-Prüfung bestanden. Im Alltag verstehe ich fast alles, aber am Telefon ist es manchmal schwierig.", ar: "أنا نجحت في امتحان B1. في الحياة اليومية بفهم تقريبًا كل حاجة، بس على التليفون ساعات بيبقى صعب." },
          { who: "Chef", de: "Das ist eine ehrliche Antwort. Wann könnten Sie anfangen?", ar: "دي إجابة صادقة. تقدرى تبدأي إمتى؟" },
          { who: "Bewerberin", de: "Ab dem ersten nächsten Monats.", ar: "من أول الشهر الجاي." },
          { who: "Chef", de: "Und was erwarten Sie finanziell?", ar: "وإيه توقعاتك في المرتب؟" },
          { who: "Bewerberin", de: "Ich orientiere mich an Ihrem Angebot. Wichtig ist mir vor allem eine gute Einarbeitung.", ar: "أنا بمشي على عرضكم. الأهم ليّا هو تدريب بداية كويس." },
          { who: "Chef", de: "Gut. Wir melden uns bis Ende der Woche.", ar: "تمام. هنكلمك قبل آخر الأسبوع." }
        ],
        questions: [
          { q: "Was hat Frau Youssef studiert?", qAr: "درست إيه؟", options: ["Informatik", "Medizin", "Betriebswirtschaft"], answer: 0, why: "«Ich habe Informatik in Kairo studiert»." },
          { q: "Wie lange hat sie als Softwareentwicklerin gearbeitet?", qAr: "اشتغلت قد إيه مطوّرة برمجيات؟", options: ["Zwei Jahre", "Zwei Monate", "Zehn Jahre"], answer: 0, why: "«danach zwei Jahre als Softwareentwicklerin gearbeitet»." },
          { q: "Warum interessiert sie sich für die Firma?", qAr: "ليه مهتمة بالشركة دي؟", options: ["Weil die Firma mobile Anwendungen entwickelt", "Weil die Firma in Kairo ist", "Weil das Gehalt hoch ist"], answer: 0, why: "«Ihre Firma entwickelt mobile Anwendungen, und genau das interessiert mich»." },
          { q: "Was findet sie schwierig?", qAr: "إيه اللي بتلاقيه صعب؟", options: ["Deutsch am Telefon", "Programmieren", "Die Arbeitszeiten"], answer: 0, why: "«am Telefon ist es manchmal schwierig»." },
          { q: "Wann könnte sie anfangen?", qAr: "تقدر تبدأ إمتى؟", options: ["Ab dem ersten nächsten Monats", "Sofort", "In einem Jahr"], answer: 0, why: "«Ab dem ersten nächsten Monats» = من أول الشهر الجاي." }
        ]
      },
      lesen: {
        title: "Bewerben in Deutschland", titleAr: "التقديم على شغل في ألمانيا",
        introAr: "نص فيه نصائح حقيقية عن التقديم. لاحظ الـ Passiv: «wird … geschickt».",
        text: [
          "Wer in Deutschland eine Stelle sucht, sollte sich gut vorbereiten. Eine Bewerbung besteht normalerweise aus einem Anschreiben, einem Lebenslauf und den wichtigsten Zeugnissen. Das Anschreiben wird heute oft per E-Mail geschickt, aber es muss trotzdem sorgfältig formuliert sein.",
          "Viele Firmen erwarten, dass man sich vorher über das Unternehmen informiert. Wer im Anschreiben erklärt, warum genau diese Firma passt, hat deutlich bessere Chancen. Fehler wirken schnell unprofessionell, deshalb sollte man den Text von einer anderen Person lesen lassen.",
          "Im Vorstellungsgespräch wird nicht nur nach Fachwissen gefragt. Auch Teamfähigkeit und Motivation sind wichtig. Wer nervös ist, darf das ruhig sagen — Ehrlichkeit kommt meistens besser an als eine perfekte, aber unechte Antwort."
        ],
        glossary: [
          { de: "das Anschreiben", ar: "خطاب التقديم" }, { de: "der Lebenslauf", ar: "السيرة الذاتية" },
          { de: "das Zeugnis", ar: "شهادة الخبرة/التخرج" }, { de: "sorgfältig", ar: "بدقة" },
          { de: "die Teamfähigkeit", ar: "القدرة على العمل في فريق" }, { de: "unecht", ar: "مصطنع / مش صادق" }
        ],
        questions: [
          { q: "Woraus besteht eine Bewerbung normalerweise?", qAr: "التقديم بيتكون من إيه؟", options: ["Anschreiben, Lebenslauf und Zeugnisse", "Nur ein Lebenslauf", "Ein Foto und ein Zeugnis"], answer: 0, why: "«aus einem Anschreiben, einem Lebenslauf und den wichtigsten Zeugnissen»." },
          { q: "Wie wird das Anschreiben heute oft geschickt?", qAr: "خطاب التقديم بيتبعت إزاي النهاردة؟", options: ["Per E-Mail", "Per Post", "Persönlich"], answer: 0, why: "«Das Anschreiben wird heute oft per E-Mail geschickt» — ده Passiv." },
          { q: "Wer hat bessere Chancen?", qAr: "مين فرصه أحسن؟", options: ["Wer sich über die Firma informiert", "Wer viele Bewerbungen schickt", "Wer kein Anschreiben schreibt"], answer: 0, why: "«Wer im Anschreiben erklärt, warum genau diese Firma passt, hat deutlich bessere Chancen»." },
          { q: "Warum sollte jemand anders den Text lesen?", qAr: "ليه حد تاني يقرا النص؟", options: ["Um Fehler zu finden", "Um ihn zu übersetzen", "Um ihn zu unterschreiben"], answer: 0, why: "«Fehler wirken schnell unprofessionell, deshalb sollte man den Text von einer anderen Person lesen lassen»." },
          { q: "Was ist außer Fachwissen wichtig?", qAr: "إيه المهم غير المعرفة التقنية؟", options: ["Teamfähigkeit und Motivation", "Ein teures Auto", "Ein deutsches Abitur"], answer: 0, why: "«Auch Teamfähigkeit und Motivation sind wichtig»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب Anschreiben قصير (٨ إلى ١٠ جمل) لوظيفة بتقدم عليها: مين إنت، خبرتك، ليه الشركة دي، وإمتى تقدر تبدأ. استخدم جمل مركبة (weil, obwohl, deshalb).",
        minWords: 70,
        checklist: [
          { labelAr: "تحية رسمية (Sehr geehrte …)", match: ["sehr geehrte", "sehr geehrter"] },
          { labelAr: "سبب التقديم (Ich bewerbe mich um / Ich interessiere mich für)", match: ["bewerbe mich", "interessiere mich", "ich möchte mich"] },
          { labelAr: "خبرة (Ich habe … studiert / gearbeitet)", match: ["studiert", "gearbeitet", "erfahrung", "jahre"] },
          { labelAr: "جملة مركبة (weil / obwohl / deshalb / außerdem)", match: ["weil", "obwohl", "deshalb", "außerdem", "ausserdem", "damit"] },
          { labelAr: "إمتى تبدأ (Ab … / ab sofort)", match: ["ab sofort", "ab dem", "ab nächstem", "ab naechstem"] },
          { labelAr: "خاتمة رسمية (Mit freundlichen Grüßen)", match: ["mit freundlichen grüßen", "mit freundlichen gruessen"] }
        ],
        model: {
          de: "Sehr geehrte Frau Wagner,\nmit großem Interesse habe ich Ihre Anzeige gelesen und bewerbe mich um die Stelle als Softwareentwicklerin. Ich habe Informatik in Kairo studiert und danach zwei Jahre in einem Start-up gearbeitet, wo ich mobile Anwendungen entwickelt habe. Weil ich meine Kenntnisse im deutschen Markt erweitern möchte, interessiere ich mich besonders für Ihr Unternehmen. Ich arbeite gern im Team, obwohl ich auch selbstständig zuverlässig arbeite. Mein Deutsch ist B1; ich besuche zurzeit einen Kurs und lerne jeden Tag. Ich könnte ab dem ersten nächsten Monats anfangen.\nMit freundlichen Grüßen\nMona Youssef",
          ar: "عزيزتي مدام فاجنر، باهتمام كبير قرأت إعلانكم وأتقدم لوظيفة مطوّرة برمجيات. درست حاسبات في القاهرة وبعدها اشتغلت سنتين في شركة ناشئة طوّرت فيها تطبيقات موبايل. ولأني عايزة أوسّع خبرتي في السوق الألماني، مهتمة بشكل خاص بشركتكم. بحب الشغل في فريق، مع إني بشتغل كمان بشكل مستقل وبإتقان. ألماني B1 وباخد كورس حاليًا وبتعلم كل يوم. أقدر أبدأ من أول الشهر الجاي. مع تحياتي، منى يوسف"
        },
        tipsAr: [
          "الـ Passiv في الشغل: «Die Stelle wird neu besetzt»، «Das Projekt wurde verschoben».",
          "«Ich bewerbe mich um die Stelle als …» هي الصيغة القياسية.",
          "obwohl + فعل في الآخر، وtrotzdem بعدها الفعل عادي: Obwohl es schwer ist, versuche ich es. / Es ist schwer, trotzdem versuche ich es."
        ]
      },
      nachsprechen: {
        introAr: "جمل أطول بجمل ثانوية. كرّرها ٣ مرات وركّز على مكان الفعل في الآخر.",
        items: [
          { de: "Ich habe Informatik studiert und danach zwei Jahre gearbeitet.", ar: "درست حاسبات وبعدها اشتغلت سنتين.", hintAr: "«danach» بتحافظ على ترتيب الفعل تاني عنصر." },
          { de: "Weil ich meine Kenntnisse erweitern möchte, bewerbe ich mich bei Ihnen.", ar: "لأني عايز أوسّع خبرتي، بقدم عندكم.", hintAr: "الجملة الثانوية كلها الأول، وبعدها الفعل فورًا: bewerbe ich." },
          { de: "Obwohl ich nervös war, war das Gespräch gut.", ar: "مع إني كنت متوتر، المقابلة كانت كويسة.", hintAr: "«Obwohl» + الفعل في الآخر." },
          { de: "Wann könnten Sie anfangen?", ar: "تقدر تبدأ إمتى؟", hintAr: "«könnten» = صيغة مهذبة من können." },
          { de: "Ich orientiere mich an Ihrem Angebot.", ar: "أنا بمشي على عرضكم.", hintAr: "«sich orientieren an» + Dativ." }
        ]
      },
      umgangssprache: {
        introAr: "كلام المكتب بين الزمايل.",
        items: [
          { std: "Das ist kein Problem.", coll: "Kein Ding.", ar: "مفيش مشكلة", noteAr: "«Kein Ding» عامية جدًا للزمايل القريبين بس." },
          { std: "Wir müssen darüber sprechen.", coll: "Wir müssen das mal bequatschen.", ar: "لازم نتكلم في الموضوع", noteAr: "«bequatschen» = يتكلم بشكل ودّي وغير رسمي." },
          { std: "Er ist sehr beschäftigt.", coll: "Er ist voll im Stress.", ar: "هو غرقان في الشغل", noteAr: "«voll im Stress» تعبير يومي شائع." },
          { std: "Die Aufgabe ist erledigt.", coll: "Das ist durch.", ar: "الموضوع خلص", noteAr: "«durch sein» = خلص، عامية مكتبية." },
          { std: "Ich melde mich bei Ihnen.", coll: "Ich meld mich.", ar: "هكلمك/هبلغك", noteAr: "التصقير mich = mich، وبيتقال كتير في نهاية أي كلام شغل." },
          { std: "Das ist nicht mein Zuständigkeitsbereich.", coll: "Da bin ich raus.", ar: "ده مش شغلي", noteAr: "«Da bin ich raus» = مش مسؤول عن ده، بتتقال بصراحة." }
        ]
      }
    },
    /* ================= 2 ================= */
    {
      id: "b1-m2", n: "02", de: "Wohnen & Mieten", ar: "السكن والإيجارات",
      goal: "تناقش مشكلة سكن، تفهم عقد إيجار، وتعبّر عن حلول وافتراضات (Konjunktiv II).",
      hoeren: {
        title: "Die Miete steigt", titleAr: "الإيجار بيزيد",
        introAr: "جارين بيتكلموا عن زيادة الإيجار. لاحظ «wäre», «hätte», «würde» — أسلوب الافتراض.",
        lines: [
          { who: "Nachbar", de: "Du, ich habe gehört, dass ihr ausziehen wollt. Stimmt das?", ar: "سمعت إنكم عايزين تخرجوا من الشقة. ده صح؟" },
          { who: "Mieter", de: "Ja, leider. Unsere Miete wird im Januar um zwanzig Prozent erhöht.", ar: "أيوه للأسف. إيجارنا هيزيد ٢٠٪ في يناير." },
          { who: "Nachbar", de: "Das ist heftig. Habt ihr schon etwas Neues gefunden?", ar: "ده كتير. لقيتوا حاجة جديدة؟" },
          { who: "Mieter", de: "Wir schauen seit zwei Monaten. Aber in der Innenstadt ist fast nichts bezahlbar.", ar: "بندور من شهرين. بس في وسط البلد مفيش حاجة تقريبًا في متناول الإيد." },
          { who: "Nachbar", de: "Warum zieht ihr nicht in einen Vorort? Da wäre es günstiger.", ar: "ليه مش بتنقلوا لضواحي؟ هناك هيبقى أرخص." },
          { who: "Mieter", de: "Das stimmt, aber dann bräuchten wir ein Auto, und die Fahrzeit wäre viel länger.", ar: "ده صح، بس ساعتها هنحتاج عربية، ووقت الطريق هيبقى أطول بكتير." },
          { who: "Nachbar", de: "Wie wäre es mit einer Wohngemeinschaft? Da teilt man die Kosten.", ar: "إيه رأيكم في سكن مشترك؟ هناك بتتقاسموا المصاريف." },
          { who: "Mieter", de: "Mit zwei Kindern ist das schwierig. Obwohl … meine Schwester hätte ein Zimmer frei.", ar: "مع طفلين ده صعب. مع إن… أختي عندها أوضة فاضية." },
          { who: "Nachbar", de: "Dann frag sie doch einfach. Mehr als ablehnen kann sie nicht.", ar: "يبقى اسألها ببساطة. أكتر من إنها ترفض مش هيحصل." },
          { who: "Mieter", de: "Da hast du recht. Ich rufe sie heute Abend an.", ar: "معاك حق. هكلمها النهاردة بالليل." }
        ],
        questions: [
          { q: "Warum wollen die Mieter ausziehen?", qAr: "ليه عايزين يخرجوا؟", options: ["Die Miete wird um 20 Prozent erhöht.", "Die Wohnung ist zu klein.", "Die Nachbarn sind laut."], answer: 0, why: "«Unsere Miete wird im Januar um zwanzig Prozent erhöht»." },
          { q: "Wie lange suchen sie schon?", qAr: "بيدوروا من قد إيه؟", options: ["Seit zwei Monaten", "Seit zwei Jahren", "Seit einer Woche"], answer: 0, why: "«Wir schauen seit zwei Monaten»." },
          { q: "Warum wollen sie nicht in einen Vorort ziehen?", qAr: "ليه مش عايزين ينقلوا للضواحي؟", options: ["Sie bräuchten ein Auto und die Fahrzeit wäre länger.", "Es gibt dort keine Schulen.", "Es ist dort teurer."], answer: 0, why: "«dann bräuchten wir ein Auto, und die Fahrzeit wäre viel länger»." },
          { q: "Was schlägt der Nachbar vor?", qAr: "الجار اقترح إيه؟", options: ["Eine Wohngemeinschaft", "Einen Kredit", "Umzug ins Ausland"], answer: 0, why: "«Wie wäre es mit einer Wohngemeinschaft?»" },
          { q: "Was will der Mieter am Abend machen?", qAr: "هيعمل إيه بالليل؟", options: ["Seine Schwester anrufen", "Den Vermieter anrufen", "Eine Wohnung besichtigen"], answer: 0, why: "«Ich rufe sie heute Abend an» — «sie» = أخته." }
        ]
      },
      lesen: {
        title: "Wohnen in der Stadt: ein Dilemma", titleAr: "السكن في المدينة: مشكلة",
        introAr: "نص تحليلي. لاحظ الـ Nominalisierung (die steigenden Mieten) والـ Passiv.",
        text: [
          "In fast allen großen deutschen Städten sind die Mieten in den letzten zehn Jahren stark gestiegen. Wer eine bezahlbare Wohnung sucht, braucht Geduld und oft auch Glück. Besonders Familien mit mittlerem Einkommen finden kaum noch etwas im Zentrum, obwohl sie dort arbeiten.",
          "Als Gründe nennen Fachleute mehrere Faktoren: Es wird zu wenig gebaut, gleichzeitig ziehen immer mehr Menschen in die Städte, und viele Wohnungen werden kurzzeitig als Ferienwohnung vermietet. Die Politik hat reagiert — zum Beispiel mit einer Mietpreisbremse —, aber die Wirkung ist umstritten.",
          "Wer flexibel ist, zieht in einen Vorort. Das ist günstiger, kostet aber Zeit: Pendler verbringen oft eine Stunde pro Tag im Verkehr. Eine echte Lösung wäre mehr bezahlbarer Wohnraum in der Nähe von Bahnhöfen."
        ],
        glossary: [
          { de: "die Miete steigt", ar: "الإيجار بيزيد" }, { de: "bezahlbar", ar: "في متناول الإيد" },
          { de: "der Pendler", ar: "اللي بيسافر يوميًا للشغل" }, { de: "die Mietpreisbremse", ar: "تحديد سقف الإيجار" },
          { de: "umstritten", ar: "مثير للجدل" }, { de: "der Wohnraum", ar: "المساكن المتاحة" }
        ],
        questions: [
          { q: "Was ist in den letzten zehn Jahren passiert?", qAr: "حصل إيه في آخر ١٠ سنين؟", options: ["Die Mieten sind stark gestiegen.", "Die Mieten sind gefallen.", "Es wurden mehr Wohnungen gebaut."], answer: 0, why: "«sind die Mieten … stark gestiegen»." },
          { q: "Wer findet kaum etwas im Zentrum?", qAr: "مين مش لاقي حاجة في الوسط؟", options: ["Familien mit mittlerem Einkommen", "Nur Studenten", "Niemand"], answer: 0, why: "«Besonders Familien mit mittlerem Einkommen finden kaum noch etwas im Zentrum»." },
          { q: "Welchen Grund nennt der Text NICHT?", qAr: "أنهي سبب مش مذكور في النص؟", options: ["Die Mieten sinken.", "Es wird zu wenig gebaut.", "Wohnungen werden als Ferienwohnung vermietet."], answer: 0, why: "الأسباب المذكورة: بناء قليل، ناس بتزيد، شقق بتتأجر سياحي. إن الإيجارات تنزل مش في النص." },
          { q: "Wie ist die Wirkung der Mietpreisbremse?", qAr: "تأثير سقف الإيجار إيه؟", options: ["Umstritten", "Sehr erfolgreich", "Nicht vorhanden"], answer: 0, why: "«die Wirkung ist umstritten»." },
          { q: "Was wäre eine echte Lösung laut Text?", qAr: "إيه الحل الحقيقي حسب النص؟", options: ["Mehr bezahlbarer Wohnraum in der Nähe von Bahnhöfen", "Höhere Mieten", "Weniger Züge"], answer: 0, why: "«Eine echte Lösung wäre mehr bezahlbarer Wohnraum in der Nähe von Bahnhöfen»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب ١٠ إلى ١٢ جمل عن مشكلة السكن في المدن الكبيرة: إيه المشكلة، أسبابها، حلين ممكنين، ورأيك الشخصي. استخدم Konjunktiv II (wäre, würde, könnte).",
        minWords: 80,
        checklist: [
          { labelAr: "تحديد المشكلة (Die Mieten steigen / Es gibt zu wenig …)", match: ["mieten", "wohnungen", "problem", "steigen"] },
          { labelAr: "سبب (weil / deshalb / ein Grund ist)", match: ["weil", "deshalb", "grund", "denn", "dadurch"] },
          { labelAr: "اقتراح بصيغة الافتراض (wäre / würde / könnte)", match: ["wäre", "waere", "würde", "wuerde", "könnte", "koennte", "sollte"] },
          { labelAr: "رأي شخصي (Meiner Meinung nach / Ich finde)", match: ["meiner meinung nach", "ich finde", "ich denke", "ich bin überzeugt"] },
          { labelAr: "ربط النص (außerdem / trotzdem / allerdings)", match: ["außerdem", "ausserdem", "trotzdem", "allerdings", "zum beispiel"] }
        ],
        model: {
          de: "In vielen großen Städten steigen die Mieten seit Jahren. Das ist ein Problem, weil normale Familien kaum noch eine bezahlbare Wohnung finden. Ein wichtiger Grund ist, dass zu wenig gebaut wird. Gleichzeitig ziehen immer mehr Menschen in die Städte.\nMeiner Meinung nach würde es helfen, mehr Wohnungen in der Nähe von Bahnhöfen zu bauen. Dann könnten die Menschen auch außerhalb der Stadt wohnen, ohne zwei Stunden im Stau zu stehen. Außerdem wäre es sinnvoll, leerstehende Büros in Wohnungen umzuwandeln. Allerdings kostet das Zeit, deshalb braucht man Geduld.",
          ar: "في مدن كبيرة كتير الإيجارات بتزيد من سنين. دي مشكلة لأن العيل العادية بالعافية بتلاقي شقة في متناولها. من الأسباب المهمة إن البناء قليل. وفي نفس الوقت ناس أكتر بتتنقل للمدن. في رأيي إن بناء شقق أكتر قريب من محطات القطار هيساعد. ساعتها الناس تقدر تسكن برة المدينة من غير ما تقف ساعتين في الزحمة. وكمان هيبقى منطقي تحويل المكاتب الفاضية لشقق. بس ده بياخد وقت، فمحتاجين صبر."
        },
        tipsAr: [
          "Konjunktiv II للاقتراح المهذب: Es wäre besser, wenn … / Man könnte … / Ich würde vorschlagen, dass …",
          "السبب: weil + فعل في الآخر، deshalb + فعل في الأول، denn + ترتيب عادي.",
          "Nominalisierung بترفع مستوى النص: weil die Mieten steigen → wegen der steigenden Mieten."
        ]
      },
      nachsprechen: {
        introAr: "جمل طويلة. قسّمها لنصين في دماغك وكرّرها ٣ مرات.",
        items: [
          { de: "Die Miete wird im Januar um zwanzig Prozent erhöht.", ar: "الإيجار هيزيد ٢٠٪ في يناير.", hintAr: "ده Passiv: wird … erhöht." },
          { de: "Da wäre es günstiger, aber die Fahrzeit wäre länger.", ar: "هناك هيبقى أرخص، بس وقت الطريق هيطول.", hintAr: "«wäre» = كان سيكون، صيغة افتراض." },
          { de: "Wie wäre es mit einer Wohngemeinschaft?", ar: "إيه رأيكم في سكن مشترك؟", hintAr: "«Wie wäre es mit …?» اقتراح مهذب جاهز." },
          { de: "Obwohl die Mieten steigen, bleiben viele in der Stadt.", ar: "مع إن الإيجارات بتزيد، كتير بيفضلوا في المدينة.", hintAr: "«Obwohl» في الأول والفعل في الآخر." },
          { de: "Mehr als ablehnen kann sie nicht.", ar: "أكتر من إنها ترفض مش هيحصل.", hintAr: "تركيب «mehr als … kann nicht» تعبير جاهز." }
        ]
      },
      umgangssprache: {
        introAr: "كلام السكن مع الجيران والسماسرة.",
        items: [
          { std: "Die Wohnung ist sehr teuer.", coll: "Die Bude ist echt teuer.", ar: "الشقة غالية جدًا", noteAr: "«Bude» عامية للشقة/الأوضة، بين الأصحاب بس." },
          { std: "Ich habe die Wohnung gekündigt.", coll: "Ich hab die Wohnung geschmissen.", ar: "سلمت الشقة", noteAr: "«schmeißen» هنا عامي بمعنى يسيب/يسلم." },
          { std: "Wir teilen uns die Kosten.", coll: "Wir splitten die Kosten.", ar: "بنقسم المصاريف", noteAr: "«splitten» من الإنجليزية، شائعة بين الشباب." },
          { std: "Es ist sehr ruhig hier.", coll: "Hier ist tote Hose.", ar: "هنا مفيش أي حركة", noteAr: "«tote Hose» = مفيش حاجة بتحصل، عامية جدًا." },
          { std: "Ich suche noch.", coll: "Ich bin noch am Suchen.", ar: "لسه بدور", noteAr: "«am + مصدر» صيغة عامية شائعة جدًا في غرب ألمانيا." },
          { std: "Der Vermieter ist unfreundlich.", coll: "Der Vermieter ist ein Idiot.", ar: "المالك دمه تقيل", noteAr: "شديد جدًا — بين الجيران بس." }
        ]
      }
    }
  ],
  exam: {
    title: "Prüfung B1 — امتحان المستوى المتوسط",
    introAr: "٢٠ سؤال: روابط الجمل، الجمل الوصلية (Relativsatz)، صيغة الافتراض (Konjunktiv II)، المبني للمجهول، وحروف الجر.",
    minutes: 35,
    passMark: 60,
    questions: [
      { type: "mcq", de: "___ es stark regnete, gingen wir spazieren.", ar: "مع إنها كانت بتمطر جامد، خرجنا نتمشى.", options: ["Obwohl", "Trotzdem", "Deshalb", "Damit"], answer: 0, why: "Obwohl + فعل في الآخر = على الرغم من أن." },
      { type: "mcq", de: "Ich war sehr müde, ___ bin ich früh ins Bett gegangen.", ar: "كنت تعبان جدًا، فـ نمت بدري.", options: ["deshalb", "obwohl", "weil", "damit"], answer: 0, why: "deshalb = لذلك، وبعدها الفعل فورًا." },
      { type: "mcq", de: "Der Mann, ___ ich gestern getroffen habe, ist mein Chef.", ar: "الراجل اللي قابلته امبارح هو مديري.", options: ["den", "der", "dem", "dessen"], answer: 0, why: "مفعول به ومذكر → den." },
      { type: "mcq", de: "Die Firma, ___ Produkte sehr bekannt sind, sitzt in München.", ar: "الشركة اللي منتجاتها مشهورة جدًا مقرها ميونخ.", options: ["deren", "die", "der", "denen"], answer: 0, why: "الملكية في الجملة الوصلية → deren (بتاعها)." },
      { type: "mcq", de: "Wenn ich mehr Zeit ___, würde ich mehr lesen.", ar: "لو عندي وقت أكتر كنت قريت أكتر.", options: ["hätte", "habe", "hatte", "haben"], answer: 0, why: "شرط غير حقيقي → Konjunktiv II: hätte." },
      { type: "mcq", de: "Ich ___ gern im Sommer nach Berlin fahren.", ar: "كنت أتمنى أروح برلين في الصيف.", options: ["würde", "werde", "wurde", "werden"], answer: 0, why: "würde + مصدر = أسلوب افتراضي/مهذب." },
      { type: "mcq", de: "Die Wohnung ___ nächste Woche renoviert.", ar: "الشقة هتتجدد الأسبوع الجاي.", options: ["wird", "werden", "ist", "hat"], answer: 0, why: "Passiv حاضر: wird + Partizip II." },
      { type: "mcq", de: "Das Projekt ___ letztes Jahr verschoben.", ar: "المشروع اتأجل السنة اللي فاتت.", options: ["wurde", "wird", "worden", "war"], answer: 0, why: "Passiv ماضي: wurde + Partizip II." },
      { type: "fill", de: "Er ist nach Hause gegangen, ___ er sehr müde war. (weil)", ar: "هو راح البيت لأنه كان تعبان جدًا.", accept: ["weil"], why: "weil + الفعل في الآخر: … weil er sehr müde war." },
      { type: "mcq", de: "Sie spricht ___ Deutsch ___ Englisch.", ar: "هي بتتكلم ألماني وإنجليزي على حد سواء.", options: ["sowohl … als auch", "entweder … oder", "weder … noch", "je … desto"], answer: 0, why: "sowohl … als auch = الاتنين مع بعض." },
      { type: "mcq", de: "___ früher du kommst, desto mehr schaffen wir.", ar: "كل ما تيجي بدري، كل ما نخلّص أكتر.", options: ["Je", "Umso", "Desto", "Wenn"], answer: 0, why: "je … desto: Je früher … desto mehr …" },
      { type: "mcq", de: "___ des Regens fand das Spiel statt.", ar: "رغم المطر الماتش اتعمل.", options: ["Trotz", "Wegen", "Während", "Statt"], answer: 0, why: "trotz + Genitiv = على الرغم من. wegen = بسبب." },
      { type: "mcq", de: "___ meiner Arbeit habe ich diese Woche keine Zeit.", ar: "بسبب شغلي معنديش وقت الأسبوع ده.", options: ["Wegen", "Trotz", "Während", "Ohne"], answer: 0, why: "wegen + Genitiv = بسبب." },
      { type: "mcq", de: "Er tut so, ___ er alles verstanden hätte.", ar: "هو بيعمل نفسه فاهم كل حاجة.", options: ["als ob", "als", "wie", "dass"], answer: 0, why: "als ob + Konjunktiv II = كأنه." },
      { type: "mcq", de: "Ich weiß nicht, ob er heute ___.", ar: "مش عارف هو جاي النهاردة ولا لأ.", options: ["kommt", "kommen", "kam", "gekommen"], answer: 0, why: "الجملة الثانوية بـ ob والفعل في الآخر: ob er kommt." },
      { type: "mcq", de: "Ich lasse mein Fahrrad ___.", ar: "هودّي العجلة تتصلح.", options: ["reparieren", "repariert", "reparierte", "zu reparieren"], answer: 0, why: "lassen + مصدر: ich lasse … reparieren." },
      { type: "mcq", de: "Er hat vergessen, die Tür ___.", ar: "نسي يقفل الباب.", options: ["abzuschließen", "abschließen", "abgeschlossen", "zu abschließen"], answer: 0, why: "مع الأفعال المنفصلة الـ zu بيدخل في النص: ab-zu-schließen." },
      { type: "mcq", de: "Das ist der Kollege, mit ___ ich zusammenarbeite.", ar: "ده الزميل اللي بشتغل معاه.", options: ["dem", "den", "der", "deren"], answer: 0, why: "mit + Dativ، والاسم مذكر → mit dem." },
      { type: "match", de: "Ordne die Konnektoren zu.", ar: "وصّل الرابط بمعناه.", pairs: [{ l: "obwohl", r: "على الرغم من أن" }, { l: "deshalb", r: "لذلك" }, { l: "während", r: "بينما" }, { l: "damit", r: "لكي / عشان" }], why: "كل رابط بيحدد ترتيب الجملة: obwohl/damit/weil الفعل في الآخر، deshalb/während بترتيب عادي (während كحرف جر بياخد Genitiv)." },
      { type: "match", de: "Ordne Nomen und Verb zu.", ar: "وصّل الاسم بالفعل اللي بييجي معاه.", pairs: [{ l: "eine Entscheidung", r: "treffen" }, { l: "eine Frage", r: "stellen" }, { l: "Kritik", r: "üben" }, { l: "einen Antrag", r: "stellen" }], why: "التعبيرات الثابتة (Nomen-Verb-Verbindungen) أساسية من B1 لفوق: eine Entscheidung treffen، Kritik üben." }
    ]
  }
};

window.DATA_B2 = {
  id: "b2", label: "B2", ar: "متقدم", tag: "بتناقش وتحلل",
  intro: "تناقش، تحلل، وتكتب نصوص طويلة. لغة الصحافة والشغل والدراسة.",
  modules: [
    /* ================= 1 ================= */
    {
      id: "b2-m1", n: "01", de: "Medien & Meinung", ar: "الإعلام والرأي",
      goal: "تفهم نقاش عن الإعلام، تعبّر عن رأي مدعوم بحجة، وتستخدم الكلام المنقول.",
      hoeren: {
        title: "Podcast: Wie informieren wir uns?", titleAr: "بودكاست: بنعرف الأخبار إزاي؟",
        introAr: "حلقة بودكاست قصيرة. خد بالك من الحجة الأساسية للضيف ومن نصيحته العملية.",
        lines: [
          { who: "Moderator", de: "Willkommen. Heute geht es um die Frage: Wie informieren sich junge Menschen noch über Politik?", ar: "أهلًا بيكم. النهاردة موضوعنا: الشباب بيعرفوا أخبار السياسة إزاي؟" },
          { who: "Gast", de: "Immer weniger über klassische Zeitungen. Die meisten nutzen soziale Netzwerke, oft nur die Zusammenfassungen.", ar: "أقل وأقل من الصحف التقليدية. الأغلبية بتستخدم السوشيال ميديا، وكثير من الأوقات الملخصات بس." },
          { who: "Moderator", de: "Ist das ein Problem?", ar: "دي مشكلة؟" },
          { who: "Gast", de: "Nicht grundsätzlich. Problematisch wird es, wenn Algorithmen entscheiden, was man sieht. Dann bekommt man vor allem Meinungen, die die eigene bestätigen.", ar: "مش بشكل أساسي. المشكلة بتبدأ لما الخوارزميات تقرر إنت بتشوف إيه. ساعتها بتشوف آراء بتأكد رأيك إنت." },
          { who: "Moderator", de: "Was empfehlen Sie konkret?", ar: "بتنصح بإيه بشكل عملي؟" },
          { who: "Gast", de: "Zwei bis drei verlässliche Quellen, die man regelmäßig liest — und zwar aus unterschiedlichen Richtungen.", ar: "مصدرين أو تلاتة موثوقين تقراهم بانتظام، ومن اتجاهات مختلفة." },
          { who: "Moderator", de: "Und was ist mit der Zeit, die das kostet?", ar: "والوقت اللي ده بياخده؟" },
          { who: "Gast", de: "Zehn Minuten pro Tag reichen. Es geht nicht um Quantität, sondern um Gewohnheit.", ar: "١٠ دقايق في اليوم كفاية. الموضوع مش كمية، الموضوع تعوّد." },
          { who: "Moderator", de: "Vielen Dank für das Gespräch.", ar: "شكرًا جزيلًا على الحوار." }
        ],
        questions: [
          { q: "Wie informieren sich laut Gast die meisten jungen Menschen?", qAr: "الشباب بيعرفوا الأخبار إزاي حسب الضيف؟", options: ["Über soziale Netzwerke", "Über klassische Zeitungen", "Über das Radio"], answer: 0, why: "«Die meisten nutzen soziale Netzwerke»." },
          { q: "Wann wird es problematisch?", qAr: "إمتى بيبقى فيه مشكلة؟", options: ["Wenn Algorithmen entscheiden, was man sieht", "Wenn man zu viel liest", "Wenn man Zeitungen kauft"], answer: 0, why: "«Problematisch wird es, wenn Algorithmen entscheiden»." },
          { q: "Was empfiehlt der Gast?", qAr: "الضيف بينصح بإيه؟", options: ["Zwei bis drei verlässliche Quellen aus verschiedenen Richtungen", "Nur eine Quelle", "Gar keine Nachrichten mehr"], answer: 0, why: "«Zwei bis drei verlässliche Quellen … aus unterschiedlichen Richtungen»." },
          { q: "Wie viel Zeit reicht laut Gast?", qAr: "قد إيه وقت كفاية؟", options: ["Zehn Minuten pro Tag", "Eine Stunde pro Tag", "Zehn Minuten pro Woche"], answer: 0, why: "«Zehn Minuten pro Tag reichen»." },
          { q: "Worum geht es laut Gast vor allem?", qAr: "الموضوع في الأساس عن إيه؟", options: ["Um Gewohnheit", "Um Quantität", "Um Technik"], answer: 0, why: "«Es geht nicht um Quantität, sondern um Gewohnheit»." }
        ]
      },
      lesen: {
        title: "Meinungsbildung im Netz", titleAr: "تكوين الرأي على الإنترنت",
        introAr: "نص بأسلوب تحليلي. لاحظ الـ Nominalstil (die Personalisierung) والكلام المنقول (Konjunktiv I).",
        text: [
          "Die Frage, ob soziale Netzwerke die Demokratie stärken oder schwächen, wird seit Jahren kontrovers diskutiert. Befürworter betonen, dass jede Stimme sichtbar werde und sich Menschen organisieren könnten, die früher keine Plattform hatten. Kritiker halten dagegen, dass eine Aufmerksamkeitsökonomie extreme Positionen belohnt.",
          "Ein häufig genannter Punkt ist die Personalisierung: Wer ständig ähnliche Inhalte sieht, überschätzt, wie verbreitet die eigene Meinung ist. Studien deuten allerdings darauf hin, dass die sogenannte Filterblase schwächer ist als oft behauptet — entscheidend sei weniger der Algorithmus als die eigene Auswahl.",
          "Der Medienwissenschaftler Klein fordert, Medienkompetenz so selbstverständlich zu unterrichten wie Mathematik. Man müsse lernen, Quellen zu prüfen, bevor man sie teile. Wer eine Nachricht weiterleite, übernehme dafür auch Verantwortung."
        ],
        glossary: [
          { de: "die Aufmerksamkeitsökonomie", ar: "اقتصاد الانتباه" }, { de: "die Filterblase", ar: "فقاعة الفلترة" },
          { de: "überschätzen", ar: "يبالغ في تقدير" }, { de: "die Medienkompetenz", ar: "الوعي الإعلامي" },
          { de: "weiterleiten", ar: "يعيد إرسال/مشاركة" }, { de: "kontrovers", ar: "مثير للجدل" }
        ],
        questions: [
          { q: "Was betonen Befürworter?", qAr: "اللي بيأيدوا بيأكدوا على إيه؟", options: ["Dass jede Stimme sichtbar wird", "Dass Netzwerke verboten werden sollten", "Dass Zeitungen besser sind"], answer: 0, why: "«dass jede Stimme sichtbar werde» — ده Konjunktiv I (كلام منقول)." },
          { q: "Was kritisieren Kritiker?", qAr: "المنتقدين بيعترضوا على إيه؟", options: ["Dass extreme Positionen belohnt werden", "Dass es zu wenige Nutzer gibt", "Dass die Netzwerke zu teuer sind"], answer: 0, why: "«dass eine Aufmerksamkeitsökonomie extreme Positionen belohnt»." },
          { q: "Was sagen Studien über die Filterblase?", qAr: "الدراسات بتقول إيه عن الفقاعة؟", options: ["Sie ist schwächer als oft behauptet.", "Sie ist stärker als gedacht.", "Sie existiert überhaupt nicht."], answer: 0, why: "«dass die Filterblase schwächer ist als oft behauptet»." },
          { q: "Was fordert Klein?", qAr: "كلاين بيطالب بإيه؟", options: ["Medienkompetenz als Schulfach", "Mehr Algorithmen", "Ein Verbot von Netzwerken"], answer: 0, why: "«Medienkompetenz so selbstverständlich zu unterrichten wie Mathematik»." },
          { q: "Was sollte man vor dem Teilen tun?", qAr: "لازم تعمل إيه قبل ما تشارك؟", options: ["Quellen prüfen", "Schnell teilen", "Den Autor anrufen"], answer: 0, why: "«Man müsse lernen, Quellen zu prüfen, bevor man sie teile»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب Erörterung من ١٢ إلى ١٥ جملة: «هل السوشيال ميديا بتحسّن النقاش العام ولا بتفسده؟» لازم يكون فيه مقدمة، حجتين معاك، حجة ضدك، ورد عليها، وخاتمة.",
        minWords: 110,
        checklist: [
          { labelAr: "مقدمة (In den letzten Jahren / Es wird diskutiert, ob …)", match: ["in den letzten jahren", "es wird", "diskutiert", "heutzutage"] },
          { labelAr: "حجة معاك (Ein wichtiger Vorteil ist / Dafür spricht)", match: ["vorteil", "dafür spricht", "dafuer spricht", "ein argument"] },
          { labelAr: "مثال (Zum Beispiel / Das zeigt sich)", match: ["zum beispiel", "beispielsweise", "das zeigt"] },
          { labelAr: "حجة ضدك (Allerdings / Auf der anderen Seite / Ein Nachteil)", match: ["allerdings", "auf der anderen seite", "nachteil", "kritiker"] },
          { labelAr: "رد على الاعتراض (Trotzdem / Dennoch / Man muss aber bedenken)", match: ["trotzdem", "dennoch", "bedenken", "demgegenüber"] },
          { labelAr: "خاتمة (Zusammenfassend / Insgesamt)", match: ["zusammenfassend", "insgesamt", "abschließend", "abschliessend"] }
        ],
        model: {
          de: "Ob soziale Netzwerke den öffentlichen Diskurs verbessern, wird unterschiedlich beurteilt. Ein wichtiger Vorteil ist, dass Menschen Gehör finden, die in klassischen Medien kaum vorkommen. Zum Beispiel organisieren sich Nachbarschaftsinitiativen heute fast ausschließlich über solche Plattformen.\nAllerdings ist die Qualität der Diskussion oft niedrig: Kurze Beiträge belohnen Zuspitzung, nicht Argumente. Studien zeigen zudem, dass Nutzer Inhalte häufiger teilen, wenn sie ihre eigene Meinung bestätigen.\nDennoch halte ich Netzwerke nicht für das eigentliche Problem. Entscheidend ist, wie wir sie nutzen: Wer Quellen prüft und auch Gegenpositionen liest, kann von der größeren Vielfalt profitieren. Zusammenfassend würde ich deshalb nicht die Plattformen verbieten, sondern Medienkompetenz stärker fördern.",
          ar: "هل السوشيال ميديا بتحسّن النقاش العام؟ الآراء مختلفة. من أهم المزايا إن ناس بتلاقي صوت، ناس كانت مش بتظهر في الإعلام التقليدي. مثلًا مبادرات الأحياء دلوقتي بتتنظم تقريبًا بالكامل عبر المنصات دي. بس جودة النقاش في الغالب ضعيفة: البوستات القصيرة بتكافئ التصعيد مش الحجة. والدراسات بتوضح كمان إن الناس بتشارك المحتوى اللي بيأكد رأيها أكتر. ومع ذلك أنا مش شايف المنصات نفسها هي المشكلة. المهم إحنا بنستخدمها إزاي: اللي بيتأكد من المصادر ويقرا الرأي التاني بيستفيد من التنوع. وخلاصة القول: مش همنع المنصات، لكن هزوّد الوعي الإعلامي."
        },
        tipsAr: [
          "بنية الـ Erörterung: Einleitung → Pro → Contra → eigene Position → Schluss.",
          "روابط المستوى: einerseits … andererseits، zwar … aber، dennoch، folglich، darüber hinaus.",
          "الكلام المنقول: Er sagt, die Lage sei schwierig / Man müsse mehr tun — ده Konjunktiv I."
        ]
      },
      nachsprechen: {
        introAr: "جمل بمستوى B2: طويلة وفيها جملة ثانوية جوه جملة. كرّرها ٣ مرات.",
        items: [
          { de: "Problematisch wird es, wenn Algorithmen entscheiden, was man sieht.", ar: "المشكلة بتبدأ لما الخوارزميات تقرر إنت بتشوف إيه.", hintAr: "جملتين ثانويتين ورا بعض — خد نفس في النص." },
          { de: "Wer ständig ähnliche Inhalte sieht, überschätzt die eigene Meinung.", ar: "اللي بيشوف نفس المحتوى على طول بيبالغ في تقدير رأيه.", hintAr: "«Wer …» جملة ثانوية، وبعدها الفعل فورًا." },
          { de: "Man müsse Quellen prüfen, bevor man sie teile.", ar: "لازم الواحد يتأكد من المصادر قبل ما يشاركها.", hintAr: "Konjunktiv I: müsse / teile — كلام منقول." },
          { de: "Entscheidend ist weniger der Algorithmus als die eigene Auswahl.", ar: "المهم مش الخوارزمية قد اختيارك إنت.", hintAr: "«weniger … als» = أقل… من. الإيقاع مهم." },
          { de: "Ich halte das nicht für das eigentliche Problem.", ar: "أنا مش شايف ده المشكلة الحقيقية.", hintAr: "«halten für» + Akkusativ = يعتبر." }
        ]
      },
      umgangssprache: {
        introAr: "كلام السوشيال ميديا بين الشباب الألمان.",
        items: [
          { std: "Das ist eine falsche Information.", coll: "Das ist Fake.", ar: "ده كلام مفبرك", noteAr: "«Fake» إنجليزي مستخدم في الألماني العامي." },
          { std: "Ich habe das nur überflogen.", coll: "Ich hab das nur gescrollt.", ar: "أنا بس عملت سكرول عليه", noteAr: "«scrollen» بقت فعل ألماني معتمد في الكلام اليومي." },
          { std: "Das interessiert mich nicht.", coll: "Das juckt mich nicht.", ar: "ده مش فارق معايا", noteAr: "«jucken» عامية قوية، بين الأصحاب بس." },
          { std: "Er hat übertrieben.", coll: "Er hat voll übertrieben.", ar: "هو بالغ خالص", noteAr: "«voll» بتزود التأكيد في الكلام العامي." },
          { std: "Ich bin anderer Meinung.", coll: "Seh ich anders.", ar: "أنا شايف غير كده", noteAr: "«Seh ich anders» جملة قصيرة شائعة جدًا في النقاش." },
          { std: "Das ist mir egal.", coll: "Ist mir Wurst.", ar: "مش فارقة معايا", noteAr: "«Wurst sein» تعبير عامي مشهور." }
        ]
      }
    },
    /* ================= 2 ================= */
    {
      id: "b2-m2", n: "02", de: "Weiterbildung & Beruf", ar: "التطوير المهني والشغل",
      goal: "تتكلم عن تغيير مسارك المهني، تفهم شروط دعم رسمي، وتكتب Motivationsschreiben.",
      hoeren: {
        title: "Beratung bei der Arbeitsagentur", titleAr: "استشارة في مكتب العمل",
        introAr: "مقابلة استشارية عن إعادة التأهيل المهني (Umschulung). ركّز على الشروط والمدّة.",
        lines: [
          { who: "Beraterin", de: "Guten Tag, Herr Saleh. Nehmen Sie Platz. Worum geht es heute?", ar: "نهارك سعيد يا أستاذ هاني. اتفضل اقعد. موضوعنا النهاردة إيه؟" },
          { who: "Herr Saleh", de: "Ich arbeite seit acht Jahren als Mechaniker, aber ich möchte mich umorientieren. Die körperliche Arbeit wird mit vierzig schwieriger.", ar: "أنا بشتغل ميكانيكي من ٨ سنين، بس عايز أغيّر اتجاهي. الشغل البدني بيبقى أصعب بعد الأربعين." },
          { who: "Beraterin", de: "Das verstehe ich. Haben Sie schon eine Idee, in welche Richtung es gehen soll?", ar: "فاهمك. عندك فكرة عن الاتجاه اللي عايز تروحه؟" },
          { who: "Herr Saleh", de: "Ja, Richtung IT. Ich interessiere mich für Netzwerktechnik.", ar: "أيوه، ناحية الـ IT. مهتم بشبكات الكمبيوتر." },
          { who: "Beraterin", de: "Für eine Umschulung brauchen wir einen Bildungsgutschein. Dafür muss die Maßnahme zertifiziert sein.", ar: "لإعادة التأهيل محتاجين قسيمة تعليم (Bildungsgutschein). ولازم البرنامج يكون معتمد." },
          { who: "Herr Saleh", de: "Und wie lange dauert so etwas?", ar: "وبياخد وقت قد إيه؟" },
          { who: "Beraterin", de: "Zwischen zwölf und vierundzwanzig Monaten, je nach Anbieter. Während der Umschulung bekommen Sie weiterhin Unterstützung.", ar: "بين ١٢ و٢٤ شهر، حسب الجهة. وأثناء إعادة التأهيل بتفضل بتاخد دعم." },
          { who: "Herr Saleh", de: "Das wäre wichtig für mich, weil ich zwei Kinder habe.", ar: "ده مهم جدًا ليّا لأن عندي طفلين." },
          { who: "Beraterin", de: "Dann prüfen wir zuerst Ihre Unterlagen. Bringen Sie bitte Ihren Lebenslauf und die letzten Zeugnisse mit.", ar: "يبقى نراجع أوراقك الأول. هات السيرة الذاتية وآخر الشهادات." }
        ],
        questions: [
          { q: "Wie lange arbeitet Herr Saleh als Mechaniker?", qAr: "بيشتغل ميكانيكي من قد إيه؟", options: ["Seit acht Jahren", "Seit acht Monaten", "Seit achtzehn Jahren"], answer: 0, why: "«Ich arbeite seit acht Jahren als Mechaniker»." },
          { q: "Warum möchte er den Beruf wechseln?", qAr: "ليه عايز يغيّر المهنة؟", options: ["Die körperliche Arbeit wird schwieriger.", "Er verdient zu wenig.", "Die Firma schließt."], answer: 0, why: "«Die körperliche Arbeit wird mit vierzig schwieriger»." },
          { q: "In welche Richtung möchte er gehen?", qAr: "عايز يروح ناحية إيه؟", options: ["IT / Netzwerktechnik", "Gastronomie", "Logistik"], answer: 0, why: "«Richtung IT … Netzwerktechnik»." },
          { q: "Was braucht er für die Umschulung?", qAr: "محتاج إيه لإعادة التأهيل؟", options: ["Einen Bildungsgutschein", "Ein Stipendium", "Einen Kredit"], answer: 0, why: "«Für eine Umschulung brauchen wir einen Bildungsgutschein»." },
          { q: "Was soll er mitbringen?", qAr: "لازم يجيب إيه؟", options: ["Lebenslauf und Zeugnisse", "Nur den Pass", "Ein ärztliches Attest"], answer: 0, why: "«Ihren Lebenslauf und die letzten Zeugnisse»." }
        ]
      },
      lesen: {
        title: "Lebenslanges Lernen", titleAr: "التعلم مدى الحياة",
        introAr: "نص تحليلي عن سوق العمل والتعلم المستمر. لاحظ الأسلوب الاسمي والصيغ العامة.",
        text: [
          "Der Begriff des lebenslangen Lernens hat sich in den vergangenen Jahren von einer pädagogischen Idee zu einer wirtschaftlichen Notwendigkeit entwickelt. Wer heute eine Ausbildung abschließt, kann kaum davon ausgehen, dass die Anforderungen im Beruf ein Leben lang gleich bleiben.",
          "Fachleute verweisen auf zwei Entwicklungen: die Digitalisierung vieler Tätigkeiten und den Mangel an Fachkräften in bestimmten Branchen. Beides führt dazu, dass Qualifikationen schneller veralten, gleichzeitig aber neue Möglichkeiten entstehen. Weiterbildung wird damit weniger als Zusatz verstanden denn als Bestandteil der Berufsbiografie.",
          "Kritisch wird angemerkt, dass Weiterbildung Zeit und Geld kostet und deshalb oft denen zugutekommt, die ohnehin gut qualifiziert sind. Wer im Schichtdienst arbeitet, findet abends selten die Energie für einen Kurs. Sollen Angebote tatsächlich allen offenstehen, müssen sie bezahlbar, zeitlich flexibel und finanziell gefördert sein."
        ],
        glossary: [
          { de: "veralten", ar: "يبقى قديم" }, { de: "die Fachkraft", ar: "العامل المؤهل" },
          { de: "der Schichtdienst", ar: "الشغل بالورديات" }, { de: "zugutekommen", ar: "يفيد" },
          { de: "die Qualifikation", ar: "المؤهل" }, { de: "fördern", ar: "يدعم" }
        ],
        questions: [
          { q: "Was ist lebenslanges Lernen heute laut Text?", qAr: "التعلم مدى الحياة بقى إيه؟", options: ["Eine wirtschaftliche Notwendigkeit", "Nur eine pädagogische Idee", "Ein Hobby"], answer: 0, why: "«von einer pädagogischen Idee zu einer wirtschaftlichen Notwendigkeit»." },
          { q: "Welche zwei Entwicklungen nennt der Text?", qAr: "النص ذكر تطورين إيه؟", options: ["Digitalisierung und Mangel an Fachkräften", "Mehr Urlaub und höhere Löhne", "Weniger Schulen und mehr Studenten"], answer: 0, why: "«die Digitalisierung … und den Mangel an Fachkräften»." },
          { q: "Was passiert mit Qualifikationen?", qAr: "بيحصل إيه للمؤهلات؟", options: ["Sie veralten schneller.", "Sie werden immer wertvoller.", "Sie bleiben gleich."], answer: 0, why: "«Qualifikationen schneller veralten»." },
          { q: "Was wird kritisiert?", qAr: "بيتنقد إيه؟", options: ["Weiterbildung nützt oft denen, die schon gut qualifiziert sind.", "Weiterbildung ist zu billig.", "Es gibt zu viele Kurse am Abend."], answer: 0, why: "«kommt oft denen zugute, die ohnehin gut qualifiziert sind»." },
          { q: "Was brauchen Angebote, damit sie allen offenstehen?", qAr: "محتاجين إيه عشان تبقى متاحة للكل؟", options: ["Bezahlbarkeit, zeitliche Flexibilität und Förderung", "Strengere Prüfungen", "Mehr Präsenzunterricht"], answer: 0, why: "«bezahlbar, zeitlich flexibel und finanziell gefördert»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب Motivationsschreiben (١٢ إلى ١٥ جملة) لطلب دعم مالي لكورس تطوير مهني: وضعك الحالي، هدفك، ليه الكورس ده بالتحديد، وخطتك بعده.",
        minWords: 110,
        checklist: [
          { labelAr: "تحية رسمية (Sehr geehrte …)", match: ["sehr geehrte", "sehr geehrter"] },
          { labelAr: "الوضع الحالي (Zurzeit arbeite ich … / Ich bin seit …)", match: ["zurzeit", "derzeit", "ich arbeite", "seit "] },
          { labelAr: "الهدف (Mein Ziel ist es / Ich möchte … erreichen)", match: ["mein ziel", "ich möchte", "ich moechte", "erreichen"] },
          { labelAr: "سبب الاختيار (Weil / Deshalb habe ich mich für … entschieden)", match: ["weil", "deshalb", "entschieden", "aus diesem grund"] },
          { labelAr: "خطة بعد الكورس (Nach dem Kurs / Anschließend)", match: ["nach dem kurs", "anschließend", "anschliessend", "danach"] },
          { labelAr: "خاتمة رسمية", match: ["mit freundlichen grüßen", "mit freundlichen gruessen"] }
        ],
        model: {
          de: "Sehr geehrte Frau Berger,\nhiermit beantrage ich eine Förderung für die Weiterbildung «Netzwerktechnik» beim Bildungsinstitut Nord. Zurzeit arbeite ich seit acht Jahren als Mechaniker in einem mittelständischen Betrieb. Mein Ziel ist es, mich im Bereich IT-Support zu qualifizieren, da ich meine Tätigkeit aus gesundheitlichen Gründen nicht bis zur Rente ausüben kann.\nFür diesen Kurs habe ich mich entschieden, weil er praxisnah aufgebaut ist und einen anerkannten Abschluss bietet. Anschließend möchte ich in einem regionalen Unternehmen im IT-Support arbeiten. Da ich zwei Kinder allein erziehe, bin ich auf eine finanzielle Unterstützung angewiesen.\nÜber eine positive Rückmeldung würde ich mich sehr freuen.\nMit freundlichen Grüßen\nHany Saleh",
          ar: "عزيزتي مدام بيرجر، أتقدم بطلب دعم لكورس «تقنية الشبكات» في معهد نورد. حاليًا بشتغل ميكانيكي من ٨ سنين في شركة متوسطة. هدفي أتأهل في مجال دعم الـ IT، لأني مش هقدر أكمل الشغلانة الحالية لأسباب صحية لحد المعاش. اخترت الكورس ده لأنه عملي وبيدي شهادة معتمدة. وبعدها عايز أشتغل في دعم IT في شركة محلية. وبما إني بربّي طفلين لوحدي، محتاج دعم مالي. هكون ممتن جدًا لرد إيجابي. مع تحياتي، هاني صالح"
        },
        tipsAr: [
          "الصيغة الرسمية: «hiermit beantrage ich …» و«Ich würde mich über eine Rückmeldung freuen».",
          "«da» = بما إن (سبب)، وبتيجي بعدها الجملة الثانوية: da ich … kann.",
          "في B2 متوقع تحدد هدف قابل للقياس، مش كلام عام."
        ]
      },
      nachsprechen: {
        introAr: "جمل رسمية طويلة. كرّرها ٣ مرات وركّز على النهايات (‑ung, ‑keit, ‑lich).",
        items: [
          { de: "Ich möchte mich beruflich umorientieren.", ar: "عايز أغيّر اتجاهي المهني.", hintAr: "«umorientieren» = أوم أورينتيرن، فعل منفصل." },
          { de: "Für eine Umschulung brauchen wir einen Bildungsgutschein.", ar: "لإعادة التأهيل محتاجين قسيمة تعليم.", hintAr: "«Bildungsgutschein» كلمة مركبة طويلة: بيلدونجس جوتشاين." },
          { de: "Während der Umschulung bekommen Sie weiterhin Unterstützung.", ar: "أثناء إعادة التأهيل بتفضل بتاخد دعم.", hintAr: "«während» + Genitiv/Dativ = أثناء." },
          { de: "Qualifikationen veralten heute schneller als früher.", ar: "المؤهلات بتبقى قديمة أسرع من الأول.", hintAr: "«veralten» = يبقى قديم، مش «veralten» بمعنى يغيّر." },
          { de: "Das Angebot muss bezahlbar und flexibel sein.", ar: "العرض لازم يكون في المتناول ومرن.", hintAr: "«bezahlbar» = بيزالبار، -bar = قابل للـ." }
        ]
      },
      umgangssprache: {
        introAr: "كلام الشغل والترقية.",
        items: [
          { std: "Ich möchte mich weiterentwickeln.", coll: "Ich will mich weiterentwickeln.", ar: "عايز أطوّر نفسي", noteAr: "نفس التعبير، بس «will» مباشر أكتر من «möchte»." },
          { std: "Ich bewerbe mich intern.", coll: "Ich bewerb mich intern.", ar: "بقدم على وظيفة داخل الشركة", noteAr: "«intern» = داخلي." },
          { std: "Er hat die Stelle bekommen.", coll: "Er hat den Job gekriegt.", ar: "هو خد الوظيفة", noteAr: "«kriegen» = ياخد، عامية شائعة جدًا." },
          { std: "Das ist eine gute Möglichkeit.", coll: "Das ist 'ne echte Chance.", ar: "دي فرصة حقيقية", noteAr: "'ne = eine." },
          { std: "Ich habe viel gelernt.", coll: "Ich hab echt was gelernt.", ar: "اتعلمت حاجات بجد", noteAr: "«was» = شيء، عامية." },
          { std: "Das Gehalt ist angemessen.", coll: "Das Gehalt passt.", ar: "المرتب مناسب", noteAr: "«passt» بتغني عن جملة كاملة." }
        ]
      }
    }
  ],
  exam: {
    title: "Prüfung B2 — امتحان المستوى المتقدم",
    introAr: "٢٠ سؤال: الكلام المنقول، البدائل الاسمية للمبني للمجهول، الاشتقاق الاسمي، وحروف الجر بالـ Genitiv.",
    minutes: 40,
    passMark: 60,
    questions: [
      { type: "mcq", de: "Er sagte, er ___ keine Zeit.", ar: "هو قال إنه معندوش وقت.", options: ["habe", "hat", "hätte", "hatte"], answer: 0, why: "الكلام المنقول بـ Konjunktiv I: er habe." },
      { type: "mcq", de: "Die Aufgabe ist leicht ___ lösen.", ar: "المهمة سهلة الحل.", options: ["zu", "um", "damit", "ohne"], answer: 0, why: "sein + zu + مصدر = قابل للـ/لازم يتعمل." },
      { type: "fill", de: "Nach dem ___ der Gäste begann das Essen. (eintreffen)", ar: "بعد وصول الضيوف بدأ الأكل.", accept: ["eintreffen", "Eintreffen"], why: "بعد حرف جر + الاسم: nach dem Eintreffen — الاشتقاق الاسمي من الفعل." },
      { type: "mcq", de: "Die ___ Mieten sind ein Problem für Familien.", ar: "الإيجارات المتزايدة مشكلة للعيل.", options: ["steigenden", "steigende", "steigend", "gestiegenen"], answer: 0, why: "صفة + جمع في حالة الفاعل بعد die → steigenden (weak)." },
      { type: "mcq", de: "___ des schlechten Wetters wurde das Fest verschoben.", ar: "بسبب الجو الوحش المهرجان اتأجل.", options: ["Aufgrund", "Trotz", "Während", "Statt"], answer: 0, why: "aufgrund + Genitiv = بسبب." },
      { type: "mcq", de: "Man lernt eine Sprache, ___ man sie täglich benutzt.", ar: "الواحد بيتعلم لغة عن طريق إنه يستخدمها كل يوم.", options: ["indem", "damit", "sodass", "sofern"], answer: 0, why: "indem = عن طريق أن (الوسيلة)." },
      { type: "mcq", de: "Er sprach sehr leise, ___ ich ihn kaum verstand.", ar: "كان بيتكلم واطي جدًا لدرجة إني بالعافية فهمته.", options: ["sodass", "damit", "indem", "obwohl"], answer: 0, why: "sodass = بحيث إن (نتيجة)." },
      { type: "mcq", de: "Wenn ich das gewusst ___, wäre ich gekommen.", ar: "لو كنت عرفت كده، كنت جيت.", options: ["hätte", "habe", "hatte", "würde"], answer: 0, why: "Konjunktiv II الماضي: hätte gewusst." },
      { type: "mcq", de: "Ich komme, es ___ denn es regnet stark.", ar: "هاجي، إلا لو الدنيا بتمطر جامد.", options: ["sei", "ist", "wäre", "wird"], answer: 0, why: "«es sei denn» = إلا لو — تعبير ثابت بـ Konjunktiv I." },
      { type: "fill", de: "Wir müssen eine Entscheidung ___. (treffen)", ar: "لازم ناخد قرار.", accept: ["treffen"], why: "تعبير ثابت: eine Entscheidung treffen." },
      { type: "mcq", de: "___ der aktuellen Studie ist die Lage stabil.", ar: "حسب الدراسة الحالية الوضع مستقر.", options: ["Laut", "Trotz", "Wegen", "Statt"], answer: 0, why: "laut + Dativ = حسب/على حد قول." },
      { type: "mcq", de: "Er hat ___ Zeit ___ Geld.", ar: "هو مش عنده وقت ولا فلوس.", options: ["weder … noch", "sowohl … als auch", "entweder … oder", "zwar … aber"], answer: 0, why: "weder … noch = لا … ولا." },
      { type: "mcq", de: "Das Hotel ist ___ teuer, ___ sehr schön.", ar: "الفندق غالي، بس جميل جدًا.", options: ["zwar … aber", "weder … noch", "je … desto", "sowohl … als auch"], answer: 0, why: "zwar … aber = صح إن… لكن." },
      { type: "mcq", de: "Das ist alles, ___ ich darüber weiß.", ar: "ده كل اللي أنا عارفه عن الموضوع.", options: ["was", "das", "dass", "worüber"], answer: 0, why: "بعد «alles/nichts» الجملة الوصلية بـ was." },
      { type: "mcq", de: "Der Autor, ___ Buch ich gelesen habe, lebt in Wien.", ar: "المؤلف اللي قريت كتابه عايش في فيينا.", options: ["dessen", "deren", "den", "dem"], answer: 0, why: "ملكية للمذكر → dessen." },
      { type: "mcq", de: "Du ___ nicht zu kommen, ich schaffe das allein.", ar: "مش محتاج تيجي، أنا هخلّص لوحدي.", options: ["brauchst", "brauch", "bräuchtest", "brauchen"], answer: 0, why: "brauchen + nicht + zu + مصدر = مش محتاج." },
      { type: "mcq", de: "Das Problem ___ sich leicht lösen.", ar: "المشكلة بتتحل بسهولة.", options: ["lässt", "lässt sich nicht", "lass", "lassen"], answer: 0, why: "sich lassen + مصدر = ممكن/يقبل." },
      { type: "mcq", de: "Er scheint krank ___ sein.", ar: "يبدو إنه عيان.", options: ["zu", "um", "an", "—"], answer: 0, why: "scheinen + zu + مصدر: Er scheint krank zu sein." },
      { type: "match", de: "Ordne nominale Ausdrücke und ihre Bedeutung zu.", ar: "وصّل التعبير الاسمي بمعناه.", pairs: [{ l: "zur Verfügung stellen", r: "verfügbar machen" }, { l: "in Frage stellen", r: "bezweifeln" }, { l: "zur Anwendung kommen", r: "angewendet werden" }, { l: "eine Rolle spielen", r: "wichtig sein" }], why: "Funktionsverbgefüge = اسم + فعل، وهي لغة رسمية مكافئة للفعل العادي." },
      { type: "match", de: "Ordne die Konnektoren zu.", ar: "وصّل الرابط بمعناه.", pairs: [{ l: "indem", r: "عن طريق أن" }, { l: "sodass", r: "بحيث إن" }, { l: "sofern", r: "بشرط أن" }, { l: "es sei denn", r: "إلا لو" }], why: "روابط B2/C1 بتحدد العلاقة المنطقية: وسيلة، نتيجة، شرط، استثناء." }
    ]
  }
};

window.DATA_C1 = {
  id: "c1", label: "C1", ar: "احترافي", tag: "لغة الصحافة والعمل",
  intro: "لغة دقيقة ومركبة: نصوص تحليلية، أسلوب رسمي، تعبيرات اصطلاحية، ونقاش على مستوى عالٍ.",
  modules: [
    /* ================= 1 ================= */
    {
      id: "c1-m1", n: "01", de: "Sprache & Identität", ar: "اللغة والهوية",
      goal: "تناقش قضايا اللغة بأسلوب تحليلي، وتستخدم الأسلوب الاسمي والكلام المنقول.",
      hoeren: {
        title: "Interview: Stirbt der Dialekt?", titleAr: "مقابلة: اللهجات بتموت؟",
        introAr: "مقابلة مع باحثة في علم اللهجات. لاحظ الكلام المنقول بـ Konjunktiv I والأسلوب الرسمي.",
        lines: [
          { who: "Moderator", de: "Frau Doktor Reimann, Sie forschen zu Dialekten. Stirbt das Deutsche regional aus?", ar: "دكتورة رايمان، إنتي بتبحثي في اللهجات. الألماني بيموت محليًا؟" },
          { who: "Reimann", de: "Ganz im Gegenteil. In den Großstädten hört man zwar weniger Dialekt, aber es entstehen neue Varianten — man denke an das Kiezdeutsch in Berlin.", ar: "العكس تمامًا. في المدن الكبيرة بتسمع لهجة أقل، بس بتنشأ أشكال جديدة — فكّر في «الكيتس دويتش» في برلين." },
          { who: "Moderator", de: "Also kein Verlust?", ar: "يعني مفيش خسارة؟" },
          { who: "Reimann", de: "Verlust ist ein schwieriges Wort. Was verschwindet, ist die kleinräumige Mundart. Was bleibt, ist eine regionale Färbung, die man am Wortschatz und an der Melodie erkennt.", ar: "«خسارة» كلمة صعبة. اللي بيختفي هو اللهجة المحلية الضيقة. اللي بيفضل هو صبغة إقليمية بتتعرف من المفردات ومن النغمة." },
          { who: "Moderator", de: "Ist Standarddeutsch dann nur eine Konstruktion?", ar: "يبقى الألماني الفصيح مجرد شيء مصطنع؟" },
          { who: "Reimann", de: "Es ist eine Norm, die im 19. Jahrhundert bewusst durchgesetzt wurde — für Schule, Verwaltung und später den Rundfunk. Sie erfüllt eine Funktion: Verständigung über große Distanzen.", ar: "هو معيار اتفرض بشكل واعي في القرن الـ١٩ — للمدارس والإدارة وبعدين الراديو. وبيأدي وظيفة: التفاهم على مسافات كبيرة." },
          { who: "Moderator", de: "Und wer entscheidet, was richtig ist?", ar: "ومين اللي بيقرر إيه الصح؟" },
          { who: "Reimann", de: "Niemand entscheidet im strengen Sinne. Der Duden dokumentiert den Gebrauch, er schreibt ihn nicht vor — auch wenn das viele anders wahrnehmen.", ar: "محدش بيقرر بالمعنى الحرفي. قاموس دودن بيوثّق الاستخدام، مش بيفرضه — حتى لو كتير شايفين العكس." }
        ],
        questions: [
          { q: "Was entsteht laut Reimann in Großstädten?", qAr: "بينشأ إيه في المدن الكبيرة؟", options: ["Neue Varianten wie Kiezdeutsch", "Nur noch Standarddeutsch", "Neue Dialekte aus dem Ausland"], answer: 0, why: "«es entstehen neue Varianten — man denke an das Kiezdeutsch»." },
          { q: "Was verschwindet?", qAr: "إيه اللي بيختفي؟", options: ["Die kleinräumige Mundart", "Die deutsche Schriftsprache", "Der Wortschatz insgesamt"], answer: 0, why: "«Was verschwindet, ist die kleinräumige Mundart»." },
          { q: "Wofür wurde die Norm durchgesetzt?", qAr: "المعيار اتفرض لأجل إيه؟", options: ["Für Schule, Verwaltung und Rundfunk", "Für Literatur und Musik", "Für den Handel mit dem Ausland"], answer: 0, why: "«für Schule, Verwaltung und später den Rundfunk»." },
          { q: "Welche Funktion erfüllt die Norm?", qAr: "المعيار بيأدي وظيفة إيه؟", options: ["Verständigung über große Distanzen", "Höhere Bildung", "Wirtschaftliches Wachstum"], answer: 0, why: "«Sie erfüllt eine Funktion: Verständigung über große Distanzen»." },
          { q: "Was macht der Duden laut Reimann?", qAr: "دودن بيعمل إيه حسب رأيها؟", options: ["Er dokumentiert den Gebrauch.", "Er schreibt die Regeln vor.", "Er entscheidet über Prüfungen."], answer: 0, why: "«Der Duden dokumentiert den Gebrauch, er schreibt ihn nicht vor»." }
        ]
      },
      lesen: {
        title: "Was Sprache verrät", titleAr: "اللغة بتفضح إيه",
        introAr: "مقال بأسلوب أدبي تحليلي: جمل اسمية، اعتراضات، وصيغ مجهولة.",
        text: [
          "Sprache verrät mehr, als sie mitteilt. Wer «ick» statt «ich» sagt, signalisiert Herkunft; wer «sozusagen» statt «halt» verwendet, verrät Bildung oder Vorsicht. Solche Signale werden selten bewusst gesetzt — und gerade deshalb wirken sie.",
          "Nun wird seit jeher beklagt, die Sprache verfalle. Diese Klage ist älter als das Telefon und hat jede Generation erreicht; sie sagt mehr über die Sprecher aus als über die Sprache selbst. Denn Sprache verändert sich, weil sich die Verhältnisse verändern, in denen gesprochen wird: Wer über etwas reden muss, wofür es kein Wort gibt, erfindet eines — und sei es aus einer fremden Sprache entlehnt.",
          "Interessant ist daher weniger der Wandel als der Widerstand dagegen. Er markiert, wo Zugehörigkeit verhandelt wird. Wer sich über Anglizismen ärgert, verteidigt selten die Grammatik; er verteidigt eine Vorstellung davon, wer dazugehören soll."
        ],
        glossary: [
          { de: "beklagen", ar: "يشتكي / يندب" }, { de: "verfallen", ar: "يتدهور" },
          { de: "entlehnen", ar: "يستعير" }, { de: "die Zugehörigkeit", ar: "الانتماء" },
          { de: "verhandeln", ar: "يتفاوض / يُناقش" }, { de: "der Widerstand", ar: "المقاومة" }
        ],
        questions: [
          { q: "Was signalisiert die Wortwahl laut Text?", qAr: "اختيار الكلمات بيدل على إيه؟", options: ["Herkunft, Bildung oder Vorsicht", "Nur den Wohnort", "Die Intelligenz"], answer: 0, why: "«signalisiert Herkunft … verrät Bildung oder Vorsicht»." },
          { q: "Warum wirken diese Signale?", qAr: "ليه الإشارات دي بتأثر؟", options: ["Weil sie selten bewusst gesetzt werden", "Weil sie verboten sind", "Weil sie im Duden stehen"], answer: 0, why: "«werden selten bewusst gesetzt — und gerade deshalb wirken sie»." },
          { q: "Was sagt die Klage über den Sprachverfall?", qAr: "الشكوى من تدهور اللغة بتقول إيه؟", options: ["Mehr über die Sprecher als über die Sprache", "Dass die Sprache wirklich verfällt", "Dass junge Leute weniger lesen"], answer: 0, why: "«sie sagt mehr über die Sprecher aus als über die Sprache selbst»." },
          { q: "Was markiert der Widerstand gegen Wandel?", qAr: "المقاومة للتغيير بتدل على إيه؟", options: ["Wo Zugehörigkeit verhandelt wird", "Wo Grammatik unterrichtet wird", "Wo Dialekt gesprochen wird"], answer: 0, why: "«Er markiert, wo Zugehörigkeit verhandelt wird»." },
          { q: "Was verteidigt jemand, der sich über Anglizismen ärgert?", qAr: "اللي بيتضايق من الكلمات الإنجليزية بيدافع عن إيه؟", options: ["Eine Vorstellung davon, wer dazugehören soll", "Die deutsche Grammatik", "Die Rechtschreibung"], answer: 0, why: "«verteidigt selten die Grammatik; er verteidigt eine Vorstellung davon, wer dazugehören soll»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب Kommentar (١٥ إلى ١٨ جملة): «هل لازم نحمي الألماني من الكلمات الأجنبية؟» خد موقف واضح، استخدم أسلوب رسمي، وحجج مع أمثلة واعتراض.",
        minWords: 130,
        checklist: [
          { labelAr: "طرح الموضوع (Die Debatte um … / Es wird häufig behauptet)", match: ["debatte", "es wird", "behauptet", "diskussion"] },
          { labelAr: "موقف واضح (Ich halte … für / Meines Erachtens)", match: ["ich halte", "meines erachtens", "meiner auffassung", "ich bin der ansicht"] },
          { labelAr: "مثال (Beispielsweise / Ein Beispiel dafür)", match: ["beispielsweise", "ein beispiel", "zum beispiel"] },
          { labelAr: "اعتراض (Gewiss / Zwar … doch / Man könnte einwenden)", match: ["gewiss", "zwar", "einwenden", "allerdings", "freilich"] },
          { labelAr: "أسلوب اسمي (die Übernahme / die Entwicklung / das Bedürfnis)", match: ["die übernahme", "die entwicklung", "das bedürfnis", "die veränderung", "die bedeutung"] },
          { labelAr: "خاتمة (Abschließend lässt sich sagen)", match: ["abschließend", "abschliessend", "lässt sich sagen", "laesst sich sagen", "zusammenfassend"] }
        ],
        model: {
          de: "Kaum eine Debatte wird so regelmäßig geführt wie die über Fremdwörter. Es wird behauptet, der deutsche Wortschatz werde überflutet; tatsächlich stammt ein großer Teil der Alltagssprache seit Jahrhunderten aus anderen Sprachen.\nMeines Erachtens greift die Frage zu kurz, wenn sie nur den Wortschatz betrachtet. Entscheidend ist, ob eine Sprache in der Lage bleibt, präzise zu unterscheiden. Die Übernahme von «Team» hat «Mannschaft» nicht ersetzt, sondern ergänzt — ein Gewinn an Nuance.\nGewiss gibt es Bereiche, in denen Anglizismen vor allem Prestige vermitteln und Verständigung erschweren; in der Verwaltung ist das ein echtes Problem. Man könnte einwenden, Sprachpflege sei ohnehin wirkungslos. Doch es geht nicht um Verbote, sondern um Sorgfalt im öffentlichen Sprachgebrauch.\nAbschließend lässt sich sagen: Eine Sprache, die sich abschottet, verliert an Ausdruckskraft, nicht an Identität.",
          ar: "قليل ما فيه جدل بيتكرر زي الجدل عن الكلمات الأجنبية. فيه ناس بتقول إن المفردات الألمانية بتغرق؛ والحقيقة إن جزء كبير من لغة الحياة اليومية جاي من لغات تانية من قرون. في رأيي السؤال بيبقى ناقص لو بصّ على المفردات بس. المهم هل اللغة لسه قادرة تفرّق بدقة. استعارة «Team» ما شالتش «Mannschaft»، لكن ضافت — ده مكسب في الدقة. صحيح فيه مجالات الكلمات الإنجليزية فيها بتدي برستيج وبتصعّب الفهم؛ في الإدارة دي مشكلة حقيقية. ممكن حد يعترض ويقول إن حماية اللغة مش مؤثرة. بس الموضوع مش منع، الموضوع دقة في الاستخدام العام. وخلاصة القول: اللغة اللي بتتقفل على نفسها بتخسر قدرتها على التعبير، مش هويتها."
        },
        tipsAr: [
          "A C1 بتحتاج تنوّع في الروابط: gewiss … doch، zwar … allerdings، freilich، insofern.",
          "الاعتراض المنظم: «Man könnte einwenden, dass …» ثم رد: «Dem ist entgegenzuhalten, dass …»",
          "الاسمية بترفع المستوى: «die Übernahme», «die Verdrängung», «das Bedürfnis nach …»"
        ]
      },
      nachsprechen: {
        introAr: "جمل C1: طويلة، فيها اعتراض وجملة ثانوية. كرّرها ٣ مرات ببطء الأول.",
        items: [
          { de: "Was verschwindet, ist die kleinräumige Mundart; was bleibt, ist eine regionale Färbung.", ar: "اللي بيختفي هو اللهجة المحلية الضيقة، واللي بيفضل صبغة إقليمية.", hintAr: "جملتين متوازيتين — خد وقفة عند الفاصلة المنقوطة." },
          { de: "Sie erfüllt eine Funktion: Verständigung über große Distanzen.", ar: "هي بتأدي وظيفة: التفاهم على مسافات كبيرة.", hintAr: "«Verständigung» = فِرشتِنديجونج." },
          { de: "Wer sich über Anglizismen ärgert, verteidigt selten die Grammatik.", ar: "اللي بيتضايق من الكلمات الإنجليزية نادرًا بيدافع عن القواعد.", hintAr: "«sich ärgern über» + Akkusativ." },
          { de: "Der Duden dokumentiert den Gebrauch, er schreibt ihn nicht vor.", ar: "دودن بيوثّق الاستخدام، مش بيفرضه.", hintAr: "«vorschreiben» = يفرض/يأمر." },
          { de: "Diese Klage ist älter als das Telefon.", ar: "الشكوى دي أقدم من التليفون.", hintAr: "جملة قصيرة قوية — انطقها بثقة." }
        ]
      },
      umgangssprache: {
        introAr: "تعبيرات اصطلاحية (Redewendungen) لازم تفهمها بالظبط.",
        items: [
          { std: "Das ist nicht meine Angelegenheit.", coll: "Das ist nicht mein Bier.", ar: "ده مش شغلي", noteAr: "تعبير عامي مشهور، بين الأصحاب بس." },
          { std: "Du machst Witze.", coll: "Du nimmst mich auf den Arm.", ar: "إنت بتهزر معايا", noteAr: "حرفيًا «شايلني على دراعك»." },
          { std: "Das ist üblich.", coll: "Das ist gang und gäbe.", ar: "ده عادي ومنتشر", noteAr: "تعبير ثابت، مستواه أعلى شوية من العامية العادية." },
          { std: "Ich habe genug davon.", coll: "Ich habe die Nase voll.", ar: "زهقت خلاص", noteAr: "حرفيًا «مناخيري اتملت»." },
          { std: "Er redet nicht direkt.", coll: "Er redet um den heißen Brei.", ar: "بيلف ويدور", noteAr: "حرفيًا «بيتكلم حوالين العصيدة السخنة»." },
          { std: "Das ist unerhört.", coll: "Das geht auf keine Kuhhaut.", ar: "ده كتير ومش معقول", noteAr: "تعبير قديم لكنه لسه مستخدم." }
        ]
      }
    },
    /* ================= 2 ================= */
    {
      id: "c1-m2", n: "02", de: "Wirtschaft & Verantwortung", ar: "الاقتصاد والمسؤولية",
      goal: "تفهم نقاش اقتصادي/أخلاقي، وتكتب Stellungnahme رسمي بلغة دقيقة.",
      hoeren: {
        title: "Podium: Das Lieferkettengesetz", titleAr: "ندوة: قانون سلاسل التوريد",
        introAr: "جزء من ندوة تلفزيونية. لاحظ الردود الرسمية والكلام المنقول.",
        lines: [
          { who: "Moderation", de: "Meine Damen und Herren, wir diskutieren heute über das Lieferkettengesetz. Herr Brandt, ist das Gesetz ein Erfolg?", ar: "سيداتي سادتي، بنناقش النهاردة قانون سلاسل التوريد. أستاذ براندت، القانون ده نجاح؟" },
          { who: "Brandt", de: "Es ist ein Anfang. Unternehmen müssen jetzt nachweisen, dass sie Menschenrechte in ihrer Lieferkette prüfen. Das ist ein Fortschritt.", ar: "هو بداية. الشركات بقت لازم تثبت إنها بتراجع حقوق الإنسان في سلسلة التوريد. ده تقدم." },
          { who: "Moderation", de: "Kritiker sagen, es sei zu bürokratisch.", ar: "المنتقدين بيقولوا إنه بيروقراطي جدًا." },
          { who: "Brandt", de: "Bürokratie ist ein Argument, das immer dann kommt, wenn Rechte teuer werden. Ich würde entgegnen: Wer nicht dokumentieren kann, woher seine Ware kommt, kennt sein Geschäft nicht.", ar: "البيروقراطية حجة بتظهر كل ما الحقوق تبقى مكلفة. وأنا برد: اللي مش قادر يوثّق بضاعته جاية منين، مش عارف شغله." },
          { who: "Moderation", de: "Und was gilt für kleine Firmen?", ar: "والشركات الصغيرة وضعها إيه؟" },
          { who: "Brandt", de: "Für sie gelten Erleichterungen. Man hätte allerdings früher anfangen sollen, die Verwaltung zu digitalisieren.", ar: "ليها تسهيلات. بس كان المفروض نبدأ بدري نرقمن الإدارة." },
          { who: "Moderation", de: "Was empfehlen Sie politisch?", ar: "بتنصح بإيه سياسيًا؟" },
          { who: "Brandt", de: "Man müsse die Sorgfaltspflicht ausweiten, statt sie zu verwässern — und gleichzeitig Beratungsangebote finanzieren.", ar: "لازم نوسّع واجب العناية بدل ما نضعّفه — وفي نفس الوقت نمول برامج استشارية." }
        ],
        questions: [
          { q: "Worüber diskutiert die Runde?", qAr: "الندوة بتناقش إيه؟", options: ["Das Lieferkettengesetz", "Die Steuerreform", "Den Mindestlohn"], answer: 0, why: "«wir diskutieren heute über das Lieferkettengesetz»." },
          { q: "Was müssen Unternehmen nachweisen?", qAr: "الشركات لازم تثبت إيه؟", options: ["Dass sie Menschenrechte in der Lieferkette prüfen", "Dass sie Gewinn machen", "Dass sie im Ausland produzieren"], answer: 0, why: "«dass sie Menschenrechte in ihrer Lieferkette prüfen»." },
          { q: "Wie reagiert Brandt auf den Bürokratie-Einwand?", qAr: "براندت رد على حجة البيروقراطية إزاي؟", options: ["Er hält dagegen, dass man sein Geschäft kennen muss.", "Er stimmt voll zu.", "Er weicht aus."], answer: 0, why: "«Ich würde entgegnen: Wer nicht dokumentieren kann … kennt sein Geschäft nicht»." },
          { q: "Was gilt für kleine Firmen?", qAr: "الشركات الصغيرة ليها إيه؟", options: ["Erleichterungen", "Strengere Regeln", "Gar keine Regeln"], answer: 0, why: "«Für sie gelten Erleichterungen»." },
          { q: "Was empfiehlt Brandt politisch?", qAr: "بينصح بإيه سياسيًا؟", options: ["Die Sorgfaltspflicht ausweiten", "Das Gesetz abschaffen", "Mehr Bürokratie aufbauen"], answer: 0, why: "«Man müsse die Sorgfaltspflicht ausweiten, statt sie zu verwässern»." }
        ]
      },
      lesen: {
        title: "Verantwortung als Standortfrage", titleAr: "المسؤولية كمسألة تنافسية",
        introAr: "نص اقتصادي بأسلوب رسمي: جمل اسمية، صيغة مجهولة، وكلام منقول.",
        text: [
          "Unternehmen werden heute nicht mehr nur an ihren Finanzzahlen gemessen. Investoren, Kunden und nicht zuletzt Beschäftigte fragen danach, unter welchen Bedingungen produziert wird. Wer darauf keine Antwort hat, verliert an Glaubwürdigkeit — und langfristig an Wert.",
          "Die Regulierung hat diese Entwicklung beschleunigt, nicht ausgelöst. Zwar wird über den bürokratischen Aufwand geklagt, doch die Zahl der Unternehmen, die ihre Lieferketten freiwillig transparent machen, ist gestiegen. Offenbar wird Transparenz inzwischen als Wettbewerbsvorteil begriffen und nicht bloß als Pflicht.",
          "Kritisch bleibt, dass Kontrollen oft an der ersten Grenze enden. Solange Vorprodukte aus Regionen stammen, in denen Arbeitsrechte kaum durchgesetzt werden können, bleibt jede Prüfung Stichprobe. Eine ehrliche Bilanz würde einräumen, dass Sorgfaltspflicht kein Zustand ist, sondern ein Verfahren, das ständig nachjustiert werden muss."
        ],
        glossary: [
          { de: "die Glaubwürdigkeit", ar: "المصداقية" }, { de: "die Sorgfaltspflicht", ar: "واجب العناية" },
          { de: "die Stichprobe", ar: "عينة عشوائية" }, { de: "einräumen", ar: "يعترف بـ" },
          { de: "nachjustieren", ar: "يعاير من جديد" }, { de: "der Wettbewerbsvorteil", ar: "ميزة تنافسية" }
        ],
        questions: [
          { q: "Woran werden Unternehmen heute gemessen?", qAr: "الشركات بتتقاس على إيه النهاردة؟", options: ["Nicht nur an Finanzzahlen", "Nur am Gewinn", "Nur an der Größe"], answer: 0, why: "«nicht mehr nur an ihren Finanzzahlen»." },
          { q: "Was hat die Regulierung bewirkt?", qAr: "التنظيم عمل إيه؟", options: ["Sie hat die Entwicklung beschleunigt.", "Sie hat die Entwicklung ausgelöst.", "Sie hat nichts verändert."], answer: 0, why: "«Die Regulierung hat diese Entwicklung beschleunigt, nicht ausgelöst»." },
          { q: "Wie wird Transparenz inzwischen verstanden?", qAr: "الشفافية بقت بتُفهم إزاي؟", options: ["Als Wettbewerbsvorteil", "Nur als Pflicht", "Als Marketingtrick"], answer: 0, why: "«als Wettbewerbsvorteil begriffen und nicht bloß als Pflicht»." },
          { q: "Was bleibt kritisch?", qAr: "إيه اللي لسه مشكلة؟", options: ["Kontrollen enden oft an der ersten Grenze.", "Es gibt zu viele Kontrollen.", "Die Preise steigen zu stark."], answer: 0, why: "«Kontrollen oft an der ersten Grenze enden»." },
          { q: "Was ist die Sorgfaltspflicht laut Text?", qAr: "واجب العناية إيه حسب النص؟", options: ["Ein Verfahren, das ständig nachjustiert werden muss", "Ein einmaliger Zustand", "Eine freiwillige Leistung"], answer: 0, why: "«kein Zustand ist, sondern ein Verfahren, das ständig nachjustiert werden muss»." }
        ]
      },
      schreiben: {
        promptAr: "اكتب Stellungnahme رسمية (١٦ إلى ٢٠ جملة) ردًا على سؤال: «هل لازم الشركات تتحمل مسؤولية قانونية عن ظروف الإنتاج عند مورديها؟» استخدم أسلوب رسمي وحجج متوازنة.",
        minWords: 140,
        checklist: [
          { labelAr: "مقدمة محايدة (Die Frage, ob … / Ausgangspunkt ist)", match: ["die frage", "ausgangspunkt", "es ist umstritten", "kontrovers"] },
          { labelAr: "حجة مؤيدة (Dafür spricht / Befürworter argumentieren)", match: ["dafür spricht", "dafuer spricht", "befürworter", "befuerworter", "ein vorteil"] },
          { labelAr: "حجة معارضة (Gegenposition / Einwenden ließe sich)", match: ["gegenposition", "einwenden", "kritiker", "nachteil", "allerdings"] },
          { labelAr: "تقييم (Abzuwägen ist / Entscheidend ist)", match: ["abzuwägen", "abzuwiegen", "entscheidend ist", "letztlich"] },
          { labelAr: "أسلوب رسمي اسمي (die Verantwortung / die Umsetzung / die Kontrolle)", match: ["die verantwortung", "die umsetzung", "die kontrolle", "die prüfung", "die vorgabe"] },
          { labelAr: "خاتمة (Abschließend / Im Ergebnis)", match: ["abschließend", "abschliessend", "im ergebnis", "zusammenfassend"] }
        ],
        model: {
          de: "Die Frage, ob Unternehmen für die Bedingungen bei ihren Zulieferern rechtlich haften sollten, ist umstritten. Dafür spricht, dass Verantwortung nur dann wirksam wird, wenn sie überprüfbar ist: Freiwillige Selbstverpflichtungen haben in der Vergangenheit kaum zu Veränderungen geführt.\nGegenpositionen verweisen auf den Aufwand, der besonders mittelständische Betriebe belastet, sowie auf die begrenzten Einflussmöglichkeiten gegenüber internationalen Konzernen. Einwenden ließe sich zudem, dass Kontrollen vor Ort häufig an fehlenden Kapazitäten scheitern.\nAbzuwägen ist daher, wie weit eine Haftung reichen kann, ohne Betriebe zu überfordern. Entscheidend ist weniger die Haftung selbst als ihre Umsetzung: klare Vorgaben, digitale Nachweise und finanzierte Beratung wären wirksamer als zusätzliche Berichtspflichten.\nIm Ergebnis halte ich eine gestufte Haftung für sinnvoll — verbindlich dort, wo Einfluss besteht, und unterstützend dort, wo er fehlt.",
          ar: "سؤال إن الشركات تتحمل مسؤولية قانونية عن ظروف مورديها محل جدل. اللي بيأيد بيقول إن المسؤولية مش بتشتغل غير لما تبقى قابلة للفحص: التعهدات الطوعية في الماضي ما عملتش تغيير يذكر. والموقف المعارض بيشاور على العبء، خصوصًا على الشركات المتوسطة، وعلى حدود التأثير أمام الشركات العالمية. وممكن كمان نعترض إن التفتيش الميداني بيفشل بسبب نقص القدرات. فالمطلوب نوازن بين مدى المسؤولية ومنع إرهاق الشركات. والمهم مش المسؤولية نفسها قد تنفيذها: قواعد واضحة، إثباتات رقمية، واستشارات ممولة هتبقى أنجع من تقارير إضافية. وفي المحصلة أنا شايف مسؤولية متدرجة منطقية — ملزمة حيث فيه تأثير، ومساندة حيث مفيش."
        },
        tipsAr: [
          "أسلوب Stellungnahme: موضوع → حجج مؤيدة → معارضة → موازنة → نتيجة.",
          "صيغ C1: «Einwenden ließe sich, dass …»، «Abzuwägen ist, ob …»، «Dem ist entgegenzuhalten, dass …».",
          "الحياد الأسلوبي: بدل «ich finde es schlecht» استخدم «es erscheint fraglich, ob …»"
        ]
      },
      nachsprechen: {
        introAr: "جمل رسمية طويلة. كرّرها ٣ مرات، وقّف عند كل فاصلة.",
        items: [
          { de: "Unternehmen werden heute nicht mehr nur an ihren Finanzzahlen gemessen.", ar: "الشركات النهاردة مبقتش بتتقاس على أرقامها المالية بس.", hintAr: "«gemessen werden» = يُقاس بـ — صيغة مجهولة." },
          { de: "Die Regulierung hat diese Entwicklung beschleunigt, nicht ausgelöst.", ar: "التنظيم سرّع التطور ده، مش هو اللي بدأه.", hintAr: "التقابل بين beschleunigt وausgelöst هو مفتاح المعنى." },
          { de: "Man müsse die Sorgfaltspflicht ausweiten, statt sie zu verwässern.", ar: "لازم نوسّع واجب العناية بدل ما نضعّفه.", hintAr: "Konjunktiv I: müsse — كلام منقول." },
          { de: "Wer nicht dokumentieren kann, woher seine Ware kommt, kennt sein Geschäft nicht.", ar: "اللي مش قادر يوثّق بضاعته جاية منين، مش عارف شغله.", hintAr: "جملة ثانوية جوه جملة ثانوية — خد نفس." },
          { de: "Sorgfaltspflicht ist kein Zustand, sondern ein Verfahren.", ar: "واجب العناية مش حالة، هو إجراء مستمر.", hintAr: "«nicht … sondern» = مش… بل." }
        ]
      },
      umgangssprache: {
        introAr: "تعبيرات الشغل والاجتماعات (بتتقال في البيزنس اليومي).",
        items: [
          { std: "Insgesamt betrachtet.", coll: "Unter dem Strich.", ar: "في المحصلة النهائية", noteAr: "«unter dem Strich» من المحاسبة = الصافي." },
          { std: "Wir müssen alle einbeziehen.", coll: "Wir müssen alle ins Boot holen.", ar: "لازم نشرك الكل", noteAr: "«ins Boot holen» = يضم حد لفريق." },
          { std: "Wir verhandeln gleichberechtigt.", coll: "Wir reden auf Augenhöhe.", ar: "بنتكلم على نفس المستوى", noteAr: "«auf Augenhöhe» تعبير شائع في البيزنس." },
          { std: "Das Problem wurde aufgeschoben.", coll: "Das wurde auf die lange Bank geschoben.", ar: "الموضوع اتسوّف", noteAr: "حرفيًا «اتحط على الدكة الطويلة»." },
          { std: "Bitte seien Sie konkret.", coll: "Butter bei die Fische!", ar: "كلام واضح بقى!", noteAr: "تعبير شمال ألماني، مستواه عامي لكنه مستخدم في الاجتماعات." },
          { std: "Die Lage hat sich grundlegend geändert.", coll: "Das Ruder wurde rumgerissen.", ar: "الطاولة اتقلبت", noteAr: "«das Ruder rumreißen» = يغيّر المسار كله." }
        ]
      }
    }
  ],
  exam: {
    title: "Prüfung C1 — امتحان المستوى الاحترافي",
    introAr: "٢٠ سؤال: الكلام المنقول، أسلوب رسمي، بدائل المبني للمجهول، تعبيرات اصطلاحية، وتراكيب اسمية.",
    minutes: 45,
    passMark: 60,
    questions: [
      { type: "mcq", de: "Der Minister erklärte, die Reform ___ notwendig.", ar: "الوزير صرّح إن الإصلاح ضروري.", options: ["sei", "ist", "wäre", "war"], answer: 0, why: "الكلام المنقول بـ Konjunktiv I: sie sei notwendig." },
      { type: "mcq", de: "Er sagte, er ___ nichts davon gewusst.", ar: "هو قال إنه مكانش عارف حاجة عن الموضوع.", options: ["habe", "hat", "hätte", "hatte"], answer: 0, why: "Konjunktiv I الماضي: er habe gewusst." },
      { type: "mcq", de: "Das Problem lässt sich nicht mehr ___.", ar: "المشكلة مبقتش قابلة للحل.", options: ["ändern", "geändert", "änderte", "zu ändern"], answer: 0, why: "sich lassen + مصدر = قابل للـ." },
      { type: "mcq", de: "Die Vorschriften sind unbedingt ___ beachten.", ar: "اللوائح لازم تتطبق بشكل إلزامي.", options: ["zu", "um", "damit", "ohne"], answer: 0, why: "sein + zu + مصدر = لازم / قابل للـ." },
      { type: "mcq", de: "Die ___ Maßnahmen zeigten schnell Wirkung.", ar: "الإجراءات اللي اتخدت أثرت بسرعة.", options: ["ergriffenen", "ergriffene", "ergreifenden", "ergriffen"], answer: 0, why: "Partizip II كصفة + جمع + حالة فاعل بعد die → ergriffenen." },
      { type: "mcq", de: "___ der neuen Regelung gilt eine Übergangsfrist.", ar: "بخصوص اللائحة الجديدة فيه فترة انتقالية.", options: ["Hinsichtlich", "Trotz", "Während", "Statt"], answer: 0, why: "hinsichtlich + Genitiv = بخصوص." },
      { type: "mcq", de: "Er spricht kein Englisch, ___ Französisch.", ar: "هو ما بيتكلمش إنجليزي، ولا حتى فرنساوي.", options: ["geschweige denn", "sondern auch", "stattdessen", "zumal"], answer: 0, why: "geschweige denn = ولا حتى (تصعيد النفي)." },
      { type: "mcq", de: "Die Veranstaltung findet statt, ___ es nicht regnet.", ar: "الفعالية هتتعمل بشرط إن الدنيا مش بتمطر.", options: ["sofern", "damit", "indem", "sodass"], answer: 0, why: "sofern = بشرط أن." },
      { type: "mcq", de: "Wir sollten früh losfahren, ___ freitags viel Verkehr ist.", ar: "لازم نتحرك بدري، خصوصًا إن يوم الجمعة الزحمة كتير.", options: ["zumal", "sofern", "stattdessen", "indem"], answer: 0, why: "zumal = خصوصًا إن/خاصة أن (سبب إضافي)." },
      { type: "fill", de: "Der Vorstand hat die Verantwortung ___. (übernehmen)", ar: "مجلس الإدارة تحمّل المسؤولية.", accept: ["übernommen", "uebernommen"], why: "Partizip II من übernehmen = übernommen." },
      { type: "fill", de: "Die ___ der Reform dauert Jahre. (umsetzen)", ar: "تنفيذ الإصلاح بياخد سنين.", accept: ["Umsetzung", "umsetzung"], why: "الاشتقاق الاسمي: umsetzen → die Umsetzung." },
      { type: "mcq", de: "Bei dem Text ___ es sich um eine Analyse.", ar: "النص ده تحليل.", options: ["handelt", "geht", "ist", "wird"], answer: 0, why: "es handelt sich um = الأمر يتعلق بـ." },
      { type: "mcq", de: "Das Wetter ist zu schlecht, ___ wir wandern könnten.", ar: "الجو وحش أكتر من إننا نقدر نتمشى.", options: ["als dass", "damit", "sodass", "sofern"], answer: 0, why: "zu + صفة + als dass = أكتر من إن." },
      { type: "mcq", de: "Die Abteilung, ___ er arbeitet, wird umstrukturiert.", ar: "القسم اللي بيشتغل فيه بيتعاد هيكلته.", options: ["wo", "der", "die", "dort"], answer: 0, why: "المكان في الجملة الوصلية → wo." },
      { type: "mcq", de: "___ Sie mir bitte mitteilen, ob der Termin bleibt?", ar: "ممكن تبعتلي لو سمحت إذا كان الميعاد ثابت؟", options: ["Könnten", "Konnten", "Können Sie doch", "Würden Sie können"], answer: 0, why: "Konjunktiv II للطلب المهذب: Könnten Sie …?" },
      { type: "mcq", de: "Die Kosten belaufen sich ___ zwei Millionen Euro.", ar: "التكاليف بتوصل ٢ مليون يورو.", options: ["auf", "zu", "mit", "bei"], answer: 0, why: "sich belaufen auf + Akkusativ = يبلغ." },
      { type: "mcq", de: "Die Unterlagen müssen bis Freitag ___ werden.", ar: "الأوراق لازم تتقدم قبل الجمعة.", options: ["eingereicht", "einreichen", "eingereichen", "zu eingereicht"], answer: 0, why: "Passiv مع modal: müssen … eingereicht werden." },
      { type: "mcq", de: "Sowohl die Kosten ___ auch der Zeitplan sind unklar.", ar: "التكاليف والجدول الزمني مش واضحين.", options: ["als", "wie", "so", "und"], answer: 0, why: "sowohl … als auch = كذا وكذا." },
      { type: "match", de: "Ordne die Redewendungen zu.", ar: "وصّل التعبير الاصطلاحي بمعناه.", pairs: [{ l: "auf die lange Bank schieben", r: "aufschieben" }, { l: "ins Boot holen", r: "beteiligen" }, { l: "auf Augenhöhe", r: "gleichberechtigt" }, { l: "unter dem Strich", r: "im Ergebnis" }], why: "التعبيرات الاصطلاحية مستواها C1 لأن معناها مش من كلماتها." },
      { type: "match", de: "Ordne Nomen und Verb zu.", ar: "وصّل الاسم بالفعل اللي منه.", pairs: [{ l: "die Durchführung", r: "durchführen" }, { l: "die Berücksichtigung", r: "berücksichtigen" }, { l: "die Anwendung", r: "anwenden" }, { l: "die Entscheidung", r: "entscheiden" }], why: "الأسلوب الاسمي (Nominalstil) هو الفرق الأساسي بين B2 وC1 في الكتابة الرسمية." }
    ]
  }
};
