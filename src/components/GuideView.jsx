import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PLACES } from '../data/tripData';
import PlaceRow from './PlaceRow';

export default function GuideView({ visited, reserved, onOpenPlace, onToggleVisited }) {
  const [subTab, setSubTab] = useState('eat'); // 'eat' | 'explore'
  const [query, setQuery] = useState('');
  const [zone, setZone] = useState('Todas');
  const [category, setCategory] = useState('Todos');

  const zones = ['Todas', 'Valle Sagrado', 'Cusco Ciudad', 'Valle Sur'];
  const categories =
    subTab === 'eat'
      ? ['Todos', 'Restaurantes', 'Cafés', 'Bares & Vino', 'Requiere reserva', 'Bajo techo']
      : ['Todos', 'Caminatas', 'Museos & Arte', 'Cultura & Talleres', 'Bajo techo'];

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return Object.values(PLACES).filter((p) => {
      if (subTab === 'eat') {
        if (p.section !== 'eat' && p.section !== 'both') return false;
      } else {
        if (p.section !== 'explore' && p.section !== 'both') return false;
        if (p.id === 'hotel-valle') return false;
      }

      if (zone !== 'Todas' && p.zone !== zone) return false;

      if (category === 'Requiere reserva') {
        if (!p.requiresReservation) return false;
      } else if (category === 'Bajo techo') {
        if (!p.rainSafe) return false;
      } else if (category !== 'Todos') {
        const cat = subTab === 'eat' ? p.category : p.exploreCategory || p.category;
        if (cat !== category) return false;
      }

      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.description} ${p.address} ${p.zone}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subTab, zone, category, query]);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[#2E4F3A]">
          Selección Curada
        </p>
        <h2 className="font-serif-editorial text-[1.6rem] font-bold leading-tight text-[#171A18]">
          {subTab === 'eat' ? 'Comer & Beber' : 'Explorar'}
        </h2>
      </div>

      {/* Clean Underlined Sub-Tabs */}
      <div className="flex gap-6 border-b border-[#E8E2D9]">
        {[
          { key: 'eat', label: 'Comer & Beber' },
          { key: 'explore', label: 'Explorar' }
        ].map((t) => {
          const active = subTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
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
          className="w-full min-h-[48px] rounded-2xl border border-[#E5DFD5] bg-white pl-10 pr-4 text-[0.92rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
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
              onClick={() => setZone(z)}
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.8125rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                zone === z
                  ? 'bg-[#171A18] border-[#171A18] text-white'
                  : 'bg-white border-[#E5DFD5] text-[#525854] hover:text-[#171A18]'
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
              className={`flex-none min-h-[44px] rounded-full px-4 text-[0.8rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                category === c
                  ? 'bg-[#2E4F3A] border-[#2E4F3A] text-white'
                  : 'bg-[#F3EDE3] border-transparent text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[0.8rem] font-semibold text-[#525854] px-0.5">
        {items.length} {items.length === 1 ? 'lugar' : 'lugares'} · Toca cualquiera para abrir detalles
      </p>

      {/* Compact Rows */}
      <div className="space-y-2.5">
        {items.length > 0 ? (
          items.map((place) => (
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
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D6CEC2] bg-white px-6 py-10 text-center text-[0.92rem] text-[#525854]">
            No hay resultados con ese filtro. Prueba seleccionar otra zona o categoría.
          </div>
        )}
      </div>
    </div>
  );
}
