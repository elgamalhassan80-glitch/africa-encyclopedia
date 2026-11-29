// Deep country profiles from verified research batches (2026-11-29):
// batch1_north_v4 (8), batch2_west_v4 (15), batch3_central_v5 (9, CAF relations wording corrected),
// batch4_east_a_v2 (10), batch5_south_v2 (6), batch4_east_b_v3 (8; MDG UN-membership-date clause omitted pending primary
// resolution, US-recognition detail omitted per main review).
// Each entry: history{text,sources[]}, problems{asOf,items[],sources[]}, optional capitalNote/capitalSources/statusNote.
// problems.asOf = date of newest source for that field. Items marked (رأي) are attributed commentary.
// NOT yet wired into the atlas UI; pending final Arabic copy review + reconciliation with atlas offices/politics fields.
export type ProfileSource = { label: string; href: string };
export type CountryProfile = {
    history: { text: string; sources: ProfileSource[] };
    problems: { asOf: string; items: string[]; sources: ProfileSource[] };
    capitalNote?: string;
    capitalSources?: ProfileSource[];
    statusNote?: string;
};
export const countryProfiles: Record<string, CountryProfile> = {
  "EGY": {
    "history": {
      "text": "توحدت مصر العليا والسفلى تحت ملك واحد نحو 3100 ق.م، وتُنسب الوحدة عادة إلى الملك نعرمر، وبهذا بدأت الدولة الفرعونية التي حكمت نحو ثلاثة آلاف عام قبل أن يبدأ الحكم الأجنبي في القرن السادس ق.م. صارت القاهرة عاصمة للفاطميين في القرن العاشر وللمماليك في القرن الثالث عشر، ثم دخلت مصر الدولة العثمانية سنة 1517. حكم محمد علي مصر فعليًا من 1805 إلى 1848 ويُعد مؤسس مصر الحديثة، ومنح السلطان العثماني إسماعيل لقب «خديوي» بفرمان في 8 يونيو 1867 دون استقلال عن الدولة العثمانية. احتلتها بريطانيا ونالت استقلالها سنة 1922 مملكةً. بعد ثورة 1952 أصدر مجلس قيادة الثورة في 18 يونيو 1953 إعلان الجمهورية وتولى محمد نجيب رئاستها. عُقدت قمة كامب ديفيد في سبتمبر 1978، ووُقعت معاهدة السلام المصرية الإسرائيلية في واشنطن في 26 مارس 1979، وأكملت إسرائيل انسحابها من سيناء في 25 أبريل 1982 باستثناء طابا التي أُعيدت إلى مصر في مارس 1989. أطاحت ثورة 2011 بحسني مبارك، ثم أطاح الجيش بحكم محمد مرسي سنة 2013.",
      "sources": [
        {
          "label": "وزارة السياحة والآثار المصرية: العصر العتيق (توحيد مصر نحو 3100 ق.م)",
          "href": "https://egymonuments.gov.eg/en/historical-periods/early-dynastic-period/"
        },
        {
          "label": "المتحف البريطاني: Early Egypt",
          "href": "https://www.britishmuseum.org/collection/galleries/early-egypt"
        },
        {
          "label": "Wikipedia: Egypt (صفحة بتاريخ 19 نوفمبر 2026)",
          "href": "https://en.wikipedia.org/wiki/Egypt"
        },
        {
          "label": "Wikipedia: Muhammad Ali of Egypt",
          "href": "https://en.wikipedia.org/wiki/Muhammad_Ali_of_Egypt"
        },
        {
          "label": "Wikipedia: Khedivate of Egypt",
          "href": "https://en.wikipedia.org/wiki/Khedivate_of_Egypt"
        },
        {
          "label": "Wikipedia: Declaration of the Republic (18 يونيو 1953)",
          "href": "https://en.wikipedia.org/wiki/Declaration_of_the_Republic"
        },
        {
          "label": "رئاسة الجمهورية المصرية: متحف مجلس قيادة الثورة",
          "href": "https://www.presidency.eg/en/%D8%A7%D9%84%D8%B1%D8%A6%D8%A7%D8%B3%D8%A9/%D9%85%D8%AA%D8%AD%D9%81-%D9%85%D8%AC%D9%84%D8%B3-%D9%82%D9%8A%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%AB%D9%88%D8%B1%D8%A9/"
        },
        {
          "label": "معاهدة السلام، سلسلة معاهدات الأمم المتحدة (26 مارس 1979)",
          "href": "https://treaties.un.org/doc/Publication/UNTS/Volume%201138/volume-1138-I-17855-English.pdf"
        },
        {
          "label": "البيت الأبيض (ريغان): اكتمال الانسحاب الإسرائيلي من سيناء 25 أبريل 1982",
          "href": "https://www.reaganlibrary.gov/archives/speech/white-house-statement-israeli-withdrawal-sinai-peninsula"
        },
        {
          "label": "LA Times، 16 مارس 1989: طابا",
          "href": "https://www.latimes.com/archives/la-xpm-1989-03-16-mn-2152-story.html"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-18",
      "items": [
        "الدين العام واحتياجات التمويل ما زالت مرتفعة؛ يتوقع صندوق النقد أن تبقى احتياجات التمويل الإجمالية قرابة 40% من الناتج في المدى القريب، وتعتمد على آجال قصيرة، وتعرّض البنوك للحكومة مرتفع.",
        "التضخم: توقّع الصندوق في يوليو 2026 أن يرتفع إلى 16.7% في النصف الثاني من 2026 بسبب أسعار الطاقة وتراجع سعر الصرف، مع نمو متوقع 4.4% في 2026/27 بعد آثار الحرب الإقليمية على الاستثمار والتكاليف.",
        "البنك المركزي المصري رفع أسعار الفائدة لأول مرة منذ مارس 2024 لمواجهة عودة التضخم وضغط العملة بسبب الحرب الإقليمية (Stimson، 18 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "صندوق النقد: المراجعة السابعة لتسهيل الصندوق الممدّد (30 يوليو 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/07/30/pr26271-egypt-imf-completes-the-7th-review-under-eff-and-2nd-review-under-the-rsf/index.md"
        },
        {
          "label": "صندوق النقد: Resilience Under Pressure (21 سبتمبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/09/21/cf-resilience-under-pressure-egypts-economy-defied-expectations"
        },
        {
          "label": "Stimson: North Africa Regional Outlook (18 نوفمبر 2026)",
          "href": "https://www.stimson.org/2026/north-africa-regional-outlook-november-18-2026/"
        }
      ]
    },
    "capitalNote": "القاهرة هي العاصمة."
  },
  "MAR": {
    "history": {
      "text": "تعود الدولة المغربية إلى تأسيس الأدارسة سنة 788 على يد إدريس الأول، وتعاقبت عليها سلالات مستقلة أبرزها المرابطون والموحدون في القرنين 11 و12، ثم المرينيون والسعديون. تحكمها السلالة العلوية منذ 1631. فرضت فرنسا وإسبانيا الحماية سنة 1912، ونفت فرنسا السلطان محمد الخامس سنة 1953 فاشتدت المعارضة، وعاد سنة 1955، ونال المغرب استقلاله من فرنسا في مارس 1956. تخلت إسبانيا بعد شهر عن حمايتها في الشمال واحتفظت بسبتة ومليلية، وما زال المغرب يطالب بهما.",
      "sources": [
        {
          "label": "Wikipedia: Morocco (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Morocco"
        }
      ]
    },
    "problems": {
      "asOf": "2026-10-20",
      "items": [
        "السياسة: عيّن الملك محمد السادس في 16 أكتوبر 2026 حكومة برئاسة فاطمة الزهراء المنصوري من حزب الأصالة والمعاصرة، وهي أول امرأة ترأس الحكومة في المغرب، وكان الحزب قد فاز بأكبر عدد من المقاعد في انتخابات سبتمبر 2026 وشكّل ائتلافًا مع ثلاثة أحزاب (Al Jazeera، رأي حسن أوريد، 20 أكتوبر 2026).",
        "المشاركة: يقول كاتب المقال، المحلل السياسي حسن أوريد، إن 62% من الناخبين المؤهلين امتنعوا عن التصويت وإن هناك شكوكًا في مخالفات دون أدلة ملموسة لأن بعض المحاضر لم تُنشر (رأي).",
        "المعيشة: تتعمق أزمة غلاء المعيشة، وتواجه الحكومة بيئة اقتصادية دولية غير مواتية بارتفاع أسعار الطاقة وكلفة مدخلات قطاعات رئيسية منها الفوسفات (مجموعة OCP)، وتخشى البلاد من أثر ظاهرة النينيو بعد سبع سنوات جفاف متتالية (المصدر نفسه؛ رأي).",
        "المعارضة: ستواجه الحكومة معارضة حزب العدالة والتنمية واليسار الراديكالي، وسط اعتراض شعبي على التطبيع مع إسرائيل (المصدر نفسه؛ رأي)."
      ],
      "sources": [
        {
          "label": "Al Jazeera (رأي حسن أوريد)، 20 أكتوبر 2026",
          "href": "https://www.aljazeera.com/opinions/2026/10/20/moroccos-not-so-new-government-faces-new-challenges"
        }
      ]
    }
  },
  "DZA": {
    "history": {
      "text": "تشكلت الجزائر من مجتمعات أمازيغية ونوميدية ثم تأثرت بالفينيقيين والرومان والوندال والبيزنطيين، وانتشر الإسلام من القرن السابع. تأسست إيالة الجزائر سنة 1516 تابعة اسميًا للعثمانيين، ثم غزتها فرنسا سنة 1830 وضمتها رسميًا سنة 1848 ولم تُخضعها كليًا إلا سنة 1903. بدأت حرب التحرير في 1 نوفمبر 1954 بقيادة جبهة التحرير الوطني، وانتهت باتفاقيات إيفيان في مارس 1962 واستفتاء صوّت فيه الجزائريون بأغلبية ساحقة للاستقلال، وأُعلن الاستقلال في 5 يوليو 1962 بعد 132 سنة من الحكم الفرنسي.",
      "sources": [
        {
          "label": "Wikipedia: Algeria (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Algeria"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-19",
      "items": [
        "الاعتماد على المحروقات: نما الاقتصاد نحو 3.8% في 2025 لكن انخفاض أسعار النفط وحجم الصادرات يفرض تقوية الصمود المالي (البنك الدولي، 19 نوفمبر 2026).",
        "عجز مالي وجاري كبير وتضخم ارتفع إلى 5.2% في أبريل 2026 بعد أن كان سالبًا في سبتمبر 2025 (صندوق النقد، المادة الرابعة، 21 سبتمبر 2026).",
        "التوتر الإقليمي: قطعت الجزائر علاقاتها الدبلوماسية مع الإمارات في 10 سبتمبر 2026 (مجموعة الأزمات الدولية، 23 أكتوبر 2026)، وأقرت إرسال قوات إلى النيجر بعد محاولة الانقلاب الفاشلة في أغسطس، وهو أول انتشار عسكري خارجي منذ 1973 (Stimson عن رويترز، 18 نوفمبر 2026؛ وبحسب Soufan أعلنت الجزائر في 26 أكتوبر نشر وحدات بطلب نيامي بعد اتفاق عسكري في 21 أكتوبر)."
      ],
      "sources": [
        {
          "label": "البنك الدولي: Algeria Economic Update (19 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/11/19/algeria-using-hydrocarbon-revenues-and-fiscal-resilience"
        },
        {
          "label": "صندوق النقد: المادة الرابعة 2026 (21 سبتمبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/09/21/pr26290-algeria-imf-concludes-2026-aiv-consultation"
        },
        {
          "label": "Crisis Group: Algeria's rupture with UAE (23 أكتوبر 2026)",
          "href": "https://www.crisisgroup.org/cmt/middle-east-north-africa/algeria-united-arab-emirates/how-algerias-rupture-uae-could-roil-region"
        },
        {
          "label": "Stimson: North Africa Regional Outlook (18 نوفمبر 2026)",
          "href": "https://www.stimson.org/2026/north-africa-regional-outlook-november-18-2026/"
        },
        {
          "label": "Soufan Center (3 نوفمبر 2026)",
          "href": "https://thesoufancenter.org/intelbrief-2026-november-3/"
        }
      ]
    }
  },
  "TUN": {
    "history": {
      "text": "سكنها الأمازيغ ومنهم النوميديون، وأقام الفينيقيون قرطاج التي بلغت قوة تجارية كبرى حتى هزمها الرومان سنة 146 ق.م. فتحها العرب المسلمون في القرن السابع. حكم الحفصيون إفريقية من 1229 إلى 1574 حين استولى العثمانيون على تونس (كانت محاولة أولى سنة 1534 بقيادة خير الدين بربروس). غزتها فرنسا سنة 1881. نالت تونس استقلالها سنة 1956 مملكةً تحت الباي، وفي 25 يوليو 1957 ألغى المجلس التأسيسي الملكية وأعلن الجمهورية برئاسة الحبيب بورقيبة.",
      "sources": [
        {
          "label": "Wikipedia: Tunisia (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Tunisia"
        },
        {
          "label": "Wikipedia: Hafsid dynasty (1229–1574)",
          "href": "https://en.wikipedia.org/wiki/Hafsid_dynasty"
        },
        {
          "label": "Wikipedia: Conquest of Tunis (1574)",
          "href": "https://en.wikipedia.org/wiki/Conquest_of_Tunis_(1574)"
        },
        {
          "label": "وزارة العدل التونسية: إعلان الجمهورية 25 يوليو 1957",
          "href": "https://www.justice.gov.tn/index.php?L=3&id=437"
        },
        {
          "label": "FRUS 1955–57: إلغاء الملكية",
          "href": "https://history.state.gov/historicaldocuments/frus1955-57v18/d255"
        },
        {
          "label": "AUC Press: Genesis of an Ottoman Province in the Maghreb (فتح 1534)",
          "href": "https://aucpress.com/9789774169892/"
        }
      ]
    },
    "problems": {
      "asOf": "2026-10-29",
      "items": [
        "الديون والعجز: ثبّتت فيتش تصنيف تونس عند B- بنظرة مستقرة في 8 سبتمبر 2026 مع إشارتها إلى ارتفاع الدين الحكومي والعجز.",
        "الطاقة والمياه: في صيف 2026 تعذّر على الدولة تأمين الكهرباء، وانقطعت محطات ضخ مياه الشرب، واندلعت احتجاجات في الولايات الـ24 بحسب المرصد الاجتماعي التونسي: 1101 تحرك في يوليو و1093 في أغسطس (Arab Center DC، 29 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "Fitch: Affirms Tunisia at B- (8 سبتمبر 2026)",
          "href": "https://www.fitchratings.com/research/sovereigns/fitch-affirms-tunisia-at-b-outlook-stable-08-09-2026"
        },
        {
          "label": "Arab Center DC: Tunisia's Authoritarian Bargain Runs Dry (29 أكتوبر 2026)",
          "href": "https://arabcenterdc.org/resource/tunisias-authoritarian-bargain-runs-dry/"
        }
      ]
    }
  },
  "LBY": {
    "history": {
      "text": "سكنها الأمازيغ منذ العصر البرونزي المتأخر، وحكمتها الفينيقيون والإغريق والرومان، ثم جاء الإسلام في القرن السابع. حكم العثمانيون طرابلس منذ 1551 إلى أن احتلت إيطاليا ليبيا بعد حرب 1911، وأقامت مستعمرتي طرابلس وبرقة ثم وحدتهما سنة 1934. خضعت لاحتلال الحلفاء بين 1943 و1951، ونالت الاستقلال سنة 1951 مملكةً متحدة (سُميت المملكة الليبية سنة 1963). حكم معمر القذافي 42 عامًا حتى سقوطه ومقتله في حرب 2011، ومنذ 2014 تنازعت سلطتان على الحكم، في طرابلس وطبرق، مع ميليشيات.",
      "sources": [
        {
          "label": "Wikipedia: Libya (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Libya"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الانقسام السياسي: ما زال الصراع «مجمّدًا»؛ لا اتفاق بين الأطراف على مسار جديد، وطرابلس لا تسيطر على أجزاء واسعة من البلاد، وقوى أجنبية متمركزة على الأرض (Al-Monitor، 24 نوفمبر 2026).",
        "الانتخابات: تحدثت البعثة الأممية أمام مجلس الأمن في 14 أكتوبر 2026 عن تقدم نحو توحيد المؤسسات وإجراء الانتخابات، لكنها دعت إلى محاسبة المعرقلين ووصفت الوضع الاقتصادي والأمني بالهش.",
        "الاقتصاد: إنفاق عام مفرط وتراجع سعر الدينار وتآكل القدرة الشرائية، وتهريب الوقود وغسل الأموال يستنزفان مليارات الدولارات (UNSMIL، 10 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Al-Monitor: Libya's messy frozen conflict (24 نوفمبر 2026)",
          "href": "https://www.al-monitor.com/originals/2026/11/explainer-libyas-messy-frozen-conflict"
        },
        {
          "label": "الأمم المتحدة: إحاطة مجلس الأمن عن ليبيا (14 أكتوبر 2026)",
          "href": "https://press.un.org/en/2026/sc16477.doc.htm"
        },
        {
          "label": "UNSMIL: Economic Working Group (10 نوفمبر 2026)",
          "href": "https://unsmil.unmissions.org/en/news/unsmil-hosts-economic-working-group-plenary-on-strengthening-libyas-economic-and"
        }
      ]
    },
    "capitalNote": "طرابلس هي العاصمة وأكبر المدن (ويكيبيديا، صفحة بتاريخ 2026)."
  },
  "SDN": {
    "history": {
      "text": "شهدت أرض السودان حضارات كرمة وكوش والممالك النوبية المسيحية (نوباتيا والمقرة وعلوة)، واستقر العرب الرحّل فيها بين القرنين 14 و15، وسادت سلطنة الفونج وسلطنة دارفور. غزاها المصريون في عهد أسرة محمد علي في القرن التاسع عشر، ثم قامت الثورة المهدية التي هزمتها قوة مصرية بريطانية مشتركة. في 1899 اتفقت مصر وبريطانيا على حكم ثنائي (الحكم الثنائي) كانت فيه بريطانيا الحاكم الفعلي. بعد ثورة مصر 1952 جعل محمد نجيب استقلال السودان أولوية، وأُعلن السودان دولة مستقلة في 1 يناير 1956.",
      "sources": [
        {
          "label": "Wikipedia: Sudan (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Sudan"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-20",
      "items": [
        "الحرب في عامها الرابع: يوثّق تقرير مفوضية حقوق الإنسان الأممية استهداف المدنيين وهجمات عشوائية وعنفًا جنسيًا واعتقالات تعسفية وإخفاءً قسريًا (20 نوفمبر 2026).",
        "حرب المسيّرات والكهرباء: 15 محطة فرعية على الأقل تعرضت لهجمات مسيّرات منذ أكتوبر 2026، ما دفع الشبكة قرب الانهيار (Soufan Center، 4 نوفمبر 2026).",
        "الحكومة عادت إلى الخرطوم في يناير 2026 بعد نحو ثلاث سنوات من العمل من بورتسودان."
      ],
      "sources": [
        {
          "label": "OHCHR: Sudan, a fourth year of war (20 نوفمبر 2026)",
          "href": "https://www.ohchr.org/en/stories/2026/11/sudan-fourth-year-war-brings-mounting-suffering-civilians"
        },
        {
          "label": "Soufan Center IntelBrief (4 نوفمبر 2026)",
          "href": "https://thesoufancenter.org/intelbrief-2026-november-4/"
        },
        {
          "label": "BBC (11 يناير 2026)",
          "href": "https://www.bbc.com/news/articles/ckgn5g90lggo"
        }
      ]
    },
    "capitalNote": "الخرطوم؛ عادت الحكومة إليها يناير 2026 بعد العمل من بورتسودان، واجتمع مجلس الوزراء فيها في 25 يناير 2026.",
    "capitalSources": [
      {
        "label": "Sudan Tribune (26 يناير 2026)",
        "href": "https://sudantribune.com/article/309834"
      }
    ]
  },
  "MRT": {
    "history": {
      "text": "استعمرتها فرنسا في مطلع القرن العشرين ضمن أفريقيا الغربية الفرنسية، واستقلت سنة 1960. شهدت منذ ذلك انقلابات متكررة وفترات حكم عسكري، منها انقلاب 2008 بقيادة الجنرال محمد ولد عبد العزيز الذي فاز في انتخابات 2009 و2014. وخلفه الجنرال محمد ولد الغزواني بعد انتخابات 2019 فيما وُصف بأنه أول انتقال سلمي للسلطة منذ الاستقلال.",
      "sources": [
        {
          "label": "Wikipedia: Mauritania (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Mauritania"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "استقرار سياسي نادر في الساحل: ركيزته إعادة انتخاب الغزواني سنة 2024 وبرنامج إصلاح بدعم الصندوق، لكن نموذج النمو يعتمد على ريع التعدين: الحديد والذهب والغاز الطبيعي حديثًا (AFD، 25 نوفمبر 2026).",
        "العبودية: قدّر مؤشر الرق العالمي 2023 نحو 149 ألف شخص في ظروف الرق (32 لكل ألف) بحسب ويكيبيديا؛ تقدير لا إحصاء حكومي.",
        "احتجاجات ما بعد انتخابات 2024: قال Crisis Group إن اضطرابات ما بعد الانتخابات أوقعت عدة قتلى بعد أن عارضت المعارضة إعادة انتخاب الغزواني (يوليو 2024؛ مصدر أقدم)."
      ],
      "sources": [
        {
          "label": "AFD: Mauritanie (25 نوفمبر 2026)",
          "href": "https://www.afd.fr/fr/ressources/mauritanie-resilience-et-consolidation-macroeconomique-lepreuve-de-vulnerabilites"
        },
        {
          "label": "Crisis Group: Mauritania",
          "href": "https://www.crisisgroup.org/middle-east-north-africa/north-africa/mauritania"
        },
        {
          "label": "Wikipedia: Mauritania (يذكر Global Slavery Index 2023)",
          "href": "https://en.wikipedia.org/wiki/Mauritania"
        }
      ]
    }
  },
  "ESH": {
    "history": {
      "text": "استعمرت إسبانيا الإقليم باسم «الصحراء الإسبانية». في ديسمبر 1974 طلبت الجمعية العامة للأمم المتحدة رأيًا استشاريًا من محكمة العدل الدولية، وفي 16 أكتوبر 1975 رأت المحكمة أن الإقليم لم يكن أرضًا خلاء (terra nullius) وقت الاستعمار الإسباني، وأنه كانت هناك روابط ولاء قانونية بين سلطان المغرب وبعض قبائل الإقليم وحقوق ارتبطت بالكيان الموريتاني، لكنها لم تجد روابط قانونية من طبيعة تؤثر في تطبيق قرار الجمعية العامة 1514 وفي مبدأ تقرير المصير. بعد انسحاب إسبانيا اندلع نزاع أعلنت فيه جبهة البوليساريو الجمهورية العربية الصحراوية الديمقراطية، وقُسّم الإقليم بين المغرب وموريتانيا في أبريل 1976، وانسحبت موريتانيا سنة 1979 وبقي المغرب مسيطرًا فعليًا على معظم الإقليم ومدنه الكبرى. أُبرمت هدنة برعاية الأمم المتحدة سنة 1991 ولم يُجرَ الاستفتاء المخطط.",
      "sources": [
        {
          "label": "محكمة العدل الدولية: الصحراء الغربية، رأي استشاري 16 أكتوبر 1975",
          "href": "https://www.icj-cij.org/case/61"
        },
        {
          "label": "Wikipedia: Western Sahara (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Western_Sahara"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-20",
      "items": [
        "انتهاء بعثة المينورسو: في 30 أكتوبر 2026 فشل مجلس الأمن في اعتماد مشروع قرار أمريكي لتجديد الولاية (11 مؤيدًا مقابل صوت واحد هو روسيا وامتناع الصين وباكستان والصومال، أي فيتو روسي)، وفشل كذلك مشروع روسي لتمديد سنة بتأييد 3 أصوات ومعارضة 1 وامتناع 11 (بيان الأمم المتحدة 30 أكتوبر 2026). انتهت الولاية في 31 أكتوبر (مركز أخبار الأمم المتحدة لحفظ السلام، 1 نوفمبر 2026)، وتوقفت المراقبة العسكرية في المنطقة العازلة وبدأ سحب البعثة (Crisis Group، 20 نوفمبر 2026).",
        "خلفية القرار: كان القرار 2797 (31 أكتوبر 2025، 11 مؤيدًا وامتناع 3) قد مدد الولاية حتى 31 أكتوبر 2026 وأعرب عن دعم المفاوضات على أساس مقترح الحكم الذاتي المغربي (الأمم المتحدة).",
        "موقف الطرفين: يريد المغرب الحفاظ على سيادته بمقترح الحكم الذاتي، وتتمسك جبهة البوليساريو بالاستفتاء على تقرير المصير مع الاستقلال خيارًا (Crisis Group، 20 نوفمبر 2026؛ UN القرار 2797).",
        "الوضع القانوني: الأمم المتحدة تصنف الإقليم غير متمتع بالحكم الذاتي، والصحراء الغربية ممثلة في الاتحاد الأفريقي عبر الجمهورية الصحراوية (ويكيبيديا)."
      ],
      "sources": [
        {
          "label": "الأمم المتحدة: مجلس الأمن يفشل في تجديد المينورسو (30 أكتوبر 2026)",
          "href": "https://press.un.org/en/2026/sc16498"
        },
        {
          "label": "الأمم المتحدة لحفظ السلام (1 نوفمبر 2026)",
          "href": "https://peacekeeping.un.org/en/news/western-sahara-un-stands-ready-to-keep-supporting-peace-efforts-as-minurso"
        },
        {
          "label": "Crisis Group (20 نوفمبر 2026)",
          "href": "https://www.crisisgroup.org/qna/middle-east-north-africa/western-sahara/what-withdrawal-un-mission-means-western-sahara"
        },
        {
          "label": "الأمم المتحدة: القرار 2797 (31 أكتوبر 2025)",
          "href": "https://press.un.org/en/2025/sc16208.doc.htm"
        },
        {
          "label": "mandates.un.org: S/RES/2797 (2025)",
          "href": "https://mandates.un.org/mandate/S/RES/2797(2025)"
        },
        {
          "label": "Wikipedia: Western Sahara",
          "href": "https://en.wikipedia.org/wiki/Western_Sahara"
        }
      ]
    },
    "statusNote": "إقليم غير متمتع بالحكم الذاتي بحسب الأمم المتحدة؛ المغرب والجمهورية الصحراوية يتنازعان السيادة."
  },
  "NGA": {
    "history": {
      "text": "وُجدت في أرض نيجيريا ثقافات ودول قديمة منذ الألفية الثانية قبل الميلاد، منها ثقافة نوك (نحو 1500 ق.م)، وممالك الهوسا في الشمال ومملكة الإيدو (بنين) في الجنوب ومملكة نري عند الإيغبو وإمبراطورية أويو لشعب اليوروبا في الجنوب الغربي، ثم خلافة سوكوتو في أوائل القرن التاسع عشر. بدأت الدولة الحديثة بالاستعمار البريطاني واتخذت شكلها الحالي بدمج محميتي جنوب نيجيريا وشمالها سنة 1914. نالت الاستقلال اتحادًا فدراليًا في 1 أكتوبر 1960، وشهدت حربًا أهلية بين 1967 و1970 ثم سلسلة حكومات عسكرية، وعادت البلاد إلى الحكم المدني سنة 1999.",
      "sources": [
        {
          "label": "Wikipedia: Nigeria (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Nigeria"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "الأمن: يقول محللون ومعارضون إن الرئيس تينوبو، مثل أسلافه، لم يحقق وعده بإنهاء انعدام الأمن في الشمال، وأكثر من 50% من المستطلعين لا يوافقون على أدائه (Al Jazeera، 25 نوفمبر 2026).",
        "الأسعار: تباطأ التضخم إلى 15.39% في أغسطس 2026 من 23.14% في أغسطس 2025، والتضخم الغذائي 19.57% (Guardian Nigeria، 12 أكتوبر 2026).",
        "السياسة: أطلق تينوبو برنامج إعادة انتخابه في نوفمبر 2026 ويستهدف نموًا 6% سنويًا بحلول 2031 و78 ألف عنصر أمن إضافي و200 ألف وحدة سكنية ميسرة (BBC، 12 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Al Jazeera (25 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/25/nigerias-tinubu-pledges-to-bring-peace-to-insurgency-hit-northeast-region"
        },
        {
          "label": "BBC (12 نوفمبر 2026)",
          "href": "https://www.bbc.co.uk/news/articles/ck5ynyw527wdo"
        },
        {
          "label": "Guardian Nigeria (12 أكتوبر 2026)",
          "href": "https://guardian.ng/nigerian/what-are-the-current-issues-in-nigeria/"
        }
      ]
    }
  },
  "GHA": {
    "history": {
      "text": "ظهرت أولى الممالك في غانا: بونومان في الجنوب في القرن 11 ودغبون في الشمال، ثم إمبراطورية الأشانتي وممالك الأكان. نافس البرتغاليون ثم أوروبيون آخرون على التجارة منذ القرن 15 إلى أن سيطرت بريطانيا على الساحل في القرن 19، وضمت أربعة أقاليم استعمارية: ساحل الذهب وأشانتي والأقاليم الشمالية وتوغولاند البريطانية. أصبحت غانا في 6 مارس 1957 دومينيون مستقلًا في الكومنولث. وبرز دور الرئيس كوامي نكروما في حركات التحرر والوحدة الأفريقية.",
      "sources": [
        {
          "label": "Wikipedia: Ghana (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Ghana"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "برنامج صندوق النقد: توصل خبراؤه إلى اتفاق على المراجعة الأولى لأداة تنسيق السياسات 36 شهرًا ووصف الأداء بأنه مرضٍ بوجه عام، مع الدعوة إلى زيادة الاحتياطيات والإيرادات (5 نوفمبر 2026).",
        "الحوكمة: يشدد الصندوق على إقرار قانون سلوك الموظفين العموميين وخطة مكافحة الفساد الثانية ورقابة أقوى على الشركات الحكومية (7 نوفمبر 2026).",
        "الميزانية: تقول المعارضة في البرلمان إن فجوة إنفاق نحو 20 مليار سيدي بين الموازنة والمصروف حتى أكتوبر تختفي خلف الفائض المعلن (3news، 24 نوفمبر 2026؛ رأي معارض)."
      ],
      "sources": [
        {
          "label": "GNA (5 نوفمبر 2026)",
          "href": "https://gna.org.gh/2026/11/imf-backs-ghana-first-pci-review-urges-more-reserves-revenue/"
        },
        {
          "label": "GhanaWeb (7 نوفمبر 2026)",
          "href": "https://www.ghanaweb.com/GhanaHomePage/business/IMF-urges-Ghana-to-sustain-reforms-amid-rising-domestic-and-external-risks-2060230"
        },
        {
          "label": "3news (24 نوفمبر 2026)",
          "href": "https://www.3news.com/news/politics/abu-jinapor-budget-debate-underspending-jets-24-hour-economy-jobs"
        }
      ]
    }
  },
  "SEN": {
    "history": {
      "text": "قامت ممالك في المنطقة بين القرنين 6 و14، منها تكرور في القرن السادس وإمبراطورية الجولوف في القرنين 13 و14. بدأ الاتصال الأوروبي بوصول البرتغاليين في القرن 15، ثم سيطرت فرنسا على جزيرة غوريه سنة 1677 واستخدمتها قاعدة في تجارة الرقيق، وتوسع نفوذها في البر خلال القرن 19. اندمجت السنغال والسودان الفرنسي في اتحاد مالي في يناير 1959 الذي استقل في 20 يونيو 1960. انتُخب ليوبولد سيدار سنغور أول رئيس للجمهورية في 5 سبتمبر 1960 (1960–1980).",
      "sources": [
        {
          "label": "Wikipedia: Senegal (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Senegal"
        },
        {
          "label": "موقع رئاسة السنغال: ليوبولد سيدار سنغور (انتخب 5 سبتمبر 1960)",
          "href": "https://www.presidence.sn/en/presidence/leopold-sedar-senghor/"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "أزمة بين الرئيس والبرلمان: رفض النواب ميزانية 2026 البالغة 7.6 تريليون فرنك أفريقي (12.7 مليار دولار) وطالبوا الرئيس فاي بسحب مرسوم يفعّلها فأمر الحكومة بالمضي في التنفيذ (Bloomberg، 26 نوفمبر 2026). وأعلن رئيس البرلمان عثمان سونكو، رئيس الوزراء الذي أقاله فاي في مايو، أن فاي «يغرق في اللاشرعية»، وتحداه أن يدعو إلى انتخابات مبكرة، مع تعطل موافقة الصندوق على برنامج 2.2 مليار دولار (Semafor، 27 نوفمبر 2026).",
        "الدين: خفّضت موديز تصنيف السنغال إلى Caa2 مع نظرة سلبية في 28 أغسطس 2026.",
        "الأمن: السنغال من الدول القليلة في غرب أفريقيا التي تجنبت تهديدًا إرهابيًا مرتفعًا، لكن وجود جماعة نصرة الإسلام والمسلمين غرب مالي قرب الحدود ترك آثار امتداد (Soufan Center، 25 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Bloomberg (26 نوفمبر 2026)",
          "href": "https://www.bloomberg.com/news/articles/2026-11-26/senegal-president-defies-parliament-orders-budget-execution"
        },
        {
          "label": "Semafor (27 نوفمبر 2026)",
          "href": "https://www.semafor.com/article/11/27/2026/senegal-speaker-urges-early-elections-deepening-rift-between-parliament-and-president"
        },
        {
          "label": "Moody's (28 أغسطس 2026)",
          "href": "https://ratings.moodys.com/ratings-news/471956"
        },
        {
          "label": "Soufan Center (25 نوفمبر 2026)",
          "href": "https://thesoufancenter.org/intelbrief-2026-november-25/"
        }
      ]
    }
  },
  "MLI": {
    "history": {
      "text": "استولت فرنسا على مالي في أواخر القرن التاسع عشر وجعلتها جزءًا من السودان الفرنسي، وقامت فدرالية قصيرة مع السنغال نالت الاستقلال سنة 1960، وبعد انسحاب السنغال أُعلنت جمهورية مالي. بعد عقود من حكم الحزب الواحد أطاح انقلاب سنة 1991 بالنظام وقامت دولة ديمقراطية متعددة الأحزاب، لكن المكاسب تراجعت بعد 2012. شهدت البلاد أربع تمردات للطوارق (1962–64 و1990–95 و2007–09 ومنذ 2012).",
      "sources": [
        {
          "label": "Wikipedia: Mali (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Mali"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-20",
      "items": [
        "الأمن: تقول Soufan (18 أغسطس 2026) إن المجلس العسكري «محاصر بشدة»؛ أفرجت جبهة تحرير أزواد عن 82 جنديًا أُسروا في 25 أبريل 2026 حين هاجمت مع جماعة نصرة الإسلام والمسلمين.",
        "تمدد الجماعة إلى المدن: منذ 2022 وسّعت جماعة نصرة الإسلام والمسلمين تمردها في وسط الساحل وبدأت هجمات أجرأ على مدن كبرى (Crisis Group، 20 نوفمبر 2026).",
        "التنمية: يرى البنك الأفريقي للتنمية أن لدى مالي «روافع» لتمويل التحول الاقتصادي (22 سبتمبر 2026)."
      ],
      "sources": [
        {
          "label": "Soufan Center (18 أغسطس 2026)",
          "href": "https://thesoufancenter.org/intelbrief-2026-august-18/"
        },
        {
          "label": "Crisis Group Briefing 213 (20 نوفمبر 2026)",
          "href": "https://www.crisisgroup.org/brf/africa/burkina-faso-mali-niger/b213-handling-jnims-threat-sahels-urban-heartlands"
        },
        {
          "label": "بنك التنمية الأفريقي (22 سبتمبر 2026)",
          "href": "https://www.afdb.org/en/news-and-events/mali-has-powerful-levers-transform-its-economy-according-african-development-banks-2026-country-focus-report-96965"
        }
      ]
    }
  },
  "NER": {
    "history": {
      "text": "كانت النيجر على هامش ممالك مثل كانم برنو ومالي ثم دخلت أجزاء كبيرة منها في سلطنة أغاديز وإمبراطورية سنغاي. استعمرتها فرنسا ضمن أفريقيا الغربية الفرنسية وصارت مستعمرة مستقلة إداريًا سنة 1922، ونالت الاستقلال سنة 1960. شهدت منذ ذلك خمسة انقلابات وأربع فترات حكم عسكري؛ ومنذ انقلاب 2023 يحكمها المجلس الوطني لحماية الوطن برئاسة عبد الرحمن تياني.",
      "sources": [
        {
          "label": "Wikipedia: Niger (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Niger"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-03",
      "items": [
        "الأمن: قالت وثيقة صندوق النقد (5 أغسطس 2026) إن النيجر ما زالت تواجه تحديات أمنية كبيرة وكوارث طبيعية، وإن إغلاق الحدود مع بنين ما زال يضر بالتجارة رغم إعادة فتح ممر بنين–نيجيريا–النيجر.",
        "الجزائر والنيجر: أعلنت الجزائر في 26 أكتوبر 2026 نشر وحدات من جيشها بطلب نيامي لحماية «مصالح الطاقة والاقتصاد المشتركة» بعد اتفاق تعاون عسكري في 21 أكتوبر (Soufan، 3 نوفمبر 2026).",
        "الاقتصاد: اتفق خبراء الصندوق في 8 أكتوبر 2026 على برنامج جديد 38 شهرًا بتسهيل ائتماني ممدد، وصمد الاقتصاد في 2025 مع مخاطر أمنية وسلعية (الصندوق، 29 يوليو 2026)."
      ],
      "sources": [
        {
          "label": "Soufan Center (3 نوفمبر 2026)",
          "href": "https://thesoufancenter.org/intelbrief-2026-november-3/"
        },
        {
          "label": "صندوق النقد (8 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/08/pr26328-imf-staff-completes-the-2026-iv-consultation-and-reaches-staff-level-agreement-with-niger"
        },
        {
          "label": "صندوق النقد (5 أغسطس 2026)",
          "href": "https://www.imf.org/en/publications/cr/issues/2026/08/05/niger-ninth-review-under-the-extended-credit-facility-arrangement-press-release-staff-578579/index.md"
        }
      ]
    }
  },
  "BFA": {
    "history": {
      "text": "استقر الموسي في المنطقة بين القرنين 11 و13 وأسسوا ممالك واغادوغو وتنكودوغو والياتنغا. استعمرتها فرنسا سنة 1896 ضمن أفريقيا الغربية الفرنسية، وصارت مستعمرة ذاتية الحكم سنة 1958، ونالت الاستقلال سنة 1960 باسم جمهورية فولتا العليا. عانت منذ ذلك من انقلابات (1966 و1980 و1982 و1983 و1987 ومرتين في 2022) وجفاف ومجاعات وفساد.",
      "sources": [
        {
          "label": "Wikipedia: Burkina Faso (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Burkina_Faso"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-16",
      "items": [
        "العنف المسلح: اشتبكت جماعة نصرة الإسلام والمسلمين وجماعة منافسة على الحدود الشمالية مع مالي بينما تحاول الحكومة استعادة السيطرة على مناطق واسعة (Al Jazeera، 13 نوفمبر 2026).",
        "الاقتصاد: تتوقع S&P (6 نوفمبر 2026) أن يدعم استقرار أمني نسبي وأسعار الذهب نموًا وتقلص العجزين."
      ],
      "sources": [
        {
          "label": "Al Jazeera (13 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/13/burkina-fasos-rival-armed-groups-turn-on-each-other-as-state-loses-ground"
        },
        {
          "label": "S&P Global (6 نوفمبر 2026)",
          "href": "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3656338"
        }
      ]
    }
  },
  "GIN": {
    "history": {
      "text": "كانت أرض غينيا ضمن إمبراطوريات أفريقية قديمة قبل أن تصل فرنسا في تسعينيات القرن التاسع عشر وتضمها إلى أفريقيا الغربية الفرنسية. أعلنت استقلالها عن فرنسا في 2 أكتوبر 1958، وحكمها حكام مستبدون متعاقبون حتى انتخابات 2010، وفي 2021 أطاحت فصيلة عسكرية بالرئيس ألفا كوندي وعلقت الدستور.",
      "sources": [
        {
          "label": "Wikipedia: Guinea (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Guinea"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "الازدهار التعديني: توقع البنك الدولي نموًا متوسطه 9.0% في 2026–2028 مع بدء صادرات خام الحديد من سيماندو، لكنه حذّر من أن النمو المعدني لا يعني تلقائيًا مكاسب واسعة (7 أكتوبر 2026).",
        "التعدين الأهلي: أدى حظر مفاجئ للتعدين الأهلي غير القانوني إلى نزوح عشرات آلاف الأشخاص وأزمة دبلوماسية إقليمية عند الحدود مع مالي (Guardian، 17 نوفمبر 2026).",
        "الإرهاب: لم تتعرض غينيا لهجمات جماعات متطرفة بعد لكن خطر الامتداد من مالي يتزايد؛ ووُجهت في مارس تهمة إلى 11 مشتبهًا من الجماعة في منطقة التعدين الحدودية (ISS، 11 أغسطس 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (7 أكتوبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/10/07/guinea-economic-update-2026-natural-resource-wealth-private-sector-growth-jobs"
        },
        {
          "label": "Guardian (17 نوفمبر 2026)",
          "href": "https://www.theguardian.com/world/2026/nov/17/guinea-mining-crackdown-illgal-exodus-sahel"
        },
        {
          "label": "ISS (11 أغسطس 2026)",
          "href": "https://issafrica.org/iss-today/with-terrorism-on-its-doorstep-guinea-must-tackle-internal-vulnerabilities"
        }
      ]
    }
  },
  "GNB": {
    "history": {
      "text": "كانت جزءًا من مملكة كابو ومن إمبراطورية مالي، وخضعت أجزاء للبرتغاليين منذ القرن 16 واستُعمرت رسميًا باسم غينيا البرتغالية في القرن 19. أُعلن الاستقلال سنة 1973 واعتُرف به سنة 1974 وأُضيف اسم العاصمة بيساو إلى اسم الدولة لتمييزها عن غينيا. أقام الحزب الأفريقي لاستقلال غينيا والرأس الأخضر نظام الحزب الواحد، وتخللت الانقلابات الحكم المدني، آخرها انقلاب 2025 الذي أتى بالمجلس العسكري الحاكم.",
      "sources": [
        {
          "label": "Wikipedia: Guinea-Bissau (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Guinea-Bissau"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "الحكم العسكري: استولى الجيش على السلطة في 26 نوفمبر 2025، وفي 26 نوفمبر 2026 أعلن الرئيس الانتقالي الجنرال هورتا نتام بمرسوم تأجيل الانتخابات الرئاسية والتشريعية التي كانت مقررة في 6 ديسمبر 2026 إلى 26 نوفمبر 2028، بحجة عدم توافر الظروف الفنية والمادية والمالية (BBC، 27 نوفمبر 2026؛ AP، 26 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "AP (26 نوفمبر 2026)",
          "href": "https://apnews.com/article/bissau-elections-guineabissau-2d79de9288a79740c0bce093c004a14c"
        },
        {
          "label": "BBC (27 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/cm879e5yxjq5o"
        }
      ]
    }
  },
  "SLE": {
    "history": {
      "text": "أُسست مستعمرة سيراليون الساحلية سنة 1808 كجزء من الإمبراطورية البريطانية لإعادة توطين الأفارقة العائدين بعد إلغاء تجارة الرقيق، ثم أُنشئت المحمية الداخلية سنة 1896. نالت الاستقلال عن بريطانيا سنة 1961 بقيادة رئيس الوزراء ميلتون مارغاي، وأصبحت جمهورية رئاسية سنة 1971 برئاسة سياكا ستيفنز.",
      "sources": [
        {
          "label": "Wikipedia: Sierra Leone (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Sierra_Leone"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-10",
      "items": [
        "مراجعة صندوق النقد: أنهى الصندوق المراجعة الرابعة لبرنامج التسهيل الائتماني الممدد وأشاد بزخم الإصلاح مع التحذير من مخاطر عالمية (10 نوفمبر 2026).",
        "الدين: ارتفاع كلفة خدمة الدين وتركز الدين المحلي في البنوك التجارية وتضخم مستمر وضعف وصول القطاع الخاص إلى الائتمان (CABRI، 14 أكتوبر 2026).",
        "الفساد: أصدر الصندوق في يناير 2026 تقريرًا تشخيصيًا للحوكمة والفساد."
      ],
      "sources": [
        {
          "label": "وزارة المالية: صندوق النقد (10 نوفمبر 2026)",
          "href": "https://mof.gov.sl/imf-completes-fourth-review-of-sierra-leones-ecf-programme-commends-reform-momentum/"
        },
        {
          "label": "CABRI (14 أكتوبر 2026)",
          "href": "https://www.cabri-sbo.org/en/blog/cabri-country-engagement-sierra-leones-macro-fiscal-crossroads-debt-inflation-and-the-credit-crunch"
        },
        {
          "label": "صندوق النقد: تشخيص الحوكمة والفساد (9 يناير 2026)",
          "href": "https://www.imf.org/en/publications/high-level-summary-technical-assistance-reports/issues/2026/01/09/sierra-leone-governance-and-corruption-diagnostic-report-573075"
        }
      ]
    }
  },
  "LBR": {
    "history": {
      "text": "بدأت ليبيريا في أوائل القرن 19 مشروعًا لجمعية الاستعمار الأمريكية شجّع هجرة السود الأمريكيين؛ بين 1822 و1861 انتقل أكثر من 15 ألفًا من الأمريكيين الأفارقة الأحرار ومن مولودي الحرية و3198 من أصل كاريبي. تشكلت تدريجيًا هوية الأمريكيين-الليبيريين. أعلنوا الاستقلال في 26 يوليو 1847، ولم تعترف به الولايات المتحدة إلا في 5 فبراير 1862. ولم تخضع ليبيريا للاستعمار في فترة التسابق الأوروبي على أفريقيا.",
      "sources": [
        {
          "label": "Wikipedia: Liberia (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Liberia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-18",
      "items": [
        "الاقتصاد: نما 5.1% في 2025 ومتوقع 5.5% في 2026 بدعم التعدين والبناء والتصنيع، والتضخم محتوى (صندوق النقد، 28 سبتمبر 2026)؛ لكن البنك الدولي يقول إن الوظائف الأفضل والأكثر لازمة لخفض الفقر (3 نوفمبر 2026).",
        "العدالة الانتقالية: تتحرك الحكومة لإنشاء محاكم جرائم الحرب والجرائم الاقتصادية المتأخرة منذ نهاية الحروب الأهلية (OHCHR، 14 أغسطس 2026).",
        "الانتخابات: حوار وطني حول إصلاحات انتخابية شاملة (UNDP، 18 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (3 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/11/02/liberia-economy-grows-5-1-percent-but-more-and-better-jobs-needed-reduce-poverty"
        },
        {
          "label": "صندوق النقد (28 سبتمبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/09/28/pr-26309-imf-liberia-fourth-review-ecfa-first-review-rcfa"
        },
        {
          "label": "OHCHR (14 أغسطس 2026)",
          "href": "https://www.ohchr.org/en/stories/2026/08/liberia-pushes-toward-accountability-war-crimes-courts-anti-corruption-reform-and"
        },
        {
          "label": "UNDP (18 نوفمبر 2026)",
          "href": "https://www.undp.org/liberia/press-releases/national-dialogue-advances-shared-vision-inclusive-credible-and-citizen-centred-elections-liberia"
        }
      ]
    }
  },
  "CIV": {
    "history": {
      "text": "قامت في المنطقة دول مثل غيامان وإمبراطورية كونغ والبولي. أصبحت محمية فرنسية سنة 1843 وتوطدت مستعمرة سنة 1893، ونالت الاستقلال سنة 1960 بقيادة فيليكس هوفويه-بوانيي الذي حكم حتى 1993. تراجع استقرارها بانقلاب 1999 وحربين أهليتين (2002–2007 و2010–2011)، وأقرت دستورًا جديدًا سنة 2016.",
      "sources": [
        {
          "label": "Wikipedia: Ivory Coast (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Ivory_Coast"
        },
        {
          "label": "Wikipedia: Ivory Coast (العاصمة)",
          "href": "https://en.wikipedia.org/wiki/Ivory_Coast"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-17",
      "items": [
        "الأمن الحدودي: عُقدت في كورهوغو من 9 إلى 12 نوفمبر 2026 ورشة تعاون حدودي بين ساحل العاج وبوركينا فاسو وغينيا ومالي (Timbuktu Institute، 17 نوفمبر 2026)، ويهدد انعدام الأمن الحدودي استعادة المخزون الغذائي في بونكاني وتشولوغو (ReliefWeb، 21 سبتمبر 2026).",
        "نمو مرتفع: يتوقع Allianz نموًا 5.5% في 2026 (16 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "Timbuktu Institute (17 نوفمبر 2026)",
          "href": "https://timbuktu-institute.org/index.php/toutes-l-actualites/item/1868-cote-d-ivoire-border-cooperation-mining-expansion-and-climate-risks"
        },
        {
          "label": "ReliefWeb FEWS NET (21 سبتمبر 2026)",
          "href": "https://reliefweb.int/report/cote-divoire/cote-divoire-food-security-outlook-persistent-border-insecurity-threatens-food-stock-recovery-harvests-begin-august-2026-january-2027"
        },
        {
          "label": "Allianz Trade (16 أكتوبر 2026)",
          "href": "https://www.allianz-trade.com/cs_CZ/novinky-a-analyzy/ekonomicke-pruzkumy/mapy-rizika-podle-zemi/Cote-Ivoire.html"
        }
      ]
    },
    "capitalNote": "ياموسوكرو هي العاصمة السياسية، وأبيدجان أكبر مدنها ومركزها الاقتصادي (ويكيبيديا، صفحة بتاريخ نوفمبر 2026)."
  },
  "TGO": {
    "history": {
      "text": "استقرت في أرض توغو شعوب بين القرنين 11 و16، وكان الساحل بين القرنين 16 و18 مركزًا لتجارة الرقيق الأوروبية. أنشأت ألمانيا محمية توغولاند سنة 1884، ثم انتقلت توغو إلى فرنسا بعد الحرب العالمية الأولى بحدودها الحالية، ونالت الاستقلال عن فرنسا سنة 1960. قاد غناسينغبي إياديما انقلابًا سنة 1967 وحكم 38 عامًا، وانتُخب ابنه فور غناسينغبي رئيسًا سنة 2005.",
      "sources": [
        {
          "label": "Wikipedia: Togo (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Togo"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "السياسة: المعارضة ضعيفة بسبب القمع والانقسام ومظاهراتها مبعثرة أمام حكم فور غناسينغبي منذ 2005 (ModernGhana، 23 نوفمبر 2026).",
        "الدين: أدى التوسع المالي لمواجهة الصدمات إلى ارتفاع الدين العام بحسب صندوق النقد (22 يوليو 2026).",
        "الطاقة: يقول وزير المالية إن الحرب في الشرق الأوسط وإغلاق مضيق هرمز لم يكونا متوقعين، وإن سعر النفط الخام سيرتفع نحو 32% في 2026 مقارنة بالتوقعات (وزارة المالية، 27 نوفمبر 2026).",
        "التصنيف: رفعت S&P نظرة التصنيف إلى إيجابية مع تثبيت B+/B في 16 أكتوبر 2026."
      ],
      "sources": [
        {
          "label": "ModernGhana (23 نوفمبر 2026)",
          "href": "https://www.modernghana.com/news/1546936/togo-opposition-weakened-by-repression-division.html"
        },
        {
          "label": "صندوق النقد (22 يوليو 2026)",
          "href": "https://www.imf.org/en/publications/cr/issues/2026/07/22/togo-third-and-fourth-reviews-under-the-arrangement-under-the-extended-credit-facility-577946"
        },
        {
          "label": "وزارة المالية (27 نوفمبر 2026)",
          "href": "https://finances.gouv.tg/finances-publiques-le-parlement-adopte-la-loi-de-finances-rectificative-lfr-2026-et-la-loi-de-finances-initiale-lfi-2027/"
        },
        {
          "label": "S&P Global (16 أكتوبر 2026)",
          "href": "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3645292"
        }
      ]
    }
  },
  "BEN": {
    "history": {
      "text": "شملت المنطقة بين القرنين 17 و19 مملكة داهومي ومدينة بورتو نوفو دولة وكيانات شمالية. سيطرت فرنسا سنة 1894 وضمتها إلى أفريقيا الغربية الفرنسية باسم داهومي الفرنسية، ونالت الاستقلال في 1 أغسطس 1960. قامت بين 1975 و1990 جمهورية بنين الشعبية الماركسية اللينينية، وحلت محلها سنة 1991 جمهورية متعددة الأحزاب.",
      "sources": [
        {
          "label": "Wikipedia: Benin (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Benin"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-09",
      "items": [
        "قيادة جديدة: أُعلن فوز وزير المالية السابق رومان واداني بأكثر من 94% من الأصوات في انتخابات وصفها مراقبون دوليون بأنها ليست حرة ولا نزيهة (ويكيبيديا). وترى Fitch Solutions (22 أكتوبر 2026) أن السلطة لم تتغير إلا قليلًا وأن الرئيس السابق باتريس تالون ما زال يحتفظ بنفوذ كبير.",
        "النمو غير الشامل: نما الاقتصاد 8.1% في 2025 لكن النمو لا يترجم بعد بما يكفي إلى وظائف أفضل، والعجز تحت عتبة 3% (البنك الدولي، 9 نوفمبر 2026).",
        "الشمال: يقول صندوق النقد (5 أغسطس 2026، في مراجعته للنيجر) إن إغلاق الحدود بين بنين والنيجر ما زال يضر بالتجارة، مع تحسن التوتر بعد زيارة الرئيس البنيني الجديد إلى نيامي وتوصية لجنة مشتركة بإعادة فتح الحدود."
      ],
      "sources": [
        {
          "label": "البنك الدولي (9 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/country/benin/publication/benin-economic-update-2026-the-role-of-the-energy-sector-in-powering-more-and-better-jobs"
        },
        {
          "label": "Fitch Solutions (22 أكتوبر 2026)",
          "href": "https://www.fitchsolutions.com/bmi/country-risk/benin-political-consolidation-supports-policy-continuity-but-security-risks-remain-22-10-2026"
        },
        {
          "label": "Wikipedia: Benin (نتيجة الانتخابات ووصف المراقبين)",
          "href": "https://en.wikipedia.org/wiki/Benin"
        },
        {
          "label": "صندوق النقد: مراجعة النيجر (5 أغسطس 2026)",
          "href": "https://www.imf.org/en/publications/cr/issues/2026/08/05/niger-ninth-review-under-the-extended-credit-facility-arrangement-press-release-staff-578579/index.md"
        }
      ]
    },
    "capitalNote": "بورتو نوفو هي العاصمة، ومقر الحكومة في كوتونو أكبر المدن والعاصمة الاقتصادية (ويكيبيديا، صفحة بتاريخ نوفمبر 2026)."
  },
  "GMB": {
    "history": {
      "text": "ربطت التجارة عبر الصحراء الغامبيا بشمال شرق أفريقيا، ونقل المسلمون العرب الإسلام السني في القرنين 9 و10، ووصل البرتغاليون سنة 1455 دون تجارة تُذكر. أنشأت بريطانيا مستعمرة سنة 1765، ونالت غامبيا الاستقلال سنة 1965 بقيادة داودا جاوارا، وظل رئيسًا بعد انتخابات متعددة إلى أن أطاح به يحيى جامع في انقلاب غير دموي في 22 يوليو 1994.",
      "sources": [
        {
          "label": "Wikipedia: Gambia (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Gambia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "الانتخابات: يصوّت الغامبيون في 5 ديسمبر 2026 وسط بطالة وارتفاع تكاليف المعيشة وخدمات غير موثوقة وتأخر العدالة (Al Jazeera، 25 نوفمبر 2026)، ويسعى الرئيس باروو إلى ولاية ثالثة (DW، 27 نوفمبر 2026).",
        "الدستور: ما زالت البلاد تُحكم بدستور 1997 الذي أُقر في عهد جامع؛ ورفض المجلس الوطني مشروع دستور جديد بتحديد مدد الرئاسة في يوليو 2025 لعدم بلوغ نصاب الثلاثة أرباع (DW).",
        "الاقتصاد: خفّض الصندوق توقع النمو إلى 5.1% في 2026 و2027 من 6% في 2025 بسبب أزمة الطاقة وعجز الإيرادات (30 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "Al Jazeera (25 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/25/the-gambia-election-can-the-next-president-deliver-on-a-decade-of-promise"
        },
        {
          "label": "DW (27 نوفمبر 2026)",
          "href": "https://www.dw.com/en/the-gambia-election-can-barrow-secure-a-third-term/a-80076340"
        },
        {
          "label": "The Standard (3 نوفمبر 2026)",
          "href": "https://standard.gm/gambias-economic-growth-to-slow-to-5-1-as-energy-crisis-revenue-shortfalls-persist-imf/"
        }
      ]
    }
  },
  "CPV": {
    "history": {
      "text": "كانت الجزر غير مأهولة حتى القرن 15 حين استوطنها المستكشفون البرتغاليون وأقاموا إحدى أولى المستوطنات الأوروبية في المدارين، ولعبت دورًا في تجارة الرقيق عبر الأطلسي في القرنين 16 و17. تراجعت في منتصف القرن 19 بسبب المنافسة والجفاف وانحسار تجارة الرقيق وهاجر كثيرون، ثم تعافت مركزًا تجاريًا. استقلت سنة 1975 وصارت ديمقراطية تمثيلية مستقرة منذ مطلع التسعينيات.",
      "sources": [
        {
          "label": "Wikipedia: Cape Verde (صفحة بتاريخ 2026)",
          "href": "https://en.wikipedia.org/wiki/Cape_Verde"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-23",
      "items": [
        "الهجرة والبطالة: كانت الهجرة والوظائف محور حملة انتخابات الرئاسة في 15 نوفمبر 2026 (African Arguments، 23 نوفمبر 2026).",
        "الاعتماد على السياحة: قدّر البنك الدولي نمو الناتج الحقيقي في 2025 بنحو 6.3% بدفع من السياحة، وتحتاج البلاد إلى ربط أفضل بين الجزر (14 يوليو 2026)؛ بينما قدّر بنك التنمية الأفريقي النمو في 2025 بنحو 5.2% بعد 7.3% في 2024 (22 سبتمبر 2026). تختلف التقديرات بين المؤسستين.",
        "الاستثمار: يرى البنك الأفريقي للتنمية أن حشد استثمارات كبيرة ضروري لاستدامة النمو (22 سبتمبر 2026)."
      ],
      "sources": [
        {
          "label": "African Arguments (23 نوفمبر 2026)",
          "href": "https://africanarguments.org/2026/11/cape-verdes-elections-were-loud-its-voters-are-increasingly-silent/"
        },
        {
          "label": "البنك الدولي (14 يوليو 2026)",
          "href": "https://www.worldbank.org/en/country/caboverde/publication/cabo-verde-2026-economic-update-inter-island-connectivity-for-inclusive-growth"
        },
        {
          "label": "بنك التنمية الأفريقي (22 سبتمبر 2026)",
          "href": "https://www.afdb.org/en/news-and-events/cabo-verde-seeks-unlock-investment-its-next-stage-development-96951"
        }
      ]
    }
  },
  "CMR": {
    "history": {
      "text": "عاش في المنطقة صيادون جامعون مثل البكا وقامت حضارة ساو حول بحيرة تشاد نحو 500م، وصار الشمال جزءًا من كانم-برنو، وأسس الفولاني إمارة أداماوا في القرن 19. أعلنت ألمانيا الإقليم مستعمرة «كاميرون» سنة 1884. بعد الحرب العالمية الأولى قُسّم بين فرنسا وبريطانيا بتفويض من عصبة الأمم. استقل الكاميرون الفرنسي في 1 يناير 1960 بقيادة أحمدو أهيدجو، وانضم جنوب الكاميرون البريطاني إليه في 1 أكتوبر 1961 في جمهورية اتحادية، ثم ألغي الاتحاد الفدرالي سنة 1972.",
      "sources": [
        {
          "label": "Wikipedia: Cameroon",
          "href": "https://en.wikipedia.org/wiki/Cameroon"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "الحكم: بول بيا (93 عامًا) في الحكم منذ 1982، وتزيد غيباته الطويلة عن الأنظار التساؤل عمّن يمارس السلطة فعليًا في غيابه (الجزيرة، 12 نوفمبر 2026).",
        "الأزمة الأنغلوفونية: بدأت في أكتوبر 2016 بإضراب محامين ومعلمين في المناطق الناطقة بالإنجليزية احتجاجًا على التهميش المزعوم، وما زال القتال مستمرًا بعد نحو عقد (بي بي سي، 25 نوفمبر 2026).",
        "الاقتصاد: قدّر البنك الدولي النمو بـ3.4% في 2025 ويتوقع 3.6% في 2026 (19 نوفمبر 2026)؛ وقال صندوق النقد إن النمو 3.5% في 2025 مع تراجع إنتاج المحروقات وتأخر تعزيز الكهرباء ما يضعف آفاق 2026 (1 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "الجزيرة (12 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/12/cameroon-who-is-really-calling-the-shots"
        },
        {
          "label": "بي بي سي (25 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/crd6128y1qn1o"
        },
        {
          "label": "البنك الدولي (19 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/11/19/cameroon-economic-update-2026-fiscal-and-debt-management-financing-for-development"
        },
        {
          "label": "صندوق النقد (1 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/01/pr26314-imf-staff-concludes-assesment-cameroon"
        }
      ]
    }
  },
  "CAF": {
    "history": {
      "text": "سكنت المنطقة منذ نحو 8000 ق.م، وتدل منحوتات بوار الحجرية على استيطان متقدم في أواخر العصر الحجري الحديث. بدأت فرنسا ضم أراضيها في أواخر القرن 19 وأقامت مستعمرة أوبانغي-شاري سنة 1903 ضمن أفريقيا الاستوائية الفرنسية. أُعلن استقلال جمهورية أفريقيا الوسطى في 13 أغسطس 1960 برئاسة ديفيد داكو، وحكمها بعده قادة استبداديون منهم جان بيديل بوكاسا الذي نصّب نفسه إمبراطورًا من 1976 إلى 1979.",
      "sources": [
        {
          "label": "Wikipedia: Central African Republic",
          "href": "https://en.wikipedia.org/wiki/Central_African_Republic"
        },
        {
          "label": "الأمم المتحدة: سلسلة المعاهدات، رسالة قبول ميثاق الأمم المتحدة (13 أغسطس 1960)",
          "href": "https://treaties.un.org/doc/source/docs/CAR.pdf"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: جمهورية أفريقيا الوسطى",
          "href": "https://history.state.gov/countries/central-african-republic"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "الأمن: وسّع مجلس الأمن (القرار 2836 في 12 نوفمبر 2026، بالإجماع) ولاية بعثة مينوسكا حتى 15 نوفمبر 2027 (مينوسكا، 25 نوفمبر 2026).",
        "امتداد حرب السودان: تتحرك قوات الدعم السريع بحرية في ولاية فاكاغا شمال شرق البلاد. وعلاقة بانغي بالإمارات، أكبر داعم للدعم السريع، تُوتّر علاقتها بالجيش السوداني، وتعرّض البلاد لانتقام منه (مجموعة الأزمات الدولية، 29 أكتوبر 2026). ونُزع السلاح من نحو 2000 مقاتل مع استمرار العنف في الشرق (الأمم المتحدة، 20 أكتوبر 2026).",
        "غلاء المعيشة: احتجاجات في أنحاء البلاد على أسعار الوقود والبطالة، دعت إليها أحزاب معارضة (قناة أفريكا، 19 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "مينوسكا (25 نوفمبر 2026)",
          "href": "https://minusca.unmissions.org/en/press-releases/as-her-mission-ends-valentine-rugwabiza-calls-for-consolidating-real-gains"
        },
        {
          "label": "مجموعة الأزمات الدولية (29 أكتوبر 2026)",
          "href": "https://www.crisisgroup.org/rpt/africa/central-african-republic-sudan/323-centrafrique-contenir-les-effets-de-la-guerre-au-soudan"
        },
        {
          "label": "الأمم المتحدة لحفظ السلام (20 أكتوبر 2026)",
          "href": "https://peacekeeping.un.org/en/news/as-sudan-war-spills-into-central-african-republic-un-warns-against-early"
        },
        {
          "label": "قناة أفريكا (19 نوفمبر 2026)",
          "href": "https://www.channelafrica.co.za/channelafrica/news/cost-of-living-crisis-sparks-nationwide-protests-in-car/"
        }
      ]
    }
  },
  "TCD": {
    "history": {
      "text": "سكن حوض تشاد منذ آلاف السنين، وكانت حضارة ساو أقدم ما يُعرف فيه، ثم سقطت أمام إمبراطورية كانم التي بلغت ذروتها في عهد الماي دوناما دباليمي (نحو 1221–1259). نقل البولالا مركز الحكم إلى برنو نحو 1396. وقامت في القرنين 16 و17 سلطنتا باقرمي ووداي. أنشأت فرنسا إقليمًا عسكريًا سنة 1900 وسيطرت كليًا بحلول 1920 ضمن أفريقيا الاستوائية الفرنسية. نال تشاد الاستقلال في 11 أغسطس 1960 بقيادة فرانسوا تومبالباي، ثم اندلعت حرب أهلية منذ 1965. ووصل إدريس ديبي إلى الحكم سنة 1990.",
      "sources": [
        {
          "label": "Wikipedia: Chad",
          "href": "https://en.wikipedia.org/wiki/Chad"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "النزوح والأمن: تتوقع Fitch Solutions أن يبقي النزوح القياسي والتوتر الإقليمي الضغوط الإنسانية والمالية والأمنية، وأن يزيد انعدام الأمن الغذائي المرتبط بالنينيو وتراجع عائدات النفط الضغوط (20 نوفمبر 2026).",
        "اللاجئون: قدم برنامج الأغذية العالمي مساعدات لـ163748 شخصًا يعانون من انعدام حاد للأمن الغذائي، معظمهم لاجئون سودانيون (أكتوبر 2026).",
        "التقييم الرسمي: أعلنت الحكومة في تقريرها نصف المدة أن تنفيذ خطة ديبي بلغ 46.64% (ديلي نيوز إيجيبت، 25 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Fitch Solutions (20 نوفمبر 2026)",
          "href": "https://www.fitchsolutions.com/bmi/country-risk/chad-rising-humanitarian-needs-to-drive-continued-foreign-policy-diversification-20-11-2026"
        },
        {
          "label": "برنامج الأغذية العالمي (أكتوبر 2026)",
          "href": "https://reliefweb.int/report/chad/wfp-chad-country-brief-october-2026"
        },
        {
          "label": "ديلي نيوز إيجيبت (25 نوفمبر 2026)",
          "href": "https://africa.dailynewsegypt.com/chad-mid-term-report/"
        }
      ]
    }
  },
  "COG": {
    "history": {
      "text": "تأسست جمهورية الكونغو في 28 نوفمبر 1958 داخل الاتحاد الفرنسي، ونالت الاستقلال التام عن فرنسا في 15 أغسطس 1960، وكان فولبير يولو أول رئيس. أطاحت به انتفاضة ثلاثة أيام. حكمها نظام ماركسي لينيني باسم جمهورية الكونغو الشعبية من 1969 إلى 1992. بعد الانتخابات المتعددة سنة 1992 اندلعت حرب أهلية انتهت بعودة دنيس ساسو نغيسو إلى الرئاسة سنة 1997 بعدما حكم من 1979 إلى 1992.",
      "sources": [
        {
          "label": "Wikipedia: Republic of the Congo",
          "href": "https://en.wikipedia.org/wiki/Republic_of_the_Congo"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-10",
      "items": [
        "النفط: عاد النفط محرك النمو الأول بينما يفقد الاقتصاد غير النفطي زخمه، ما يزيد الاعتماد على مورد متقلب (البنك الدولي، 10 نوفمبر 2026).",
        "المالية العامة: تقول Fitch إن ضعف إدارة المالية العامة والاعتماد الكبير على النفط وارتفاع الدين تقيّد التصنيف، رغم تراجع المتأخرات (1 سبتمبر 2026).",
        "السياسة: فاز ساسو نغيسو بولاية خامسة في انتخابات 15 مارس 2026، ووصف بعض أعضاء المعارضة الانتخابات بأنها مهزلة ولم يشاركوا (MEWC، 2 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (10 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/country/congo/publication/breaking-the-debt-cycle-from-arrears-to-fiscal-resilience"
        },
        {
          "label": "Fitch (1 سبتمبر 2026)",
          "href": "https://www.fitchratings.com/research/sovereigns/republic-of-congo-01-09-2026"
        },
        {
          "label": "MEWC (2 نوفمبر 2026)",
          "href": "https://www.mewc.org/index.php/tools/political-participation-a-election-monitroing/2026-elections-monitoring/12426-republic-of-congo-presidential-election-2026"
        }
      ]
    },
    "capitalNote": "برازافيل عاصمة جمهورية الكونغو، وهي دولة مختلفة عن جمهورية الكونغو الديمقراطية وعاصمتها كينشاسا. اسم المدينة مأخوذ من بيير سافورنيان دي برازا مؤسس المستعمرة.",
    "capitalSources": [
      {
        "label": "Wikipedia: Republic of the Congo",
        "href": "https://en.wikipedia.org/wiki/Republic_of_the_Congo"
      }
    ]
  },
  "COD": {
    "history": {
      "text": "اكتسب الملك البلجيكي ليوبولد الثاني حقوق إقليم الكونغو سنة 1885 وسماه دولة الكونغو الحرة، ثم تنازل عنه سنة 1908 تحت ضغط دولي بسبب الفظائع فصار مستعمرة بلجيكية. نال الاستقلال عن بلجيكا في 30 يونيو 1960. بعد أسابيع تمردت قوة الأمن وأعلنت كاتانغا وجنوب كاساي الانفصال. استولى موبوتو سيسي سيكو على السلطة، وغيّر اسم البلاد إلى زائير سنة 1971، وأطاح به لوران ديزيريه كابيلا سنة 1997 فعاد الاسم الحالي. وتولى فيليكس تشيسيكيدي الرئاسة سنة 2019 بعد انتخابات 2018.",
      "sources": [
        {
          "label": "Wikipedia: Democratic Republic of the Congo",
          "href": "https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-23",
      "items": [
        "الدستور: يدفع تشيسيكيدي نحو تعديل الدستور قد يمدد حكمه بعد 2028 حين تنتهي ولايته الثانية، ويربط تنفيذ اتفاق المعادن مع الولايات المتحدة بذلك (سيمافور، 20 نوفمبر 2026).",
        "الجوع: يتوقع تصنيف IPC أن يواجه رقم قياسي بلغ 30.3 مليون شخص انعدامًا حادًا للأمن الغذائي بين يناير ويونيو 2027 مع الصراع وتفشي الأمراض (منظمة الصحة العالمية، 13 نوفمبر 2026).",
        "التعدين: سيتولى الرئيس الإشراف على هيئة التفتيش على التعدين لمكافحة التهريب (سيمافور، 23 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "سيمافور (20 نوفمبر 2026)",
          "href": "https://www.semafor.com/article/11/20/2026/us-minerals-deal-hangs-over-dr-congos-power-struggle"
        },
        {
          "label": "منظمة الصحة العالمية (13 نوفمبر 2026)",
          "href": "https://www.who.int/news/item/13-11-2026-conflict-and-disease-outbreaks-deepen-dr-congo-s-hunger-crisis-as-record-numbers-are-projected-to-face-acute-food-insecurity"
        },
        {
          "label": "سيمافور (23 نوفمبر 2026)",
          "href": "https://www.semafor.com/article/11/23/2026/dr-congos-president-to-oversee-mining-in-effort-to-curb-smuggling"
        }
      ]
    },
    "capitalNote": "كينشاسا عاصمة جمهورية الكونغو الديمقراطية، وليست برازافيل عاصمة الكونغو المجاورة.",
    "capitalSources": [
      {
        "label": "Wikipedia: Democratic Republic of the Congo",
        "href": "https://en.wikipedia.org/wiki/Democratic_Republic_of_the_Congo"
      }
    ]
  },
  "GAB": {
    "history": {
      "text": "سكنت المنطقة جماعات بامبينغا من صيادي الغابات، ثم استقر فيها مهاجرون من البانتو، وقامت مملكة أورونغو نحو 1700. استعمرتها فرنسا في أواخر القرن 19 وصارت جزءًا من أفريقيا الاستوائية الفرنسية منذ 1910. أُعلن استقلال الغابون في 17 أغسطس 1960، وانتُخب ليون مبا رئيسًا في 13 فبراير 1961. وبقي الحزب الديمقراطي الغابوني مهيمنًا على الحياة السياسية حتى أُبعد بانقلاب 2023.",
      "sources": [
        {
          "label": "Wikipedia: Gabon",
          "href": "https://en.wikipedia.org/wiki/Gabon"
        },
        {
          "label": "وزارة خارجية الغابون: أهم التواريخ",
          "href": "https://diplomatie.gouv.ga/les-grandes-dates-"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: الغابون",
          "href": "https://history.state.gov/countries/gabon"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "الديون: ثبّتت Fitch تصنيف الغابون عند CCC- (20 نوفمبر 2026).",
        "المالية والتعليم: تقول تقديرات البنك الدولي إن الضغوط المالية المتزايدة وعجز المهارات وسوق عمل لا يستوعب الشباب المتعلمين تستدعي إصلاحات (27 أكتوبر 2026).",
        "السياسة: يعقد الحزب الديمقراطي الغابوني، الحزب الحاكم السابق، مؤتمره العادي الـ13 في ليبرفيل في 27 نوفمبر، قبل أسبوع من مؤتمر حزب الرئيس بريس كلوتير أوليغي نغيما (اتحاد البنائين الديمقراطي) الذي يضم منضمين جددًا (RFI، 27 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Fitch (20 نوفمبر 2026)",
          "href": "https://www.fitchratings.com/research/sovereigns/fitch-affirms-gabon-at-ccc-20-11-2026"
        },
        {
          "label": "البنك الدولي (27 أكتوبر 2026)",
          "href": "https://www.worldbank.org/en/country/gabon/publication/gabon-economic-update-2026-investing-in-education-and-skills-for-more-and-better-jobs-and-inclusive-growth"
        },
        {
          "label": "RFI (27 نوفمبر 2026)",
          "href": "https://www.rfi.fr/fr/afrique/20261127-gabon-le-paysage-politique-se-recompose-autour-du-parti-du-pr%C3%A9sident-oligui-nguema"
        }
      ]
    }
  },
  "GNQ": {
    "history": {
      "text": "وصل المستكشف البرتغالي فرناندو بو إلى المنطقة سنة 1472. تنازلت البرتغال لإسبانيا عن الأقاليم بمعاهدة إل باردو سنة 1778 وتسلمت إسبانيا بيوكو في 21 أكتوبر 1778. عرفت المستعمرة باسم غينيا الإسبانية. نالت الاستقلال في 12 أكتوبر 1968 بقيادة فرانسيسكو ماسياس نغيما، الذي أعلن نفسه رئيسًا مدى الحياة سنة 1972. أطاح به ابن أخيه تيودورو أوبيانغ نغيما مباسوغو في انقلاب سنة 1979 وهو رئيس البلاد منذ ذلك الحين.",
      "sources": [
        {
          "label": "Wikipedia: Equatorial Guinea",
          "href": "https://en.wikipedia.org/wiki/Equatorial_Guinea"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-04",
      "items": [
        "الاقتصاد: قدّر البنك الدولي انكماش الاقتصاد بنحو 5.8% في 2025 بسبب تراجع إنتاج المحروقات، ويتوقع انكماشًا نحو 1% سنويًا في 2026 و2027 (4 نوفمبر 2026). وتبلغ بطالة الشباب نحو 41%.",
        "المهاجرون: قال شهود لرويترز إن الشرطة وجهت أسلحتها إلى مهاجرين رحّلتهم الولايات المتحدة (8 سبتمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (4 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/country/equatorialguinea/publication/equatorial-guinea-economic-update-2026-creating-jobs-for-diversified-and-inclusive-growth"
        },
        {
          "label": "رويترز (8 سبتمبر 2026)",
          "href": "https://www.reuters.com/world/africa/equatorial-guinea-police-pull-guns-migrants-deported-by-trump-witnesses-say-2026-09-08/"
        }
      ]
    },
    "capitalNote": "أعلن مرسوم بقانون في 2 يناير 2026 مدينة السلام (سيوداد دي لا باث) عاصمة للبلاد، وصادق عليه مجلس النواب في 9 فبراير 2026. كانت مالابو العاصمة السابقة، وتقع على جزيرة بيوكو.",
    "capitalSources": [
      {
        "label": "شينخوا (3 يناير 2026)",
        "href": "https://english.news.cn/20260103/da433250813b4743a72a74a10482c14d/c.html"
      },
      {
        "label": "وكالة غينيا الاستوائية للأنباء (9 فبراير 2026)",
        "href": "https://www.guineaecuatorialpress.com/noticias/la_camara_de_los_diputados_ha_revalidado_dos_decretos_leyes"
      }
    ]
  },
  "AGO": {
    "history": {
      "text": "قامت في المنطقة ممالك بعد توسع البانتو، وصعدت مملكة الكونغو إلى الهيمنة بين الممالك من القرن 14، وأقام البرتغاليون علاقات معها سنة 1483، وقامت جنوبها ممالك ندونغو ومتامبا. بين 1961 و1975 تنافست ثلاث حركات وطنية هي MPLA وUNITA وFNLA في الكفاح ضد الاستعمار البرتغالي. بعد ثورة القرنفل في البرتغال سنة 1974 اتفقت الحركات الثلاث في اتفاق ألفور (يناير 1975) على موعد الاستقلال في 11 نوفمبر 1975، لكنها واصلت التنافس العسكري، وبدأت حرب أهلية في العام نفسه بين MPLA وUNITA.",
      "sources": [
        {
          "label": "Wikipedia: Angola",
          "href": "https://en.wikipedia.org/wiki/Angola"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-06",
      "items": [
        "الاعتماد على النفط: يرى تشخيص IFC للقطاع الخاص أن أنغولا عند نقطة تحول بعد عقود من النمو المدفوع بالنفط، إذ كشف تراجع الإنتاج وانخفاض الاستثمار الأجنبي حدود الاقتصاد (8 أكتوبر 2026).",
        "التصنيف: ثبّتت Fitch تصنيف أنغولا عند B- مع نظرة مستقرة (6 نوفمبر 2026).",
        "التحديات: ذكر الرئيس جواو لورينسو في خطاب حال الأمة التوترات الجيوسياسية واضطراب سلاسل الإمداد وتقلب أسواق النفط والغذاء والوقود والأسمدة (البرلمان، 15 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "IFC (8 أكتوبر 2026)",
          "href": "https://www.ifc.org/en/insights-reports/2026/angola-private-sector-diagnostic"
        },
        {
          "label": "Fitch (6 نوفمبر 2026)",
          "href": "https://www.fitchratings.com/research/sovereigns/fitch-affirms-angola-at-b-outlook-stable-06-11-2026"
        },
        {
          "label": "برلمان أنغولا (15 أكتوبر 2026)",
          "href": "https://www.parlamento.ao/noticias/72389"
        }
      ]
    }
  },
  "STP": {
    "history": {
      "text": "كانت الجزر تحت الحكم البرتغالي حتى نالت الاستقلال سلميًا في 12 يوليو 1975، وحكمها بعدها نظام الحزب الواحد حتى 1990. أدى تعديل الدستور، ومنه السماح بأحزاب المعارضة، إلى انتخابات سنة 1991، وعاد ميغيل تروفوادا من منفاه رئيسًا مستقلًا. وشهدت البلاد حكومات قصيرة العمر وانقلابًا فاشلًا في 12 فبراير 2009.",
      "sources": [
        {
          "label": "Wikipedia: São Tomé and Príncipe",
          "href": "https://en.wikipedia.org/wiki/São_Tomé_and_Príncipe"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "السياسة: أعاد الرئيس كارلوس فيلا نوفا تعيين أمريكو راموس رئيسًا للوزراء بعد الانتخابات التشريعية في سبتمبر 2026، رغم أن حزبه ADI جاء ثانيًا بـ23 مقعدًا من 55 (أفريكانيوز، 13 نوفمبر 2026). وتتهم المعارضة المحكمة الدستورية بتأخير الطعن في التعيين (قناة أفريكا، 26 نوفمبر 2026).",
        "الموقع الاستراتيجي: يزيد اهتمام الخارج بالأرخبيل منذ توقيع اتفاق تعاون عسكري مع روسيا في أبريل 2024 (دويتشه فيله، 18 يوليو 2026)."
      ],
      "sources": [
        {
          "label": "أفريكانيوز (13 نوفمبر 2026)",
          "href": "https://www.africanews.com/2026/11/13/sao-tomes-president-reappoints-pm-following-legislative-elections/"
        },
        {
          "label": "قناة أفريكا (26 نوفمبر 2026)",
          "href": "https://www.channelafrica.co.za/channelafrica/news/sao-tome-and-principe-opposition-challenges-reappointment-of-prime-minister/"
        },
        {
          "label": "دويتشه فيله (18 يوليو 2026)",
          "href": "https://www.dw.com/en/amid-elections-sao-tome-and-principe-balances-global-powers/a-77884067"
        }
      ]
    }
  },
  "ETH": {
    "history": {
      "text": "حافظت مملكة أكسوم على حضارة موحدة في المنطقة نحو 900 سنة، ثم حكمت أسرة زاغوي شمال إثيوبيا الأوسط بعد سقوطها، وأسقطها يكونو أملاك سنة 1270 مؤسسًا الإمبراطورية الإثيوبية وسلالة سليمان. احتلت إيطاليا إثيوبيا وضمتها إلى شرق أفريقيا الإيطالية في 9 مايو 1936، واستمر الحكم الإيطالي حتى 1941 حين حررتها القوات البريطانية مع المقاومين الإثيوبيين (الأربيغنوك) في حملة شرق أفريقيا، ثم عادت السيادة الكاملة بالاتفاق الأنغلو-إثيوبي في ديسمبر 1944 بحسب ويكيبيديا. أسقط الدرغ الحكم الإمبراطوري في 12 سبتمبر 1974، وبدأت حكومة انتقالية في 28 مايو 1991، ويعمل البلد اليوم بدستور سنة 1995.",
      "sources": [
        {
          "label": "Wikipedia: Ethiopia",
          "href": "https://en.wikipedia.org/wiki/Ethiopia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الانتخابات: بعد انتخابات يونيو 2026 فاز حزب الازدهار الحاكم بـ438 من 547 مقعدًا، وأعاد البرلمان انتخاب آبي أحمد رئيسًا للوزراء لخمس سنوات في 5 أكتوبر 2026 (الأناضول).",
        "تيغراي: اندلع القتال في أواخر سبتمبر 2026 بين جبهة تحرير شعب تيغراي والجيش الوطني، ودخل الجيش ميكيلي في أقل من أسبوعين. وتقول الحكومة إن الحرب انتهت فعليًا، وتقول الجبهة إن انسحابها تكتيكي (بي بي سي، 13 نوفمبر 2026).",
        "إريتريا: أعلنت أديس أبابا في أكتوبر إغلاق سفارتها في إريتريا وطرد 10 دبلوماسيين إريتريين، واتهمت دولًا في المنطقة منها إريتريا بدعم جماعات مسلحة (الأناضول، 5 أكتوبر 2026).",
        "صندوق النقد: حدد الصندوق مناقشات المراجعة السادسة لبرنامج الائتمان الممتد في نوفمبر، على أن يصدر قرار مجلسه التنفيذي في أوائل 2027 (ذا ريبورتر، 14 أكتوبر 2026)."
      ],
      "sources": [
        {
          "label": "الأناضول (5 أكتوبر 2026)",
          "href": "https://aa.com.tr/en/africa/ethiopia-s-parliament-reelects-abiy-ahmed-as-prime-minister/4078851"
        },
        {
          "label": "بي بي سي (13 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/cm3egjgvp794o"
        },
        {
          "label": "ذا ريبورتر عبر allAfrica (14 أكتوبر 2026)",
          "href": "https://allafrica.com/stories/202610150169.html"
        }
      ]
    }
  },
  "KEN": {
    "history": {
      "text": "بدأ الاتصال الأوروبي بالمنطقة مع البرتغاليين، وبدأ الاستعمار الفعلي في القرن 19. أقامت بريطانيا محمية سنة 1895 ثم مستعمرة كينيا من 1920. بدأت ثورة ماو ماو سنة 1952. نالت كينيا الاستقلال دومينيونًا في 12 ديسمبر 1963 وأعلنت الجمهورية في 12 ديسمبر 1964، وكان جومو كينياتا أول رئيس لها.",
      "sources": [
        {
          "label": "Wikipedia: Kenya",
          "href": "https://en.wikipedia.org/wiki/Kenya"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الاقتصاد: قال البنك الدولي إن النمو بلغ 5.2% في النصف الأول من 2026 ويُتوقع أن يبلغ 4.6% في العام كاملًا، وإن تحسين الحوكمة قد يرفع الناتج حتى 20% بحلول 2035 (4 نوفمبر 2026).",
        "التمويل: قال محافظ البنك المركزي كامو ثوغي إن الحكومة لا تعرف متى سيبدأ برنامج جديد مع صندوق النقد (16 أكتوبر 2026).",
        "السياسة قبل انتخابات 2027: هدد رجل المعارضة ريغاتي غاتشاغوا باحتجاجات ضد اللجنة الانتخابية (كابيتال إف إم، 20 نوفمبر 2026)، وحذّر الرئيس ويليام روتو من الدعوة إلى مظاهرات وذكّر باحتجاجات قانون المالية سنة 2024 التي سقط فيها قتلى (ديلي نيشن، 24 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (4 نوفمبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/11/04/kenya-s-economy-is-resilient-but-stronger-governance-could-unlock-gains-in-economi"
        },
        {
          "label": "Kenyans.co.ke (16 أكتوبر 2026)",
          "href": "https://www.kenyans.co.ke/news/127880-cbk-governor-explains-why-kenyas-new-imf-deal-has-no-start-date"
        },
        {
          "label": "كابيتال إف إم (20 نوفمبر 2026)",
          "href": "https://capitalfm.africa/gachagua-threatens-protests-against-iebc-over-2027-election/"
        },
        {
          "label": "ديلي نيشن (24 نوفمبر 2026)",
          "href": "https://nation.africa/kenya/news/politics/ruto-warns-politicians-over-anti-iebc-protest-5683086"
        }
      ]
    }
  },
  "TZA": {
    "history": {
      "text": "حكمت ألمانيا البر الرئيسي في أواخر القرن 19 باسم شرق أفريقيا الألمانية، ثم حكمته بريطانيا بعد الحرب العالمية الأولى باسم تنجانيقا، وبقي أرخبيل زنجبار ولاية استعمارية منفصلة. أسس جوليوس نيريري حزب تانو سنة 1954. نالت تنجانيقا الاستقلال في 9 ديسمبر 1961 وزنجبار في 10 ديسمبر 1963، واتحدتا في 26 أبريل 1964 في دولة واحدة، هي جمهورية تنزانيا المتحدة اليوم.",
      "sources": [
        {
          "label": "Wikipedia: Tanzania",
          "href": "https://en.wikipedia.org/wiki/Tanzania"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "الاقتصاد: يتوقع صندوق النقد نمو 5.9% في السنة المالية 2026/27 وقرابة 6% في المدى المتوسط، ويحذر من ضعف الإنتاجية والاستثمار في رأس المال البشري وقيود الاستثمار الخاص (بعثة 11 إلى 24 نوفمبر، ذا سيتيزن، 25 نوفمبر 2026).",
        "انتخابات 2025: قالت بي بي سي إن العنف المرتبط بالانتخابات قبل عام أدى إلى مقتل 500 شخص على الأقل، وإن الرئيسة سامية سولوهو حسن فازت بـ98% بعد استبعاد منافسيها الرئيسيين، ووصفت المعارضة النتيجة بأنها «مهزلة»، واتهمت منظمة العفو الدولية الحكومة باستخدام قوانين مكافحة الإرهاب لإسكات المنتقدين (29 أكتوبر 2026).",
        "الدستور: قالت الرئيسة إن دستورًا جديدًا أو معدلًا سيكون جاهزًا في 2028 أو 2029، وإن لجنة مصالحة ستُشكل قريبًا (ذا غارديان، 21 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "ذا سيتيزن (25 نوفمبر 2026)",
          "href": "https://www.thecitizen.co.tz/tanzania/business/imf-urges-tanzania-to-fast-track-reforms-invest-in-education-and-create-better-paying-jobs-5683364"
        },
        {
          "label": "بي بي سي (29 أكتوبر 2026)",
          "href": "https://www.bbc.com/news/articles/cqdr8mgl5756o"
        },
        {
          "label": "ذا غارديان تنزانيا (21 نوفمبر 2026)",
          "href": "https://www.ippmedia.co.tz/the-guardian/news/read/samia-new-constitution-ready-by-202829-2026-11-21-081619"
        }
      ]
    }
  },
  "UGA": {
    "history": {
      "text": "قامت في المنطقة ممالك مؤثرة منها إمبراطورية كيتارا ومملكة بوغندا التي سميت أوغندا باسمها. بدأ النفوذ الأجنبي بوصول التجار العرب في ثلاثينيات القرن 19 والمستكشفين البريطانيين، وأقامت بريطانيا محمية أوغندا سنة 1894. نالت أوغندا الاستقلال دومينيونًا في 9 أكتوبر 1962 وأعلنت الجمهورية في 9 أكتوبر 1963. أطاح عيدي أمين بأوبوتي في انقلاب سنة 1971 وحكم حتى أُطيح به سنة 1979، ثم انتصرت حركة المقاومة الوطنية بقيادة يوري موسيفيني في 1986.",
      "sources": [
        {
          "label": "Wikipedia: Uganda",
          "href": "https://en.wikipedia.org/wiki/Uganda"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-14",
      "items": [
        "الاقتصاد: خفّض البنك الدولي توقع النمو للسنة المالية الحالية إلى 7.4% من 8.5% مع اقتراب بدء إنتاج النفط تجاريًا (7 أكتوبر 2026). وعدّلت S&P نظرة أوغندا إلى مستقرة من إيجابية وثبّتت تصنيف B-/B، بسبب تأخر مشاريع النفط وضغط على الشلن، مع اقتراب فوائد الدين من 30% من الإيرادات (6 نوفمبر 2026).",
        "الخلافة: اعتُقل ما لا يقل عن 12 من الجنرالات والضباط الكبار خلال 15 شهرًا في عهد قائد الجيش الجنرال موهوزي كاينروغابا، ابن الرئيس موسيفيني، وسط توتر على من سيخلف موسيفيني الذي يحكم منذ أربعة عقود (بي بي سي، 14 نوفمبر 2026).",
        "حرية التعبير: يتحدث ناشطون عن اختطافات وترهيب بحق منتقدين على الإنترنت (الجزيرة، 4 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "ugbusiness: البنك الدولي (7 أكتوبر 2026)",
          "href": "https://ugbusiness.com/2026/10/economy/world-bank-cuts-ugandas-growth-forecast-as-regional-outlook-improves"
        },
        {
          "label": "S&P Global (6 نوفمبر 2026)",
          "href": "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3656319"
        },
        {
          "label": "بي بي سي (14 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/cmlydy0xw45wo"
        },
        {
          "label": "الجزيرة (4 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/4/i-will-not-delete-my-posts-inside-ugandas-crackdown-on-online-critics"
        }
      ]
    }
  },
  "RWA": {
    "history": {
      "text": "نشأت في المنطقة عشائر ثم ممالك، وهيمنت مملكة رواندا منذ منتصف القرن 18 بملوكها التوتسي الذين غزوا غيرهم عسكريًا وركزوا السلطة. استعمرتها ألمانيا سنة 1897 ضمن شرق أفريقيا الألمانية، ثم سيطرت بلجيكا عليها سنة 1916. جرت الثورة الرواندية بين 1959 و1961 وأُعلنت الجمهورية في 28 يناير 1961، ونالت رواندا الاستقلال عن بلجيكا في 1 يوليو 1962. ووقّعت الحكومة اتفاقات أروشا مع الجبهة الوطنية الرواندية سنة 1993، ثم جاءت الإبادة الجماعية والحرب الأهلية.",
      "sources": [
        {
          "label": "Wikipedia: Rwanda",
          "href": "https://en.wikipedia.org/wiki/Rwanda"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "التضخم: رفع البنك المركزي سعر الفائدة الرئيسي إلى 9.5% من 8.75% في 26 نوفمبر 2026، وهو الرفع الرابع على التوالي وأعلى مستوى منذ 2009 على الأقل (بلومبرغ).",
        "الصندوق: توصل خبراء صندوق النقد في 6 أكتوبر 2026 إلى اتفاق على المراجعة الأولى لبرنامج الائتمان الممتد، ما يتيح نحو 35.7 مليون دولار بعد موافقة المجلس التنفيذي.",
        "الكونغو الديمقراطية: ما زال الطرفان مختلفين على تنفيذ اتفاقات واشنطن، خصوصًا تحييد القوات الديمقراطية لتحرير رواندا (FDLR) ورفع رواندا إجراءاتها الدفاعية، وعلى معنى الالتزام بهما (الجزيرة، 18 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "بلومبرغ (26 نوفمبر 2026)",
          "href": "https://www.bloomberg.com/news/articles/2026-11-26/rwanda-hikes-key-rate-for-fourth-time-in-row-to-cool-inflation"
        },
        {
          "label": "صندوق النقد (6 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/05/pr26321-rwanda-ecf-review"
        },
        {
          "label": "الجزيرة (18 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/18/rwanda-and-drc-what-is-holding-up-the-washington-peace-process"
        },
        {
          "label": "بنك التنمية الأفريقي (7 أكتوبر 2026)",
          "href": "https://www.afdb.org/en/news-and-events/press-releases/rwanda-country-focus-report-2026-calls-smarter-97346"
        }
      ]
    }
  },
  "BDI": {
    "history": {
      "text": "كانت بوروندي مملكة مستقلة أكثر من 200 سنة، ثم ضُمّت إلى شرق أفريقيا الألمانية سنة 1885. بعد الحرب العالمية الأولى أوكلت عصبة الأمم إدارة بوروندي ورواندا إلى بلجيكا في إقليم واحد هو رواندا-أوروندي. نالت بوروندي الاستقلال في 1 يوليو 1962 مع بقاء الملكية، وأُعلنت الجمهورية في 28 نوفمبر 1966.",
      "sources": [
        {
          "label": "Wikipedia: Burundi",
          "href": "https://en.wikipedia.org/wiki/Burundi"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-28",
      "items": [
        "الانتخابات: يسعى الرئيس إيفاريست ندايشيمي إلى ولاية ثانية مدتها سبع سنوات في الانتخابات المقررة في مايو، ويدعمه 12 حزبًا، وسط ضائقة اقتصادية في بلد عليه عقوبات (بلومبرغ، 25 نوفمبر 2026).",
        "المنافس: رفضت اللجنة الانتخابية ترشح المنافس الرئيسي أغاتون روازا لأنه لم يقدم وثيقة مطلوبة (بلومبرغ، 27 نوفمبر 2026).",
        "التنمية: دعا بنك التنمية الأفريقي بعد مراجعة منتصف المدة لاستراتيجيته للبلاد 2024–2029 إلى نهج برامج متكامل (25 نوفمبر 2026).",
        "الإقليم: قال ندايشيمي إن بلاده تعتمد على الحوار والتعاون الإقليمي لحل نزاعات البحيرات العظمى (APA، 28 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "بلومبرغ (25 نوفمبر 2026)",
          "href": "https://www.bloomberg.com/news/articles/2026-11-25/burundi-sets-may-vote-with-ndayishimiye-seeking-second-term?srnd=ai-jobs-economy"
        },
        {
          "label": "بلومبرغ (27 نوفمبر 2026)",
          "href": "https://www.bloomberg.com/news/articles/2026-11-27/burundi-blocks-election-bid-by-incumbent-president-s-main-rival?srnd=phx-politics"
        },
        {
          "label": "بنك التنمية الأفريقي (25 نوفمبر 2026)",
          "href": "https://www.afdb.org/en/news-and-events/press-releases/burundi-afdb-recommends-integrated-programme-98920"
        },
        {
          "label": "APA (28 نوفمبر 2026)",
          "href": "https://apanews.net/great-lakes-burundi-calls-for-coordinated-response-to-regional-conflicts/"
        }
      ]
    }
  },
  "SOM": {
    "history": {
      "text": "هيمنت على التجارة في العصور الوسطى سلطنات صومالية قوية منها سلطنة أجوران وسلطنة عدل وسلطنة غيليدي. في أواخر القرن 19 استعمرت إيطاليا وبريطانيا السلطنات ودمجتها في مستعمرتين هما الصومال الإيطالي والصومال البريطاني. نال الصومال البريطاني الاستقلال في 26 يونيو 1960 والإيطالي في 1 يوليو 1960، واتحدا في 1 يوليو 1960 في الجمهورية الصومالية. استولى سياد بري على السلطة سنة 1969، وانهار مجلسه الثوري سنة 1991 مع بدء الحرب الأهلية، ويعود الدستور الحالي إلى 1 أغسطس 2012.",
      "sources": [
        {
          "label": "Wikipedia: Somalia",
          "href": "https://en.wikipedia.org/wiki/Somalia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "القضاء والرئاسة: أقال الرئيس حسن شيخ محمود رئيس المحكمة العليا في 4 نوفمبر 2026، وفي اليوم التالي حكم خمسة قضاة بأن تعديلات تمديد الولاية من أربع إلى خمس سنوات لا تسري على من هم في المنصب وأن ولايتهم انتهت. ورفضت الحكومة الحكم ونصّبت رئيسًا جديدًا للمحكمة (الجزيرة، 19 نوفمبر 2026).",
        "الأمن: تبدأ القوات الأجنبية الانسحاب وتتعرض ميزانية القوات الصومالية لضغوط، ويهدد خلاف سياسي خطط أول انتخابات مباشرة منذ عقود، ويخشى محللون أن يستغل الشباب ذلك (بي بي سي، 26 نوفمبر 2026).",
        "الاقتصاد: قال صندوق النقد إن النمو سيتباطأ إلى 2.3% في 2026 مع تضخم متوقع 6.5%، بسبب خفض المساعدات الأجنبية منذ 2025 والجفاف وتداعيات حرب الشرق الأوسط (5 أكتوبر 2026).",
        "الأمم المتحدة: أنهت بعثة الأمم المتحدة الانتقالية (UNTMIS) عملها في 31 أكتوبر 2026 (أخبار الأمم المتحدة)."
      ],
      "sources": [
        {
          "label": "الجزيرة (19 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/19/somalias-constitutional-overhaul-tests-its-fragile-federal-bargain"
        },
        {
          "label": "بي بي سي (26 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/ck62y23z58yeo"
        },
        {
          "label": "صندوق النقد (5 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/05/pr26319-somalia-imf-staff-concludes-2026-article-iv-consultation-mission"
        },
        {
          "label": "أخبار الأمم المتحدة (31 أكتوبر 2026)",
          "href": "https://news.un.org/en/story/2026/10/1168714"
        }
      ]
    }
  },
  "DJI": {
    "history": {
      "text": "أُنشئت مستعمرة الصومال الفرنسي في أواخر القرن 19 بعد معاهدات وقّعها سلاطين الدير الصومالي والعفر مع فرنسا، وصارت سكة الحديد إلى دير داوا وأديس أبابا سببًا في تقدم جيبوتي على زيلع كميناء للجنوب الإثيوبي. سُميت المنطقة إقليم العفر والعيسى الفرنسي سنة 1967. رفض استفتاءا 1958 و1967 الاستقلال، وأيّده استفتاء 8 مايو 1977 بنسبة 98.8%. أُعلن الاستقلال في 27 يونيو 1977، وصار حسن غوليد أبتيدون أول رئيس (1977–1999).",
      "sources": [
        {
          "label": "Wikipedia: Djibouti",
          "href": "https://en.wikipedia.org/wiki/Djibouti"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "النمو: يتوقع البنك الدولي نمو 5.7% في 2026 بعد 6.5% في 2025 بسبب مخاطر بحرية ومالية، بينما توقعت الحكومة 5.9% (Alama Report، 19 نوفمبر 2026).",
        "الميزانية: أقر مجلس الوزراء مشروع ميزانية 2027 بـ188.02 مليار فرنك جيبوتي مقابل 168.48 مليارًا في ميزانية 2026 المعدلة، مع خطة لجمع 10 مليارات بصكوك، بعد أن خفضت الحكومة ميزانية العام بسبب نقص الإيرادات (Daily News Egypt، 26 نوفمبر 2026).",
        "الاستثمار الخاص: قال البنك الدولي إن إصلاحات يمكن أن تفتح 600 مليون دولار على الأقل من الاستثمار الخاص وتخلق نحو 12 ألف وظيفة في خمس سنوات (13 سبتمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (13 سبتمبر 2026)",
          "href": "https://www.worldbank.org/en/news/press-release/2026/09/14/world-bank-group-report-identifies-significant-private-investment-potential-for-dj"
        },
        {
          "label": "Alama Report (19 نوفمبر 2026)",
          "href": "https://www.alamareport.com/stories/world-bank-cuts-djiboutis-2026-growth-forecast-to-5-7-percent/"
        },
        {
          "label": "Daily News Egypt (26 نوفمبر 2026)",
          "href": "https://africa.dailynewsegypt.com/djibouti-budget-sukuk/"
        }
      ]
    }
  },
  "ERI": {
    "history": {
      "text": "قامت مملكة أكسوم في إريتريا وشمال إثيوبيا في القرن الأول أو الثاني الميلادي. أنشأت إيطاليا مستعمرتها في إريتريا في أواخر القرن 19. بعد الحرب العالمية الثانية أُوكل أمر المستعمرات الإيطالية السابقة إلى الأمم المتحدة، وأوصى قرار الجمعية العامة 390 ألف (الخامسة) في 2 ديسمبر 1950 بأن تكون إريتريا وحدة ذاتية الحكم متحدة اتحادًا فدراليًا مع إثيوبيا تحت سيادة التاج الإثيوبي، على أن تنتهي مرحلة انتقالية قبل 15 سبتمبر 1952 على أبعد تقدير. وذكر الكتاب السنوي للأمم المتحدة أن القرار نُفذ سنة 1952. بدأت حرب الاستقلال في 1 سبتمبر 1961، وصارت إريتريا مستقلة فعليًا في 24 مايو 1991 وقانونيًا في 24 مايو 1993.",
      "sources": [
        {
          "label": "Wikipedia: Eritrea",
          "href": "https://en.wikipedia.org/wiki/Eritrea"
        },
        {
          "label": "الأمم المتحدة: قرار الجمعية العامة 390 (V) (2 ديسمبر 1950)",
          "href": "https://documents.un.org/access.nsf/get?DS=A%2FRES%2F390%28V%29&Lang=E&OpenAgent="
        },
        {
          "label": "الأمم المتحدة: الكتاب السنوي 1952",
          "href": "https://cdn.un.org/unyearbook/yun/pdf/1952/1952_271.pdf"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "التوتر مع إثيوبيا: قالت مراقبات النزاع وأطراف في تيغراي لرويترز إن البلدين حشدا قوات على الحدود المشتركة، ما يغذي مخاوف الحرب (18 نوفمبر 2026). وقالت دويتشه فيله إن اشتباكات جديدة في منطقة الحدود المتنازع عليها زادت المخاوف من حرب شاملة (17 نوفمبر 2026).",
        "القطيعة الدبلوماسية: قالت مكتبة مجلس العموم البريطاني إن العلاقات الدبلوماسية بين إثيوبيا وإريتريا قُطعت في أكتوبر 2026 مع تجدد القتال في تيغراي والحرب في السودان (24 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "رويترز عبر Al-Monitor (18 نوفمبر 2026)",
          "href": "https://www.al-monitor.com/index%2ephp/originals/2026/11/ethiopia-and-eritrea-amass-forces-along-border-heightening-war-fears-sources-say"
        },
        {
          "label": "دويتشه فيله (17 نوفمبر 2026)",
          "href": "https://www.dw.com/en/fresh-clashes-at-the-eritrean-border-is-ethiopia-sliding-into-a-regional-war/a-79970353"
        },
        {
          "label": "مكتبة مجلس العموم (24 نوفمبر 2026)",
          "href": "https://commonslibrary.parliament.uk/research-briefings/cbp-12313/"
        }
      ]
    }
  },
  "SSD": {
    "history": {
      "text": "كانت المنطقة جزءًا من السودان الذي احتلته مصر في القرن 19 وحُكم كسودان إنجليزي مصري من 1899 حتى استقلال السودان سنة 1956. نال الجنوب حكمًا ذاتيًا أول في 28 فبراير 1972 وثانيًا في 9 يوليو 2005. أُعلن استقلال جنوب السودان واعترف به العالم في 9 يوليو 2011 بعد تأييد 98.8% في استفتاء يناير 2011. وفي ديسمبر 2013 اندلع صراع على السلطة بين الرئيس سلفا كير ونائبه السابق رياك مشار تحول إلى قتال.",
      "sources": [
        {
          "label": "Wikipedia: South Sudan",
          "href": "https://en.wikipedia.org/wiki/South_Sudan"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-29",
      "items": [
        "الانتخابات: أجّلت اللجنة الوطنية للانتخابات أول انتخابات وطنية منذ الاستقلال من 22 ديسمبر إلى 11 فبراير 2027 دون إبداء سبب (أسوشيتد برس، 14 نوفمبر 2026). ورفع الرئيس كير حالة الطوارئ في أربع ولايات (أفريكانيوز، 29 نوفمبر 2026).",
        "الحرب: تقول مجموعة الأزمات الدولية إن حكومة الوحدة انهارت وسط قتال بين الحكومة والمعارضة بعد وضع كير نائبه السابق مشار قيد الإقامة الجبرية واتهامه بالخيانة، وإن التعجيل بالانتخابات قد يعمق العنف (24 نوفمبر 2026).",
        "الدعم الدولي: أطلقت أديس أبابا فريق عمل مشتركًا للاتحاد الأفريقي والإيغاد والأمم المتحدة لدعم المرحلة الانتقالية ومنع العودة إلى النزاع (يونميس، 29 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "أسوشيتد برس (14 نوفمبر 2026)",
          "href": "https://apnews.com/article/south-sudan-election-postponement-february-2027-c62033bb79a606ef8ce7e335cfc8478b"
        },
        {
          "label": "أفريكانيوز (29 نوفمبر 2026)",
          "href": "https://www.africanews.com/2026/11/29/south-sudan-lifts-state-of-emergency-ahead-of-delayed-elections/"
        },
        {
          "label": "مجموعة الأزمات الدولية (24 نوفمبر 2026)",
          "href": "https://www.crisisgroup.org/brf/africa/south-sudan/b214-stopping-south-sudan-sliding-further-war"
        },
        {
          "label": "يونميس (29 نوفمبر 2026)",
          "href": "https://unmiss.unmissions.org/en/news/au-igad-un-joint-task-force-formed-to-strengthen-support-for-south-sudan"
        }
      ]
    }
  },
  "SOL": {
    "history": {
      "text": "أنشأت بريطانيا محمية أرض الصومال في أواخر القرن 19 بعد اتفاقات مع عشائر المنطقة. منحتها بريطانيا الاستقلال باسم دولة أرض الصومال في 26 يونيو 1960، واتحدت مع إقليم الصومال الإيطالي في 1 يوليو 1960 لتكوين الجمهورية الصومالية. بعد توتر في الاتحاد وسياسات قاسية لنظام سياد بري ضد عشيرة إسحاق، بدأ في 1981 نزاع مسلح تسميه أرض الصومال حرب الاستقلال، وأعلنت الانفصال في 18 مايو 1991. وتعدّ حكومتها نفسها خليفة لمحمية أرض الصومال البريطانية.",
      "sources": [
        {
          "label": "Wikipedia: Somaliland",
          "href": "https://en.wikipedia.org/wiki/Somaliland"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "الاعتراف: اعترفت إسرائيل بأرض الصومال في 26 ديسمبر 2025 وهي أول دولة عضو في الأمم المتحدة تفعل ذلك. وفي أكتوبر 2026 قدّم أول سفير إسرائيلي أوراق اعتماده في هرجيسا ووُضع حجر أساس للسفارة (الجزيرة، 1 نوفمبر 2026). وبحسب التقرير نفسه لا تعترف بها دولة أخرى عضو في الأمم المتحدة.",
        "الإمارات: عاد الرئيس عبد الرحمن محمد عبد الله (عرو) من زيارة استمرت 17 يومًا إلى الإمارات تزامنت مع توتر حاد بين مقديشو وأبوظبي، ولم يعلن عن اتفاقات (هيران أونلاين، 26 نوفمبر 2026).",
        "مشروع قانون أمريكي: تأمل أرض الصومال في الوصول إلى النظام المالي الأمريكي عبر مشروع قانون مقترح، بحسب عنوان تقرير RFI في 17 سبتمبر 2026."
      ],
      "sources": [
        {
          "label": "الجزيرة (1 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/1/israels-first-ambassador-to-somaliland-presents-credentials-in-hargeisa"
        },
        {
          "label": "هيران أونلاين (26 نوفمبر 2026)",
          "href": "https://www.hiiraan.com/news4/2026/Nov/206861/somaliland_president_returns_from_uae_amid_deepening_diplomatic_rift_between_mogadishu_and_abu_dhabi.aspx"
        },
        {
          "label": "RFI (17 سبتمبر 2026)",
          "href": "https://www.rfi.fr/fr/afrique/20260917-le-somaliland-esp%C3%A8re-obtenir-l-acc%C3%A8s-au-syst%C3%A8me-financier-des-%C3%A9tats-unis-gr%C3%A2ce-%C3%A0-une-proposition-de-loi"
        }
      ]
    },
    "statusNote": "تعلن أرض الصومال استقلالها منذ 18 مايو 1991 وتطالب بها مقديشو. اعترفت بها إسرائيل في 26 ديسمبر 2025، وبحسب الجزيرة (1 نوفمبر 2026) لا تعترف بها أي دولة أخرى عضو في الأمم المتحدة.",
    "statusSources": [
      {
        "label": "Wikipedia: Somaliland",
        "href": "https://en.wikipedia.org/wiki/Somaliland"
      },
      {
        "label": "الجزيرة (1 نوفمبر 2026)",
        "href": "https://www.aljazeera.com/news/2026/11/1/israels-first-ambassador-to-somaliland-presents-credentials-in-hargeisa"
      }
    ]
  },
  "ZMB": {
    "history": {
      "text": "في 1888 حصلت شركة جنوب أفريقيا البريطانية بقيادة سيسيل رودز على حقوق التعدين من ليتونغا شعب اللوزي في المنطقة التي صارت بروتسيلاند-شمال غرب روديسيا. أنشأت بريطانيا في أواخر القرن 19 محميتين هما بروتسيلاند-شمال غرب روديسيا وشمال شرق روديسيا، ودُمجتا سنة 1911 في روديسيا الشمالية. نالت البلاد استقلالها عن بريطانيا في 24 أكتوبر 1964 وسُميت زامبيا، وصار كينيث كاوندا أول رئيس. حكم حزبه، حزب الاستقلال الوطني المتحد، من 1964 إلى 1991.",
      "sources": [
        {
          "label": "Wikipedia: Zambia",
          "href": "https://en.wikipedia.org/wiki/Zambia"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Zambia",
          "href": "https://history.state.gov/countries/zambia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "الانتخابات: أُعيد انتخاب الرئيس هاكيندي هيشيليما في 13 أغسطس 2026، وقال زعيم المعارضة برايان موندوبيلي إن الانتخابات زُوّرت ونفى هيشيليما ذلك (رويترز، 23 نوفمبر 2026). ووجهت المحكمة في 23 نوفمبر إلى موندوبيلي وشريكه في الترشح ماكيبي زولو و12 آخرين تهمة التآمر لقلب الحكومة بين أبريل وأغسطس 2026، وأُحيلوا إلى المحكمة العليا لمحاكمتهم بتهمة الخيانة. ويقول محاميهم إن التهم لا معنى لها.",
        "سقف الولايات: قدّمت ثلاث منظمات قريبة من الحزب الحاكم التماسًا إلى الجمعية الوطنية لإلغاء قيود الولايات الرئاسية، ما قد يتيح لهيشيليما ولاية ثالثة بعد 2031. وحظرت السلطات احتجاجًا ضد ذلك كان مقررًا في 25 نوفمبر، وتعارضه منظمات مدنية والكنيسة الكاثوليكية ونقابة المحامين (الجزيرة، 26 نوفمبر 2026).",
        "الاقتصاد: توصل خبراء صندوق النقد في 9 أكتوبر 2026 إلى اتفاق على برنامج جديد مدته 36 شهرًا بقيمة 1472 مليون دولار، مع اشتداد الضغوط المالية في 2026 (صندوق النقد). ورفعت S&P تصنيف زامبيا إلى B-/B من CCC+/C بنظرة مستقرة في 20 نوفمبر 2026 بدعم من أسعار النحاس والنمو."
      ],
      "sources": [
        {
          "label": "رويترز عبر CNBC Africa (23 نوفمبر 2026)",
          "href": "https://www.cnbcafrica.com/2026/zambia-opposition-leader-charged-with-attempting-to-overthrow-government"
        },
        {
          "label": "الجزيرة (26 نوفمبر 2026)",
          "href": "https://www.aljazeera.com/news/2026/11/26/zambia-bans-protest-against-push-to-remove-presidential-term-limits"
        },
        {
          "label": "صندوق النقد (9 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/09/pr26331-zambia-new-ecf"
        },
        {
          "label": "S&P Global (20 نوفمبر 2026)",
          "href": "https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3665947"
        }
      ]
    }
  },
  "MWI": {
    "history": {
      "text": "بدأت بريطانيا توطيد سيطرتها على المنطقة بعد إنذار 1890 للبرتغال، وأعلنتها سنة 1891 محمية وسط أفريقيا البريطانية، وسُميت نياسالاند سنة 1907. نالت الاستقلال عن بريطانيا في 6 يوليو 1964 بقيادة رئيس الوزراء هستينغز بندا وسُميت ملاوي، وأعلنت الجمهورية في 6 يوليو 1966. تميزت عقودها الأولى بحكم بندا القمعي.",
      "sources": [
        {
          "label": "Wikipedia: Malawi",
          "href": "https://en.wikipedia.org/wiki/Malawi"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Malawi",
          "href": "https://history.state.gov/countries/malawi"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-21",
      "items": [
        "الاقتصاد: قال البنك الدولي إن النمو أضعف من أن يحسّن مستوى المعيشة، وتُقدَّر نسبته 2.8% في 2027، مع صدمات أسعار السلع والتضخم واختلال سوق الصرف ونقص الكهرباء (23 سبتمبر 2026).",
        "صندوق النقد: قال فريق الصندوق في 6 أكتوبر 2026 إن الإصلاحات الحالية أساس جيد لبرنامج بتسهيل الائتمان الممتد (الصندوق).",
        "الدعم: تعهد شركاء التنمية بـ221 مليون دولار (نحو 414 مليار كواتشا) لبرامج التعافي والحماية الاجتماعية رغم نقص الوقود وقيود النقد الأجنبي (ذا نيشن، نوفمبر 2026).",
        "الرئاسة: عاد الرئيس آرثر بيتر موثاريكا في 2 نوفمبر 2026 من رحلة خاصة إلى جنوب أفريقيا دامت 25 يومًا، ونفى مزاعم بأن البلاد تُحكم عبر وكيل أثناء غيابه (قناة أفريكا، 2 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "البنك الدولي (23 سبتمبر 2026)",
          "href": "https://www.worldbank.org/en/brief/2026/09/23/malawi-economic-monitor-building-stability-to-unlock-growth"
        },
        {
          "label": "صندوق النقد (6 أكتوبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/10/06/pr26323-imf-staff-concludes-visit-to-malawi-extended-credit-facility-arrangement"
        },
        {
          "label": "ذا نيشن ملاوي (نوفمبر 2026)",
          "href": "https://mwnation.com/donors-commit-k414bn-to-malawi-recovery/"
        },
        {
          "label": "قناة أفريكا (2 نوفمبر 2026)",
          "href": "https://www.channelafrica.co.za/channelafrica/news/malawi-president-returns-home-after-25-day-private-trip-to-sa/"
        }
      ]
    }
  },
  "MOZ": {
    "history": {
      "text": "وصل البرتغاليون سنة 1498 مع رحلة فاسكو دا غاما وبدأوا الاستعمار والاستيطان التدريجي سنة 1505. اندلعت حرب الاستقلال بين 25 سبتمبر 1964 و8 سبتمبر 1974، ونالت موزمبيق الاستقلال في 25 يونيو 1975 وصارت جمهورية موزمبيق الشعبية. بعد سنتين بدأت حرب أهلية طويلة من 1977 إلى 1992.",
      "sources": [
        {
          "label": "Wikipedia: Mozambique",
          "href": "https://en.wikipedia.org/wiki/Mozambique"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Mozambique",
          "href": "https://history.state.gov/countries/mozambique"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الصندوق: قال فريق صندوق النقد في 18 سبتمبر 2026 إن موزمبيق ما زالت تواجه تحديات مالية وخارجية كبيرة رغم التضييق المالي، وإن التضخم تحت السيطرة، وإن إصلاحات لازمة لاستعادة استدامة الدين. وقال مجلس الوزراء في 24 نوفمبر إن قرار برنامج جديد مع الصندوق يُنتظر في النصف الأول من ديسمبر بعد تأجيله بسبب إجراءات داخلية لدى الصندوق وليس بسبب خلافات.",
        "المعارضة: بدأت في 17 نوفمبر 2026 أمام المحكمة العليا في مابوتو محاكمة زعيم حزب أنامولا فينانسيو موندلان بتهم التحريض على الإرهاب والتحريض على العصيان بسبب العنف بعد انتخابات 2024 (RFI، 18 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "صندوق النقد (18 سبتمبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/09/18/pr26295-mozambique-imf-staff-mission-to-mozambique"
        },
        {
          "label": "Club of Mozambique (24 نوفمبر 2026)",
          "href": "https://clubofmozambique.com/news/mozambique-imf-decision-on-new-programme-expected-by-mid-december-mozal-talks-continue-cabinet/"
        },
        {
          "label": "RFI (18 نوفمبر 2026)",
          "href": "https://www.rfi.fr/fr/afrique/20261118-mozambique-le-proc%C3%A8s-de-l-opposant-venancio-mondlane-s-est-ouvert-devant-la-cour-supr%C3%AAme-de-maputo"
        }
      ]
    }
  },
  "MDG": {
    "history": {
      "text": "استقر في مدغشقر الأوسترونيزيون نحو 500 إلى 700م، وانضمت إليهم جماعات بانتو في القرن 9 تقريبًا. وفي أوائل القرن 19 وُحّد معظم الجزيرة في مملكة مدغشقر بقيادة نبلاء من الميرينا. بدأت فرنسا حرب 1883 ضد المملكة، واحتلت في سبتمبر 1895 العاصمة أنتاناناريفو واستسلمت الملكة رانافالونا الثالثة، وأعلنت المستعمرة الفرنسية في 6 أغسطس 1896، وبقيت تحت الحكم الفرنسي حتى 1960. أُعلنت الجمهورية الملغاشية في 14 أكتوبر 1958، ونالت الاستقلال في 26 يونيو 1960.",
      "sources": [
        {
          "label": "Wikipedia: Madagascar",
          "href": "https://en.wikipedia.org/wiki/Madagascar"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Madagascar",
          "href": "https://history.state.gov/countries/madagascar"
        },
        {
          "label": "الأمم المتحدة: إعلان مدغشقر قبول الميثاق",
          "href": "https://treaties.un.org/doc/source/docs/madagascar.pdf"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "السلطة: تحكم البلاد الإدارة العسكرية بقيادة العقيد ميشيل راندريانيرينا منذ أكتوبر 2025 بعد سقوط الرئيس أندري راجولينا، وتُنتظر انتخابات بعد الانقلاب في العام المقبل. وفي ليلة 23 إلى 24 نوفمبر 2026 عزل النواب رئيس الجمعية الوطنية ستيني راندريانازولونياكو، وانتُخب ماركو تسارادي رئيسًا للجمعية بـ129 صوتًا من 130 (RFI، بلومبرغ).",
        "الصندوق: أكمل مجلس صندوق النقد في 30 سبتمبر 2026 المراجعتين الثالثة والرابعة معًا ضمن ترتيب التسهيل الممتد وترتيب تسهيل الصلابة والاستدامة، ما سمح بصرف نحو 155 مليون دولار. ولم يتوصل الصندوق والحكومة في زيارة 16 إلى 24 نوفمبر إلى اتفاق على المراجعات الخامسة لترتيبي التسهيل الممتد والصلابة والاستدامة، ويقول الصندوق إن الغموض السياسي قيّد الاستثمار الخاص وإن النقاش يستمر في الأشهر المقبلة (قناة أفريكا، 26 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "RFI (24 نوفمبر 2026)",
          "href": "https://www.rfi.fr/fr/afrique/20261124-madagascar-l-assembl%C3%A9e-nationale-destitue-son-pr%C3%A9sident"
        },
        {
          "label": "بلومبرغ (26 نوفمبر 2026)",
          "href": "https://www.bloomberg.com/news/articles/2026-11-26/madagascar-names-new-speaker-as-parties-realign-before-election"
        },
        {
          "label": "صندوق النقد (30 سبتمبر 2026)",
          "href": "https://www.imf.org/en/news/articles/2026/09/30/pr26312-republic-of-madagascar"
        },
        {
          "label": "قناة أفريكا (26 نوفمبر 2026)",
          "href": "https://www.channelafrica.co.za/channelafrica/news/madagascar-imf-review-stalls-as-political-transition-weighs-on-investment/"
        }
      ]
    }
  },
  "COM": {
    "history": {
      "text": "اشترت فرنسا جزيرة مايوت سنة 1841 من سلطانها أندريانتسولي. أما الجزر الثلاث الأخرى (نجازيجا ونزوانّي ومواليّ) فوقّعت معاهدات حماية مع فرنسا سنة 1886، وتنازل آخر سلطان فيها سنة 1912. أُلحقت الجزر الأربع بمستعمرة مدغشقر الفرنسية سنة 1908، وصارت إقليمًا فرنسيًا ما وراء البحار سنة 1946. أعلنت القمر استقلالها عن فرنسا في 1975، وكانت مايوت قد صوتت في استفتاء 1974 ضد الاستقلال وما زالت تديرها فرنسا.",
      "sources": [
        {
          "label": "Wikipedia: Mayotte",
          "href": "https://en.wikipedia.org/wiki/Mayotte"
        },
        {
          "label": "Wikipedia: History of the Comoros",
          "href": "https://en.wikipedia.org/wiki/History_of_the_Comoros"
        },
        {
          "label": "Wikipedia: Comoros",
          "href": "https://en.wikipedia.org/wiki/Comoros"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-25",
      "items": [
        "الصندوق: توصل خبراء صندوق النقد في 25 نوفمبر 2026 إلى اتفاق يتيح نحو 9.56 مليون دولار بعد أن رفعت الحكومة في اليوم نفسه أسعار الوقود لوقف خسائر مستورد الوقود الحكومي. وكانت المراجعة قد تأخرت أشهرًا بسبب انزلاقات أسعار الوقود ومتأخرات جديدة وإنفاق على دورة ألعاب جزر المحيط الهندي 2027 التي تستضيفها القمر (Daily News Egypt).",
        "الوقود: اتفقت الحكومة ونقابة النقل في 18 نوفمبر على رفع سعر لتر البنزين والديزل والكيروسين 75 فرنكًا قمريًا (Comoros Eye، 20 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "Daily News Egypt (25 نوفمبر 2026)",
          "href": "https://africa.dailynewsegypt.com/comoros-imf-review/"
        },
        {
          "label": "Comoros Eye (20 نوفمبر 2026)",
          "href": "https://comoroseye.com/en/2026/11/20/carburants-hausse-75-francs-litre-0102/"
        }
      ]
    }
  },
  "MUS": {
    "history": {
      "text": "كانت الجزيرة غير مأهولة، وزارها البحارة البرتغاليون سنة 1507، وأخذها الهولنديون سنة 1598 وسموها على اسم الأمير موريس، ثم تخلوا عنها سنة 1710. بدأ الاستعمار الفرنسي سنة 1715 وسُميت جزيرة فرنسا. في 3 ديسمبر 1810 استسلم الفرنسيون للقوات البريطانية، وأكدت معاهدة باريس سنة 1814 تنازل فرنسا عن الجزيرة لبريطانيا. نالت الاستقلال عن بريطانيا في 12 مارس 1968 وصارت جمهورية في 12 مارس 1992.",
      "sources": [
        {
          "label": "Wikipedia: Mauritius",
          "href": "https://en.wikipedia.org/wiki/Mauritius"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Mauritius",
          "href": "https://history.state.gov/countries/mauritius"
        },
        {
          "label": "Wikipedia: History of Mauritius",
          "href": "https://en.wikipedia.org/wiki/History_of_Mauritius"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-18",
      "items": [
        "اضطرابات أكتوبر 2026: وصف مراقبون أحداث الشغب بأنها الأكبر منذ 1999، مع حظر تجول ليلي على ثلث الجزيرة ونحو 195 اعتقالًا، وعاد الهدوء إلى حد كبير منذ 19 أكتوبر، لكن أسباب الغضب ومنها أزمة المياه لم تُعالج (IRIS، 11 نوفمبر 2026).",
        "التضخم: رفع بنك موريشيوس سعر الفائدة الرئيسي 25 نقطة أساس إلى 5.0% في 11 نوفمبر 2026 بعد تسارع التضخم السنوي إلى 6.4% في أكتوبر (رويترز).",
        "تشاغوس: طلب رئيس الوزراء نافينتشاندرا رامغولام من بريطانيا خريطة طريق واضحة بحلول ديسمبر 2026 للتصديق على اتفاق نقل السيادة على أرخبيل تشاغوس الموقع في 22 مايو 2025، ويؤكد أن المطالبة بالأرخبيل كله بما فيه دييغو غارسيا غير قابلة للتفاوض (Prime Business Africa، 18 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "IRIS (11 نوفمبر 2026)",
          "href": "https://www.iris-france.org/en/mauritius-behind-the-october-2026-riots-a-water-crisis-and-a-crisis-of-the-social-model/"
        },
        {
          "label": "رويترز عبر CNBC Africa (11 نوفمبر 2026)",
          "href": "https://www.cnbcafrica.com/2026/mauritius-central-bank-raises-key-rate-on-broadening-inflationary-pressures"
        },
        {
          "label": "Prime Business Africa (18 نوفمبر 2026)",
          "href": "https://www.primebusiness.africa/mauritius-presses-uk-for-december-roadmap-on-chagos-islands-handover-keeps-legal-action-open/"
        }
      ]
    }
  },
  "SYC": {
    "history": {
      "text": "كان أرخبيل سيشل غير مأهول قبل الاتصال الخارجي المستمر، ووصفه الأوروبيون في القرن 16 لكنه بقي دون استيطان دائم حتى القرن 18 حين ادعت فرنسا ملكيته رسميًا. نافست بريطانيا فرنسا عليه حتى صار تحت السيطرة البريطانية الكاملة في أوائل القرن 19. نالت سيشل استقلالها عن بريطانيا في 29 يونيو 1976.",
      "sources": [
        {
          "label": "Wikipedia: Seychelles",
          "href": "https://en.wikipedia.org/wiki/Seychelles"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Seychelles",
          "href": "https://history.state.gov/countries/seychelles"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-17",
      "items": [
        "السياحة: يتوقع صندوق النقد تباطؤ النمو إلى 1% في 2026 من 5.8% في 2025 بعد أن أضر النزاع في الشرق الأوسط بالسفر الجوي، وانخفض عدد السياح 11% في النصف الأول (إيكوفين، 30 سبتمبر 2026).",
        "الفقر: يتوقع البنك الدولي أن يعيش 7.2% من السكان تحت خط 8.30 دولار يوميًا في 2026 وتنخفض النسبة إلى 6.8% في 2027 و6.5% في 2028 (وكالة أنباء سيشل، 3 نوفمبر 2026).",
        "الميزانية: قررت الحكومة ألا تفرض ضرائب جديدة في ميزانية 2027 وتنازع النواب حول النمو والإنفاق الاجتماعي (وكالة أنباء سيشل، 17 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "إيكوفين (30 سبتمبر 2026)",
          "href": "https://www.ecofinagency.com/news/3009-59357-seychelles-growth-set-to-slow-to-1-in-2026-after-tourism-shock"
        },
        {
          "label": "وكالة أنباء سيشل (3 نوفمبر 2026)",
          "href": "https://www.seychellesnewsagency.com/public/articles/22639/seychelles-has-largely-eradicated-extreme-poverty-says-world-bank"
        },
        {
          "label": "وكالة أنباء سيشل (17 نوفمبر 2026)",
          "href": "https://www.seychellesnewsagency.com/public/articles/22702/seychelles-parliamentarians-clash-over-economic-growth-and-social-spending-in-2027-budget"
        }
      ]
    }
  },
  "ZAF": {
    "history": {
      "text": "أنشأ الهولنديون سنة 1652 أول مستوطنة أوروبية في خليج تيبل برأس الكيب (وليس في كل البلاد اليوم)، ثم احتلت بريطانيا مستعمرة الكيب بعد غزوها سنة 1795 ومعركة بلاوبيرغ 1806. تأسس اتحاد جنوب أفريقيا في 31 مايو 1910 من اتحاد أربع مستعمرات هي الكيب وناتال وترانسفال ونهر أورانج، وكان دومينيونًا ذاتي الحكم في الإمبراطورية البريطانية. أُجري في 5 أكتوبر 1960 استفتاء اقتصر على الناخبين البيض أيّد قيام جمهورية، وأُعلنت جمهورية جنوب أفريقيا في 31 مايو 1961 وانسحبت من الكومنولث. فرض الحزب الوطني الفصل العنصري سنة 1948، وبدأ إلغاء القوانين التمييزية في منتصف الثمانينيات، وجرت انتخابات عامة شاملة سنة 1994.",
      "sources": [
        {
          "label": "Wikipedia: South Africa",
          "href": "https://en.wikipedia.org/wiki/South_Africa"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: South Africa",
          "href": "https://history.state.gov/countries/south-africa"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "الاقتصاد: رفعت S&P تصنيف الدين السيادي بالعملة الأجنبية طويل الأجل إلى BB+ من BB في 27 نوفمبر 2026 بسبب تحسن المسار المالي، وتصف رويترز الاقتصاد بأنه عانى سنوات من ضعف النمو وارتفاع الدين وزيادة تكاليف خدمته (رويترز عبر إنفستنغ).",
        "البطالة: بلغت 33.7% في الربع الثالث من 2026، بنحو 8.6 مليون عاطل، وارتفع عدد العاطلين 97 ألفًا. وبلغ مقياس نقص الاستخدام الأوسع 46.3% (ستاتس إس إيه عبر EWN، 10 نوفمبر 2026).",
        "السياسة: في 25 نوفمبر 2026 قضت المحكمة العليا في كيب الغربية بعدم قانونية تقرير لجنة برلمانية صدر في 2022 كان قد فتح الباب أمام احتمال مساءلة الرئيس سيريل رامافوزا في قضية سرقة نقد من مزرعته سنة 2020 (Farmgate)، ورامافوزا ينفي ارتكاب مخالفة (رويترز عبر CNBC Africa).",
        "العلاقة مع أمريكا: أعلن الممثل التجاري الأمريكي في 2 نوفمبر 2026 نية تعليق وصول جنوب أفريقيا ورواندا إلى السوق الأمريكية دون رسوم بموجب قانون أغوا، وكانت جنوب أفريقيا أكبر مستفيد بصادرات نحو 1.7 مليار دولار في 2025 (رويترز عبر AJOT).",
        "الكهرباء: قالت إسكوم في 27 نوفمبر 2026 إن معامل توفر الطاقة 68.04% وهو الأعلى في ست سنوات، وإن فائض القدرة نحو 6624 ميغاواط فوق الطلب الحالي (بيان إسكوم)."
      ],
      "sources": [
        {
          "label": "رويترز عبر إنفستنغ (27 نوفمبر 2026)",
          "href": "https://www.investing.com/news/economy-news/sp-lifts-south-africa-ratings-on-improving-fiscal-position-5053922"
        },
        {
          "label": "EWN (10 نوفمبر 2026)",
          "href": "https://www.ewn.co.za/2026/11/10/stats-sa-unemployment-rate-ticks-up-by-01-in-q3"
        },
        {
          "label": "رويترز عبر CNBC Africa (25 نوفمبر 2026)",
          "href": "https://www.cnbcafrica.com/2026/south-africas-ramaphosa-wins-court-case-to-overturn-farmgate-panel-report"
        },
        {
          "label": "رويترز عبر AJOT (2 نوفمبر 2026)",
          "href": "https://www.ajot.com/news/us-to-suspend-south-africa-and-rwanda-from-duty-free-trade-access"
        },
        {
          "label": "إسكوم (27 نوفمبر 2026)",
          "href": "https://www.eskom.co.za/eskoms-sustained-structural-generation-performance-delivers-68-04-eaf-improved-environmental-performance-and-6-624mw-surplus-capacity-to-support-economic-growth-load-reduction-footprint-fal/"
        }
      ]
    },
    "capitalNote": "لجنوب أفريقيا ثلاث عواصم بحسب بوابة الحكومة: كيب تاون عاصمة تشريعية وفيها البرلمان، وبلومفونتين عاصمة قضائية وفيها محكمة الاستئناف العليا، وبريتوريا عاصمة إدارية. أما المحكمة الدستورية فمقرها في جوهانسبرغ (كونستيتيوشن هيل، براميفونتين) وليس في بلومفونتين.",
    "capitalSources": [
      {
        "label": "بوابة حكومة جنوب أفريقيا: المقاطعات والعواصم",
        "href": "https://www.gov.za/about-sa/south-africas-provinces"
      },
      {
        "label": "بوابة حكومة جنوب أفريقيا: المحاكم العليا",
        "href": "https://www.gov.za/about-government/contact-directory/judicial-institution/superior-courts-south-africa"
      }
    ]
  },
  "ZWE": {
    "history": {
      "text": "سكن المنطقة السان طويلًا، ثم استقرت فيها شعوب البانتو منذ نحو ألفي سنة، وبنى الشونا مدينة زيمبابوي العظمى بدءًا من القرن 11 فصارت مركزًا تجاريًا كبيرًا بحلول القرن 13. حددت شركة جنوب أفريقيا البريطانية بقيادة سيسيل رودز إقليم روديسيا سنة 1890 بغزو ماشونالاند، ثم ماتابيليلاند سنة 1893. انتهى حكم الشركة سنة 1923 بقيام روديسيا الجنوبية مستعمرة بريطانية ذاتية الحكم. أعلنت حكومة الأقلية البيضاء استقلالها منفردة باسم روديسيا في 11 نوفمبر 1965 ولم تعترف بها الولايات المتحدة. بعد حرب عصابات دامت 15 سنة واتفاق سلام، اعترف باستقلال زيمبابوي في 18 أبريل 1980.",
      "sources": [
        {
          "label": "Wikipedia: Zimbabwe",
          "href": "https://en.wikipedia.org/wiki/Zimbabwe"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Zimbabwe",
          "href": "https://history.state.gov/countries/zimbabwe"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "تمديد الولاية: بحسب ذا زيمبابوين (26 نوفمبر 2026) وقّع الرئيس إيمرسون منانغاغوا في يوليو القانون المعروف بـCAB3 الذي ينقل انتخاب الرئيس من الاقتراع المباشر إلى هيئة انتخابية برلمانية ويمدد الولاية الرئاسية من خمس سنوات إلى سبع، فتتأخر الانتخابات التالية إلى 2030 (ذا زيمبابوين، 26 نوفمبر 2026).",
        "القضاء: قررت المحكمة الدستورية في 18 نوفمبر 2026 حجز الحكم في طعنين على التعديلات، وفي طعن يقول إن عشرة أحكام أُدرجت دون اتباع الإجراءات المطلوبة. وفي 26 نوفمبر أُجّلت قضيتا حزب MDC ومحاربين قدامى. وتقول الدولة إن الإجراءات سليمة، ويقول المعترضون إن التعديل يمس حق التصويت ويحتاج استفتاء."
      ],
      "sources": [
        {
          "label": "نيو زيمبابوي (18 نوفمبر 2026)",
          "href": "https://www.newzimbabwe.com/constitutional-court-reserves-judgment-in-challenges-to-mnangagwas-term-extension/"
        },
        {
          "label": "ذا زيمبابوين (26 نوفمبر 2026)",
          "href": "https://www.thezimbabwean.co/2026/11/constitutional-court-postpones-mdc-war-veterans-cab3-challenges/"
        }
      ]
    }
  },
  "BWA": {
    "history": {
      "text": "أنشأت بريطانيا محمية بتشوانالاند سنة 1885 لمنع التوسع الألماني والأفريكاني مع الحفاظ على صلة بين جنوب القارة ووسطها، وأيدت قيادات التسوانا الحماية خوفًا من الاستيطان الألماني وضمهم إلى جنوب أفريقيا. نالت بتسوانا استقلالها عن بريطانيا في 30 سبتمبر 1966.",
      "sources": [
        {
          "label": "Wikipedia: Botswana",
          "href": "https://en.wikipedia.org/wiki/Botswana"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Botswana",
          "href": "https://history.state.gov/countries/botswana"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الألماس: قال فريق صندوق النقد بعد مشاورات المادة الرابعة في غابورون من 9 إلى 23 نوفمبر 2026 إن ضعف الطلب على الألماس الطبيعي ومنافسة الألماس المخبري ساهما في انكماش اقتصادي سنتين متتاليتين، وإن التعافي في النصف الأول من 2026 دعمه التعدين، وإن الطلب سيبقى ضعيفًا.",
        "المالية العامة: بلغ التضخم 7.6% في أكتوبر بسبب ارتفاع الوقود، وانخفض عجز الموازنة إلى نحو 6.3% من الناتج في 2025/26، وزاد الدين العام من 22.5% قبل سنتين إلى نحو 34% (قناة أفريكا، 24 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "قناة أفريكا (24 نوفمبر 2026)",
          "href": "https://www.channelafrica.co.za/channelafrica/news/botswanas-diamond-slump-drives-debt-unemployment-pressures/"
        }
      ]
    }
  },
  "NAM": {
    "history": {
      "text": "سكن المنطقة الخويخوي والسان والداماره والناما، ووصلت جماعات بانتو نحو القرن 14، وأقام الأوفامبو ممالك منذ 1600 منها أوندونغا وأوكوانياما. أقامت الإمبراطورية الألمانية حكمها على معظم الإقليم سنة 1884 باسم جنوب غرب أفريقيا الألمانية. بين 1904 و1908 شنت القوات الألمانية حملة على الهيريرو والناما تحولت إلى إبادة جماعية. انتهى الحكم الألماني بهزيمة 1915 أمام القوات الجنوب أفريقية، وكلّفت عصبة الأمم جنوب أفريقيا بإدارة الإقليم سنة 1920. تولت الأمم المتحدة المسؤولية المباشرة عنه سنة 1966، واعترفت سنة 1973 بسوابو ممثلًا للناميبيين. نالت ناميبيا الاستقلال عن جنوب أفريقيا في 21 مارس 1990.",
      "sources": [
        {
          "label": "Wikipedia: Namibia",
          "href": "https://en.wikipedia.org/wiki/Namibia"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Namibia",
          "href": "https://history.state.gov/countries/namibia"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-27",
      "items": [
        "المياه: قالت وزيرة الزراعة والمياه إنغه زاامواني للجمعية الوطنية إن ناميبيا ستواجه نقص مياه متكررًا في كل موسم جفاف لسنوات، وإن السدود الثلاثة الرئيسية لويندهوك عند 39.4% من سعتها ويبلغ سد أوماتاكو الصفر (ناميبيا تايمز، 27 نوفمبر 2026).",
        "الحمى القلاعية: تستهدف الحكومة استعادة وضع الخلو من المرض خلال ستة أشهر، وسمحت بريطانيا بإفراج تسع شحنات ناميبية معتمدة بعد تقييم المخاطر البيطرية (ذا بريف، 27 نوفمبر 2026).",
        "السياسة المحلية: وجّه حزب سوابو في رسالة مؤرخة 18 نوفمبر منسقيه الإقليميين بالإبقاء على رؤساء البلديات الحاليين في الانتخابات الداخلية القادمة للمجالس، وانتقدت المعارضة ذلك (ذا ناميبيان، 23 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "ناميبيا تايمز (27 نوفمبر 2026)",
          "href": "https://www.namibiatimes.com/article/zaamwani-warns-of-recurring-water-shortages-as-dam-levels-fall"
        },
        {
          "label": "ذا بريف (27 نوفمبر 2026)",
          "href": "https://thebrief.com.na/2026/11/namibia-targets-six-month-recovery-of-fmd-free-status-as-uk-clears-nine-consignments/"
        },
        {
          "label": "ذا ناميبيان (23 نوفمبر 2026)",
          "href": "https://www.namibian.com.na/opposition-slams-swapo-order-to-retain-local-mayors/"
        }
      ]
    }
  },
  "LSO": {
    "history": {
      "text": "برزت أرض الباسوتو كياسة واحدة بقيادة الملك موشويشوي الأول سنة 1822 بحسب ويكيبيديا. أمام ضغط المستوطنين البوير طلب موشويشوي الحماية، ووافق مجلس الوزراء البريطاني في 12 مارس 1868 على وضعها تحت الحماية البريطانية. ضُمت إلى مستعمرة الكيب سنة 1871، ثم أعيدت إلى الإدارة المباشرة للتاج البريطاني سنة 1884 باسم إقليم باسوتولاند بعد فشل الكيب في السيطرة عليها. نالت الاستقلال عن بريطانيا في 4 أكتوبر 1966.",
      "sources": [
        {
          "label": "Wikipedia: Lesotho",
          "href": "https://en.wikipedia.org/wiki/Lesotho"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Lesotho",
          "href": "https://history.state.gov/countries/lesotho"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-24",
      "items": [
        "الاقتصاد: يقول بنك التنمية الأفريقي إن النمو تباطأ إلى 1.4% في 2025 من 5.2% في 2024، وانكمش قطاع النسيج بسبب الرسوم الأمريكية الجديدة وعدم اليقين بشأن أغوا، وبلغت البطالة 30.1% في 2024 و38.9% بين الشباب. وتقول دويتشه فيله في 20 نوفمبر 2026 إن صناعة النسيج التي وظفت أكثر من 50 ألفًا تشهد إغلاق مصانع وفقدان وظائف.",
        "الإصلاح الاقتصادي: وجّه رئيس الوزراء سامويل ماتيكاني في 24 نوفمبر 2026 المؤسسات الحكومية إلى تسريع الإصلاحات وتحويل التزامات الحوار الخامس بين القطاعين العام والخاص إلى نتائج، ومنها أن تمضي مؤسسة التنمية الوطنية في اختيار المستثمرين (بيان حكومة ليسوتو عبر APO)."
      ],
      "sources": [
        {
          "label": "بنك التنمية الأفريقي: آفاق ليسوتو الاقتصادية",
          "href": "https://www.afdb.org/en/countries-southern-africa-kingdom-lesotho/lesotho-economic-outlook"
        },
        {
          "label": "دويتشه فيله (20 نوفمبر 2026)",
          "href": "https://www.dw.com/en/lesothos-economic-gamble-can-it-survive-without-the-us-market/audio-79994270"
        },
        {
          "label": "بيان حكومة ليسوتو عبر APO (24 نوفمبر 2026)",
          "href": "https://www.africa-newsroom.com/press/lesotho-prime-minister-calls-for-faster-implementation-of-economic-reforms?lang=en"
        }
      ]
    }
  },
  "SWZ": {
    "history": {
      "text": "أسس السوازي مملكتهم في منتصف القرن 18 بقيادة نغواني الثالث. بعد حرب البوير الثانية صارت المملكة، باسم سوازيلاند، إقليمًا بريطانيًا تحت المفوض السامي من 1903 حتى استقلالها في 6 سبتمبر 1968. غيّر الملك الاسم الرسمي إلى مملكة إسواتيني في 19 أبريل 2018.",
      "sources": [
        {
          "label": "Wikipedia: Eswatini",
          "href": "https://en.wikipedia.org/wiki/Eswatini"
        },
        {
          "label": "مكتب المؤرخ الأمريكي: Eswatini",
          "href": "https://history.state.gov/countries/swaziland"
        }
      ]
    },
    "problems": {
      "asOf": "2026-11-26",
      "items": [
        "اتفاق مع بريطانيا: ذكرت بي بي سي في 25 نوفمبر 2026 أن بريطانيا أعادت توطين لاجئ من سريلانكا مدان بجريمة جنسية في إسواتيني دون صلة له بها، في اتفاق لم يُعلن للبرلمان البريطاني ولا للمجتمع المحلي، وأنه انتحر بعد أشهر من وصوله. وتقول بريطانيا إن حماية الجمهور البريطاني أولويتها.",
        "التمويل: وافق بنك التنمية الأفريقي في 17 نوفمبر 2026 على قرض 68.44 مليون دولار للمرحلة الثانية من برنامج الإصلاح لتحسين المالية العامة وبيئة الأعمال والطاقة. ويأتي نحو 40% من واردات إسواتيني من الوقود والغذاء والأسمدة، وأكثر من 70% من وارداتها يمر عبر جنوب أفريقيا.",
        "الأجور: اتفق أصحاب العمل والعمال في قطاع النسيج على زيادات في الحد الأدنى للأجور بين 7% و11.5%، والمسودة لم تعلنها وزارة العمل رسميًا بعد (إسواتيني أوبزرفر، 26 نوفمبر 2026)."
      ],
      "sources": [
        {
          "label": "بي بي سي (25 نوفمبر 2026)",
          "href": "https://www.bbc.com/news/articles/c6z7407zrgwvo"
        },
        {
          "label": "بنك التنمية الأفريقي (17 نوفمبر 2026)",
          "href": "https://www.afdb.org/en/news-and-events/press-releases/african-development-bank-group-approves-us6844-98665"
        },
        {
          "label": "إسواتيني أوبزرفر (26 نوفمبر 2026)",
          "href": "https://www.eswatiniobserver.com/eswatini-textile-workers-minimum-wage-increase/"
        }
      ]
    },
    "capitalNote": "مبابان هي العاصمة الإدارية، ولوبامبا هي العاصمة الملكية والتشريعية بحسب البعثة الدائمة لإسواتيني لدى الأمم المتحدة، وفيها مقر البرلمان بحسب موقع البرلمان.",
    "capitalSources": [
      {
        "label": "الأمم المتحدة: حقائق عن إسواتيني",
        "href": "https://www.un.int/eswatini/swaziland/country-facts"
      },
      {
        "label": "برلمان إسواتيني: الأسئلة الشائعة",
        "href": "https://parliament.gov.sz/about/faqs/"
      }
    ]
  },
};
