import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { LangContext, makeT } from './i18n.js';
import Landing from './components/Landing.jsx';
import RoleSelect from './components/RoleSelect.jsx';
import Header from './components/Header.jsx';
import MapSection from './components/MapSection.jsx';
import Glossary from './components/Glossary.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';
import Reveal from './components/Reveal.jsx';

// Flow: landing → "I am…" → map
export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('tb.lang') || 'en');
  const [stage, setStage] = useState('landing');
  const [role, setRole] = useState('investor');
  const [prefill, setPrefill] = useState(null);

  useEffect(() => {
    localStorage.setItem('tb.lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage]);

  const ctx = useMemo(() => ({ lang, setLang, t: makeT(lang) }), [lang]);

  const commentOn = (location) => {
    setPrefill({ location, nonce: Date.now() });
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const chooseRole = (r) => {
    setRole(r);
    setStage('app');
  };

  return (
    <LangContext.Provider value={ctx}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          {stage === 'landing' && <Landing key="landing" onEnter={() => setStage('role')} />}

          {stage === 'role' && (
            <RoleSelect key="role" onSelect={chooseRole} onBack={() => setStage('landing')} />
          )}

          {stage === 'app' && (
            <motion.div
              key="app"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.35 } }}
            >
              <Header onHome={() => setStage('landing')} />
              <main>
                <MapSection initialRole={role} onComment={commentOn} />
                <Reveal>
                  <Glossary />
                </Reveal>
                <Reveal>
                  <ContactForm prefill={prefill} />
                </Reveal>
              </main>
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LangContext.Provider>
  );
}
