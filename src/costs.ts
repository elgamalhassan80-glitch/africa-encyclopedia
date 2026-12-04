// تكاليف تقريبية: رسوم دخول المتنزهات — دفعة 2 ديسمبر 2026. أرقام الجداول الرسمية فقط، بالدولار للشخص في اليوم.
export type Ref = { label: string; href: string };
export const costIntro = 'هذه الصفحة تبدأ برسوم دخول المتنزهات الوطنية فقط (للشخص في اليوم، بالدولار الأمريكي)، لأنها الجزء الذي تنشره الجهات الرسمية. لا تشمل الإقامة ولا النقل ولا المرشد ولا التأشيرة ولا رسوم الصيد، وهذه تُضاف لاحقًا بمصادرها.';
export const costNote = 'الرسوم تتغير دون إشعار وتختلف حسب جنسية الزائر وإقامته. جدول كينيا من وثيقة KWS الرسمية (سارية منذ 1 أكتوبر 2025)، وجدول زامبيا من موقع السياحة الزامبي لسنة 2025. وأوغندا من جدول UWA لفترة انتهت (انظر ملاحظتها). تنزانيا وبوتسوانا وناميبيا لم نقرأ جداولها الرسمية بعد فلم نذكر أرقامها. تحقق من الجهة قبل الدفع.';
export type CostRow = { park: string; a: string; b: string };
export const kenya: CostRow[] = [
  { park: 'أمبوسيلي وبحيرة ناكورو', a: '50', b: '90' },
  { park: 'متنزه نيروبي الوطني', a: '40', b: '80' },
  { park: 'تسافو الشرقي وتسافو الغربي', a: '40', b: '80' },
  { park: 'ميرو وكورا وأبردير', a: '40', b: '70' },
  { park: 'جبل كينيا', a: '30', b: '70' },
];
export const kenyaNote = 'الأعمدة: «مواطن أفريقي» (African Citizen) و«غير مقيم» (Non-Resident) للبالغ في اليوم. جدول KWS يخصص عمودًا بالدولار للمواطنين الأفارقة من غير شرق أفريقيا؛ المصري أفريقي، لكن لم نؤكد من KWS أنه ينطبق عليه هذا العمود بجواز مصري، فاسأل الهيئة قبل الاعتماد على الرقم الأقل. محمية ماساي مارا ليست في هذا الجدول.';
export const zambia: CostRow[] = [
  { park: 'جنوب لوانغوا، لوار زامبيزي', a: '—', b: '25' },
  { park: 'شمال لوانغوا', a: '—', b: '20' },
  { park: 'موسي أوا تونيا (شلالات فيكتوريا)', a: '—', b: '10' },
  { park: 'كافو', a: '—', b: '20' },
];
export const zambiaNote = 'العمود الوحيد هنا «زائر دولي» للبالغ في اليوم، ويضاف 15 دولارًا يوميًا لسيارة أجنبية أقل من 3 أطنان. جدول سنة 2025 وهو إرشادي حسب الموقع نفسه.';
export const uganda: CostRow[] = [
  { park: 'شلالات مورتشيسون (الفئة A+)', a: '30', b: '45' },
];
export const ugandaNote = 'الأعمدة: «بقية أفريقيا» (Rest of Africa) و«أجنبي غير مقيم» (Foreign Non-Resident) للبالغ في اليوم، من جدول هيئة الحياة البرية الأوغندية (UWA). المصري ضمن «بقية أفريقيا» بحسب تعريف الجدول، لكن لم نتأكد من الهيئة من تطبيقه بجواز مصري. أُدرج متنزه واحد فقط لأن نص الجدول في ملف PDF متداخل في بقية الفئات. فترة الجدول من يوليو 2024 إلى يونيو 2026، وقد انتهت؛ صفحة UWA ما زالت تعرض هذا الملف، فتحقق من جدول أحدث قبل السفر. رسوم تتبع الغوريلا منفصلة ولم تُدرج.';
export const costRefs: Ref[] = [
  { label: 'Uganda Wildlife Authority: Conservation Tariff July 2024 to June 2026', href: 'https://ugandawildlife.org/wp-content/uploads/2024/03/UWA-Conservation-Tariff-July-2024-June-2026.pdf' },
  { label: 'KWS: Conservation fees (Oct 2025, official PDF)', href: 'https://www.kws.go.ke/sites/default/files/2025-12/KWS%20Conservation%20Fee%20October%202025.pdf' },
  { label: 'Kenya Law: Legal Notice 160 of 2025', href: 'https://new.kenyalaw.org/akn/ke/act/ln/2025/160/eng@2025-09-22' },
  { label: 'Zambia Tourism: Park entry fees (2025)', href: 'https://www.zambiatourism.com/park-entry-fees/' },
];
