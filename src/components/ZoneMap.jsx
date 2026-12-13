import { useEffect, useMemo } from 'react';
import L from 'leaflet';
import {
  MapContainer, TileLayer, LayersControl, Circle, Polygon, Polyline,
  CircleMarker, Marker, Popup, Tooltip, useMap, useMapEvents,
} from 'react-leaflet';
import { CATEGORY_COLORS } from '../data/zones.js';
import { shapeCenter } from '../utils/geo.js';

const BALI_FIT = [[-8.85, 114.43], [-8.06, 115.72]];
const BALI_BOUNDS = [[-9.6, 113.6], [-7.3, 116.6]];

const DRAW_ORDER = { buffer: 0, development: 1, conservation: 2, agriculture: 3, temple: 4, community: 5 };

function styleFor(z, selected) {
  const color = CATEGORY_COLORS[z.category];
  const base = { color, fillColor: color, weight: selected ? 4 : 2, fillOpacity: 0.34, opacity: 0.95 };
  if (z.isBuffer) return { ...base, weight: selected ? 3 : 1.4, dashArray: '6 7', fillOpacity: selected ? 0.12 : 0.06 };
  if (z.status === 'restricted') return { ...base, dashArray: '5 5', fillOpacity: 0.16 };
  if (z.status === 'pending') return { ...base, dashArray: '3 5', fillOpacity: 0.3 };
  if (z.status === 'available') return { ...base, fillOpacity: 0.28 };
  return base;
}

const templeSvg =
  '<svg viewBox="0 0 40 40" width="16" height="16"><path fill="currentColor" d="M5 34V20h2v-4h2v-4h2V8h2V4h4v30z"/><path fill="currentColor" d="M35 34V20h-2v-4h-2v-4h-2V8h-2V4h-4v30z"/></svg>';

const pinIcon = (kind, selected) =>
  L.divIcon({
    className: '',
    html: `<span class="map-pin pin-${kind}${selected ? ' is-selected' : ''}">${kind === 'temple' ? templeSvg : '<b>!</b>'}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -14],
  });

const checkIcon = L.divIcon({
  className: '',
  html: '<span class="check-pin"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 26],
});

function ClickHandler({ mode, onMapClick }) {
  useMapEvents({
    click(e) {
      if (mode !== 'browse') onMapClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

function FlyTo({ target }) {
  const map = useMap();
  useEffect(() => {
    if (!target) return;
    const s = target.shape;
    const bounds =
      s.type === 'circle' ? L.latLng(s.center).toBounds(s.radius * 2.4) : L.latLngBounds(s.coords);
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 15, duration: 0.9 });
  }, [target, map]);
  return null;
}

function ZonePopup({ z, lang, t }) {
  return (
    <div className="zone-popup">
      <span className="popup-cat" style={{ color: CATEGORY_COLORS[z.category] }}>
        {t(`cat.${z.category}`)}
      </span>
      <h4>{z.name[lang]}</h4>
      <span className={`badge badge-${z.status}`}>{t(`status.${z.status}`)}</span>
      <p>{z.description[lang]}</p>
      <small>{z.regency} · {z.source}</small>
    </div>
  );
}

export default function ZoneMap({
  zones, selectedId, onSelect, mode, onMapClick, checkPoint, draft, flyTarget, lang, t,
}) {
  const interactive = mode === 'browse';
  const sorted = useMemo(
    () =>
      [...zones].sort(
        (a, b) =>
          DRAW_ORDER[a.isBuffer ? 'buffer' : a.category] - DRAW_ORDER[b.isBuffer ? 'buffer' : b.category]
      ),
    [zones]
  );

  return (
    <MapContainer
      bounds={BALI_FIT}
      zoomSnap={0.25}
      minZoom={8.5}
      maxBounds={BALI_BOUNDS}
      maxBoundsViscosity={0.8}
      scrollWheelZoom
      className="leaflet-map"
    >
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="Terrain">
          <TileLayer
            attribution="Tiles &copy; Esri — Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
            maxZoom={18}
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Streets (OpenStreetMap)">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Satellite">
          <TileLayer
            attribution="Tiles &copy; Esri"
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        </LayersControl.BaseLayer>
      </LayersControl>

      <ClickHandler mode={mode} onMapClick={onMapClick} />
      <FlyTo target={flyTarget} />

      {sorted.map((z) => {
        const selected =
          z.id === selectedId || (z.isBuffer && z.parentId === selectedId);
        const key = `${z.id}-${interactive}`;
        const props = {
          pathOptions: styleFor(z, selected),
          interactive,
          eventHandlers: { click: () => onSelect(z.id) },
        };
        const children = interactive && (
          <>
            <Tooltip sticky>{z.name[lang]}</Tooltip>
            <Popup maxWidth={280}><ZonePopup z={z} lang={lang} t={t} /></Popup>
          </>
        );
        return z.shape.type === 'circle' ? (
          <Circle key={key} {...props} center={z.shape.center} radius={z.shape.radius}>{children}</Circle>
        ) : (
          <Polygon key={key} {...props} positions={z.shape.coords}>{children}</Polygon>
        );
      })}

      {/* Pins so small sites stay visible when zoomed out */}
      {sorted
        .filter((z) => !z.isBuffer && (z.category === 'temple' || z.category === 'community'))
        .map((z) => (
          <Marker
            key={`pin-${z.id}-${interactive}`}
            position={shapeCenter(z.shape)}
            icon={pinIcon(z.category, z.id === selectedId)}
            interactive={interactive}
            eventHandlers={{ click: () => onSelect(z.id) }}
          >
            {interactive && (
              <>
                <Tooltip direction="top" offset={[0, -14]}>{z.name[lang]}</Tooltip>
                <Popup maxWidth={280}><ZonePopup z={z} lang={lang} t={t} /></Popup>
              </>
            )}
          </Marker>
        ))}

      {checkPoint && <Marker position={checkPoint} icon={checkIcon} interactive={false} />}

      {draft.length > 0 && (
        <>
          {draft.length >= 3 ? (
            <Polygon positions={draft} pathOptions={{ color: '#1f1a17', weight: 2, dashArray: '4 4', fillColor: '#d9a441', fillOpacity: 0.25 }} interactive={false} />
          ) : (
            <Polyline positions={draft} pathOptions={{ color: '#1f1a17', weight: 2, dashArray: '4 4' }} interactive={false} />
          )}
          {draft.map((p, i) => (
            <CircleMarker key={i} center={p} radius={5} pathOptions={{ color: '#1f1a17', fillColor: '#fff', fillOpacity: 1, weight: 2 }} interactive={false} />
          ))}
        </>
      )}
    </MapContainer>
  );
}
