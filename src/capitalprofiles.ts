// Capital histories (batch6 capitals v4 FINAL, 2026-11-29). Secondary-source (mostly Wikipedia) unless a government source is listed; not a complete capital-founding record.
export type CapitalProfile = { name: string; text: string; role?: string; sources: { label: string; href: string }[] };
export const capitalProfiles: Record<string, CapitalProfile> = {
 "DZA": {
  "name": "الجزائر العاصمة",
  "text": "تقول ويكيبيديا إن المدينة أُسست رسميًا سنة 972م على يد بلكين بن زيري، وإن تاريخها يرجع إلى مستوطنة فينيقية. وصارت في القرن 16 عاصمة إيالة الجزائر العثمانية حتى الغزو الفرنسي سنة 1830، ثم عاصمة الجزائر الفرنسية، وعاصمة الدولة الجزائرية منذ 1962.",
  "sources": [
   {
    "label": "Wikipedia: Algiers",
    "href": "https://en.wikipedia.org/wiki/Algiers"
   }
  ]
 },
 "MAR": {
  "name": "الرباط",
  "text": "أسسها الموحدون في القرن 12، وفي سنة 1170 جعلوها قاعدة بحرية باسم رباط الفتح. صارت سنة 1912 المركز الإداري للحماية الفرنسية على المغرب.",
  "sources": [
   {
    "label": "Wikipedia: Rabat",
    "href": "https://en.wikipedia.org/wiki/Rabat"
   }
  ]
 },
 "TUN": {
  "name": "تونس",
  "text": "في أواخر القرن 7 فتح العرب المسلمون المنطقة، وأُقيمت قرب أطلال المدينة القديمة بلدة على يد حسان بن النعمان، ومن هذه النواة نشأت تونس الإسلامية. وفي 1159 أخذها الموحدي عبد المؤمن ونصّب حكومته في القصبة، وصارت بعدها أهم مدن البلاد بعد أن كانت دون القيروان والمهدية.",
  "sources": [
   {
    "label": "Wikipedia: Tunis",
    "href": "https://en.wikipedia.org/wiki/Tunis"
   }
  ]
 },
 "SDN": {
  "name": "الخرطوم",
  "text": "أُسست سنة 1821 على يد إسماعيل كامل باشا ابن محمد علي باشا، شمال مدينة سوبا القديمة بنحو 24 كم. وفي 1956 صارت عاصمة السودان المستقل.",
  "sources": [
   {
    "label": "Wikipedia: Khartoum",
    "href": "https://en.wikipedia.org/wiki/Khartoum"
   }
  ]
 },
 "CMR": {
  "name": "ياوندي",
  "text": "أسس مستكشفون ألمان سنة 1887 موقع إبسومب أو جيوندو للتجارة في المطاط والعاج، وبُنيت حامية عسكرية سنة 1895. بعد هزيمة ألمانيا في الحرب العالمية الأولى حكمت فرنسا شرق الكاميرون بانتداب، واختيرت ياوندي عاصمة للمستعمرة سنة 1922.",
  "sources": [
   {
    "label": "Wikipedia: Yaoundé",
    "href": "https://en.wikipedia.org/wiki/Yaoundé"
   }
  ]
 },
 "CAF": {
  "name": "بانغي",
  "text": "أُنشئت نقطة فرنسية سنة 1889 وسُميت باسم موقعها على ضفة نهر أوبانغي الشمالية. أسس ميشيل دوليزي وألفريد أوزاك المستوطنة الحديثة في 26 يونيو 1889.",
  "sources": [
   {
    "label": "Wikipedia: Bangui",
    "href": "https://en.wikipedia.org/wiki/Bangui"
   }
  ]
 },
 "TCD": {
  "name": "نجامينا",
  "text": "أسسها القائد الفرنسي إميل جانتيل في 29 مايو 1900 باسم فور لامي، نسبة إلى ضابط قُتل في معركة كوسري قبل نحو شهر.",
  "sources": [
   {
    "label": "Wikipedia: N'Djamena",
    "href": "https://en.wikipedia.org/wiki/N'Djamena"
   }
  ]
 },
 "GAB": {
  "name": "ليبرفيل",
  "text": "أقامت بعثة تبشيرية أمريكية من نيو إنجلاند سنة 1842 في بركة موقع ليبرفيل الحالي. وكانت العاصمة الإدارية لمستعمرة الكونغو-الغابون الفرنسية بين 1888 و1904، ثم انتقلت العاصمة إلى برازافيل.",
  "sources": [
   {
    "label": "Wikipedia: Libreville",
    "href": "https://en.wikipedia.org/wiki/Libreville"
   }
  ]
 },
 "AGO": {
  "name": "لواندا",
  "text": "أسسها المستكشف البرتغالي باولو دياس دي نوفايس في 25 يناير 1576 باسم ساو باولو دا أسومساو دي لواندا، وهي من أقدم المدن الاستعمارية في أفريقيا.",
  "sources": [
   {
    "label": "Wikipedia: Luanda",
    "href": "https://en.wikipedia.org/wiki/Luanda"
   }
  ]
 },
 "STP": {
  "name": "ساو تومي",
  "text": "أسس ألفارو كامينيا مستعمرة ساو تومي سنة 1493، وبُني حصن ساو سيباستياو سنة 1566 ويضم اليوم المتحف الوطني. كانت المدينة عاصمة المستعمرة البرتغالية ثم عاصمة الدولة المستقلة منذ 1975.",
  "sources": [
   {
    "label": "Wikipedia: São Tomé",
    "href": "https://en.wikipedia.org/wiki/São_Tomé"
   }
  ]
 },
 "COD": {
  "name": "كينشاسا",
  "text": "أُنشئت مركزًا تجاريًا على يد هنري مورتون ستانلي سنة 1881. ارتقت سنة 1923 إلى عاصمة الكونغو البلجيكي بدل بوما بمرسوم ملكي بتاريخ 1 يوليو 1923، واكتمل الانتقال الإداري في 31 أكتوبر 1929 بإقامة حي إداري جديد في موقع كالينا (غومبي حاليًا) فيه مقر الحاكم العام.",
  "sources": [
   {
    "label": "Wikipedia: Kinshasa",
    "href": "https://en.wikipedia.org/wiki/Kinshasa"
   }
  ]
 },
 "COG": {
  "name": "برازافيل",
  "text": "أسس المستكشف بيير دي برازا المستوطنة رسميًا في 10 سبتمبر 1880 وتحمل اسمه. صارت عاصمة الكونغو الفرنسي سنة 1904، وكانت بين 1940 و1942 العاصمة الفعلية لفرنسا الحرة.",
  "sources": [
   {
    "label": "Wikipedia: Brazzaville",
    "href": "https://en.wikipedia.org/wiki/Brazzaville"
   }
  ]
 },
 "KEN": {
  "name": "نيروبي",
  "text": "نشأت نيروبي في نهاية القرن 19 محطة سكة حديد على خط أوغندا-كينيا في عهد الإدارة الاستعمارية بشرق أفريقيا البريطانية. وتقول ويكيبيديا إنها حلت محل مومباسا عاصمةً سنة 1907، وهي عاصمة كينيا المستقلة منذ 1963.",
  "sources": [
   {
    "label": "Wikipedia: Nairobi",
    "href": "https://en.wikipedia.org/wiki/Nairobi"
   }
  ]
 },
 "TZA": {
  "name": "دودوما",
  "text": "أسسها المستعمرون الألمان سنة 1907 أثناء بناء سكة الحديد الوسطى بحسب ويكيبيديا. أعلن الرئيس نيريري سنة 1973 تفضيل دودوما عاصمة للبلاد بحسب ديباجة قانون 2018. وذكرت دايلي نيوز في مايو 2016 أن إعلان دودوما عاصمة لم يصدر بقانون. ثم صدر قانون إعلان دودوما عاصمة في 4 سبتمبر 2018. وفي 13 أبريل 2019 دشّن الرئيس ماغوفولي عشر مبانٍ لمكاتب الوزارات والإدارات في مدينة الحكومة بدودوما.",
  "sources": [
   {
    "label": "Wikipedia: Dodoma",
    "href": "https://en.wikipedia.org/wiki/Dodoma"
   },
   {
    "label": "مكتب النائب العام التنزاني: قانون إعلان دودوما عاصمة 2018",
    "href": "https://oagmis.oag.go.tz/portal/acts/52"
   },
   {
    "label": "دايلي نيوز عبر إيجيهي (31 مايو 2016)",
    "href": "https://en.igihe.com/news/article/tanzania-dodoma-recognised-as-national-capital"
   },
   {
    "label": "سفارة تنزانيا (13 أبريل 2019)",
    "href": "https://www.sa.tzembassy.go.tz/resources/view/new-capital-takes-shape-as-president-magufuli-unveils-govt-offices"
   }
  ],
  "role": "دودوما عاصمة البلاد، وأُعلنت بقانون سنة 2018."
 },
 "RWA": {
  "name": "كيغالي",
  "text": "أُسست سنة 1907 حين اختار المقيم الاستعماري الألماني ريتشارد كاندت الموقع مقرًا له، بسبب موقعه المركزي وإطلالته وأمانه.",
  "sources": [
   {
    "label": "Wikipedia: Kigali",
    "href": "https://en.wikipedia.org/wiki/Kigali"
   }
  ]
 },
 "SSD": {
  "name": "جوبا",
  "text": "أنشأتها جمعية الكنيسة التبشيرية في 1920 و1921 في قرية باري صغيرة اسمها جوبا. صارت عاصمة إقليم مونغالا في أواخر العشرينيات، وعاصمة حكومة جنوب السودان الذاتية بعد اتفاق السلام الشامل سنة 2005.",
  "sources": [
   {
    "label": "Wikipedia: Juba",
    "href": "https://en.wikipedia.org/wiki/Juba"
   }
  ]
 },
 "DJI": {
  "name": "مدينة جيبوتي",
  "text": "أسستها فرنسا سنة 1888 على أرض استأجرتها من السلطانين الصومالي والعفري، وفي 1896 صارت عاصمة الصومال الفرنسي.",
  "sources": [
   {
    "label": "Wikipedia: Djibouti (city)",
    "href": "https://en.wikipedia.org/wiki/Djibouti_(city)"
   }
  ]
 },
 "MOZ": {
  "name": "مابوتو",
  "text": "تعود المدينة إلى حصن برتغالي أُقيم في الموقع سنة 1781. صارت مدينة سنة 1887 وحلت محل جزيرة موزمبيق عاصمةً سنة 1898.",
  "sources": [
   {
    "label": "Wikipedia: Maputo",
    "href": "https://en.wikipedia.org/wiki/Maputo"
   }
  ]
 },
 "MWI": {
  "name": "ليلونغوي",
  "text": "صارت عاصمة ملاوي سنة 1975 بدل زومبا.",
  "sources": [
   {
    "label": "Wikipedia: Lilongwe",
    "href": "https://en.wikipedia.org/wiki/Lilongwe"
   }
  ]
 },
 "ZWE": {
  "name": "هراري",
  "text": "أسسها سنة 1890 عمود الرواد التابع لشركة جنوب أفريقيا البريطانية باسم فورت سالزبوري نسبة إلى رئيس الوزراء البريطاني اللورد سالزبوري. وكانت بين 1953 و1963 عاصمة اتحاد وسط أفريقيا.",
  "sources": [
   {
    "label": "Wikipedia: Harare",
    "href": "https://en.wikipedia.org/wiki/Harare"
   }
  ]
 },
 "BWA": {
  "name": "غابورون",
  "text": "أُسست المدينة الحديثة سنة 1964 بعد قرار بإقامة عاصمة لبتسوانا. وفي 1965 انتقلت عاصمة محمية بتشوانالاند من مافكينغ إلى غابورون (غابرونز).",
  "sources": [
   {
    "label": "Wikipedia: Gaborone",
    "href": "https://en.wikipedia.org/wiki/Gaborone"
   }
  ]
 },
 "LSO": {
  "name": "ماسيرو",
  "text": "أسسها البريطانيون سنة 1869 معسكر شرطة صغيرًا بعد انتهاء حروب الدولة الحرة وباسوتو التي صارت بعدها باسوتولاند محمية بريطانية.",
  "sources": [
   {
    "label": "Wikipedia: Maseru",
    "href": "https://en.wikipedia.org/wiki/Maseru"
   }
  ]
 },
 "SWZ": {
  "name": "مبابان",
  "text": "أسسها ميكي ويلز سنة 1887 حيث يعبر طريق ترانسفال-موزمبيق نهر مبابان. وأعلنتها بريطانيا عاصمة لمحمية سوازيلاند سنة 1902.",
  "sources": [
   {
    "label": "Wikipedia: Mbabane",
    "href": "https://en.wikipedia.org/wiki/Mbabane"
   }
  ]
 },
 "ZAF": {
  "name": "بريتوريا",
  "text": "تأسست بريتوريا في 18 نوفمبر 1855 على يد مارتينوس فيسل بريتوريوس، وهي مقر الحكومة. وتأسست كيب تاون في 6 أبريل 1652، وهي مقر البرلمان. وتأسست بلومفونتين سنة 1846، وهي مقر محكمة الاستئناف العليا، بينما المحكمة الدستورية أعلى محكمة في البلاد وهي في جوهانسبرغ منذ 1994.",
  "sources": [
   {
    "label": "Wikipedia: Pretoria",
    "href": "https://en.wikipedia.org/wiki/Pretoria"
   },
   {
    "label": "Wikipedia: Cape Town",
    "href": "https://en.wikipedia.org/wiki/Cape_Town"
   },
   {
    "label": "Wikipedia: Bloemfontein",
    "href": "https://en.wikipedia.org/wiki/Bloemfontein"
   }
  ],
  "role": "ثلاث عواصم: بريتوريا مقر الحكومة، وكيب تاون مقر البرلمان، وبلومفونتين مقر محكمة الاستئناف العليا."
 },
 "MDG": {
  "name": "أنتاناناريفو",
  "text": "كانت عاصمة شعب الميرينا. أُسست نحو 1610 حين طرد ملك الميرينا أندريانجاكا السكان الفازيمبا من قرية أنالامانغا، وكانت عاصمة مملكة إيميرينا حتى 1710 حين انقسمت إلى أربعة أقسام متحاربة.",
  "sources": [
   {
    "label": "Wikipedia: Antananarivo",
    "href": "https://en.wikipedia.org/wiki/Antananarivo"
   }
  ]
 },
 "SEN": {
  "name": "داكار",
  "text": "حلت سنة 1902 محل سان لوي عاصمةً لغرب أفريقيا الفرنسية، وكانت عاصمة اتحاد مالي القصير بين 1959 و1960، ثم عاصمة السنغال المستقلة سنة 1960.",
  "sources": [
   {
    "label": "Wikipedia: Dakar",
    "href": "https://en.wikipedia.org/wiki/Dakar"
   }
  ]
 },
 "MLI": {
  "name": "باماكو",
  "text": "تأسست قرية باماكو (كافو) نحو 1650 على يد عائلة نياري، وبنى الفرنسيون حصن باماكو سنة 1883.",
  "sources": [
   {
    "label": "Wikipedia: Bamako",
    "href": "https://en.wikipedia.org/wiki/Bamako"
   }
  ]
 },
 "BFA": {
  "name": "واغادوغو",
  "text": "يُرجح أن الوانغارا السوننكي المنحدرين من إمبراطورية غانا أسسوها نحو 1050 أو قبلها. وتأسست مملكة واغادوغو في القرن 15 وصارت مركز دول الموسي نحو 1495.",
  "sources": [
   {
    "label": "Wikipedia: Ouagadougou",
    "href": "https://en.wikipedia.org/wiki/Ouagadougou"
   }
  ]
 },
 "NER": {
  "name": "نيامي",
  "text": "أقامت فرنسا فيها أول نقطة سنة 1901 على يد النقيب هنري سالامان المشرف على طريق النيجر-تشاد. وتعود قريتا غودل وغامكالي على الضفة اليسرى للنيجر إلى القرن 16.",
  "sources": [
   {
    "label": "Wikipedia: Niamey",
    "href": "https://en.wikipedia.org/wiki/Niamey"
   }
  ]
 },
 "NGA": {
  "name": "أبوجا",
  "text": "أصدرت الحكومة العسكرية المرسوم رقم 6 في 4 فبراير 1976 لبدء نقل العاصمة الاتحادية من لاغوس إلى أبوجا. جرى التأسيس الفعلي في عهد شيهو شاغاري سنة 1979، وبُنيت المدينة المخططة في الثمانينيات، وحلت محل لاغوس عاصمةً في 12 ديسمبر 1991.",
  "sources": [
   {
    "label": "Wikipedia: Abuja",
    "href": "https://en.wikipedia.org/wiki/Abuja"
   }
  ]
 },
 "TGO": {
  "name": "لومي",
  "text": "أسسها شعب الإيوي وتوسعت في القرن 19 بجهود تجار ألمان وبريطانيين وأفارقة، وصارت عاصمة توغولاند سنة 1897.",
  "sources": [
   {
    "label": "Wikipedia: Lomé",
    "href": "https://en.wikipedia.org/wiki/Lomé"
   }
  ]
 },
 "BEN": {
  "name": "بورتو نوفو",
  "text": "الخارجية الفرنسية تذكر أن العاصمة الرسمية لبنين هي بورتو نوفو وأن أهم مدنها كوتونو وبورتو نوفو وباراكو. وتقول ويكيبيديا إن بورتو نوفو قبلت حماية فرنسا بعد قصف بريطاني.",
  "sources": [
   {
    "label": "الخارجية الفرنسية: عرض عن بنين (22 أكتوبر 2026)",
    "href": "https://www.diplomatie.gouv.fr/fr/information-par-pays/benin/presentation-du-benin"
   },
   {
    "label": "Wikipedia: Porto-Novo",
    "href": "https://en.wikipedia.org/wiki/Porto-Novo"
   }
  ],
  "role": "بورتو نوفو هي العاصمة الرسمية."
 },
 "CIV": {
  "name": "ياموسوكرو",
  "text": "تحمل بطاقة البلد في السفارة الفرنسية لدى ساحل العاج: العاصمة ياموسوكرو منذ 21 مارس 1983.",
  "sources": [
   {
    "label": "السفارة الفرنسية في ساحل العاج: بطاقة البلد",
    "href": "https://france.diplomatie.gouv.ci/fiche_signaletique.php"
   }
  ],
  "role": "ياموسوكرو عاصمة منذ 21 مارس 1983."
 },
 "LBR": {
  "name": "مونروفيا",
  "text": "أسستها في أبريل 1822 جمعية الاستعمار الأمريكية مستوطنةً للأمريكيين الأحرار من أصل أفريقي، وكانت الأرض قبل ذلك أرضًا لشعب الفاي.",
  "sources": [
   {
    "label": "Wikipedia: Monrovia",
    "href": "https://en.wikipedia.org/wiki/Monrovia"
   }
  ]
 },
 "SLE": {
  "name": "فريتاون",
  "text": "أسسها في 11 مارس 1792 نحو 1196 أمريكيًا من أصل أفريقي بقيادة المناهض للعبودية جون كلاركسون، لتكون ملاذًا للأحرار والمحررين.",
  "sources": [
   {
    "label": "Wikipedia: Freetown",
    "href": "https://en.wikipedia.org/wiki/Freetown"
   }
  ]
 },
 "GIN": {
  "name": "كوناكري",
  "text": "استقر الناس أولًا في جزيرة تومبو ثم امتدت المدينة إلى شبه جزيرة كالوم. تأسست فعليًا بعد أن تنازلت بريطانيا عن الجزيرة لفرنسا سنة 1887، وصارت عاصمة غينيا الفرنسية سنة 1904.",
  "sources": [
   {
    "label": "Wikipedia: Conakry",
    "href": "https://en.wikipedia.org/wiki/Conakry"
   }
  ]
 },
 "GNB": {
  "name": "بيساو",
  "text": "تأسست سنة 1687 مركزًا تجاريًا برتغاليًا، وكان فيها بحلول 1696 حصن وكنيسة ومستشفى. بعد أن أعلن الحزب الأفريقي لاستقلال غينيا والرأس الأخضر الاستقلال سنة 1973 أُعلنت ماديـنا دو بوي (Madina do Boé) عاصمة للأراضي المحررة، وبقيت بيساو عاصمة استعمارية.",
  "sources": [
   {
    "label": "Wikipedia: Bissau",
    "href": "https://en.wikipedia.org/wiki/Bissau"
   }
  ]
 },
 "GMB": {
  "name": "بانجول",
  "text": "أُسست سنة 1816 باسم باثرست حين تنازل ملك كومبو تومان بوجانغ عن جزيرة بانجول للقائد البريطاني ألكسندر غرانت مقابل رسم سنوي قدره 103 قضبان حديدية، ليقيم حامية عسكرية.",
  "sources": [
   {
    "label": "Wikipedia: Banjul",
    "href": "https://en.wikipedia.org/wiki/Banjul"
   }
  ]
 },
 "CPV": {
  "name": "برايا",
  "text": "حلت تدريجيًا محل سيدادي فيليا وصارت عاصمة الرأس الأخضر سنة 1770، ونالت صفة مدينة سنة 1858.",
  "sources": [
   {
    "label": "Wikipedia: Praia",
    "href": "https://en.wikipedia.org/wiki/Praia"
   }
  ]
 },
 "EGY": {
  "name": "القاهرة",
  "text": "القاهرة هي عاصمة مصر وأكبر مدنها. تذكر ويكيبيديا أنها أُسست سنة 969 وأن الفسطاط كانت المدينة السابقة لها. في 2022 صدر قرار بضم أراضي العاصمة الإدارية الجديدة، وتقع على بعد نحو 35 كم شرق القاهرة، إلى الحدود الشرقية للقاهرة. وفي 25 نوفمبر 2026 عقد مجلس الوزراء اجتماعه في مقره بالعاصمة الجديدة.",
  "sources": [
   {
    "label": "Wikipedia: Cairo",
    "href": "https://en.wikipedia.org/wiki/Cairo"
   },
   {
    "label": "بوابة القاهرة (9 يونيو 2022)",
    "href": "https://www.cairo.gov.eg/en/news/news-eng/2022/d7eea44451e54c1493045dc542b15b17"
   },
   {
    "label": "الوطن (25 نوفمبر 2026)",
    "href": "https://www.elwatannews.com/news/details/8403732"
   }
  ],
  "role": "القاهرة هي العاصمة. العاصمة الإدارية الجديدة تستضيف اجتماعات مجلس الوزراء."
 },
 "LBY": {
  "name": "طرابلس",
  "text": "تقول بريتانيكا إن الفينيقيين أسسوا المدينة، وإنها حكمها الرومان من 146 ق.م تقريبًا حتى نحو 450م ثم الوندال ثم البيزنطيون، وإن العرب المسلمين فتحوها نحو 645م. وكانت تسمى أويا قديمًا، وتقول بريتانيكا للأطفال إن الفينيقيين أسسوها في القرن السابع ق.م تقريبًا. أما اليوم: طرابلس هي العاصمة التي تتخذ منها حكومة الوحدة الوطنية المعترف بها دوليًا مقرها، ولا تمتد سلطتها إلا إلى غرب البلاد بحسب مركز العرب واشنطن. ويقع في الشرق مجلس النواب في بنغازي بحسب الأناضول (23 نوفمبر 2026)، ومجلس الدولة الأعلى في طرابلس.",
  "sources": [
   {
    "label": "بريتانيكا: طرابلس (أرشيف 2023)",
    "href": "https://web.archive.org/web/20230919215902/https:/www.britannica.com/place/Tripoli"
   },
   {
    "label": "بريتانيكا للأطفال: طرابلس",
    "href": "https://kids.britannica.com/kids/article/Tripoli/346052"
   },
   {
    "label": "مركز العرب واشنطن (5 مايو 2026)",
    "href": "https://arabcenterdc.org/resource/libya-one-step-forward-two-steps-back/"
   },
   {
    "label": "الأناضول (23 نوفمبر 2026)",
    "href": "https://www.aa.com.tr/en/africa/libya-s-house-of-representatives-launches-initiative-to-unify-state-institutions-pave-way-for-elections/4135069"
   }
  ],
  "role": "طرابلس عاصمة ليبيا، والبلاد منقسمة بين حكومة في الغرب وإدارة في الشرق."
 },
 "MRT": {
  "name": "نواكشوط",
  "text": "اختيرت نواكشوط عاصمة للدولة الموريتانية الناشئة وبدأ البناء فيها سنة 1958.",
  "sources": [
   {
    "label": "Wikipedia: Nouakchott",
    "href": "https://en.wikipedia.org/wiki/Nouakchott"
   }
  ]
 },
 "ESH": {
  "name": "العيون",
  "text": "العيون أكبر مدن الصحراء الغربية، وهو إقليم متنازع عليه. تدعي الجمهورية العربية الصحراوية الديمقراطية أنها عاصمتها، والمدينة تحت إدارة المغرب. تقول ويكيبيديا إن المدينة الحديثة يُعتقد أن النقيب الإسباني أنطونيو دي أورو أسسها سنة 1938، وصارت منذ 1958 العاصمة الإدارية للصحراء الإسبانية. وهي عاصمة جهة العيون الساقية الحمراء التي يديرها المغرب، وكانت مقر بعثة الأمم المتحدة المينورسو التي انتهت ولايتها في 31 أكتوبر 2026. وتقول ويكيبيديا إن تيفاريتي عاصمة مؤقتة للجمهورية الصحراوية.",
  "sources": [
   {
    "label": "الأمم المتحدة (1 نوفمبر 2026): بيان انتهاء ولاية المينورسو وبدء التصفية",
    "href": "https://www.un.org/sg/en/content/sg/statements/2026-11-01/statement-attributable-the-spokesperson-for-the-secretary-general-the-end-of-the-mandate-of-the-united-nations-mission-for-the-referendum-western-sahara-%28minurso%29"
   },
   {
    "label": "الأمم المتحدة لحفظ السلام (1 نوفمبر 2026): انتهت الولاية عند منتصف ليل 31 أكتوبر",
    "href": "https://peacekeeping.un.org/en/news/western-sahara-un-stands-ready-to-keep-supporting-peace-efforts-as-minurso"
   },
   {
    "label": "Wikipedia: Laayoune",
    "href": "https://en.wikipedia.org/wiki/Laayoune"
   },
   {
    "label": "Wikipedia: Tifariti",
    "href": "https://en.wikipedia.org/wiki/Tifariti"
   }
  ],
  "role": "عاصمة مدعاة للجمهورية الصحراوية وتحت إدارة المغرب. وضع الإقليم متنازع عليه."
 },
 "GHA": {
  "name": "أكرا",
  "text": "تكونت أكرا من اندماج مستوطنات منفصلة حول الحصن البريطاني جيمس والحصن الهولندي كريفكور (أوسر) والحصن الدنماركي كريستيانسبورغ، باسم جيمس تاون وأوسرتاون وكريستيانسبورغ. وكانت عاصمة ساحل الذهب البريطاني بين 1877 و1957.",
  "sources": [
   {
    "label": "Wikipedia: Accra",
    "href": "https://en.wikipedia.org/wiki/Accra"
   }
  ]
 },
 "ETH": {
  "name": "أديس أبابا",
  "text": "بحسب BlackPast نشأت أديس أبابا سنة 1886 منتجعًا للينابيع المعدنية للأسرة المالكة والنبلاء، وصارت عاصمة في عهد الإمبراطور منيليك الثاني حين بنى قصره فيها. ولم تُحسم هنا سنة محددة لإعلانها عاصمة لأن المصادر المتاحة لا تتفق على تعريف الحدث. وثبت مستقبل المدينة بمنح الأراضي سنة 1907 ووصول السكة الحديد من جيبوتي سنة 1917. وتذكر ويكيبيديا أن منيليك الثاني ملك شوا أسسها سنة 1886 بعد أن وجد جبل إنتوتو غير مريح قبل عامين.",
  "sources": [
   {
    "label": "BlackPast: أديس أبابا",
    "href": "https://blackpast.org/global-african-history/addis-ababa-1886/"
   },
   {
    "label": "Wikipedia: Addis Ababa",
    "href": "https://en.wikipedia.org/wiki/Addis_Ababa"
   }
  ]
 },
 "UGA": {
  "name": "كمبالا",
  "text": "نشأت كمبالا مستوطنةً بريطانية على تل خصصه كاباكا بوغندا للمسؤولين البريطانيين الاستعماريين، ومن عبارة 'تل الإمبالا' جاء اسمها.",
  "sources": [
   {
    "label": "Wikipedia: Kampala",
    "href": "https://en.wikipedia.org/wiki/Kampala"
   }
  ]
 },
 "BDI": {
  "name": "جيتيغا وبوجومبورا",
  "text": "لبوروندي عاصمتان بحسب القانون رقم 1/04 الصادر في 4 فبراير 2019 بعنوان تحديد العاصمة السياسية والعاصمة الاقتصادية: جيتيغا العاصمة السياسية وبوجومبورا العاصمة الاقتصادية. وكانت بوجومبورا العاصمة السياسية سابقًا. وقالت الجمعية الوطنية في يناير 2019 إنها أقرت مشروع القانون، وإن الانتقال إلى جيتيغا يتم تدريجيًا وليس دفعة واحدة.",
  "sources": [
   {
    "label": "رئاسة بوروندي: القانون 1/04 (4 فبراير 2019)",
    "href": "https://presidence.gov.bi/2019/02/loi-n104-du-04-fevrier-2019-portant-fixation-de-la-capitale-politique-et-de-la-capitale-economique-du-burundi/"
   },
   {
    "label": "إيواكو (17 يناير 2019)",
    "href": "https://www.iwacu-burundi.org/englishnews/national-assembly-adopts-bill-setting-gitega-as-political-capital/"
   },
   {
    "label": "Wikipedia: Bujumbura",
    "href": "https://en.wikipedia.org/wiki/Bujumbura"
   }
  ],
  "role": "جيتيغا عاصمة سياسية وبوجومبورا عاصمة اقتصادية بموجب القانون 1/04 لسنة 2019."
 },
 "SOM": {
  "name": "مقديشو",
  "text": "مقديشو هي العاصمة وأكبر مدن الصومال سكانًا، وتقول ويكيبيديا إنها كانت عاصمة سلطنة مقديشو بين القرنين 9 و13، وإنها بلدية وليست ولاية عضوة.",
  "sources": [
   {
    "label": "Wikipedia: Mogadishu",
    "href": "https://en.wikipedia.org/wiki/Mogadishu"
   },
   {
    "label": "الدستور الصومالي المؤقت 2012",
    "href": "https://parliament.gov.so/wp-content/uploads/2024/12/Provisional-Constitution-2012.pdf"
   }
  ],
  "role": "مقديشو عاصمة الصومال ، ويقول الدستور المؤقت لسنة 2012 إن وضع العاصمة يحدده مسار مراجعة الدستور."
 },
 "ERI": {
  "name": "أسمرة",
  "text": "ارتقت أسمرة إلى الصدارة في القرن 20 حين صارت عاصمة إريتريا الإيطالية. وتقول التقاليد المحلية بحسب ويكيبيديا إن المدينة تأسست بعد أن اتحدت أربع قرى بعد فترات صراع طويلة.",
  "sources": [
   {
    "label": "Wikipedia: Asmara",
    "href": "https://en.wikipedia.org/wiki/Asmara"
   }
  ]
 },
 "SOL": {
  "name": "هرجيسا",
  "text": "هرجيسا عاصمة جمهورية أرض الصومال، وهي دولة معترف بها جزئيًا وتعدها بقية الدول جزءًا من الصومال بحسب ويكيبيديا. وتقول إنها نشأت محطة سقاية وتجارة بين الساحل والداخل أقامها شعب إسحاق.",
  "sources": [
   {
    "label": "Wikipedia: Hargeisa",
    "href": "https://en.wikipedia.org/wiki/Hargeisa"
   }
  ],
  "role": "هرجيسا عاصمة أرض الصومال المعلنة ذاتيًا."
 },
 "ZMB": {
  "name": "لوساكا",
  "text": "بحسب مجلس مدينة لوساكا: وصل خط السكة الحديد إلى لوساكا سنة 1905، وحُددت أول تسعة مواقع سنة 1912، ونُشر اسم لوساكا رسميًا سنة 1913، ونُقلت عاصمة المستعمرة إليها من ليفنغستون سنة 1935 (أي قبل استقلال زامبيا)، ومُنحت صفة مدينة بمرسوم ملكي بعد ذلك بخمس وعشرين سنة. وتقول ويكيبيديا إنها صارت عاصمة زامبيا المستقلة سنة 1964.",
  "sources": [
   {
    "label": "مجلس مدينة لوساكا: نبذة تاريخية (أرشيف 2005)",
    "href": "https://web.archive.org/web/20050217182949/http:/www.lcc.gov.zm/lusakahistory.php"
   },
   {
    "label": "Wikipedia: Lusaka",
    "href": "https://en.wikipedia.org/wiki/Lusaka"
   }
  ]
 },
 "COM": {
  "name": "موروني",
  "text": "تقول BlackPast إن موروني تأسست في القرن 10 عاصمةً لسلطنة ارتبطت تجاريًا بمدن الساحل السواحيلي، وإنها خلفت جزارودزي عاصمةً إدارية سنة 1958، وصارت عاصمة الدولة المستقلة في 6 يوليو 1975. (ادعاء التأسيس في القرن 10 مصدره BlackPast وحدها، ولم أجد له مصدرًا ثانيًا.) وهي في جزيرة القمر الكبرى (نجازيجا) بحسب سادك.",
  "sources": [
   {
    "label": "BlackPast: موروني",
    "href": "https://blackpast.org/global-african-history/moroni-comoros-1975/"
   },
   {
    "label": "سادك: جزر القمر",
    "href": "https://sadc.int/member-states/comoros"
   }
  ]
 },
 "MUS": {
  "name": "بورت لويس",
  "text": "تقول ويكيبيديا إن الهولنديين استخدموا مرفأ بورت لويس منذ 1606، وإنها صارت في ظل الحكم الفرنسي في القرن 18 المركز الإداري لموريشيوس. وأُنشئ مجلسها البلدي سنة 1830.",
  "sources": [
   {
    "label": "Wikipedia: Port Louis",
    "href": "https://en.wikipedia.org/wiki/Port_Louis"
   }
  ]
 },
 "SYC": {
  "name": "فيكتوريا",
  "text": "بحسب متحف سيشل الوطني أُنشئت 'مؤسسة الملك' (L'Etablissement du Roi) في ماهي سنة 1778، وفي 1841 أعاد البريطانيون تسميتها فيكتوريا تكريمًا للملكة فيكتوريا. وتروي نيشن سيشل أن سفينة فرنسية غادرت جزيرة فرنسا في 3 ديسمبر 1778 ووصلت ماهي في فبراير 1779 بخمسة عشر جنديًا وضابط، وكُلفوا بإنشاء أول مستوطنة، وهي التي صارت عاصمة فيكتوريا الحديثة.",
  "sources": [
   {
    "label": "متحف سيشل الوطني: التاريخ",
    "href": "https://seychellesnationalmuseum.org/history/"
   },
   {
    "label": "نيشن سيشل: ولادة فيكتوريا (2018)",
    "href": "https://nation.sc/archive/259796/victoria-the-birth"
   }
  ]
 },
 "NAM": {
  "name": "ويندهوك",
  "text": "بحسب بلدية ويندهوك، قامت أولى المستوطنات المسجلة حول الينابيع الساخنة، واستقر قائد الأورلام يان يونكر أفريكانر عند أقوى ينبوع في كلاين ويندهوك نحو سنة 1849 (وتذكر ويكيبيديا سنة 1840، فالتاريخ مختلف بين المصدرين). وكان الناما يسمون المكان «ي-/غامس» والهيريرو «أوتجوموسي». وتأسست ويندهوك الحالية في 18 أكتوبر 1890 حين أقام كورت فون فرانسوا حصنًا في موقعها وأعلنها عاصمة لجنوب غرب أفريقيا الألمانية.",
  "sources": [
   {
    "label": "بلدية ويندهوك: عن المدينة",
    "href": "https://www.windhoekcc.org.na/about-us/"
   },
   {
    "label": "بلدية ويندهوك: التاريخ والتراث",
    "href": "https://www.windhoekcc.org.na/history-and-heritage/"
   },
   {
    "label": "Wikipedia: Windhoek",
    "href": "https://en.wikipedia.org/wiki/Windhoek"
   }
  ]
 }
};
