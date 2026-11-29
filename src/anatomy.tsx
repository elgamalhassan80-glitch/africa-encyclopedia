import React from 'react';
import type { Animal } from './animals';

import lionSkeleton from './photos/anatomy/lion-skeleton.jpg';
import lionPlateSkeleton from './photos/anatomy/lion-plate-skeleton.jpg';
import lionPlateMuscles from './photos/anatomy/lion-plate-muscles.jpg';
import lionPlateHead from './photos/anatomy/lion-plate-head.jpg';
import lionSpoor from './photos/anatomy/lion-spoor.jpg';
import leopardSkeleton from './photos/anatomy/leopard-skeleton.jpg';
import leopardTracks from './photos/anatomy/leopard-tracks.jpg';
import leopardClawmarks from './photos/anatomy/leopard-clawmarks.jpg';
import elephantSkeleton from './photos/anatomy/elephant-skeleton.jpg';
import elephantHeart from './photos/anatomy/elephant-heart.jpg';
import elephantSkulls from './photos/anatomy/elephant-skulls.jpg';
import elephantSpoor from './photos/anatomy/elephant-spoor.jpg';
import whiterhinoSkulls from './photos/anatomy/whiterhino-skulls.jpg';
import blackrhinoSkeleton from './photos/anatomy/blackrhino-skeleton.jpg';
import blackrhinoSkull from './photos/anatomy/blackrhino-skull.jpg';
import buffaloSkeleton from './photos/anatomy/buffalo-skeleton.jpg';
import buffaloSpoor from './photos/anatomy/buffalo-spoor.jpg';
import buffaloSpoorPlate from './photos/anatomy/buffalo-spoor-plate.jpg';
import hippoSkeleton from './photos/anatomy/hippo-skeleton.jpg';
import hippoSpoor from './photos/anatomy/hippo-spoor.jpg';
import hippoSpoorPlate from './photos/anatomy/hippo-spoor-plate.jpg';
import crocodileSkeleton from './photos/anatomy/crocodile-skeleton.jpg';
import crocodileSpoorPlate from './photos/anatomy/crocodile-spoor-plate.jpg';

export type AnatLabel = { x: number; y: number; ar: string; la: string };
export type AnatFigure = { img: string; cap: string; credit: string; lic: string; src: string; labels?: AnatLabel[] };
export type AnatState = 'ok' | 'partial' | 'pending';
export type AnatStatusItem = { state: AnatState; note: string };
export type SpeciesAnatomy = {
  status: { skeleton: AnatStatusItem; internal: AnatStatusItem; external: AnatStatusItem; tracks: AnatStatusItem };
  figures: AnatFigure[];
  signs: string[];
  refs: { label: string; href: string }[];
};

const L = (x: number, y: number, ar: string, la: string): AnatLabel => ({ x, y, ar, la });
const S = (state: AnatState, note: string): AnatStatusItem => ({ state, note });

