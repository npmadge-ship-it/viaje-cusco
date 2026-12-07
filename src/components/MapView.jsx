import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  tileLayerOffline,
  saveTile,
  hasTile,
  getStorageLength,
  truncate
} from 'leaflet.offline';
import { Navigation, X, LocateFixed, Check, Download, Trash2, AlertCircle } from 'lucide-react';
import { ITINERARY, PLACES, getDayPlaceIds, mapsUrl } from '../data/tripData';
import { zonePillStyle } from '../utils/zoneStyle';

const OSM_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_TIMEOUT_MS = 5000;
const MAX_CONSECUTIVE_FAILURES = 8;

const ZONE_CENTERS = {
  all: { center: [-13.4, -72.08], zoom: 11 },
  'Valle Sagrado': { center: [-13.315, -72.09], zoom: 12 },
  'Cusco Ciudad': { center: [-13.5175, -71.9775], zoom: 15 }
};

// Two compact bounding boxes respecting OpenStreetMap tile policy
const OFFLINE_AREAS = [
  {
    name: 'Valle Sagrado',
    bounds: [
      [-13.27, -72.25],
      [-13.465, -71.835]
    ],
    zooms: [11, 12, 13, 14]
  },
  {
    name: 'Cusco Centro',
    bounds: [
      [-13.508, -71.99],
      [-13.528, -71.968]
    ],
    zooms: [13, 14, 15, 16]
  }
];

function getPinColor(place, isVisited) {
  if (isVisited) return '#171A18';
  if (place.zone === 'Valle Sagrado') return '#2E4F3A';
  return '#9E472A';
}

const PIN_SVGS = {
  check:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  coffee:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
  wine:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 22h8"/><path d="M12 15v7"/><path d="M7 2h10l-1 8a4 4 0 0 1-8 0Z"/></svg>',
  dining:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
  hotel:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  museum:
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',
  dot:
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><circle cx="12" cy="12" r="5.5"/></svg>'
};

function getPinSymbol(place, isVisited) {
  if (isVisited) return PIN_SVGS.check;
  if (place.category === 'Cafés') return PIN_SVGS.coffee;
  if (place.category === 'Bares & Vino') return PIN_SVGS.wine;
  if (place.category === 'Restaurantes') return PIN_SVGS.dining;
  if (place.category === 'Hotel' || place.id === 'hotel-valle') return PIN_SVGS.hotel;
  if (place.category === 'Museos & Arte') return PIN_SVGS.museum;
  return PIN_SVGS.dot;
}

