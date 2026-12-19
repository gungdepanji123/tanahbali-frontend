import { motion } from 'motion/react';
import { useLang } from '../i18n.js';
import Logo from './Logo.jsx';
import LangToggle from './LangToggle.jsx';

const EASE = [0.16, 1, 0.3, 1];

export default function Header({ onHome }) {
  const { t } = useLang();
  const links = [
    ['#map', t('nav.map')],
    ['#glossary', t('nav.glossary')],
    ['#contact', t('nav.contact')],
  ];
  return (
    <motion.header
      className="site-header"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="container header-inner">
        <button className="brand" onClick={onHome} aria-label="Tanah Bali — home">
          <Logo />
          <span className="brand-text">
            <strong>Tanah Bali</strong>
            <small>Peta Tanah Suci</small>
          </span>
        </button>
        <nav className="nav">
          {links.map(([href, label]) => (
            <motion.a key={href} href={href} whileHover="hover" initial="rest" className="nav-link">
              {label}
              <motion.span
                className="nav-underline"
                aria-hidden="true"
                variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </motion.a>
          ))}
        </nav>
        <LangToggle className="header" />
      </div>
      <div className="poleng" aria-hidden="true" />
    </motion.header>
  );
}
