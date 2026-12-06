import React from 'react';
import pinard from './assets/pinard.jpg';

const VERSE =
  'الْمَالُ وَالْبَنُونَ زِينَةُ الْحَيَاةِ الدُّنْيَا وَالْبَاقِيَاتُ الصَّالِحَاتُ خَيْرٌ عِنْدَ رَبِّكَ ثَوَابًا وَخَيْرٌ أَمَلًا';

const items = [
  { t: 'متابعة الحمل', s: 'أعلى مستوى من متابعة الحمل وتطورات نمو الطفل، وأحدث الأجهزة.' },
  { t: 'مستشفيات مجهزة للولادة', s: 'بأحدث الأجهزة والمعدات، والعناية بعد الولادة في عدد من المستشفيات الخاصة.' },
  { t: 'أسئلة تهمك أثناء الحمل وبعده', s: 'كل ما يخص الحامل قبل وأثناء وبعد فترة الحمل.' },
  { t: 'متابعة التبويض', s: 'ونصائح خاصة بها.' },
];

export function App() {
  return (
    <div className="page">
      <header className="bar">
        <div className="wrap bar-in">
          <p className="bar-name">د. عنايات أحمد خضر</p>
          <a className="bar-tel" href="tel:+201003534646" dir="ltr">0100 353 4646</a>
        </div>
      </header>

      <section className="verse wrap">
        <div className="v-block">
          <span className="v-open" aria-hidden="true">﴿</span>
          <p className="v-text">{VERSE}</p>
          <span className="v-close" aria-hidden="true">﴾</span>
        </div>
        <p className="v-ref">سورة الكهف — الآية ٤٦</p>
      </section>

      <section className="intro wrap">
        <div className="intro-copy">
          <h1 className="who">د. عنايات أحمد خضر</h1>
          <p className="spec">استشاري النساء والتوليد</p>
          <p className="welcome">نرحب بكم وأستفساراتكم على مدار الساعة.</p>
          <p className="ins">الفوترة المباشرة للتأمين</p>
        </div>
        <figure className="obj">
          <img src={pinard} alt="ثلاث سماعات توليد خشبية (بينار) على خلفية بيضاء." />
          <figcaption>سماعات بينار خشبية لسماع نبض الجنين — صورة من ويكيميديا كومنز، رخصة CC0، وليست من العيادة.</figcaption>
        </figure>
      </section>

      <section className="where wrap">
        <div className="where-col">
          <h2>العنوان</h2>
          <p className="addr">٣٩ ش جامعة الدول العربية — المهندسين، أمام مطعم أسماك قدورة.</p>
        </div>
        <div className="where-col">
          <h2>التليفون</h2>
          <ul className="tels">
            <li><a href="tel:+20233381569" dir="ltr">3338 1569</a></li>
            <li><a href="tel:+20237620680" dir="ltr">3762 0680</a></li>
            <li><a href="tel:+201003534646" dir="ltr">0100 353 4646</a></li>
          </ul>
        </div>
      </section>

      <section className="what wrap">
        <div className="sec-head">
          <h2>في العيادة</h2>
          <p className="sec-note">كما ورد في موقع العيادة</p>
        </div>
        <ul className="items">
          {items.map((i) => (
            <li key={i.t}>
              <p className="i-t">{i.t}</p>
              <p className="i-s">{i.s}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <p className="f-name">د. عنايات أحمد خضر — النساء والتوليد، المهندسين</p>
          <p className="f-note">صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي للعيادة. البيانات منقولة من موقع العيادة القديم.</p>
        </div>
      </footer>
    </div>
  );
}
