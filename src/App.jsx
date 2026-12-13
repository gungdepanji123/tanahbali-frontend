import { useEffect, useMemo, useState } from 'react';
import { LangContext, makeT } from './i18n.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import MapSection from './components/MapSection.jsx';
import Glossary from './components/Glossary.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('tb.lang') || 'en');
  const [prefill, setPrefill] = useState(null);

  useEffect(() => {
    localStorage.setItem('tb.lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const ctx = useMemo(() => ({ lang, setLang, t: makeT(lang) }), [lang]);

  const commentOn = (location) => {
    setPrefill({ location, nonce: Date.now() });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <LangContext.Provider value={ctx}>
      <Header />
      <main>
        <Hero onReport={() => commentOn('')} />
        <MapSection onComment={commentOn} />
        <Glossary />
        <ContactForm prefill={prefill} />
      </main>
      <Footer />
    </LangContext.Provider>
  );
}
