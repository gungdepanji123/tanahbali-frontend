import { useLang } from '../i18n.js';
import Logo from './Logo.jsx';

export default function Footer() {
  const { t } = useLang();
  const reset = () => {
    ['tb.userZones', 'tb.overrides', 'tb.submissions'].forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  };
  return (
    <footer className="site-footer">
      <div className="poleng" aria-hidden="true" />
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo size={34} />
          <div>
            <strong>Tanah Bali</strong>
            <p>{t('footer.tagline')}</p>
          </div>
        </div>
        <p className="disclaimer">{t('footer.disclaimer')}</p>
        <button className="link-btn light" onClick={reset}>{t('footer.reset')}</button>
      </div>
    </footer>
  );
}
