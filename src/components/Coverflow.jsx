import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLang } from '../i18n.js';

const SPRING = { type: 'spring', stiffness: 260, damping: 32, mass: 0.9 };
const MAX_VISIBLE = 3; // cards shown on each side of the centre one

// 3D coverflow: the centre photo faces forward, neighbours swing away on the Y axis.
// Navigate by dragging/swiping, clicking a side photo, the arrows, the dots or ← / → keys.
export default function Coverflow({ photos, label }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const stageRef = useRef(null);
  const [cardW, setCardW] = useState(520);
  const dragged = useRef(false);

  // Card width follows the stage width so the layout works from phone to desktop
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setCardW(Math.min(560, Math.max(220, entry.contentRect.width * 0.5)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const count = photos.length;
  const go = useCallback((i) => setIndex(Math.max(0, Math.min(count - 1, i))), [count]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
  };

  const onDragEnd = (_, info) => {
    // ignore the click that follows a drag
    setTimeout(() => { dragged.current = false; }, 0);
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -cardW * 0.15) go(index + Math.max(1, Math.round(-swipe / (cardW * 0.6))));
    else if (swipe > cardW * 0.15) go(index - Math.max(1, Math.round(swipe / (cardW * 0.6))));
  };

  const cardH = cardW * (2 / 3);
  const current = photos[index];

  return (
    <div className="coverflow" role="region" aria-roledescription="carousel" aria-label={label}>
      <motion.div
        ref={stageRef}
        className="coverflow-stage"
        style={{ height: cardH + 40 }}
        tabIndex={0}
        onKeyDown={onKeyDown}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.12}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={onDragEnd}
      >
        {photos.map((p, i) => {
          const offset = i - index;
          const abs = Math.abs(offset);
          const hidden = abs > MAX_VISIBLE;
          const sign = Math.sign(offset);
          // Side cards tuck in closer the further out they are, like a stack of records
          const x = sign * (abs === 0 ? 0 : cardW * 0.55 + (abs - 1) * cardW * 0.28);
          return (
            <motion.button
              key={p.src}
              type="button"
              className={`coverflow-card ${offset === 0 ? 'is-active' : ''}`}
              style={{ width: cardW, height: cardH, zIndex: 100 - abs, marginLeft: -cardW / 2, marginTop: -cardH / 2 }}
              initial={false}
              animate={{
                x,
                rotateY: offset === 0 ? 0 : -sign * 48,
                z: abs === 0 ? 0 : -140 - abs * 60,
                scale: abs === 0 ? 1 : 0.86,
                opacity: hidden ? 0 : 1 - abs * 0.12,
                filter: `brightness(${abs === 0 ? 1 : 0.62 - abs * 0.06})`,
              }}
              transition={SPRING}
              onClick={() => !dragged.current && offset !== 0 && go(i)}
              tabIndex={-1}
              aria-hidden={offset !== 0}
              aria-label={offset === 0 ? undefined : `${t('photos.goto')} ${i + 1}`}
              disabled={hidden}
            >
              <img src={p.src} alt="" draggable="false" loading={abs <= 1 ? 'eager' : 'lazy'} decoding="async" />
              <span className="coverflow-reflection" aria-hidden="true" />
            </motion.button>
          );
        })}

        <button
          type="button"
          className="coverflow-arrow prev"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label={t('photos.prev')}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
        </button>
        <button
          type="button"
          className="coverflow-arrow next"
          onClick={() => go(index + 1)}
          disabled={index === count - 1}
          aria-label={t('photos.next')}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      </motion.div>

      <div className="coverflow-dots" role="tablist" aria-label={label}>
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`${t('photos.goto')} ${i + 1}`}
            className="coverflow-dot"
            onClick={() => go(i)}
          >
            {i === index && <motion.span layoutId="coverflow-dot" className="coverflow-dot-active" transition={SPRING} />}
          </button>
        ))}
      </div>

      <motion.p
        key={current.src}
        className="coverflow-credit"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-live="polite"
      >
        <span className="coverflow-count">{index + 1} / {count}</span>
        {t('photos.by')} {current.author || t('photos.unknown')} ·{' '}
        {current.licenseUrl ? (
          <a href={current.licenseUrl} target="_blank" rel="noreferrer">{current.license}</a>
        ) : current.license}{' '}
        ·{' '}
        <a href={current.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
      </motion.p>
    </div>
  );
}
