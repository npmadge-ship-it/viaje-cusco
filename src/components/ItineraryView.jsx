import React, { useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { Map, Plus, StickyNote, Compass, Plane, Luggage, Car, Coffee, Clock } from 'lucide-react';
import { ITINERARY, PLACES, getDayPlaceIds } from '../data/tripData';
import PlaceRow from './PlaceRow';

const MILESTONE_ICONS = {
  plane: Plane,
  luggage: Luggage,
  car: Car,
  coffee: Coffee,
  clock: Clock
};

export default function ItineraryView({
  activeDayId,
  onSelectDay,
  dayChoices,
  onChooseOption,
  visited,
  reserved,
  dayNotes,
  storageError = false,
  onChangeDayNote,
  onOpenPlace,
  onToggleVisited,
  onOpenDayMap
}) {
  const [noteOpen, setNoteOpen] = useState(false);

  const day = ITINERARY.find((d) => d.id === activeDayId) || ITINERARY[0];
  const dayPlaceIds = getDayPlaceIds(day, dayChoices);
  const visitedCount = dayPlaceIds.filter((id) => visited[id]).length;
  const currentNote = dayNotes[day.id] || '';
  const dayIndex = day.id.replace('d', '').padStart(2, '0');

  return (
    <div className="space-y-6">
      {/* Editorial Day Strip */}
      <div
        className="flex gap-2 overflow-x-auto no-scrollbar py-1 -mx-1 px-1"
        role="tablist"
        aria-label="Seleccionar día del viaje"
      >
        {ITINERARY.map((d) => {
          const active = d.id === day.id;
          return (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                onSelectDay(d.id);
                setNoteOpen(false);
              }}
              className={`flex-none min-w-[68px] min-h-[76px] rounded-[18px] px-3 py-2.5 text-center transition-colors duration-200 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                active
                  ? 'bg-[#171A18] border-[#171A18] text-[#FAF7F2] shadow-[0_8px_20px_rgba(23,26,24,0.2)]'
                  : 'bg-white border-[#8A8377] text-[#171A18] hover:border-[#9E472A]'
              }`}
            >
              <span
                className={`block text-[0.75rem] font-bold uppercase tracking-[0.12em] ${
                  active ? 'text-[#E8CB80]' : 'text-[#525854]'
                }`}
              >
                {d.weekday}
              </span>
              <span className="block font-serif-editorial text-[1.5rem] font-semibold leading-none mt-1">
                {d.dayNum}
              </span>
              <span
                className={`block text-[0.75rem] font-semibold mt-1 ${
                  active ? 'text-[#FAF7F2]/90' : 'text-[#2E4F3A]'
                }`}
              >
                {d.zone === 'Valle Sagrado' ? 'Valle' : 'Cusco'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Subtle 170ms Transition Between Days */}
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={day.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.17, ease: 'easeOut' }}
          className="space-y-6"
        >
          {/* Luxury Editorial Day Cover Photo */}
          <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-[28px] bg-[#212623] shadow-[0_14px_34px_rgba(23,26,24,0.14)] ring-1 ring-black/5">
            <img
              src={day.coverPhoto}
              alt={day.title}
              width={960}
              height={536}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121513]/92 via-[#121513]/45 to-black/20" />

            {/* Top Editorial Masthead Row */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/94 backdrop-blur-md px-3 py-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-[#171A18] shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9E472A]" aria-hidden="true" />
                {day.zone}
              </span>

              <button
                type="button"
                onClick={() => onOpenDayMap(day.id)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FAF7F2]/95 hover:bg-white backdrop-blur-md px-3.5 text-[0.875rem] font-bold text-[#171A18] shadow-sm active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              >
                <Map className="h-4 w-4 text-[#2E4F3A]" aria-hidden="true" />
                Mapa del día
              </button>
            </div>

            {/* Bottom Editorial Display Typography */}
            <div className="absolute bottom-4 left-4 right-4 text-[#FAF7F2]">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[#F0D68A] mb-1.5">
                <span className="whitespace-nowrap">
                  Día {dayIndex} · {day.weekday} {day.dayNum} {day.month}
                </span>
                <span className="opacity-60" aria-hidden="true">
                  ·
                </span>
                <span className="whitespace-nowrap text-white/95">
                  {visitedCount}/{dayPlaceIds.length} completados
                </span>
              </div>
              <h2 className="font-serif-editorial text-[1.85rem] sm:text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-white">
                {day.title}
              </h2>
              <p className="mt-1.5 text-[0.875rem] text-white/95 line-clamp-2 leading-snug max-w-[46ch]">
                {day.summary}
              </p>
            </div>
          </div>

          {/* Subtle Rhythm Row + "+ Notas" Pill */}
          <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#E8E1D5]">
            <div className="flex items-center gap-2 text-[0.875rem] font-medium text-[#525854] min-w-0">
              <Compass className="h-4 w-4 shrink-0 text-[#9E472A]" aria-hidden="true" />
              <span className="leading-snug">{day.stepsGoal}</span>
            </div>

            <button
              type="button"
              onClick={() => setNoteOpen((v) => !v)}
              aria-expanded={noteOpen}
              className={`inline-flex shrink-0 min-h-[44px] items-center gap-1.5 rounded-full px-4 text-[0.875rem] font-semibold transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                currentNote || noteOpen
                  ? 'bg-[#FBF3DC] border-[#8C6610] text-[#5C4307]'
                  : 'bg-white border-[#8A8377] text-[#171A18] hover:bg-[#F3EDE3]'
              }`}
            >
              {currentNote ? (
                <StickyNote className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              {currentNote ? 'Ver nota' : 'Notas'}
            </button>
          </div>

          {/* Expandable Personal Note */}
          {noteOpen && (
            <div className="rounded-2xl bg-white border border-[#E8E1D5] p-4 shadow-sm">
              <label
                htmlFor={`note-${day.id}`}
                className="block font-serif-editorial text-[1.15rem] font-semibold text-[#171A18] mb-2"
              >
                Notas del {day.weekday} {day.dayNum} {day.month}
              </label>
              <textarea
                id={`note-${day.id}`}
                name={`note-${day.id}`}
                value={currentNote}
                onChange={(e) => onChangeDayNote(day.id, e.target.value)}
                placeholder="Hora de vuelo, mesa confirmada, nombre del conductor…"
                rows={3}
                className="w-full rounded-xl border border-[#8A8377] bg-[#FAF7F2] px-3.5 py-2.5 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              />
              {storageError ? (
                <p role="alert" className="mt-1.5 text-[0.875rem] font-semibold text-[#7D2E14]">
                  No se pudo guardar en este navegador (modo privado o sin espacio).
                </p>
              ) : (
                <p className="mt-1.5 text-[0.875rem] font-semibold text-[#2E4F3A]">
                  ✓ Guardado automáticamente en el celular
                </p>
              )}
            </div>
          )}

          {/* Airy Timeline of Compact Photo Rows */}
          <div className="space-y-6">
            {day.moments.map((moment) => {
              if (moment.isMilestone) {
                const MilestoneIcon = MILESTONE_ICONS[moment.icon] || Luggage;
                return (
                  <div
                    key={moment.id}
                    className="flex items-start gap-3.5 rounded-[20px] bg-white border border-[#E8E1D5] px-4 py-3.5 shadow-[0_4px_14px_rgba(23,26,24,0.05)]"
                  >
                    <span
                      className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9F1EC] text-[#2E4F3A]"
                      aria-hidden="true"
                    >
                      <MilestoneIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="inline-block whitespace-nowrap rounded-full bg-[#F3EDE3] px-2.5 py-0.5 text-[0.875rem] font-bold tracking-[0.04em] text-[#9E472A] tabular-nums">
                        {moment.time}
                      </span>
                      <h3 className="mt-1.5 font-serif-editorial text-[1.15rem] font-semibold leading-snug text-[#171A18]">
                        {moment.label}
                      </h3>
                      {moment.note && (
                        <p className="mt-1 text-[0.875rem] text-[#525854] leading-snug">
                          {moment.note}
                        </p>
                      )}
                    </div>
                  </div>
                );
              }

              let activePlaceIds = moment.places || [];
              let activeOptionKey = null;

              if (moment.options) {
                activeOptionKey = dayChoices[moment.id] || moment.options[0].key;
                const opt =
                  moment.options.find((o) => o.key === activeOptionKey) || moment.options[0];
                activePlaceIds = opt.placeIds ? opt.placeIds : [opt.placeId];
              }

              return (
                <div key={moment.id} className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-0.5">
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-[#F3EDE3] px-2.5 py-0.5 text-[0.875rem] font-bold tracking-[0.04em] text-[#9E472A] tabular-nums">
                      {moment.time}
                    </span>
                    <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.08em] text-[#525854]">
                      {moment.label}
                    </h3>
                  </div>

                  {moment.note && (
                    <p className="px-0.5 text-[0.875rem] text-[#525854] leading-snug">
                      {moment.note}
                    </p>
                  )}

                  {/* Refined A / B Option Switcher */}
                  {moment.options && (
                    <div
                      className="flex gap-1.5 rounded-[16px] bg-[#EFE9DF] p-1 w-full"
                      role="group"
                      aria-label={`Elegir opción para ${moment.label}`}
                    >
                      {moment.options.map((opt) => {
                        const selected = opt.key === activeOptionKey;
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => onChooseOption(moment.id, opt.key)}
                            className={`flex-1 min-w-0 min-h-[44px] rounded-[12px] px-2 py-1.5 text-[0.875rem] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                              selected
                                ? 'bg-white text-[#171A18] shadow-sm'
                                : 'text-[#525854] hover:text-[#171A18]'
                            }`}
                          >
                            <span
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.75rem] font-bold ${
                                selected
                                  ? 'bg-[#9E472A] text-white'
                                  : 'bg-[#DFD7CA] text-[#171A18]'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <span className="truncate">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Compact Rows */}
                  <div className="space-y-2.5">
                    {activePlaceIds.map((pid) => (
                      <PlaceRow
                        key={pid}
                        place={PLACES[pid]}
                        isVisited={!!visited[pid]}
                        isReserved={!!reserved[pid]}
                        onOpen={onOpenPlace}
                        onToggleVisited={onToggleVisited}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
