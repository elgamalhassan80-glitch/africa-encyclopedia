import p_leakey from './photos/p-leakey.jpg';
import p_dias from './photos/p-dias.jpg';
import p_livingstone from './photos/p-livingstone.jpg';
import p_finchhatton from './photos/p-finchhatton.jpg';
import p_goodall from './photos/p-goodall.jpg';
import p_fossey from './photos/p-fossey.jpg';
import p_hemingway from './photos/p-hemingway.jpg';
import p_selous from './photos/p-selous.jpg';
import p_ibnbattuta from './photos/p-ibnbattuta.jpg';
import p_barth from './photos/p-barth.jpg';
import p_speke from './photos/p-speke.jpg';
import p_kingsley from './photos/p-kingsley.jpg';
import p_park from './photos/p-park.jpg';
import p_stanley from './photos/p-stanley.jpg';
import p_caillie from './photos/p-caillie.jpg';
import p_burton from './photos/p-burton.jpg';
import p_baker from './photos/p-baker.jpg';
import p_roosevelt from './photos/p-roosevelt.jpg';
import p_bell from './photos/p-bell.jpg';
export type Portrait = { img: string; note: string; credit: string; file: string };
export const portraits: Record<string, Portrait> = {
 "Mary Leakey": { img: p_leakey, note: "ماري ليكي (يسار) مع زوجها لويس ليكي", credit: "Smithsonian Institution، بلا قيود نشر", file: "(left to right) Mary Douglas Nicol Leakey (1913-1996) and her husband Louis Seymour Bazett Leakey (1903-1972) (2).jpg" },
 "Bartolomeu Dias": { img: p_dias, note: "تمثال بارتولوميو دياس في المبنى المسمى جنوب أفريقيا هاوس", credit: "RedCoat، CC BY-SA 3.0", file: "Bartolomeu Dias, South Africa House (cut).JPG" },
 "David Livingstone": { img: p_livingstone, note: "صورة فوتوغرافية", credit: "Thomas Annan / Adam Cuerden، ملك عام", file: "David Livingstone by Thomas Annan.jpg" },
 "Denys Finch Hatton": { img: p_finchhatton, note: "صورة قديمة", credit: "مصور مجهول، ملك عام", file: "Denys-finch-hatton-1887-1931.jpg" },
 "Jane Goodall": { img: p_goodall, note: "صورة حديثة", credit: "U.S. Department of State، ملك عام", file: "Deputy Secretary Higginbottom Poses for a Photo With Dr. Jane Goodall and the State Department's Global Health Diplomacy Director Jordan in Washington (22365513310) (2) (cropped 2).jpg" },
 "Dian Fossey": { img: p_fossey, note: "صورة عام 1968", credit: "Tribune Publishing، ملك عام", file: "Dian Fossey October 1968.jpg" },
 "Ernest Hemingway": { img: p_hemingway, note: "صورة فوتوغرافية", credit: "Lloyd Arnold، ملك عام", file: "ErnestHemingway.jpg" },
 "Frederick Selous": { img: p_selous, note: "صورة فوتوغرافية", credit: "George Grantham Bain، ملك عام", file: "Frederick Courteney Selous portrait.jpg" },
 "Ibn Battuta": { img: p_ibnbattuta, note: "رسم توضيحي قديم يصوّر ابن بطوطة في مصر، وليس صورة شخصية (لا توجد صورة حقيقية له)", credit: "Léon Benett، ملك عام", file: "Handmade oil painting reproduction of Ibn Battuta in Egypt, a painting by Hippolyte Leon Benett..jpg" },
 "Heinrich Barth": { img: p_barth, note: "صورة قديمة", credit: "Hermann Günter (؟)، ترميم: Jebulon، ملك عام", file: "Heinrich Barth H.G\u00fcnter BNF Gallica.jpg" },
 "John Hanning Speke": { img: p_speke, note: "صورة فوتوغرافية", credit: "Southwell Brothers، ملك عام", file: "JH Speke.jpg" },
 "Mary Kingsley": { img: p_kingsley, note: "صورة فوتوغرافية", credit: "مصور مجهول، ملك عام", file: "Mary Kingsley01.jpg" },
 "Mungo Park": { img: p_park, note: "نقش تصويري", credit: "مجهول، تعديل: Materialscientist، ملك عام", file: "Mungo Park portrait bw.jpg" },
 "Henry Morton Stanley": { img: p_stanley, note: "صورة فوتوغرافية", credit: "J. Russell & Sons، ملك عام", file: "No-nb bldsa 1c051 Henry Morton Stanley.jpg" },
 "Ren\u00e9 Cailli\u00e9": { img: p_caillie, note: "لوحة", credit: "Amélie Legrand de Saint-Aubin، ملك عام", file: "Ren\u00e9 Cailli\u00e9.jpg" },
 "Richard Francis Burton": { img: p_burton, note: "صورة فوتوغرافية", credit: "Rischgitz/Stringer، ملك عام", file: "Richard Francis Burton by Rischgitz, 1864.jpg" },
 "Samuel Baker": { img: p_baker, note: "صورة فوتوغرافية", credit: "LeonisRugitur، ملك عام", file: "Sir-Baker.jpg" },
 "Theodore Roosevelt": { img: p_roosevelt, note: "صورة رسمية", credit: "Adam Cuerden، ملك عام", file: "Theodore Roosevelt by the Pach Bros (4x5 cropped) (3).jpg" },
 "W. D. M. Bell": { img: p_bell, note: "صورة من شهادة طيار عام 1915", credit: "Royal Aero Club، ملك عام", file: "W. D. M. Bell, 1915 pilot's certificate photograph.jpg" },
};
