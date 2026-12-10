// قواعد CITES لإدخال الترفيهات إلى مصر — دفعة 1 ديسمبر 2026. من cites.org مباشرة.
export type Ref = { label: string; href: string };
export const citesTitle = 'CITES: إخراج الترفيهات وإدخالها إلى مصر';
export const citesPoints: string[] = [
  'مصر طرف في اتفاقية CITES بالانضمام منذ 4 يناير 1978 (نفاذها 4 أبريل 1978)، حسب صفحة الدولة في موقع الاتفاقية.',
  'نظام التصاريح هو أساس تنظيم التجارة في الأنواع المدرجة في الملاحق الثلاثة: يلزم عادة تصريح أو شهادة من السلطة الإدارية الوطنية للدولة المصدّرة، بعد رأي السلطة العلمية.',
  'ترفيهات الصيد من أنواع الملحق الأول لا يُسمح بنقلها غير التجاري إلا بتصريحي استيراد وتصدير معًا، وتوافق الدولتان على ألا يضر ذلك ببقاء النوع (تقرير IUCN عن تدابير التجارة).',
  'لكل دولة حصص تصدير سنوية تعلنها لأنواع معينة وتنشرها الاتفاقية في قاعدة بيانات الحصص، فتحقق من حصة النوع والسنة قبل الدفع.',
  'الجهة التي تؤكد معها: السلطة الإدارية المصرية لـ CITES تتبع وزارة الزراعة واستصلاح الأراضي، الخدمة المصرية للحياة البرية / الإدارة المركزية للحدائق والحياة البرية، الجيزة (حسب دليل السلطات الوطنية في موقع الاتفاقية، آخر تحديث 21 يوليو 2026).',
  'ناميبيا: تصدير الترفيهات مشروط بتصريح صيد ساري، وينص النص القانوني المنشور في بوابة التجارة الناميبية على أنه لا يجوز لأي شخص إدخال ترفيهات إلى ناميبيا أو إخراجها منها دون إذن كتابي من الوزير.',
  'طلبات إدخال أو إخراج الحيوانات والنباتات البرية وأجزائها ومشتقاتها في ناميبيا تُقدَّم إلى مديرية الخدمات العلمية في وزارة البيئة والغابات والسياحة، بحسب نموذج الطلب المنشور على موقع الوزارة.',
  'تنزانيا: الصيد يُنظَّم في حزم (عادية وكبرى وممتازة) على أساس عدد الأيام والأنواع، وتسمح هيئة الحياة البرية التنزانية (TAWA) بحزم بين الشركات ينتقل فيها الصياد إلى منطقة صيد تابعة لشركة أخرى مقابل رسم، وبحد أقصى أربعة صيادين لكل مرشد محترف في صيد الطيور، بحسب كتيّب الهيئة.',
  'السلطة الإدارية لاتفاقية CITES في تنزانيا هي وزارة الموارد الطبيعية والسياحة، إدارة الحياة البرية، وفي جنوب أفريقيا وزارة الغابات ومصايد الأسماك والبيئة، بحسب دليل السلطات الوطنية في موقع الاتفاقية.',
  'كينيا: طرف في الاتفاقية بالتصديق منذ 13 ديسمبر 1978، ونفاذها 13 مارس 1979. السلطة الإدارية هي هيئة الحياة البرية الكينية (KWS) على البريد cites@kws.go.ke، والسلطة العلمية معهد بحوث الحياة البرية والتدريب (WRTI) والمتاحف الوطنية الكينية، وآخر تحديث لسجل الاتفاقية 11 يناير 2023، فتحقق من الهيئة مباشرة قبل الدفع.',
  'أوغندا: السلطة الإدارية إدارة حفظ الحياة البرية في وزارة السياحة والحياة البرية والآثار (آخر تحديث 13 أغسطس 2024)، والسلطة العلمية مقسمة بحسب دليل الاتفاقية: هيئة الحياة البرية الأوغندية للحيوانات البرية غير الأسماك، ووزارة المياه والبيئة للنباتات البرية، ووزارة الزراعة والثروة الحيوانية والسمكية للأسماك.',
  'بوتسوانا: طرف بالانضمام منذ 14 نوفمبر 1977، ونفاذها 12 فبراير 1978. السلطة الإدارية للحيوانات هي إدارة الحياة البرية والمتنزهات الوطنية (DWNP) وللنباتات إدارة الغابات وموارد المراعي، ويذكر سجل الاتفاقية (آخر تحديث 19 فبراير 2026) أن تصاريح التصدير تُمنح في مكاتب المقاطعات العشر كلها.',
  'لم أفتح صفحة السلطات الوطنية لناميبيا في موقع الاتفاقية: انتهت المهلة مرتين فيها. فمعلومات ناميبيا أعلاه من بوابة التجارة الرسمية وموقع الوزارة لا من دليل الاتفاقية، ويبقى تأكيد الإجراء الحالي مع السلطة نفسها شرطًا قبل أي دفع. أما بوتسوانا فقرأتها من دليل الاتفاقية نفسه (آخر تحديث 19 فبراير 2026).',
  'لم نتحقق بعد من قواعد مصر المحلية على الترفيهات والأسلحة، ولا من إجراءات التقديم، ولا من أي استيراد بعينه؛ لا تدفع لأي رحلة قبل تأكيد ذلك من السلطة المصرية ومن الدولة المصدّرة.',
];
export const citesRefs: Ref[] = [
  { label: 'CITES: Egypt country profile', href: 'https://cites.org/eng/parties/country-profiles/eg' },
  { label: 'CITES: Egypt national authorities (updated 21 Jul 2026)', href: 'https://cites.org/eng/parties/country-profiles/eg/national-authorities' },
  { label: 'CITES: Permit system', href: 'https://cites.org/eng/prog/Permit_system' },
  { label: 'CITES: Export quotas', href: 'https://cites.org/eng/resources/export_quotas' },
  { label: 'IUCN: Trade measures in CITES (Appendix I trophies)', href: 'https://cites.org/sites/default/files/common/prog/economics/iucn-trademeasuresinCITES.pdf' },
  { label: 'Namibia Trade Information Portal: hunting for trophies and export of trophies', href: 'https://namibiatradeportal.gov.na/trade-goods/measure-details/view_express_entity/1906' },
  { label: 'Namibia MEFT: application to import or export wild animals or plants', href: 'https://www.meft.gov.na/files/downloads/APPLICATION%20TO%20IMPORT%20OR%20EXPORT%20WILD%20ANIMALS%20OR%20PLANTS%20OR%20THEIR%20PARTS,%20DERIVATIVES%20AND%20PRODUCTS.pdf' },
  { label: 'TAWA: safari hunting in Tanzania', href: 'https://www.tawa.go.tz/storage/app/uploads/public/64f/451/cbd/64f451cbd00e0958119682.pdf' },
  { label: 'CITES: South Africa national authorities', href: 'https://cites.org/eng/parties/country-profiles/za/national-authorities' },
  { label: 'CITES: Tanzania national authorities', href: 'https://cites.org/eng/parties/country-profiles/tz/national-authorities' },
  { label: 'CITES: Kenya country profile (party since 13 Mar 1979)', href: 'https://cites.org/eng/parties/country-profiles/ke' },
  { label: 'CITES: Kenya national authorities', href: 'https://cites.org/eng/parties/country-profiles/ke/national-authorities' },
  { label: 'CITES: Uganda national authorities', href: 'https://cites.org/eng/parties/country-profiles/ug/national-authorities' },
  { label: 'CITES: Botswana country profile and national authorities (updated 19 Feb 2026)', href: 'https://cites.org/eng/parties/country-profiles/bw' },
];
