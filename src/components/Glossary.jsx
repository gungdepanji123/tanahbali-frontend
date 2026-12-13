import { useMemo, useState } from 'react';
import { useLang } from '../i18n.js';
import { GLOSSARY } from '../data/glossary.js';

const GROUPS = ['all', 'place', 'community', 'philosophy', 'regulation'];

export default function Glossary() {
  const { lang, t } = useLang();
  const [group, setGroup] = useState('all');
  const [q, setQ] = useState('');

  const items = useMemo(() => {
    const query = q.trim().toLowerCase();
    return GLOSSARY.filter((g) => group === 'all' || g.group === group)
      .filter((g) => !query || `${g.term} ${g[lang]}`.toLowerCase().includes(query))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [group, q, lang]);

  return (
    <section className="glossary-section" id="glossary">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>{t('gloss.title')}</h2>
            <p>{t('gloss.subtitle')}</p>
          </div>
          <input
            className="search gloss-search"
            type="search"
            placeholder={t('gloss.search')}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="chips">
          {GROUPS.map((g) => (
            <button key={g} className={`chip ${group === g ? 'active' : ''}`} onClick={() => setGroup(g)}>
              {t(`gloss.${g}`)}
            </button>
          ))}
        </div>
        <dl className="gloss-grid">
          {items.map((g) => (
            <div className={`gloss-card group-${g.group}`} key={g.term}>
              <dt>
                {g.term}
                <span>{t(`gloss.${g.group}`)}</span>
              </dt>
              <dd>{g[lang]}</dd>
            </div>
          ))}
        </dl>
        {!items.length && <p className="empty">{t('gloss.empty')}</p>}
      </div>
    </section>
  );
}
