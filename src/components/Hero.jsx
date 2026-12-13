import { useLang } from '../i18n.js';

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Hero({ onReport }) {
  const { t } = useLang();
  const cards = [
    { k: 'community', icon: 'M12 3l2 4h-4l2-4zM6 21V11l6-3 6 3v10M9 21v-5h6v5M3 21h18' },
    { k: 'gov', icon: 'M3 10l9-6 9 6M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18' },
    { k: 'investor', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.5-4.5M8 11h6M11 8v6' },
  ];
  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">{t('hero.eyebrow')}</p>
          <h1>{t('hero.title')}</h1>
          <p className="lede">{t('hero.lede')}</p>
          <div className="hero-actions">
            <a href="#map" className="btn btn-gold">{t('hero.cta')}</a>
            <button className="btn btn-ghost-light" onClick={onReport}>{t('hero.cta2')}</button>
          </div>
          <p className="mock-note">◆ {t('hero.mock')}</p>
        </div>
        <div className="hero-cards">
          <h2 className="hero-cards-title">{t('aud.title')}</h2>
          {cards.map((c) => (
            <div className="aud-card" key={c.k}>
              <span className="aud-icon"><Icon d={c.icon} /></span>
              <div>
                <h3>{t(`aud.${c.k}.title`)}</h3>
                <p>{t(`aud.${c.k}.body`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
