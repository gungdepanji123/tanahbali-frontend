import { useEffect, useState } from 'react';
import { useLang } from '../i18n.js';
import { REGENCIES } from '../data/zones.js';

const ROLES = ['resident', 'adat', 'investor', 'government', 'other'];
const TOPICS = ['report', 'correction', 'question', 'general'];

const empty = (lang) => ({
  name: '', email: '', phone: '', role: 'resident', regency: '', topic: 'report',
  location: '', message: '', replyLang: lang, consent: false,
});

export default function ContactForm({ prefill }) {
  const { lang, t } = useLang();
  const [form, setForm] = useState(() => empty(lang));
  const [error, setError] = useState('');
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (!prefill) return;
    setSent(null);
    setForm((f) => ({
      ...f,
      location: prefill.location || f.location,
      topic: prefill.location ? 'question' : 'report',
    }));
  }, [prefill]);

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim() || !form.consent) {
      setError(t('contact.required'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError(t('contact.emailInvalid'));
      return;
    }
    setError('');
    const ref = `TB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    // Prototype: stored locally. Replace with a POST to your backend / form service.
    const all = JSON.parse(localStorage.getItem('tb.submissions') || '[]');
    all.push({ ...form, ref, createdAt: new Date().toISOString() });
    localStorage.setItem('tb.submissions', JSON.stringify(all));
    setSent(ref);
    setForm(empty(lang));
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2>{t('contact.title')}</h2>
          <p>{t('contact.subtitle')}</p>
          <div className="next-steps">
            <h3>{t('contact.side.title')}</h3>
            <ol>
              <li>{t('contact.side.1')}</li>
              <li>{t('contact.side.2')}</li>
              <li>{t('contact.side.3')}</li>
            </ol>
          </div>
        </div>

        {sent ? (
          <div className="form-card thanks">
            <div className="thanks-mark" aria-hidden="true">✓</div>
            <h3>{t('contact.thanks')}</h3>
            <p>{t('contact.ref')}: <code>{sent}</code></p>
            <button className="btn btn-dark" onClick={() => setSent(null)}>{t('contact.another')}</button>
          </div>
        ) : (
          <form className="form-card" onSubmit={submit} noValidate>
            <div className="form-row">
              <label>
                {t('contact.name')} *
                <input value={form.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label>
                {t('contact.email')} *
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
            </div>
            <div className="form-row">
              <label>
                {t('contact.phone')}
                <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </label>
              <label>
                {t('contact.role')}
                <select value={form.role} onChange={set('role')}>
                  {ROLES.map((r) => <option key={r} value={r}>{t(`contact.role.${r}`)}</option>)}
                </select>
              </label>
            </div>
            <div className="form-row">
              <label>
                {t('contact.topic')}
                <select value={form.topic} onChange={set('topic')}>
                  {TOPICS.map((tp) => <option key={tp} value={tp}>{t(`contact.topic.${tp}`)}</option>)}
                </select>
              </label>
              <label>
                {t('contact.regency')}
                <select value={form.regency} onChange={set('regency')}>
                  <option value="">{t('contact.regency.choose')}</option>
                  {REGENCIES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </label>
            </div>
            <label>
              {t('contact.location')}
              <input value={form.location} onChange={set('location')} placeholder={t('contact.location.ph')} />
            </label>
            <label>
              {t('contact.message')} *
              <textarea rows={5} value={form.message} onChange={set('message')} />
            </label>
            <fieldset className="radio-row">
              <legend>{t('contact.language')}</legend>
              <label><input type="radio" name="replyLang" value="en" checked={form.replyLang === 'en'} onChange={set('replyLang')} /> English</label>
              <label><input type="radio" name="replyLang" value="id" checked={form.replyLang === 'id'} onChange={set('replyLang')} /> Bahasa Indonesia</label>
            </fieldset>
            <label className="check-row">
              <input type="checkbox" checked={form.consent} onChange={set('consent')} />
              <span>{t('contact.consent')} *</span>
            </label>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn btn-dark">{t('contact.submit')}</button>
          </form>
        )}
      </div>
    </section>
  );
}
