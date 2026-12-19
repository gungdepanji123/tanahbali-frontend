import { motion } from 'motion/react';
import { useLang } from '../i18n.js';
import LangToggle from './LangToggle.jsx';
import Logo from './Logo.jsx';

const EASE = [0.16, 1, 0.3, 1];

// Order as asked: Investor, Government, Local community
const ROLES = [
  { role: 'investor', aud: 'investor', icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.5-4.5M8 11h6M11 8v6' },
  { role: 'government', aud: 'gov', icon: 'M3 10l9-6 9 6M5 10v9M19 10v9M9 10v9M15 10v9M3 21h18' },
  { role: 'community', aud: 'community', icon: 'M12 3l2 4h-4l2-4zM6 21V11l6-3 6 3v10M9 21v-5h6v5M3 21h18' },
];

const list = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function RoleSelect({ onSelect, onBack }) {
  const { t } = useLang();
  return (
    <motion.section
      className="role-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6 } }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: EASE } }}
    >
      <div className="role-screen-top container">
        <motion.button
          className="role-back"
          onClick={onBack}
          whileHover={{ x: -3 }}
          aria-label={t('role.back')}
        >
          <Logo size={30} />
          <span>Tanah Bali</span>
        </motion.button>
        <LangToggle className="on-light" />
      </div>

      <div className="role-screen-body container">
        <motion.h1
          className="role-question"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
        >
          {t('map.iam')}
        </motion.h1>
        <motion.p
          className="role-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        >
          {t('choose.subtitle')}
        </motion.p>

        <motion.ul className="role-cards" variants={list} initial="hidden" animate="show">
          {ROLES.map((r) => (
            <motion.li key={r.role} variants={item}>
              <motion.button
                className="role-card"
                onClick={() => onSelect(r.role)}
                initial="rest"
                whileHover="hover"
                whileFocus="hover"
                whileTap={{ scale: 0.98 }}
                variants={{
                  rest: { y: 0, boxShadow: '0 1px 2px rgba(31,26,23,0.06), 0 8px 24px rgba(31,26,23,0.06)' },
                  hover: { y: -8, boxShadow: '0 2px 4px rgba(31,26,23,0.08), 0 24px 48px rgba(31,26,23,0.16)' },
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <motion.span
                  className="role-card-glow"
                  aria-hidden="true"
                  variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="role-card-icon"
                  variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: -6, scale: 1.08 } }}
                  transition={{ type: 'spring', stiffness: 300, damping: 16 }}
                >
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={r.icon} />
                  </svg>
                </motion.span>
                <span className="role-card-title">{t(`role.${r.role}`)}</span>
                <span className="role-card-body">{t(`aud.${r.aud}.body`)}</span>
                <span className="role-card-cta">
                  {t('choose.continue')}
                  <motion.svg
                    viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                    variants={{ rest: { x: 0 }, hover: { x: 5 } }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </motion.svg>
                </span>
              </motion.button>
            </motion.li>
          ))}
        </motion.ul>

        <motion.p
          className="role-mock"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          ◆ {t('hero.mock')}
        </motion.p>
      </div>
      <div className="poleng role-screen-poleng" aria-hidden="true" />
    </motion.section>
  );
}