export const anatomy: Record<string, SpeciesAnatomy> = {
  'Panthera leo': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('ok', 'لوحات عضلات ورأس علمية (ملك عام)'),
      external: S('ok', 'لوحة العضلات السطحية والملامح'),
      tracks: S('ok', 'رسم أثر القدم + وصف ميداني'),
    },
    figures: [
      {
        img: lionSkeleton,
        cap: 'هيكل أسد كامل (عينة متحف التشريح البيطري FMVZ USP). النقاط المرقمة على أهم العظام، وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_%E2%80%9CPanthera_leo%E2%80%9D.jpg',
        labels: [
          L(15, 16, 'الجمجمة', 'Cranium'), L(20, 26, 'الفك السفلي', 'Mandibula'),
          L(30, 21, 'الفقرات الرقبية', 'Vv. cervicales'), L(38, 31, 'لوح الكتف', 'Scapula'),
          L(46, 38, 'الأضلاع', 'Costae'), L(45, 25, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(60, 29, 'الفقرات القطنية', 'Vv. lumbales'), L(73, 32, 'الحوض', 'Pelvis'),
          L(70, 52, 'عظم الفخذ', 'Femur'), L(70, 86, 'أصابع القدم الخلفية', 'Phalanges post.'),
          L(37, 47, 'العضد', 'Humerus'), L(36, 80, 'أصابع اليد الأمامية', 'Phalanges ant.'),
          L(84, 55, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: lionPlateSkeleton,
        cap: 'لوحة علمية: هيكل الأسد من الجانب (من كتاب Ellenberger–Baum–Dittrich «تشريح الحيوان للفنانين»، لوحة «Der Löwe Tafel 3») بحروفها التشريحية الأصلية',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_lateral_skeleton_view.jpg',
      },
      {
        img: lionPlateMuscles,
        cap: 'التشريح الخارجي والعضلي للأسد من الأمام: العضلات السطحية وعلاقتها بالهيكل («Der Löwe Tafel 4» من المرجع نفسه)',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_anterior_view.jpg',
      },
      {
        img: lionPlateHead,
        cap: 'تشريح رأس الأسد: العضلات والجمجمة والملامح الخارجية («Der Löwe Tafel 6» من المرجع نفسه)',
        credit: 'Wilhelm Ellenberger & Hermann Baum (رسوم Hermann Dittrich)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Lion_anatomy_head.jpg',
      },
      {
        img: lionSpoor,
        cap: 'لوحة قديمة تجمع الأسد مع رسم أثر قدميه (من سلسلة «الحيوانات وآثارها»، مجموعة رايكسميوزيوم)',
        credit: 'Rijksmuseum', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Leeuw_met_spoor_Dieren_met_hun_sporen_(serietitel)_Spuhren_und_Fahrten_der_Tiere_(serietitel),_RP-P-1949-361.jpg',
      },
    ],
    signs: [
      'أثر القدم: أربع أصابع ووسادتان، والمخالب منكمشة فلا تظهر في الأثر عادة (صفة عامة في السنوريات).',
      'الفروق الميدانية عن النمر: أثر الأسد أكبر، ومشيته أثقل؛ لا يخزّن فرائسه على الأشجار.',
      'علامات أخرى: بقايا فرائس، وخدش الأرض بعد التغطية على الروث، وروث يحوي شعر وعظام الفريسة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Lion' },
      { label: 'صور الهيكل واللوحات (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Lion_%E2%80%9CPanthera_leo%E2%80%9D.jpg' },
    ],
  },
  'Panthera pardus': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('pending', 'لم يُضف بعد — يُكتفى حاليًا بالهيكل الموسوم'),
      tracks: S('ok', 'صورة أثر (رواها) + علامات مخالب'),
    },
    figures: [
      {
        img: leopardSkeleton,
        cap: 'هيكل نمر (Panthera pardus) معروض في متحف، ولافتة العينة «Panthère / Leopard / Panthera pardus» ظاهرة أسفل الصورة نفسها. النقاط المرقمة على أهم العظام وأسماؤها في القائمة أسفلها',
        credit: 'Leptictidium', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Panthera_pardus_skeleton.JPG',
        labels: [
          L(78, 38, 'الجمجمة', 'Cranium'), L(42, 9, 'العمود الفقري', 'Columna vertebralis'),
          L(45, 26, 'الأضلاع', 'Costae'), L(58, 60, 'الطرف الأمامي', 'Extremitas anterior'),
          L(38, 45, 'الطرف الخلفي', 'Extremitas posterior'), L(54, 80, 'رسغ اليد', 'Carpus'),
          L(37, 57, 'قدم خلفية', 'Pes posterior'),
        ],
      },
      {
        img: leopardTracks,
        cap: 'آثار أقدام نمر في الرمل، منتزه رواها الوطني، تنزانيا',
        credit: 'Richard Mortel', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Leopard_tracks,_Ruaha_National_Park_(1)_(29022939005).jpg',
      },
      {
        img: leopardClawmarks,
        cap: 'علامات مخالب نمر على جذع شجرة (Panthera pardus)',
        credit: 'Regina Hart', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Leopard_claw_marks_(Panthera_pardus)(25804812807).jpg',
      },
    ],
    signs: [
      'الأثر: أربع أصابع بلا مخالب ظاهرة، أصغر من أثر الأسد وأدق.',
      'علامات مميزة: خدوش المخالب على جذوع الأشجار (مصورة أعلاه)، وتخزين الفريسة على الأغصان.',
      'الروث والبقايا تحت الأشجار التي يعلّق عليها فرائسه علامة دالة على وجوده.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Leopard' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Panthera_pardus_skeleton.JPG' },
    ],
  },
  'Loxodonta africana': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('ok', 'قلب حقيقي محفوظ + لوحة مقارنة الجماجم'),
      external: S('pending', 'لم يُضف بعد — يُكتفى حاليًا بالهيكل الموسوم'),
      tracks: S('ok', 'صورة أثر قدم (تسافو)'),
    },
    figures: [
      {
        img: elephantSkeleton,
        cap: 'هيكل فيل السافانا «مارينا» (متنزه تورينغن للحيوان، إرفورت). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'H. Zell', lic: 'CC BY-SA 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Erfurt_-_Th%C3%BCringer_Zoopark_-_Loxodonta_africana_-_Skeleton.jpg',
        labels: [
          L(26, 22, 'الجمجمة', 'Cranium'), L(12, 54, 'الناب (عاج)', 'Dens incisivus'),
          L(36, 22, 'الفقرات الرقبية', 'Vv. cervicales'), L(43, 28, 'لوح الكتف', 'Scapula'),
          L(52, 40, 'الأضلاع', 'Costae'), L(55, 18, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(68, 19, 'الفقرات القطنية', 'Vv. lumbales'), L(80, 30, 'الحوض', 'Pelvis'),
          L(81, 50, 'عظم الفخذ', 'Femur'), L(80, 86, 'قدم خلفية', 'Pes posterior'),
          L(40, 50, 'العضد', 'Humerus'), L(43, 83, 'قدم أمامية', 'Pes anterior'),
          L(86, 50, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: elephantHeart,
        cap: 'قلب فيل أفريقي حقيقي محفوظ (متحف التاريخ الطبيعي جوته، GMZ) — من التشريح الداخلي للنوع نفسه',
        credit: 'Emőke Dénes', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Em_-_Loxodonta_africana_heart_-_GMZ_1.jpg',
      },
      {
        img: elephantSkulls,
        cap: 'لوحة قديمة تقارن جمجمتي فيل السافانا (Loxodonta africana) وفيل الغابة (L. cyclotis) من الأعلى',
        credit: 'منشورات جمعية لندن الحيوانية (PZSL)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Loxodonta_africana-cyclotis_skulls_PZSL.png',
      },
      {
        img: elephantSpoor,
        cap: 'أثر قدم فيل أفريقي في التربة، محيط منتزه تسافو الغربي، كينيا',
        credit: 'CT Cooper', lic: 'CC BY 3.0',
        src: 'https://commons.wikimedia.org/wiki/File:Loxodonta_africana_footprint_found_within_the_Voyager_Ziwani_Safari_Camp,_on_the_edge_of_the_Tsavo_West_National_Park,_near_Ziwani,_Kenya.jpg',
      },
    ],
    signs: [
      'الأثر: دائري عريض بلا أصابع ظاهرة، وتظهر فيه تشققات جلد القدم؛ يكبر قطره بكبر الفيل.',
      'علامات مميزة: أغصان مكسورة ولحاء مقشور وروث ليفي خشن كثير.',
      'مسارات الفيلة بين المراعي والماء تكون عريضة ومهشمة النباتات.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_bush_elephant' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Erfurt_-_Th%C3%BCringer_Zoopark_-_Loxodonta_africana_-_Skeleton.jpg' },
    ],
  },
  'Ceratotherium simum': {
    status: {
      skeleton: S('partial', 'المتوفر: لوحة جماجم وأسنان فقط — الهيكل الكامل قيد البحث'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('pending', 'لم يُضف بعد'),
      tracks: S('pending', 'لم يُعثر على صورة أثر حرة الترخيص للنوع'),
    },
    figures: [
      {
        img: whiterhinoSkulls,
        cap: 'لوحة من مرجع وحيد القرن الأبيض (Heller 1913، لوحة 21): جماجم Ceratotherium simum من الأسفل تظهر صفوف الأضراس والحنك العظمي. النقاط المرقمة موضحة في القائمة أسفل الصورة',
        credit: 'Edmund Heller, The White Rhinoceros (1913), Pl. 21', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Heller,_The_White_Rhinoceros_(1913),_Pl._21.jpg',
        labels: [
          L(61, 11, 'الأضراس العليا', 'Dentes molares sup.'),
          L(60, 16, 'الحنك العظمي', 'Palatum osseum'),
          L(26, 14, 'القحف (مؤخر الجمجمة)', 'Occiput'),
        ],
      },
    ],
    signs: [
      'الأثر: ثلاثي الأصابع مميز (ثلاثة أصابع واضحة للأمام)، أعرض من أثر وحيد القرن الأسود عادة.',
      'علامات مميزة: مراحيض جماعية (middens) يعيد استخدامها، وعلامات حكّ على الصخور والجذوع.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/White_rhinoceros' },
      { label: 'لوحة الجماجم (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Heller,_The_White_Rhinoceros_(1913),_Pl._21.jpg' },
    ],
  },
  'Diceros bicornis': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه + جمجمة بقرنيها'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('partial', 'صورة جمجمة بقرنيها الكيراتينيين فقط'),
      tracks: S('pending', 'لم يُعثر على صورة أثر حرة الترخيص للنوع'),
    },
    figures: [
      {
        img: blackrhinoSkeleton,
        cap: 'هيكل وحيد القرن الأسود كامل (المتحف الإقليمي للتاريخ الطبيعي، بوبانسوار). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Ramjit Tudu', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:African_Black_Rhinoceros_Skeleton_at_Regional_Museum_of_Natural_History,_Bhubaneswar.jpg',
        labels: [
          L(15, 30, 'الجمجمة', 'Cranium'), L(17, 41, 'الفك السفلي', 'Mandibula'),
          L(30, 25, 'الفقرات الرقبية', 'Vv. cervicales'), L(40, 28, 'لوح الكتف', 'Scapula'),
          L(55, 15, 'الفقرات الصدرية', 'Vv. thoracicae'), L(58, 40, 'الأضلاع', 'Costae'),
          L(72, 18, 'الفقرات القطنية', 'Vv. lumbales'), L(82, 25, 'الحوض', 'Pelvis'),
          L(83, 45, 'عظم الفخذ', 'Femur'), L(82, 83, 'قدم خلفية', 'Pes posterior'),
          L(38, 50, 'العضد', 'Humerus'), L(38, 90, 'قدم أمامية', 'Pes anterior'),
          L(93, 20, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: blackrhinoSkull,
        cap: 'جمجمة وحيد قرن أسود بقرنيها الكيراتينيين (متحف التاريخ الطبيعي الوطني الفرنسي MNHN)',
        credit: 'Jebulon', lic: 'CC0',
        src: 'https://commons.wikimedia.org/wiki/File:Diceros_bicornis_MNHN.jpg',
      },
    ],
    signs: [
      'الأثر: ثلاثي الأصابع مميز مثل وحيد القرن الأبيض، مع حواف أدق.',
      'علامات مميزة: مراحيض (middens) يفرّشها بحركة الرجل الخلفية، وأغصان مقضومة بزاوية مائلة كأنها مقصوصة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Black_rhinoceros' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:African_Black_Rhinoceros_Skeleton_at_Regional_Museum_of_Natural_History,_Bhubaneswar.jpg' },
    ],
  },
  'Syncerus caffer': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('pending', 'لم يُضف بعد — يُكتفى حاليًا بالهيكل الموسوم'),
      tracks: S('ok', 'رسم أثر بمقياس + لوحة Stigand'),
    },
    figures: [
      {
        img: buffaloSkeleton,
        cap: 'هيكل جاموس الكاب (عينة متحف التشريح البيطري FMVZ USP، موصوفة نصًا Syncerus caffer). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Buffalo_skeleton_at_MAV-USP.jpg',
        labels: [
          L(82, 18, 'الجمجمة', 'Cranium'), L(68, 12, 'غلاف القرن العظمي', 'Cornu'),
          L(84, 27, 'الفك السفلي', 'Mandibula'), L(66, 24, 'الفقرات الرقبية', 'Vv. cervicales'),
          L(59, 30, 'لوح الكتف', 'Scapula'), L(42, 38, 'الأضلاع', 'Costae'),
          L(50, 20, 'الفقرات الصدرية', 'Vv. thoracicae'), L(35, 20, 'الفقرات القطنية', 'Vv. lumbales'),
          L(17, 27, 'الحوض', 'Pelvis'), L(17, 48, 'عظم الفخذ', 'Femur'),
          L(14, 68, 'عظام الساق الخلفية', 'Metatarsus'), L(60, 48, 'العضد', 'Humerus'),
          L(62, 68, 'عظام الساق الأمامية', 'Metacarpus'),
        ],
      },
      {
        img: buffaloSpoor,
        cap: 'رسم أثر قدم الجاموس (خف مشقوق) مع مقياس بالسنتيمتر',
        credit: 'Nomdeplume', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Buffelspoor.PNG',
      },
      {
        img: buffaloSpoorPlate,
        cap: 'لوحة أثر جاموس ذكر «في الرمل الجاف» من كتاب Stigand «طرائد وسط أفريقيا وآثارها» (1909)',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
    ],
    signs: [
      'الأثر: خف مشقوق كبير يشبه أثر البقر لكنه أعرض وأثقل، ويتسع انفتاحه في الأرض اللينة.',
      'علامات مميزة: برك طين يتمرغ فيها، وروث يشبه روث الأبقار، وشعر على الأشجار المنخفضة.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/African_buffalo' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Buffalo_skeleton_at_MAV-USP.jpg' },
    ],
  },
  'Hippopotamus amphibius': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('pending', 'لم يُضف بعد — يُكتفى حاليًا بالهيكل الموسوم'),
      tracks: S('ok', 'صورة أثر (روندفلاي) + لوحة Stigand'),
    },
    figures: [
      {
        img: hippoSkeleton,
        cap: 'هيكل فرس النهر (عينة متحف التشريح البيطري FMVZ USP). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Museum of Veterinary Anatomy FMVZ USP / Wagner Souza e Silva', lic: 'CC BY-SA 4.0',
        src: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_at_MAV-USP.jpg',
        labels: [
          L(72, 20, 'الجمجمة', 'Cranium'), L(75, 35, 'الفك السفلي', 'Mandibula'),
          L(88, 29, 'الناب السفلي', 'Dens caninus inf.'), L(55, 25, 'الفقرات الرقبية', 'Vv. cervicales'),
          L(46, 35, 'لوح الكتف', 'Scapula'), L(30, 35, 'الأضلاع', 'Costae'),
          L(40, 22, 'الفقرات الصدرية', 'Vv. thoracicae'), L(24, 22, 'الفقرات القطنية', 'Vv. lumbales'),
          L(15, 32, 'الحوض', 'Pelvis'), L(16, 48, 'عظم الفخذ', 'Femur'),
          L(14, 71, 'قدم خلفية', 'Pes posterior'), L(49, 80, 'قدم أمامية', 'Pes anterior'),
        ],
      },
      {
        img: hippoSpoor,
        cap: 'أثر قدم فرس نهر في طين جاف (محمية روندفلاي الطبيعية) مع قدم إنسان للمقارنة',
        credit: 'مصور غير معروف (محمية روندفلاي)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Hippo_footprint_at_Rondevlei_Nature_Reserve.jpg',
      },
      {
        img: hippoSpoorPlate,
        cap: 'لوحة أثر فرس النهر من كتاب Stigand «طرائد وسط أفريقيا وآثارها» (1909)',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
    ],
    signs: [
      'الأثر: أربع أصابع مستديرة منتشرة، شبيه بأثر الفيل لكن الأصابع ظاهرة فيه.',
      'علامات مميزة: «ممرات فرس النهر» (مسارات عريضة من الماء إلى المرعى تسلكها ليلًا).',
      'روثه ينثّره بذيله أثناء التغوط لتحديد نطاقه (muck-spreading).',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Hippopotamus' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Hippopotamus_amphibius_at_MAV-USP.jpg' },
    ],
  },
  'Crocodylus niloticus': {
    status: {
      skeleton: S('ok', 'هيكل كامل موسوم أدناه'),
      internal: S('pending', 'لم يُضف بعد'),
      external: S('pending', 'لم يُضف بعد — يُكتفى حاليًا بالهيكل الموسوم'),
      tracks: S('ok', 'لوحة Stigand (أثر القدم الخلفية)'),
    },
    figures: [
      {
        img: crocodileSkeleton,
        cap: 'هيكل تمساح النيل (متحف التاريخ الطبيعي، لندن). النقاط المرقمة على أهم العظام وأسماؤها بالعربية واللاتينية في القائمة أسفل الصورة',
        credit: 'Paul Williams (skenmy)', lic: 'CC BY 2.0',
        src: 'https://commons.wikimedia.org/wiki/File:Nile_crocodile_skeleton.jpg',
        labels: [
          L(12, 15, 'الجمجمة', 'Cranium'), L(10, 21, 'الفك السفلي', 'Mandibula'),
          L(26, 17, 'الفقرات الرقبية', 'Vv. cervicales'), L(42, 15, 'الفقرات الصدرية', 'Vv. thoracicae'),
          L(36, 27, 'الأضلاع', 'Costae'), L(31, 32, 'الطرف الأمامي', 'Extremitas anterior'),
          L(63, 31, 'الحوض', 'Pelvis'), L(58, 35, 'عظم الفخذ', 'Femur'),
          L(58, 43, 'قدم خلفية', 'Pes posterior'), L(75, 22, 'فقرات الذيل', 'Vv. caudales'),
        ],
      },
      {
        img: crocodileSpoorPlate,
        cap: 'لوحة أثر القدم الخلفية للتمساح «في الرمل الرطب الناعم» من كتاب Stigand (1909)، ويذكر نصًا: خمس أصابع في الأمامية وأربع في الخلفية، والخارجية أقصر',
        credit: 'C. H. Stigand (1909)', lic: 'ملك عام',
        src: 'https://commons.wikimedia.org/wiki/File:Central_African_game_and_its_spoor_(IA_centralafricanga00stig).pdf',
      },
    ],
    signs: [
      'الأثر: خمس أصابع في القدم الأمامية وأربع في الخلفية (حسب لوحة Stigand)، مع خط سحب الذيل بينها.',
      'علامات مميزة: أثر زحف البطن والذيل على الرمل والطين عند مداخل الماء (slides).',
      'جحور في ضفاف الأنهار، وبقايا فرائس متعفنة مخزونة تحت الماء.',
    ],
    refs: [
      { label: 'المرجع العلمي (ويكيبيديا)', href: 'https://en.wikipedia.org/wiki/Nile_crocodile' },
      { label: 'صورة الهيكل (ويكيميديا كومنز)', href: 'https://commons.wikimedia.org/wiki/File:Nile_crocodile_skeleton.jpg' },
    ],
  },
};

