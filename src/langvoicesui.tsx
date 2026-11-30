import React from 'react';
import { langVoices } from './langvoices';

const plain = (s: string) => s.replace(/\d\d:\d\d:\d\d[,.]\d{3}\s*(?:-->|-|–)\s*\d\d:\d\d:\d\d[,.]\d{3}/g, ' ').replace(/\s+/g, ' ').replace(/^ /, '').replace(/>From/g, 'From').trim();

export function LangVoices() {
    return <div className="lang-voices notranslate" translate="no">
        <h3 className="lv-h">أصوات اللغات <span className="lv-sub">Voices of African languages</span></h3>
        <p className="film-note">مقاطع قصيرة لمتحدثين حقيقيين بلغاتهم (نحو نصف دقيقة)، من ويكيميديا كومنز. الترجمة العربية ترجمة تحريرية لنا، مبنية على الترجمة الإنجليزية المنشورة من المصدر، وقد تحتوي أخطاء.</p>
        {langVoices.map(v => <div className="lv-card" key={v.id}>
            <h4>{v.ar} <span className="lv-sub">{v.en} · {v.country}</span></h4>
            <video controls preload="none" playsInline poster={'./langmedia/posters/' + v.id + '.jpg'} src={'./langmedia/clips/' + v.id + '.mp4'} className="lv-video">
                <track kind="subtitles" srcLang="ar" label="العربية" src={'./langmedia/subs/' + v.id + '.ar.vtt'} default />
            </video>
            <p className="lv-label">الترجمة العربية</p>
            <p className="lv-text">{v.arT}</p>
            {v.orig
                ? <><p className="lv-label">النص بلغته الأصلية (من المصدر)</p><p className="lv-text" dir="ltr">{plain(v.orig)}</p></>
                : <><p className="lv-label">النص الإنجليزي المنشور من المصدر</p><p className="lv-text" dir="ltr">{plain(v.eng)}</p><p className="film-warn">{v.absent}</p></>}
            <p className="lv-credit">المتحدث: {v.speaker} · {v.publisher} · {v.engCredit ? v.engCredit + ' · ' : ''}<a href={v.page} target="_blank" rel="noopener noreferrer">صفحة الملف</a> · الرخصة: <a href={v.licUrl} target="_blank" rel="noopener noreferrer">{v.lic}</a> · الترجمة العربية: {v.arLic}. اقتُطع المقطع وأُعيد ترميزه وتُرجم.</p>
        </div>)}
    </div>;
}
