import { useLang } from '../i18n.js';
import Logo from './Logo.jsx';

export default function Header() {
  const { lang, setLang, t } = useLang();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <Logo />
          <span className="brand-text">
            <strong>Tanah Bali</strong>
            <small>Peta Tanah Suci</small>
          </span>
        </a>
        <nav className="nav">
          <a href="#map">{t('nav.map')}</a>
          <a href="#glossary">{t('nav.glossary')}</a>
          <a href="#contact">{t('nav.contact')}</a>
        </nav>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
          <button className={lang === 'id' ? 'active' : ''} onClick={() => setLang('id')}>ID</button>
        </div>
      </div>
      <div className="poleng" aria-hidden="true" />
    </header>
  );
}
