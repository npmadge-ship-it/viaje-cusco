import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, ChevronRight, LocateFixed, Check, Wifi } from 'lucide-react';
import { ITINERARY, PLACES, getDayPlaceIds, mapsUrl } from '../data/tripData';
import { zonePillStyle } from '../utils/zoneStyle';

const ZONE_CENTERS = {
  all: { center: [-13.45, -71.97], zoom: 10 },
  'Valle Sagrado': { center: [-13.315, -72.09], zoom: 12 },
  'Cusco Ciudad': { center: [-13.5175, -71.9775], zoom: 15 },
  'Valle Sur': { center: [-13.61, -71.75], zoom: 12 }
};

function getPinColor(place, isVisited) {
  if (isVisited) return '#171A18';
  if (place.zone === 'Valle Sagrado') return '#2E4F3A';
  if (place.zone === 'Cusco Ciudad') return '#9E472A';
  return '#B5892E';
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

export default function MapView({
  activeDayId,
  dayChoices,
  visited,
  focusPlaceId,
  initialFilter = 'Todos',
  onClearFocus,
  onOpenPlace
}) {
  const mapElRef = useRef(null);
  const mapRef = useRef(null);
  const markersLayerRef = useRef(null);

  const [filter, setFilter] = useState(initialFilter);
  const [selectedId, setSelectedId] = useState(focusPlaceId || null);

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
      if (filter === 'Valle Sur') return p.zone === 'Valle Sur';
      if (filter === 'Comer') return p.section === 'eat' || p.section === 'both';
      if (filter === 'Explorar') return p.section === 'explore' || p.section === 'both';
      if (filter === 'Bajo techo') return p.rainSafe;
      return true;
    });
  }, [filter, dayIds]);

  // Initialize Leaflet Map once with standard OpenStreetMap tiles (no API key)
  useEffect(() => {
    if (!mapElRef.current || mapRef.current) return;

    const map = L.map(mapElRef.current, {
      center: ZONE_CENTERS['Cusco Ciudad'].center,
      zoom: 12,
      zoomControl: false,
      attributionControl: false
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19
    }).addTo(map);

    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
    L.control.zoom({ position: 'topright' }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    setTimeout(() => map.invalidateSize(), 150);

    return () => {
      map.remove();
      mapRef.current = null;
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
        html: `<div class="pin-bubble ${isSelected ? 'is-selected' : ''}" style="background:${bg}">${symbol}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker(p.coords, {
        icon,
        zIndexOffset: isSelected ? 1000 : isVis ? 100 : 0
      });

      marker.on('click', () => {
        setSelectedId(p.id);
        map.panTo(p.coords, { animate: true });
      });

      marker.addTo(layer);
    });
  }, [visiblePlaces, selectedId, visited]);

  // Auto-fit bounds when filter changes (unless focused on specific pin)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (focusPlaceId && PLACES[focusPlaceId]?.coords) {
      map.flyTo(PLACES[focusPlaceId].coords, 16, { duration: 0.65 });
      onClearFocus?.();
      return;
    }

    if (visiblePlaces.length > 0) {
      const bounds = L.latLngBounds(visiblePlaces.map((p) => p.coords));
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 15, animate: true });
    }
  }, [filter, visiblePlaces, focusPlaceId, onClearFocus]);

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
    'Valle Sur',
    'Comer',
    'Explorar',
    'Bajo techo'
  ];

  return (
    <div className="space-y-3 pb-4">
      {/* Header (full-width title so pin count never wraps awkwardly) */}
      <div className="space-y-2.5 px-0.5">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#2E4F3A] whitespace-nowrap">
            Mapa Interactivo · {visiblePlaces.length} pines
          </p>
          <h2 className="font-serif-editorial text-[1.55rem] font-bold leading-tight text-[#171A18]">
            Todos los Lugares
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { key: 'Valle Sagrado', label: 'Centrar Valle' },
            { key: 'Cusco Ciudad', label: 'Centrar Cusco' },
            { key: 'Valle Sur', label: 'Centrar V. Sur' }
          ].map((z) => (
            <button
              key={z.key}
              type="button"
              onClick={() => flyToZone(z.key)}
              className="min-h-[44px] rounded-full bg-white border border-[#E5DFD6] px-3 text-xs font-bold text-[#171A18] hover:border-[#9E472A] active:scale-95 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              {z.label}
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
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.8125rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                active
                  ? 'bg-[#171A18] border-[#171A18] text-white'
                  : 'bg-white border-[#E5DFD5] text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {f === 'Día actual' ? `Día ${activeDay.dayNum}` : f}
            </button>
          );
        })}
      </div>

      {/* Map Container */}
      <div className="relative h-[58vh] min-h-[400px] w-full overflow-hidden rounded-[26px] border border-[#E4DDD2] shadow-[0_8px_24px_rgba(23,26,24,0.08)] bg-[#EDEAE4]">
        <div ref={mapElRef} className="h-full w-full z-0" />

        {/* Legend Pill Top-Left */}
        <div className="pointer-events-none absolute top-3 left-3 z-[400] flex flex-wrap gap-1.5 rounded-full bg-white/94 backdrop-blur-md px-3 py-1.5 text-[0.7rem] font-semibold text-[#171A18] shadow-sm">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2E4F3A]" aria-hidden="true" /> Valle
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#9E472A]" aria-hidden="true" /> Cusco
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B5892E]" aria-hidden="true" /> V. Sur
          </span>
        </div>

        {/* Fit All Button Top-Right (above Leaflet zoom control) */}
        <button
          type="button"
          onClick={() => flyToZone('all')}
          aria-label="Ver toda la ruta en el mapa"
          title="Ver toda la ruta"
          className="absolute top-3 right-3 z-[400] flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#171A18] shadow-md backdrop-blur-sm active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
        >
          <LocateFixed className="h-4.5 w-4.5 text-[#9E472A]" aria-hidden="true" />
        </button>

        {/* Floating Preview Card when a pin is selected */}
        {selectedPlace && (
          <div className="absolute bottom-7 left-3 right-3 z-[400] rounded-2xl bg-white/98 backdrop-blur-md p-3 shadow-[0_12px_32px_rgba(23,26,24,0.2)] border border-[#ECE7DF]">
            <button
              type="button"
              onClick={() => onOpenPlace(selectedPlace.id)}
              className="flex w-full items-center gap-3 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <img
                src={selectedPlace.photo}
                alt={selectedPlace.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-xl object-cover bg-[#EEE9E0]"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.6875rem] font-bold ${zonePillStyle(
                      selectedPlace.zone
                    )}`}
                  >
                    {selectedPlace.zone}
                  </span>
                  {visited[selectedPlace.id] && (
                    <span className="inline-flex items-center gap-0.5 text-[0.6875rem] font-bold text-[#2E4F3A]">
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" /> Visitado
                    </span>
                  )}
                </div>
                <h3 className="line-clamp-2 text-[0.97rem] font-bold text-[#171A18] leading-snug">
                  {selectedPlace.name}
                </h3>
                <p className="truncate text-[0.8125rem] text-[#525854]">
                  {selectedPlace.subtitle}
                </p>
              </div>
              <ChevronRight className="h-5 w-5 text-[#9E472A] shrink-0" aria-hidden="true" />
            </button>

            <div className="mt-2.5 flex gap-2 pt-2.5 border-t border-[#F0ECE4]">
              <button
                type="button"
                onClick={() => onOpenPlace(selectedPlace.id)}
                className="flex-1 min-h-[44px] rounded-xl bg-[#171A18] text-white text-[0.8125rem] font-semibold cursor-pointer active:scale-[0.98] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              >
                Ver detalles y checks
              </button>
              <a
                href={mapsUrl(selectedPlace.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#E9F1EC] px-4 text-[0.8125rem] font-semibold text-[#2E4F3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Maps
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Discreet Offline Map Caching Reminder */}
      <p className="flex items-start gap-2 rounded-2xl bg-[#F3EDE3]/70 border border-[#E8E1D5] px-3.5 py-2.5 text-xs text-[#525854] leading-relaxed">
        <Wifi className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#2E4F3A]" aria-hidden="true" />
        <span>
          <strong>Uso sin internet:</strong> recorre y acerca el mapa una vez con Wi-Fi (Valle y
          Cusco) para que los cuadrantes queden guardados offline en el celular.
        </span>
      </p>
    </div>
  );
}
