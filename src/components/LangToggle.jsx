import { motion } from 'motion/react';
import { useLang } from '../i18n.js';

const LANGS = ['en', 'id'];

export default function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`lang-toggle ${className}`} role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>
          {lang === l && (
            <motion.span
              className="lang-pill"
              layoutId={`lang-pill-${className || 'default'}`}
              transition={{ type: 'spring', stiffness: 500, damping: 38 }}
            />
          )}
          <span className="lang-label">{l.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
