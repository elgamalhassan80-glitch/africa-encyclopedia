// قواعد CITES لإدخال الترفيهات إلى مصر — دفعة 1 ديسمبر 2026. من cites.org مباشرة.
export type Ref = { label: string; href: string };
export const citesTitle = 'CITES: إخراج الترفيهات وإدخالها إلى مصر';
export const citesPoints: string[] = [
  'مصر طرف في اتفاقية CITES بالانضمام منذ 4 يناير 1978 (نفاذها 4 أبريل 1978)، حسب صفحة الدولة في موقع الاتفاقية.',
  'نظام التصاريح هو أساس تنظيم التجارة في الأنواع المدرجة في الملاحق الثلاثة: يلزم عادة تصريح أو شهادة من السلطة الإدارية الوطنية للدولة المصدّرة، بعد رأي السلطة العلمية.',
  'ترفيهات الصيد من أنواع الملحق الأول لا يُسمح بنقلها غير التجاري إلا بتصريحي استيراد وتصدير معًا، وتوافق الدولتان على ألا يضر ذلك ببقاء النوع (تقرير IUCN عن تدابير التجارة).',
  'لكل دولة حصص تصدير سنوية تعلنها لأنواع معينة وتنشرها الاتفاقية في قاعدة بيانات الحصص، فتحقق من حصة النوع والسنة قبل الدفع.',
  'الجهة التي تؤكد معها: السلطة الإدارية المصرية لـ CITES تتبع وزارة الزراعة واستصلاح الأراضي، الخدمة المصرية للحياة البرية / الإدارة المركزية للحدائق والحياة البرية، الجيزة (حسب دليل السلطات الوطنية في موقع الاتفاقية، آخر تحديث 21 يوليو 2026).',
  'لم نتحقق بعد من قواعد مصر المحلية على الترفيهات والأسلحة، ولا من إجراءات التقديم، ولا من أي استيراد بعينه؛ لا تدفع لأي رحلة قبل تأكيد ذلك من السلطة المصرية ومن الدولة المصدّرة.',
];
export const citesRefs: Ref[] = [
  { label: 'CITES: Egypt country profile', href: 'https://cites.org/eng/parties/country-profiles/eg' },
  { label: 'CITES: Egypt national authorities (updated 21 Jul 2026)', href: 'https://cites.org/eng/parties/country-profiles/eg/national-authorities' },
  { label: 'CITES: Permit system', href: 'https://cites.org/eng/prog/Permit_system' },
  { label: 'CITES: Export quotas', href: 'https://cites.org/eng/resources/export_quotas' },
  { label: 'IUCN: Trade measures in CITES (Appendix I trophies)', href: 'https://cites.org/sites/default/files/common/prog/economics/iucn-trademeasuresinCITES.pdf' },
];
