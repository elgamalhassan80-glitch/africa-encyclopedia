import type { Animal2 } from './animals2';
import x9101 from './photos/slender-horned-gazelle.jpg';
import x9102 from './photos/egyptian-weasel.jpg';
import x9103 from './photos/rueppells-fox.jpg';

const raw: Omit<Animal2, 'photo'>[] = [
 {"n": 491, "g": "mammals", "ar": "الغزال نحيل القرون", "en": "Slender-horned gazelle", "lat": "Gazella leptoceros", "codes": "N", "dg": 0, "iucn": "EN", "cites": "I",
  "reg": "صحارى شمال أفريقيا: مصر وليبيا وتونس والجزائر، ووجوده غير مؤكد في تشاد والنيجر (نطاق الاتحاد الدولي، تقييم 2016)",
  "hab": "كثبان رملية والمنخفضات بينها، وأراضٍ صخرية",
  "size": "طول الجسم 101 إلى 116 سم (بحسب مقالة ويكيبيديا المرتبطة)",
  "diet": "نباتات صحراوية؛ لم أقرأ التقرير التفصيلي للاتحاد الدولي الذي يوثق مكونات الغذاء",
  "note": "أشحب الغزلان لونًا. الاتحاد الدولي يصنفه مهدد بالانقراض بمعيار C2a(i) في تقييم 7 يناير 2016، ويقدّر الأفراد الناضجين بنحو 300 إلى 600 والاتجاه متناقص. مدرج في الملحق الأول من CITES (قائمة الملاحق السارية من 5 مارس 2026). جمجمته وقرونه مرسومة في مرجع مصري علمي (أوزبورن وحلمي 1980) في قسم التشريح.",
  "lic": "CC BY-SA 3.0", "artist": "FisherQueen", "file": "Slender-horned_gazelle_(Cincinnati_Zoo).jpg", "wiki": "Slender-horned_gazelle"},
 {"n": 492, "g": "mammals", "ar": "ابن عرس مصري", "en": "Egyptian weasel", "lat": "Mustela subpalmata", "codes": "N", "dg": 0, "iucn": "LC", "cites": "",
  "reg": "مستوطن في مصر وحدها، وشمالها خاصة (نطاق الاتحاد الدولي: مصر، الجزء الأفريقي)",
  "hab": "بيئات اصطناعية برية ومائية بحسب تصنيف موائل الاتحاد الدولي، أي ما يصنعه الإنسان ويعيش فيه",
  "size": "الذكور 60 إلى 130 غرامًا، والإناث 45 إلى 60 غرامًا (بحسب مقالة ويكيبيديا المرتبطة)",
  "diet": "قارت: نحو نصف غذائه خضار وفاكهة، مع فضلات طعام بشرية وقوارض وكتاكيت دواجن وأرانب وأسماك وحشرات",
  "note": "رتبته التصنيفية محل خلاف، ولا أقدّمها كمسلّمة: ITIS يسجل Mustela nivalis subpalmata نويعًا (TSN 1086576) ويضع Mustela subpalmata مرادفًا له (TSN 726282 يحمل العبارة Valid Name: Mustela nivalis subpalmata)، وقاعدة بيانات تنوع الثدييات (MDD) تعالجه داخل Mustela nivalis، بينما نُشر تقييم الاتحاد الدولي باسم النوع المستقل Mustela subpalmata. فأثبت حالة الاتحاد كما نُشرت في تقييمه المؤرخ 8 مايو 2015: غير مهدد، والاتجاه متزايد، والتقييم يحمل ملاحظة أنه يحتاج تحديثًا. غير مدرج في ملاحق CITES: تحققت من قائمة الملاحق السارية من 5 مارس 2026، والأنواع المذكورة من جنس Mustela فيها هي altaica وerminea ferghanae وkathiah وnigripes وsibirica فقط.",
  "lic": "CC BY-SA 3.0", "artist": "Hatem Moushir", "file": "Mustela_subpalmata_at_Zamalek_by_Hatem_Moushir.jpg", "wiki": "Egyptian_weasel"},
 {"n": 493, "g": "mammals", "ar": "ثعلب روبل", "en": "Rüppell's fox", "lat": "Vulpes rueppellii", "codes": "NWE", "dg": 0, "iucn": "LC", "cites": "",
  "reg": "الصحراء الكبرى وشمال شرق أفريقيا والجزيرة العربية حتى إيران وباكستان، ومصر ضمن نطاقه (تقييم 2015)",
  "hab": "صحارى وأحراش جافة وسواحل صخرية",
  "size": "الطول الكلي 66 إلى 74 سم منها ذيل 27 إلى 30 سم، والوزن نحو 1.7 كجم (بحسب مقالة ويكيبيديا المرتبطة)",
  "diet": "قارت ويتغير غذاؤه بحسب المتاح: حشرات وخنافس وجنادب في بعض المناطق، وقوارض صغيرة وسحالي وطيور في غيرها",
  "note": "تقييم الاتحاد الدولي 29 مايو 2015: غير مهدد والاتجاه مستقر، والتقييم يحمل ملاحظة أنه يحتاج تحديثًا. غير مدرج في CITES (تحققت من قائمة الملاحق السارية من 5 مارس 2026). باطن قدميه مغطى بالفرو تكيفًا مع حرارة الرمل. جمجمته مرسومة في مرجع مصري علمي (أوزبورن وحلمي 1980) في قسم التشريح.",
  "lic": "CC BY-SA 2.0", "artist": "Ernesto Graf", "file": "Vulpes_rueppellii_New_White_Desert,_Egypt.jpg", "wiki": "Rüppell's_fox"},
];
const photos: Record<number, string> = {491: x9101, 492: x9102, 493: x9103};
export const animals11 = raw.map((o) => ({...o, photo: photos[o.n], v: 1 as const, nodg: 1 as const, srcv: 3 as const}));
