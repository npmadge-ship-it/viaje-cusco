import React, { useMemo, useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { PLACES } from '../data/tripData';
import PlaceRow from './PlaceRow';

function parseReviewCount(count) {
  if (!count) return 0;
  const normalized = String(count).trim().toUpperCase().replace(',', '.');
  if (normalized.endsWith('K')) {
    return Math.round(parseFloat(normalized.slice(0, -1)) * 1000) || 0;
  }
  return parseInt(normalized.replace(/\D/g, ''), 10) || 0;
}

function sortEatItems(list) {
  return [...list].sort((a, b) => {
    const aValle = a.zone === 'Valle Sagrado';
    const bValle = b.zone === 'Valle Sagrado';
    if (aValle !== bValle) return aValle ? -1 : 1;
    if (!aValle && !bValle) return 0;

    const aHasRating = typeof a.rating === 'number';
    const bHasRating = typeof b.rating === 'number';
    if (aHasRating !== bHasRating) return aHasRating ? -1 : 1;

    if (aHasRating && bHasRating) {
      if (b.rating !== a.rating) return b.rating - a.rating;
      const revDiff = parseReviewCount(b.reviewCount) - parseReviewCount(a.reviewCount);
      if (revDiff !== 0) return revDiff;
    }

    const aIsNull = a.rating === null;
    const bIsNull = b.rating === null;
    if (aIsNull !== bIsNull) return aIsNull ? -1 : 1;

    return 0;
  });
}

export default function GuideView({ visited, reserved, onOpenPlace, onToggleVisited }) {
  const [subTab, setSubTab] = useState('eat'); // 'eat' | 'explore'
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState('Todas');
  const [category, setCategory] = useState('Todos');
  const [pisacOpen, setPisacOpen] = useState(false);

  const zones = ['Todas', 'Valle Sagrado', 'Cusco Ciudad'];
  const categories =
    subTab === 'eat'
      ? zone === 'Cusco Ciudad'
        ? ['Todos', 'Restaurantes', 'Cafés', 'Bares & Vino', 'Requiere reserva', 'Bajo techo']
        : [
            'Todos',
            'Para Cenar',
            'Almuerzo',
            'Restaurantes',
            'Cafés',
            'Bares & Vino',
            'Requiere reserva',
            'Bajo techo'
          ]
      : ['Todos', 'Caminatas', 'Museos & Arte', 'Cultura & Talleres', 'Bajo techo'];

  const { mainItems, pisacItems } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = Object.values(PLACES).filter((p) => {
      if (subTab === 'eat') {
        if (p.section !== 'eat' && p.section !== 'both') return false;
      } else {
        if (p.section !== 'explore' && p.section !== 'both') return false;
        if (p.id === 'hotel-valle') return false;
      }

      if (zone !== 'Todas' && p.zone !== zone) return false;

      if (category === 'Para Cenar') {
        if (p.zone === 'Valle Sagrado') {
          if (!p.mealTime?.includes('dinner')) return false;
        } else if (p.category !== 'Restaurantes') {
          return false;
        }
      } else if (category === 'Almuerzo') {
        if (p.zone === 'Valle Sagrado') {
          const isDining = p.category === 'Restaurantes' || p.alsoInRestaurants;
          if (!isDining || !p.mealTime?.includes('lunch')) return false;
        } else if (p.category !== 'Restaurantes') {
          return false;
        }
      } else if (category === 'Requiere reserva') {
        if (!p.requiresReservation) return false;
      } else if (category === 'Bajo techo') {
        if (!p.rainSafe) return false;
      } else if (category !== 'Todos') {
        if (subTab === 'eat' && category === 'Restaurantes') {
          if (p.category !== 'Restaurantes' && !p.alsoInRestaurants) return false;
        } else {
          const cat = subTab === 'eat' ? p.category : p.exploreCategory || p.category;
          if (cat !== category) return false;
        }
      }

      if (q) {
        const hay =
          `${p.name} ${p.subtitle} ${p.description} ${p.address} ${p.zone} ${p.distanceTag || ''} ${p.price || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (subTab !== 'eat') {
      return { mainItems: filtered, pisacItems: [] };
    }

    const primary = [];
    const pisac = [];
    filtered.forEach((p) => {
      if (p.zone === 'Valle Sagrado' && p.distanceTag?.startsWith('Solo ruta')) {
        pisac.push(p);
      } else {
        primary.push(p);
      }
    });

    return {
      mainItems: sortEatItems(primary),
      pisacItems: sortEatItems(pisac)
    };
  }, [subTab, zone, category, query]);

  const showPisacBody = pisacOpen || (query.trim().length > 0 && pisacItems.length > 0);
  const totalCount = mainItems.length + pisacItems.length;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#2E4F3A]">
          Lugares Seleccionados
        </p>
        <h2 className="font-serif-editorial text-[1.6rem] font-bold leading-tight text-[#171A18]">
          {subTab === 'eat' ? 'Comer & Beber' : 'Explorar'}
        </h2>
      </div>

      {/* Clean Underlined Sub-Tabs */}
      <div
        className="flex gap-6 border-b border-[#E8E2D9]"
        role="tablist"
        aria-label="Secciones de la guía"
      >
        {[
          { key: 'eat', label: 'Comer & Beber' },
          { key: 'explore', label: 'Explorar' }
        ].map((t) => {
          const active = subTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSubTab(t.key);
                setCategory('Todos');
              }}
              className={`min-h-[44px] inline-flex items-center pb-1 text-[0.95rem] font-semibold transition-colors relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                active ? 'text-[#171A18]' : 'text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {t.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#9E472A]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Clean Search Input */}
      <div className="relative">
        <label htmlFor="guide-search" className="sr-only">
          {subTab === 'eat'
            ? 'Buscar restaurante, café, bar o plato'
            : 'Buscar caminata, museo o taller'}
        </label>
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#525854]"
          aria-hidden="true"
        />
        <input
          id="guide-search"
          name="guideSearch"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            subTab === 'eat'
              ? 'Buscar restaurante, café, bar o plato…'
              : 'Buscar caminata, museo, taller…'
          }
          className="w-full min-h-[48px] rounded-2xl border border-[#8A8377] bg-white pl-10 pr-4 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
        />
      </div>

      {/* Zone Pills */}
      <div className="space-y-2">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {zones.map((z) => (
            <button
              key={z}
              type="button"
              aria-pressed={zone === z}
              onClick={() => {
                setZone(z);
                if (z === 'Cusco Ciudad' && (category === 'Para Cenar' || category === 'Almuerzo')) {
                  setCategory('Todos');
                }
              }}
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.875rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                zone === z
                  ? 'bg-[#171A18] border-[#171A18] text-white'
                  : 'bg-white border-[#8A8377] text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {z}
            </button>
          ))}
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.875rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                category === c
                  ? 'bg-[#2E4F3A] border-[#2E4F3A] text-white'
                  : 'bg-[#F3EDE3] border-[#8A8377]/70 text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[0.875rem] font-semibold text-[#525854] px-0.5">
        {mainItems.length} {mainItems.length === 1 ? 'lugar' : 'lugares'}
        {pisacItems.length > 0 ? ` (+${pisacItems.length} en ruta Písac)` : ''} · Toca cualquiera
        para abrir detalles
      </p>

      {/* Primary Rows */}
      <div className="space-y-2.5">
        {mainItems.length > 0 ? (
          mainItems.map((place) => (
            <PlaceRow
              key={place.id}
              place={place}
              rainMode={category === 'Bajo techo'}
              showZone={zone === 'Todas'}
              headingLevel="h3"
              isVisited={!!visited[place.id]}
              isReserved={!!reserved[place.id]}
              onOpen={onOpenPlace}
              onToggleVisited={onToggleVisited}
            />
          ))
        ) : totalCount === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#8A8377] bg-white px-6 py-10 text-center text-[0.95rem] text-[#525854]">
            No hay resultados con ese filtro. Prueba seleccionar otra zona o categoría.
          </div>
        ) : null}
      </div>

      {/* Collapsible Secondary Section: Solo ruta Písac · Día 1 mañana */}
      {pisacItems.length > 0 && (
        <section className="rounded-2xl border border-[#8A8377] bg-[#F6F1E8] overflow-hidden">
          <button
            type="button"
            aria-expanded={showPisacBody}
            onClick={() => setPisacOpen((v) => !v)}
            className="w-full min-h-[54px] flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer hover:bg-[#EFE8DC]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9E472A]"
          >
            <div className="min-w-0">
              <p className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#7D2E14]">
                Solo ruta Písac · Día 1 mañana (45–80 min)
              </p>
              <p className="text-[0.875rem] font-medium text-[#525854] mt-0.5">
                {pisacItems.length} {pisacItems.length === 1 ? 'opción' : 'opciones'} si paran en
                Písac al llegar · Lejos de Yanahuara para cenar
              </p>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-[#525854] transition-transform duration-200 ${
                showPisacBody ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {showPisacBody && (
            <div className="px-3 pb-3 pt-1 space-y-2.5 border-t border-[#E5DDD0]/80">
              {pisacItems.map((place) => (
                <PlaceRow
                  key={place.id}
                  place={place}
                  rainMode={category === 'Bajo techo'}
                  showZone={false}
                  headingLevel="h3"
                  isVisited={!!visited[place.id]}
                  isReserved={!!reserved[place.id]}
                  onOpen={onOpenPlace}
                  onToggleVisited={onToggleVisited}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

