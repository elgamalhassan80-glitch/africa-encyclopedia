// Minimal, self-contained anthem + flag block for the Egypt section.
// Drop into src/, copy the three assets into src/photos/, import in App.tsx, render <EgyptAnthem /> inside EgyptPage.
import React from 'react';
import anthemSrc from './photos/egypt-anthem.mp3';
import flagSrc from './photos/egypt-flag.svg';

export function EgyptAnthem() {
    return <div className="egc-anthem">
        <img className="egc-flag" src={flagSrc} alt="علم مصر" />
        <div className="egc-anthem-body">
            <p className="egc-anthem-title">النشيد الوطني المصري</p>
            <p className="egc-anthem-sub">«بلادي بلادي بلادي» — أداء موسيقي كامل بدون غناء</p>
            <audio className="egc-audio" controls preload="none" src={anthemSrc} />
            <p className="egc-credit">أداء: فرقة البحرية الأمريكية (U.S. Navy Band) · ملك عام · ملف من ويكيميديا كومنز. تسجيل موسيقي حقيقي بلا غناء، وليس التسجيل الرسمي المصري.</p>
        </div>
    </div>;
}
