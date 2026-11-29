import p0 from './photos/maasai_pair.jpg';
import p1 from './photos/peoples-egyptian-saleh-hasaballah.jpg';
import p2 from './photos/peoples-amazigh-kabyle.jpg';
import p3 from './photos/peoples-yoruba-bride.jpg';
import p4 from './photos/peoples-amhara-woman.jpg';
import p5 from './photos/peoples-san-botswana.jpg';

export const peoplesPhotos: { img: string; note: string; credit: string; file: string }[] = [
    { img: p0, note: 'صورتان منفصلتان: رجل من الماساي وامرأة من الماساي في كينيا بملابس تقليدية', credit: 'Nagarjun · CC BY 2.0 + Ondrej Havelka · CC BY 4.0', file: 'Maasai_warriors_in_traditional_attire.jpg' },
    { img: p1, note: 'صالح حساب الله، محامٍ وكاتب مصري — صورة شخصية موثقة باسمه في وصفها المنشور', credit: 'Saleh Hasaballah · CC BY-SA 4.0', file: 'Saleh-Hasaballah-Lawyer-Egypt-2024.jpg' },
    { img: p2, note: 'امرأة قبائلية أمازيغية عند نبع ماء — عمل أرشيفي تاريخي يحدد وصفه المنشور الجماعة', credit: 'مجهول · CC0', file: 'Femme kabyle a la Fontaine.jpg' },
    { img: p3, note: 'عروس من اليوروبا ترقص في حفل زفاف — وصف الصورة المنشور يحدد الجماعة', credit: 'Braimah Abdulrasak · CC BY-SA 4.0', file: 'Brides and wedding.jpg' },
    { img: p4, note: 'امرأة أمهرية في إثيوبيا — العنوان المنشور للصورة وتصنيفها يحددان الجماعة', credit: 'Rod Waddington · CC BY-SA 2.0', file: 'Amhara Woman, Ethiopia.jpg' },
    { img: p5, note: 'رجل من الصان (البوشمان) يجمع الطعام في بوتسوانا، 2017 — وصف الصورة المنشور يحدد الجماعة', credit: 'Andy Maano · CC BY-SA 4.0', file: 'A San Bushman gathering food in Botswana, 2017.jpg' },
];