async function fetchTileWithTimeout(tileUrl, activeControllers) {
  const controller = new AbortController();
  activeControllers.add(controller);
  const timer = setTimeout(() => controller.abort(), TILE_TIMEOUT_MS);
  try {
    const response = await fetch(tileUrl, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.blob();
  } finally {
    clearTimeout(timer);
    activeControllers.delete(controller);
  }
}

export default function MapView({
  activeDayId,
  dayChoices,
  visited,
  focusPlaceId,
  initialFilter = 'Todos',
  isOnline = true,
  onClearFocus,
  onOpenPlace
}) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersLayerRef = useRef(null);
  const cancelledRef = useRef(false);
  const activeControllersRef = useRef(new Set());

  const [filter, setFilter] = useState(initialFilter);
  const [selectedId, setSelectedId] = useState(focusPlaceId || null);
  const [offlineState, setOfflineState] = useState({
    status: 'idle', // 'idle' | 'downloading' | 'done' | 'error'
    done: 0,
    total: 0,
    failed: 0,
    savedCount: 0,
    error: ''
  });

  const activeDay = ITINERARY.find((d) => d.id === activeDayId) || ITINERARY[0];
  const dayIds = useMemo(
    () => new Set(getDayPlaceIds(activeDay, dayChoices)),
    [activeDay, dayChoices]
  );

  const visiblePlaces = useMemo(() => {
    return Object.values(PLACES).filter((p) => {
      if (!p.coords) return false;
      if (filter === 'Día actual') return dayIds.has(p.id);
      if (filter === 'Valle Sagrado') return p.zone === 'Valle Sagrado';
      if (filter === 'Cusco Ciudad') return p.zone === 'Cusco Ciudad';
      if (filter === 'Comer') return p.section === 'eat' || p.section === 'both';
      if (filter === 'Explorar') return p.section === 'explore' || p.section === 'both';
      if (filter === 'Bajo techo') return p.rainSafe;
      return true;
    });
  }, [filter, dayIds]);

  // Read existing IndexedDB tile count on mount & abort pending fetches on unmount
  useEffect(() => {
    cancelledRef.current = false;
    const controllers = activeControllersRef.current;
    getStorageLength()
      .then((count) => {
        if (cancelledRef.current) return;
        setOfflineState((prev) => ({
          ...prev,
          status: count > 0 ? 'done' : 'idle',
          savedCount: count
        }));
      })
      .catch(() => {
        // IndexedDB unavailable
      });

    return () => {
      cancelledRef.current = true;
      controllers.forEach((c) => c.abort());
      controllers.clear();
    };
  }, []);

  // Initialize Leaflet Map once with leaflet.offline + OpenStreetMap
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: ZONE_CENTERS.all.center,
      zoom: ZONE_CENTERS.all.zoom,
      zoomControl: false,
      attributionControl: false
    });

    const offlineLayer = tileLayerOffline(OSM_URL, {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
      crossOrigin: true
    });
    offlineLayer.addTo(map);
    tileLayerRef.current = offlineLayer;

    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
    L.control.zoom({ position: 'topright' }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    // Tap on empty map closes the floating card (marker clicks don't bubble to the map)
    map.on('click', () => setSelectedId(null));

    const resizeTimer = setTimeout(() => {
      if (mapRef.current) {
        map.invalidateSize({ animate: false });
      }
    }, 150);

    return () => {
      clearTimeout(resizeTimer);
      map.stop();
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Render markers whenever filter / visited / selectedId changes
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    visiblePlaces.forEach((p) => {
      const isSelected = p.id === selectedId;
      const isVis = !!visited[p.id];
      const bg = getPinColor(p, isVis);
      const symbol = getPinSymbol(p, isVis);

      const icon = L.divIcon({
        className: 'custom-map-pin',
        html: `<span class="pin-bubble ${isSelected ? 'is-selected' : ''}" style="background:${bg}">${symbol}</span>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      });

      const marker = L.marker(p.coords, {
        icon,
        title: p.name,
        alt: p.name,
        zIndexOffset: isSelected ? 2000 : isVis ? 100 : 0
      });

      marker.on('add', () => {
        const el = marker.getElement();
        if (el) {
          el.setAttribute('aria-label', p.name);
        }
      });

      marker.on('click', () => {
        setSelectedId(p.id);
        map.panTo(p.coords, { animate: true });
      });

      marker.addTo(layer);
    });
  }, [visiblePlaces, selectedId, visited]);

  // Keep the latest onClearFocus in a ref so the focus effect never depends on its identity
  const onClearFocusRef = useRef(onClearFocus);
  useEffect(() => {
    onClearFocusRef.current = onClearFocus;
  }, [onClearFocus]);

  // Skip the mount-time fitBounds when we arrive focused on a specific pin (StrictMode-safe)
  const skipFitForDepsRef = useRef(
    focusPlaceId && PLACES[focusPlaceId]?.coords ? { filter, visiblePlaces } : null
  );

  // Focus on a single pin ("Ver pin en mapa"). Runs only when focusPlaceId changes;
  // when it returns to null after onClearFocus() nothing happens (no camera reset).
  useEffect(() => {
    const map = mapRef.current;
    const place = focusPlaceId ? PLACES[focusPlaceId] : null;
    if (!map || !place?.coords) return;

    // Zoom aligned with offline cache: Valle z11–14, Cusco Centro z13–16
    const zoom = place.zone === 'Valle Sagrado' ? 14 : 15;
    map.flyTo(place.coords, zoom, { duration: 0.65 });
    onClearFocusRef.current?.();
  }, [focusPlaceId]);

  // Auto-fit bounds only when the filter (or its visible set) changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (
      skipFitForDepsRef.current &&
      skipFitForDepsRef.current.filter === filter &&
      skipFitForDepsRef.current.visiblePlaces === visiblePlaces
    ) {
      return;
    }
    skipFitForDepsRef.current = null;

    if (visiblePlaces.length > 0) {
      // Todos / Valle → z14 (Valle cache limit); Cusco-only sets → z15
      const allCusco = visiblePlaces.every((p) => p.zone === 'Cusco Ciudad');
      const cuscoOnly =
        filter === 'Cusco Ciudad' ||
        (filter !== 'Todos' && filter !== 'Valle Sagrado' && allCusco);
      const maxZoom = cuscoOnly ? 15 : 14;
      const bounds = L.latLngBounds(visiblePlaces.map((p) => p.coords));
      map.fitBounds(bounds, { padding: [46, 46], maxZoom, animate: false });
    }
  }, [filter, visiblePlaces]);

  const handleSaveOfflineMap = useCallback(async () => {
    const map = mapRef.current;
    const layer = tileLayerRef.current;
    if (!map || !layer || offlineState.status === 'downloading') return;

    if (!isOnline || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setOfflineState((prev) => ({
        ...prev,
        status: 'error',
        error:
          'Sin conexión a internet. Conéctate a Wi-Fi antes de salir para descargar el mapa offline.'
      }));
      return;
    }

    const tileMap = new Map();
    OFFLINE_AREAS.forEach((area) => {
      area.zooms.forEach((z) => {
        const p1 = map.project(L.latLng(area.bounds[0][0], area.bounds[0][1]), z);
        const p2 = map.project(L.latLng(area.bounds[1][0], area.bounds[1][1]), z);
        const areaTiles = layer.getTileUrls(L.bounds(p1, p2), z);
        areaTiles.forEach((t) => {
          if (!tileMap.has(t.key)) {
            tileMap.set(t.key, t);
          }
        });
      });
    });

    const tiles = Array.from(tileMap.values());
    const total = tiles.length;
    if (total === 0) return;

    let completed = 0;
    let failed = 0;
    let consecutiveFailures = 0;
    let abortedByNetwork = false;
    let cursor = 0;
    const controllers = activeControllersRef.current;

    setOfflineState((prev) => ({
      ...prev,
      status: 'downloading',
      done: 0,
      total,
      failed: 0,
      error: ''
    }));

    // Polite concurrency (4 parallel fetches), 5s timeout per tile, early abort on unstable network
    const concurrency = 4;
    const worker = async () => {
      while (cursor < total && !cancelledRef.current && !abortedByNetwork) {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          abortedByNetwork = true;
          controllers.forEach((c) => c.abort());
          break;
        }
        const idx = cursor;
        cursor += 1;
        const tile = tiles[idx];
        try {
          const alreadyStored = await hasTile(tile.key);
          if (!alreadyStored) {
            const blob = await fetchTileWithTimeout(tile.url, controllers);
            await saveTile(tile, blob);
            consecutiveFailures = 0;
          }
        } catch {
          failed += 1;
          consecutiveFailures += 1;
          if (consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
            abortedByNetwork = true;
            controllers.forEach((c) => c.abort());
          }
        } finally {
          completed += 1;
          if (!cancelledRef.current) {
            setOfflineState((prev) => ({
              ...prev,
              done: completed,
              failed
            }));
          }
        }
      }
    };

    await Promise.all(Array.from({ length: concurrency }, () => worker()));

    if (cancelledRef.current) return;

    let savedCount = 0;
    try {
      savedCount = await getStorageLength();
    } catch {
      savedCount = Math.max(0, completed - failed);
    }

    if (abortedByNetwork || (savedCount === 0 && failed > 0)) {
      const errorMsg =
        savedCount > 0
          ? `Descarga detenida por señal inestable o sin conexión. Se conservaron ${savedCount} cuadrantes; vuelve a intentar con Wi-Fi.`
          : 'No se pudo descargar el mapa (sin conexión o señal muy débil). Intenta nuevamente con Wi-Fi.';
      setOfflineState({
        status: 'error',
        done: completed,
        total,
        failed,
        savedCount,
        error: errorMsg
      });
      return;
    }

    setOfflineState({
      status: savedCount > 0 ? 'done' : 'idle',
      done: total,
      total,
      failed,
      savedCount,
      error: ''
    });
  }, [offlineState.status, isOnline]);

  const handleClearOfflineMap = useCallback(async () => {
    if (offlineState.status === 'downloading') return;
    try {
      await truncate();
    } catch {
      // ignore
    }
    setOfflineState({
      status: 'idle',
      done: 0,
      total: 0,
      failed: 0,
      savedCount: 0,
      error: ''
    });
  }, [offlineState.status]);

  const flyToZone = (key) => {
    const map = mapRef.current;
    if (!map) return;
    const target = ZONE_CENTERS[key];
    if (target) map.flyTo(target.center, target.zoom, { duration: 0.6 });
  };

  const selectedPlace = selectedId ? PLACES[selectedId] : null;
  const filters = [
    'Todos',
    'Día actual',
    'Valle Sagrado',
    'Cusco Ciudad',
    'Comer',
    'Explorar',
    'Bajo techo'
  ];

  const progressPct =
    offlineState.total > 0 ? Math.min(100, Math.round((offlineState.done / offlineState.total) * 100)) : 0;

  return (
    <div className="space-y-3 pb-4">
      {/* Header */}
      <div className="space-y-2.5 px-0.5">
        <div>
          <p className="text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#2E4F3A] whitespace-nowrap">
            Mapa Interactivo · {visiblePlaces.length} pines
          </p>
          <h2 className="font-serif-editorial text-[1.55rem] font-bold leading-tight text-[#171A18]">
            Todos los Lugares
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'Valle Sagrado', label: 'Valle' },
            { key: 'Cusco Ciudad', label: 'Cusco' }
          ].map((z) => (
            <button
              key={z.key}
              type="button"
              onClick={() => flyToZone(z.key)}
              className="min-h-[44px] rounded-full bg-white border border-[#8A8377] px-3 text-[0.875rem] font-bold text-[#171A18] hover:border-[#9E472A] active:scale-95 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              Centrar {z.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f);
                setSelectedId(null);
              }}
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.875rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                active
                  ? 'bg-[#171A18] border-[#171A18] text-white'
                  : 'bg-white border-[#8A8377] text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {f === 'Día actual' ? `Día ${activeDay.dayNum}` : f}
            </button>
          );
        })}
      </div>

      {/* Map Container */}
      <div className="relative h-[56vh] min-h-[390px] w-full overflow-hidden rounded-[26px] border border-[#E4DDD2] shadow-[0_8px_24px_rgba(23,26,24,0.08)] bg-[#EDEAE4]">
        <div ref={mapElRef} className="h-full w-full z-0" />

        {/* Legend Pill Top-Left */}
        <div className="pointer-events-none absolute top-3 left-3 z-[400] flex flex-wrap gap-2 rounded-full bg-white/94 backdrop-blur-md px-3 py-1.5 text-[0.75rem] font-semibold text-[#171A18] shadow-sm">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2E4F3A]" aria-hidden="true" /> Valle
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9E472A]" aria-hidden="true" /> Cusco
          </span>
        </div>

        {/* Fit All Button Top-Right (above Leaflet zoom control) */}
        <button
          type="button"
          onClick={() => flyToZone('all')}
          aria-label="Ver toda la ruta en el mapa"
          title="Ver toda la ruta"
          className="absolute top-3 right-3 z-[400] flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-[#8A8377] text-[#171A18] shadow-md backdrop-blur-sm active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
        >
          <LocateFixed className="h-4.5 w-4.5 text-[#9E472A]" aria-hidden="true" />
        </button>

        {/* Floating Preview Card when a pin is selected */}
        {selectedPlace && (
          <div className="absolute bottom-7 left-3 right-3 z-[400] rounded-2xl bg-white/98 backdrop-blur-md p-3 shadow-[0_12px_32px_rgba(23,26,24,0.2)] border border-[#ECE7DF]">
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Cerrar tarjeta"
              className="absolute top-2.5 right-2.5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F3EDE3] border border-[#8A8377] text-[#171A18] hover:bg-[#E7DFD2] active:scale-95 transition-colors transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onOpenPlace(selectedPlace.id)}
              className="flex w-full items-center gap-3 pr-12 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <img
                src={selectedPlace.photo}
                alt={selectedPlace.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-xl object-cover bg-[#EEE9E0]"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.75rem] font-bold ${zonePillStyle(
                      selectedPlace.zone
                    )}`}
                  >
                    {selectedPlace.zone}
                  </span>
                  {visited[selectedPlace.id] && (
                    <span className="inline-flex items-center gap-0.5 text-[0.75rem] font-bold text-[#2E4F3A]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" /> Visitado
                    </span>
                  )}
                </div>
                <h3 className="line-clamp-2 text-[1rem] font-bold text-[#171A18] leading-snug">
                  {selectedPlace.name}
                </h3>
                <p className="line-clamp-2 text-[0.875rem] text-[#525854] leading-snug">
                  {selectedPlace.subtitle}
                </p>
              </div>
            </button>

            {!isOnline && (
              <p className="mt-2 rounded-xl bg-[#FBF3DC] border border-[#B5892E] px-3 py-1.5 text-[0.875rem] font-medium text-[#5C4307] leading-snug">
                Sin señal: WhatsApp requiere datos; Google Maps funciona solo si descargaste el mapa
                de Cusco; las llamadas telefónicas sí funcionan.
              </p>
            )}

            <div className="mt-2.5 flex gap-2 pt-2.5 border-t border-[#F0ECE4]">
              <button
                type="button"
                onClick={() => onOpenPlace(selectedPlace.id)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#171A18] text-white text-[0.875rem] font-semibold cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              >
                Ver detalles y checks
              </button>
              <a
                href={mapsUrl(selectedPlace.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#E9F1EC] px-4 text-[0.875rem] font-semibold text-[#2E4F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Maps
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Real One-Tap Offline Map Download Card (leaflet.offline + IndexedDB) */}
      <div className="rounded-[22px] bg-white border border-[#E8E1D5] p-3.5 shadow-[0_2px_12px_rgba(23,26,24,0.03)] space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveOfflineMap}
            disabled={offlineState.status === 'downloading'}
            className={`flex-1 min-w-[210px] min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl px-4 text-[0.9rem] font-semibold transition-colors cursor-pointer disabled:opacity-80 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
              offlineState.status === 'done'
                ? 'bg-[#E9F1EC] border border-[#2E4F3A] text-[#1F3C2A] hover:bg-[#DCECE1]'
                : 'bg-[#2E4F3A] text-white hover:bg-[#223C2B]'
            }`}
          >
            {offlineState.status === 'done' ? (
              <>
                <Check className="h-4 w-4 stroke-[2.6]" aria-hidden="true" />
                Mapa guardado offline ✓
              </>
            ) : offlineState.status === 'downloading' ? (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                Descargando mapa… {progressPct}%
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                Guardar mapa sin internet
              </>
            )}
          </button>

          {offlineState.savedCount > 0 && offlineState.status !== 'downloading' && (
            <button
              type="button"
              onClick={handleClearOfflineMap}
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#9E472A] bg-[#FAF7F2] hover:bg-[#FCECE7] px-3.5 text-[0.875rem] font-semibold text-[#9E472A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Limpiar caché
            </button>
          )}
        </div>

        {offlineState.status === 'downloading' && (
          <div className="space-y-1.5">
            <div
              role="progressbar"
              aria-label="Progreso de descarga del mapa offline"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progressPct}
              className="h-2 w-full overflow-hidden rounded-full bg-[#EFE9DF]"
            >
              <div
                className="h-full rounded-full bg-[#2E4F3A] transition-[width] duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-[0.875rem] text-[#525854] tabular-nums">
              {offlineState.done}/{offlineState.total} cuadrantes · Valle Sagrado (z11–14) y Cusco
              Centro (z13–16)
            </p>
          </div>
        )}

        {offlineState.error && offlineState.status !== 'downloading' && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-2xl bg-[#FCECE7] border border-[#B05B3E] px-3.5 py-2.5 text-[0.875rem] font-semibold text-[#7D2E14]"
          >
            <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{offlineState.error}</span>
          </div>
        )}

        {offlineState.status !== 'downloading' && !offlineState.error && (
          <p className="text-[0.875rem] text-[#525854] leading-relaxed">
            {offlineState.status === 'done'
              ? `${offlineState.savedCount} cuadrantes guardados en el celular (Valle Sagrado y Cusco Centro)${
                  offlineState.failed > 0 ? ` · ${offlineState.failed} omitidos por red` : ''
                }. Toca el botón de nuevo si deseas actualizarlos.`
              : 'Descarga con Wi-Fi los cuadrantes de Valle Sagrado (zoom 11–14) y Cusco Centro Histórico (zoom 13–16) para navegar sin datos.'}
          </p>
        )}
      </div>
    </div>
  );
}

