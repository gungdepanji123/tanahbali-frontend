import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useLang } from '../i18n.js';
import {
  MOCK_ZONES, CATEGORIES, CATEGORY_COLORS, STATUS_ORDER, TIER_RADIUS, REGENCIES,
} from '../data/zones.js';
import { shapeContains, shapeCenter, areaHectares, formatCoord } from '../utils/geo.js';
import ZoneMap from './ZoneMap.jsx';
import Coverflow from './Coverflow.jsx';
import { TEMPLE_PHOTOS } from '../data/templePhotos.js';

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const ROLES = ['investor', 'government', 'community'];

export default function MapSection({ initialRole = 'investor', onComment }) {
  const { lang, t } = useLang();
  const [role, setRole] = useState(initialRole);
  const [mode, setMode] = useState('browse');
  const [userZones, setUserZones] = useState(() => load('tb.userZones', []));
  const [overrides, setOverrides] = useState(() => load('tb.overrides', {}));
  const [filters, setFilters] = useState(() => new Set(CATEGORIES));
  const [showBuffers, setShowBuffers] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [flyTarget, setFlyTarget] = useState(null);
  const [checkPoint, setCheckPoint] = useState(null);
  const [draft, setDraft] = useState([]);
  const [draftForm, setDraftForm] = useState(null);

  useEffect(() => localStorage.setItem('tb.userZones', JSON.stringify(userZones)), [userZones]);
  useEffect(() => localStorage.setItem('tb.overrides', JSON.stringify(overrides)), [overrides]);

  const allZones = useMemo(
    () => {
      const zones = [...MOCK_ZONES, ...userZones]
        .map((z) => (overrides[z.id] ? { ...z, ...overrides[z.id] } : z))
        .filter((z) => z.status !== 'rejected');
      const templeBuffers = zones
        .filter((z) => z.category === 'temple' && !z.isBuffer)
        .filter((temple) => !zones.some((z) => z.isBuffer && z.parentId === temple.id))
        .map((temple) => {
          const tier = TIER_RADIUS[temple.tier] ? temple.tier : 'dang';
          return {
            id: `${temple.id}-radius`,
            parentId: temple.id,
            category: 'temple',
            status: 'restricted',
            tier,
            isBuffer: true,
            name: {
              en: `Sacred radius — ${temple.name.en}`,
              id: `Radius kesucian — ${temple.name.id}`,
            },
            description: {
              en: `Illustrative ${TIER_RADIUS[tier] / 1000} km sacred radius around ${temple.name.en}.`,
              id: `Radius kesucian ilustratif ${TIER_RADIUS[tier] / 1000} km di sekitar ${temple.name.id}.`,
            },
            regency: temple.regency,
            source: 'Illustrative sacred radius',
            shape: {
              type: 'circle',
              center: shapeCenter(temple.shape),
              radius: TIER_RADIUS[tier],
            },
            updated: temple.updated,
          };
        });
      return [...zones, ...templeBuffers];
    },
    [userZones, overrides]
  );

  const visibleZones = useMemo(
    () => allZones.filter((z) => filters.has(z.category) && (showBuffers || !z.isBuffer)),
    [allZones, filters, showBuffers]
  );

  const listZones = useMemo(() => {
    const q = search.trim().toLowerCase();
    return visibleZones
      .filter((z) => !z.isBuffer)
      .filter((z) => !q || `${z.name.en} ${z.name.id} ${z.regency}`.toLowerCase().includes(q))
      .sort(
        (a, b) =>
          CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) ||
          a.name[lang].localeCompare(b.name[lang])
      );
  }, [visibleZones, search, lang]);

  const stats = useMemo(() => {
    const s = { forbidden: 0, restricted: 0, available: 0, pending: 0 };
    allZones.forEach((z) => (s[z.status] = (s[z.status] || 0) + 1));
    return s;
  }, [allZones]);

  const checkResults = useMemo(() => {
    if (!checkPoint) return null;
    return allZones
      .filter((z) => shapeContains(z.shape, checkPoint))
      .sort((a, b) => STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status));
  }, [checkPoint, allZones]);

  const selected = allZones.find((z) => z.id === selectedId);
  const selectedPhotos = selected ? TEMPLE_PHOTOS[selected.id] : null;

  const changeRole = (r) => {
    setRole(r);
    setMode('browse');
    setDraft([]);
    setDraftForm(null);
  };

  const changeMode = (m) => {
    setMode(m);
    setDraft([]);
    setDraftForm(null);
    if (m !== 'check') setCheckPoint(null);
  };

  const selectZone = (id, fly = false) => {
    setSelectedId(id);
    const z = allZones.find((x) => x.id === id);
    if (fly && z) setFlyTarget({ shape: z.shape, n: Date.now() });
  };

  const handleMapClick = (p) => {
    if (mode === 'check') setCheckPoint(p);
    if (mode === 'draw' && !draftForm) setDraft((d) => [...d, p]);
  };

  const toggleFilter = (c) =>
    setFilters((prev) => {
      const next = new Set(prev);
      next.has(c) ? next.delete(c) : next.add(c);
      return next;
    });

  const finishDraft = () =>
    setDraftForm(
      role === 'government'
        ? { name: '', category: 'development', status: 'available', regency: '', description: '' }
        : { name: '', category: 'community', status: 'pending', regency: '', description: '', reporter: '' }
    );

  const saveDraft = (e) => {
    e.preventDefault();
    const f = draftForm;
    const zone = {
      id: `user-${Date.now()}`,
      category: f.category,
      status: f.status,
      name: { en: f.name, id: f.name },
      description: { en: f.description, id: f.description },
      regency: f.regency || '—',
      source: role === 'government' ? 'Government' : f.reporter ? `${f.reporter}` : 'Community report',
      shape: { type: 'polygon', coords: draft },
      updated: new Date().toISOString().slice(0, 10),
      userAdded: true,
    };
    setUserZones((u) => [...u, zone]);
    setDraft([]);
    setDraftForm(null);
    setMode('browse');
    setSelectedId(zone.id);
  };

  const removeZone = (id) => {
    setUserZones((u) => u.filter((z) => z.id !== id));
    setSelectedId(null);
  };

  const setOverride = (id, status) => {
    setOverrides((o) => ({ ...o, [id]: { status } }));
    if (status === 'rejected') setSelectedId(null);
  };

  return (
    <section className="map-section" id="map">
      <div className="container">
        <div className="section-head">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2>{t('map.title')}</h2>
            <p>{t('map.subtitle')}</p>
          </motion.div>
          <div className="stats">
            {['forbidden', 'restricted', 'available', 'pending'].map((s, i) => (
              <motion.div
                key={s}
                className={`stat stat-${s}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25 + i * 0.07, ease: [0.16, 1, 0.3, 1] } }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
              >
                <strong><CountUp value={stats[s] || 0} /></strong>
                <span>{t(`stat.${s}`)}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="map-layout">
          <aside className="sidebar">
            {/* Role switcher */}
            <div className="panel">
              <label className="panel-label">{t('map.iam')}</label>
              <div className="role-tabs">
                {ROLES.map((r) => (
                  <button key={r} className={role === r ? 'active' : ''} onClick={() => changeRole(r)}>
                    {role === r && (
                      <motion.span
                        className="role-tab-pill"
                        layoutId="role-tab-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      />
                    )}
                    <span className="role-tab-label">{t(`role.${r}`)}</span>
                  </button>
                ))}
              </div>
              <p className="role-intro">{t(`role.${role}.intro`)}</p>
              <div className="tools">
                <button className={`tool ${mode === 'browse' ? 'active' : ''}`} onClick={() => changeMode('browse')}>
                  {t('tool.browse')}
                </button>
                <button className={`tool ${mode === 'check' ? 'active' : ''}`} onClick={() => changeMode('check')}>
                  {t('tool.check')}
                </button>
                {role !== 'investor' && (
                  <button className={`tool ${mode === 'draw' ? 'active' : ''}`} onClick={() => changeMode('draw')}>
                    {t(role === 'government' ? 'tool.draw.gov' : 'tool.draw.community')}
                  </button>
                )}
              </div>
            </div>

            {/* Drawing */}
            {mode === 'draw' && !draftForm && (
              <div className="panel panel-accent">
                <p className="hint">{t('hint.draw')}</p>
                <div className="draw-row">
                  <span className="draw-count">{draft.length} {t('draw.points')}</span>
                  <button className="btn-sm" disabled={!draft.length} onClick={() => setDraft((d) => d.slice(0, -1))}>
                    {t('draw.undo')}
                  </button>
                  <button className="btn-sm" onClick={() => changeMode('browse')}>{t('draw.cancel')}</button>
                  <button className="btn-sm btn-sm-primary" disabled={draft.length < 3} onClick={finishDraft}>
                    {t('draw.finish')}
                  </button>
                </div>
              </div>
            )}

            {draftForm && (
              <form className="panel panel-accent zone-form" onSubmit={saveDraft}>
                <h3>{t('form.zone.title')}</h3>
                <label>
                  {t('form.zone.name')} *
                  <input required value={draftForm.name} onChange={(e) => setDraftForm({ ...draftForm, name: e.target.value })} />
                </label>
                {role === 'government' && (
                  <div className="form-row">
                    <label>
                      {t('form.zone.category')}
                      <select
                        value={draftForm.category}
                        onChange={(e) => {
                          const category = e.target.value;
                          setDraftForm({ ...draftForm, category, status: category === 'development' ? 'available' : 'forbidden' });
                        }}
                      >
                        {CATEGORIES.filter((c) => c !== 'community').map((c) => (
                          <option key={c} value={c}>{t(`cat.${c}`)}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {t('form.zone.status')}
                      <select value={draftForm.status} onChange={(e) => setDraftForm({ ...draftForm, status: e.target.value })}>
                        {['available', 'forbidden', 'restricted'].map((s) => (
                          <option key={s} value={s}>{t(`status.${s}`)}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                )}
                <label>
                  {t('contact.regency')}
                  <select value={draftForm.regency} onChange={(e) => setDraftForm({ ...draftForm, regency: e.target.value })}>
                    <option value="">{t('contact.regency.choose')}</option>
                    {REGENCIES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </label>
                <label>
                  {t('form.zone.desc')}
                  <textarea rows={3} value={draftForm.description} onChange={(e) => setDraftForm({ ...draftForm, description: e.target.value })} />
                </label>
                {role === 'community' && (
                  <label>
                    {t('form.zone.reporter')}
                    <input value={draftForm.reporter} onChange={(e) => setDraftForm({ ...draftForm, reporter: e.target.value })} />
                  </label>
                )}
                <div className="draw-row">
                  <button type="button" className="btn-sm" onClick={() => setDraftForm(null)}>{t('draw.back')}</button>
                  <button type="submit" className="btn-sm btn-sm-primary">
                    {t(role === 'government' ? 'form.zone.save' : 'form.zone.submit')}
                  </button>
                </div>
              </form>
            )}

            {/* Site check result */}
            {mode === 'check' && (
              <div className="panel panel-accent">
                {!checkPoint ? (
                  <p className="hint">{t('hint.check')}</p>
                ) : (
                  <CheckResult point={checkPoint} results={checkResults} onClear={() => setCheckPoint(null)} onSelect={(id) => selectZone(id, true)} />
                )}
              </div>
            )}

            {/* Detail or list */}
            {selected ? (
              <ZoneDetail
                z={selected}
                role={role}
                onBack={() => setSelectedId(null)}
                onComment={() => onComment(`${selected.name[lang]} (${formatCoord(shapeCenter(selected.shape))})`)}
                onRemove={() => removeZone(selected.id)}
                onOverride={(s) => setOverride(selected.id, s)}
                photoCount={selectedPhotos?.length || 0}
              />
            ) : (
              <>
                <div className="panel">
                  <label className="panel-label">{t('filter.title')}</label>
                  <ul className="legend">
                    {CATEGORIES.map((c) => (
                      <li key={c}>
                        <label className={filters.has(c) ? '' : 'off'}>
                          <input type="checkbox" checked={filters.has(c)} onChange={() => toggleFilter(c)} />
                          <span className="swatch" style={{ background: CATEGORY_COLORS[c] }} />
                          {t(`cat.${c}`)}
                          <em>{allZones.filter((z) => z.category === c && !z.isBuffer).length}</em>
                        </label>
                      </li>
                    ))}
                    <li>
                      <label className={showBuffers ? '' : 'off'}>
                        <input type="checkbox" checked={showBuffers} onChange={() => setShowBuffers((v) => !v)} />
                        <span className="swatch swatch-dashed" />
                        {t('filter.buffers')}
                      </label>
                    </li>
                  </ul>
                </div>
                <div className="panel panel-list">
                  <input
                    className="search"
                    type="search"
                    placeholder={t('list.search')}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <p className="list-count">{listZones.length} {t('list.count')}</p>
                  <ul className="zone-list">
                    {listZones.map((z) => (
                      <li key={z.id}>
                        <button onClick={() => selectZone(z.id, true)}>
                          <span className="swatch" style={{ background: CATEGORY_COLORS[z.category] }} />
                          <span className="zl-text">
                            <strong>{z.name[lang]}</strong>
                            <small>{z.regency} · {t(`status.${z.status}`)}</small>
                          </span>
                        </button>
                      </li>
                    ))}
                    {!listZones.length && <li className="empty">{t('list.empty')}</li>}
                  </ul>
                </div>
              </>
            )}
          </aside>

          <div className={`map-wrap mode-${mode}`}>
            {mode !== 'browse' && (
              <div className="map-hint">{t(mode === 'check' ? 'hint.check' : 'hint.draw')}</div>
            )}
            <ZoneMap
              zones={visibleZones}
              selectedId={selectedId}
              onSelect={(id) => selectZone(id.replace(/-radius$/, ''))}
              mode={mode}
              onMapClick={handleMapClick}
              checkPoint={mode === 'check' ? checkPoint : null}
              draft={draft}
              flyTarget={flyTarget}
              lang={lang}
              t={t}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selectedPhotos && (
            <motion.div
              key={selected.id}
              id="temple-photos"
              className="temple-photos"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20, transition: { duration: 0.25 } }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="temple-photos-head">
                <span className="panel-label">{t('photos.label')}</span>
                <h3>{selected.name[lang]}</h3>
              </div>
              <Coverflow photos={selectedPhotos} label={`${t('photos.label')}: ${selected.name[lang]}`} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function CheckResult({ point, results, onClear, onSelect }) {
  const { lang, t } = useLang();
  const verdict = results.length ? results[0].status : 'none';
  return (
    <div className={`check-result verdict-${verdict}`}>
      <div className="check-head">
        <span className="panel-label">{t('check.title')}</span>
        <button className="link-btn" onClick={onClear}>{t('check.clear')}</button>
      </div>
      <h3>{t(`check.${verdict}`)}</h3>
      <code>{formatCoord(point)}</code>
      {results.length ? (
        <>
          <p>{t('check.inside')}</p>
          <ul>
            {results.map((z) => (
              <li key={z.id}>
                <button className="link-btn" onClick={() => onSelect(z.parentId || z.id)}>
                  {z.name[lang]}
                </button>
                <span className={`badge badge-${z.status}`}>{t(`status.${z.status}`)}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p>{t('check.none.body')}</p>
      )}
    </div>
  );
}

function ZoneDetail({ z, role, onBack, onComment, onRemove, onOverride, photoCount }) {
  const { lang, t } = useLang();
  const ha = areaHectares(z.shape);
  return (
    <div className="panel zone-detail" style={{ '--zc': CATEGORY_COLORS[z.category] }}>
      <button className="link-btn" onClick={onBack}>{t('detail.back')}</button>
      <span className="detail-cat">{t(`cat.${z.category}`)}</span>
      <h3>{z.name[lang]}</h3>
      <div className="badges">
        <span className={`badge badge-${z.status}`}>{t(`status.${z.status}`)}</span>
        {z.tier && <span className="badge badge-tier">{t(`tier.${z.tier}`)}</span>}
        {z.userAdded && <span className="badge badge-user">{t('detail.yours')}</span>}
      </div>
      <p className="detail-desc">{z.description[lang] || '—'}</p>
      {photoCount > 0 && (
        <motion.button
          className="photos-link"
          onClick={() => document.getElementById('temple-photos')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          whileHover="hover"
          initial="rest"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="10" r="1.6" /><path d="M21 16l-5-5-8 8" />
          </svg>
          {t('photos.view')} ({photoCount})
          <motion.svg
            viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
            variants={{ rest: { y: 0 }, hover: { y: 3 } }}
          >
            <path d="M12 5v14M6 13l6 6 6-6" />
          </motion.svg>
        </motion.button>
      )}
      <dl>
        <dt>{t('detail.regency')}</dt><dd>{z.regency}</dd>
        <dt>{z.category === 'community' ? t('detail.reporter') : t('detail.source')}</dt><dd>{z.source}</dd>
        <dt>{t('detail.area')}</dt><dd>{ha < 1 ? ha.toFixed(2) : Math.round(ha).toLocaleString()} ha</dd>
        {z.tier && (<><dt>{t('detail.buffer')}</dt><dd>{TIER_RADIUS[z.tier] / 1000} km</dd></>)}
        <dt>{t('detail.coords')}</dt><dd><code>{formatCoord(shapeCenter(z.shape))}</code></dd>
        <dt>{t('detail.updated')}</dt><dd>{z.updated}</dd>
      </dl>
      <div className="detail-actions">
        {role === 'government' && z.status === 'pending' && (
          <>
            <button className="btn-sm btn-sm-primary" onClick={() => onOverride('forbidden')}>{t('detail.approve')}</button>
            <button className="btn-sm" onClick={() => onOverride('rejected')}>{t('detail.reject')}</button>
          </>
        )}
        <button className="btn-sm" onClick={onComment}>{t('detail.comment')}</button>
        {z.userAdded && <button className="btn-sm btn-sm-danger" onClick={onRemove}>{t('detail.delete')}</button>}
      </div>
    </div>
  );
}

// Animates a number up from 0 the first time, then between values as they change.
function CountUp({ value }) {
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: 1.2, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [mv, value]);
  return <motion.span>{rounded}</motion.span>;
}