const STATE_TEXT: Record<AnatState, string> = { ok: 'متاح', partial: 'جزئي', pending: 'قيد الإضافة' };

export function AnatomySection({ a }: { a: Animal }) {
  const anat = anatomy[a.lat];
  if (!anat) return null;
  const st = anat.status;
  const rows: [string, AnatStatusItem][] = [
    ['الهيكل العظمي', st.skeleton],
    ['التشريح الداخلي', st.internal],
    ['التشريح الخارجي', st.external],
    ['صورة الأثر', st.tracks],
  ];
  return (
    <section className="anat-sec" aria-label="الهيكل والتشريح والآثار">
      <h4>الهيكل العظمي والتشريح والآثار</h4>
      <ul className="anat-status" aria-label="حالة تغطية هذا القسم">
        {rows.map(([label, item], i) => (
          <li key={i} data-state={item.state}>
            <span className="anat-chip" data-state={item.state}>{STATE_TEXT[item.state]}</span>{' '}
            <b>{label}:</b> {item.note}
          </li>
        ))}
      </ul>
      {anat.figures.map((f, i) => (
        <figure key={i} className="anat-fig">
          <div className="anat-imgwrap">
            <img src={f.img} alt={f.cap} loading="lazy" />
            {f.labels?.map((l, j) => (
              <span key={j} className="anat-dot" style={{ left: l.x + '%', top: l.y + '%' }} aria-hidden="true">
                {j + 1}
              </span>
            ))}
          </div>
          {f.labels && f.labels.length > 0 && (
            <ol className="anat-legend" aria-label="دليل النقاط المرقمة على الصورة">
              {f.labels.map((l, j) => (
                <li key={j}><bdi dir="ltr">{l.la}</bdi> — {l.ar}</li>
              ))}
            </ol>
          )}
          <figcaption>{f.cap} <span className="anat-credit">{f.credit} · {f.lic} · <a className="kit-link" href={f.src} target="_blank" rel="noopener noreferrer">المصدر</a></span></figcaption>
        </figure>
      ))}
      <div className="anat-signs">
        <h5>العلامات والآثار في البرية</h5>
        <ul>{anat.signs.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </div>
    </section>
  );
}
