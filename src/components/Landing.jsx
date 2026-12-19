import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useLang } from '../i18n.js';
import LangToggle from './LangToggle.jsx';

const EASE = [0.16, 1, 0.3, 1];
const TITLE = 'Tanah Bali';

export default function Landing({ onEnter }) {
  const { t } = useLang();

  // Gentle pointer parallax on the background photo
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const bgX = useTransform(sx, [-1, 1], [18, -18]);
  const bgY = useTransform(sy, [-1, 1], [12, -12]);

  useEffect(() => {
    const onMove = (e) => {
      px.set((e.clientX / window.innerWidth) * 2 - 1);
      py.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, [px, py]);

  return (
    <motion.section
      className="landing"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: EASE } }}
    >
      <motion.div
        className="landing-bg"
        style={{ x: bgX, y: bgY }}
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1.06, opacity: 1 }}
        exit={{ scale: 1.14, transition: { duration: 0.8, ease: EASE } }}
        transition={{ scale: { duration: 2.8, ease: EASE }, opacity: { duration: 1.2 } }}
      />
      <div className="landing-shade" aria-hidden="true" />

      <motion.div
        className="landing-top"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
      >
        <LangToggle />
      </motion.div>

      <div className="landing-center">
        <h1 className="landing-title" aria-label={TITLE}>
          {TITLE.split(' ').map((word, w, words) => {
            const offset = words.slice(0, w).join('').length + w;
            return (
              <span className="landing-word" key={w} aria-hidden="true">
                {word.split('').map((ch, i) => (
                  <span className="landing-char-mask" key={i}>
                    <motion.span
                      className="landing-char"
                      initial={{ y: '110%' }}
                      animate={{ y: '0%' }}
                      transition={{ delay: 0.35 + (offset + i) * 0.055, duration: 1.1, ease: EASE }}
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
              </span>
            );
          })}
        </h1>

        <motion.div
          className="landing-rule poleng"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.0, duration: 1.0, ease: EASE }}
        />

        <motion.button
          className="landing-btn"
          onClick={onEnter}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
          whileHover="hover"
          whileTap={{ scale: 0.97 }}
          autoFocus
        >
          <motion.span
            className="landing-btn-fill"
            aria-hidden="true"
            variants={{ hover: { scaleX: 1 } }}
            initial={{ scaleX: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          />
          <span className="landing-btn-label">{t('landing.enter')}</span>
          <motion.svg
            className="landing-btn-arrow"
            viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
            variants={{ hover: { x: 4 } }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </motion.svg>
        </motion.button>
      </div>

      <motion.p
        className="landing-credit"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        Pura Ulun Danu Bratan ·{' '}
        <a href="https://commons.wikimedia.org/wiki/File:Ulun_Danu_Bratan_-_49854600902.jpg" target="_blank" rel="noreferrer">
          Jorge Franganillo
        </a>
        ,{' '}
        <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noreferrer">CC BY 2.0</a>
      </motion.p>
    </motion.section>
  );
}
