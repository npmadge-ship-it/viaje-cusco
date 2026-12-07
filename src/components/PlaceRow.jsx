import React from 'react';
import { Check, Umbrella, ChevronRight } from 'lucide-react';
import { zonePillStyle } from '../utils/zoneStyle';

export default function PlaceRow({
  place,
  time,
  rainMode = false,
  isVisited = false,
  isReserved = false,
  onOpen,
  onToggleVisited,
  showZone = false,
  headingLevel = 'h4'
}) {
  if (!place) return null;

  const oneLine = rainMode && place.rainNote ? place.rainNote : place.subtitle;
  const HeadingTag = headingLevel === 'h3' ? 'h3' : 'h4';

  return (
    <div
      className={`group flex items-center gap-1.5 rounded-[20px] p-2.5 transition-colors duration-200 border ${
        isVisited
          ? 'bg-[#F4F7F4] border-[#DAE5DD]'
          : 'bg-white border-[#EAE3D7] hover:border-[#D7CCBC] shadow-[0_2px_12px_rgba(23,26,24,0.03)]'
      }`}
    >
      {/* Primary Interactive Button: Open Place Sheet */}
      <button
        type="button"
        onClick={() => onOpen(place.id, { rainMode })}
        className="flex min-w-0 flex-1 items-center gap-3.5 rounded-[14px] p-0.5 text-left cursor-pointer active:scale-[0.99] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
      >
        {/* Editorial Thumbnail (68x68) */}
        <div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-[15px] bg-[#EFE9DF] ring-1 ring-black/5">
          <img
            src={place.photo}
            alt={place.name}
            width={68}
            height={68}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {place.rainSafe && (
            <span
              title="Bajo techo"
              aria-hidden="true"
              className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF7F2]/95 text-[#334E5C] shadow-sm"
            >
              <Umbrella className="h-3 w-3" />
            </span>
          )}
        </div>

        {/* Copy: Metadata + Up to 2-line Name + Subtitle */}
        <div className="min-w-0 flex-1">
          {(time ||
            showZone ||
            place.rating !== undefined ||
            place.distanceTag ||
            place.requiresReservation) && (
            <div className="mb-1 flex items-center gap-1.5 flex-wrap">
              {time && (
                <span className="text-[0.875rem] font-bold tracking-[0.04em] text-[#9E472A] tabular-nums">
                  {time}
                </span>
              )}
              {time &&
                (showZone ||
                  place.rating !== undefined ||
                  place.distanceTag ||
                  place.requiresReservation) && (
                  <span className="text-[0.75rem] text-[#595F5B]" aria-hidden="true">
                    ·
                  </span>
                )}
              {showZone && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.75rem] font-semibold tracking-wide ${zonePillStyle(
                    place.zone
                  )}`}
                >
                  {place.zone}
                </span>
              )}
              {place.rating != null && (
                <span
                  className="inline-flex items-center gap-0.5 rounded-full bg-[#FBF3DC] border border-[#B5892E] px-2 py-0.5 text-[0.875rem] font-bold text-[#5C4307] tabular-nums leading-tight"
                  aria-label={`Puntaje ${place.rating.toFixed(1)} estrellas${
                    place.reviewCount ? `, ${place.reviewCount} reseñas` : ''
                  }`}
                >
                  <span aria-hidden="true">★</span> {place.rating.toFixed(1)}
                  {place.reviewCount ? ` (${place.reviewCount})` : ''}
                </span>
              )}
              {place.rating === null && (
                <span className="rounded-full bg-[#F3EDE3] border border-[#8A8377] px-2 py-0.5 text-[0.8125rem] font-semibold text-[#454B47] leading-tight">
                  Sin puntaje propio
                </span>
              )}
              {place.distanceTag && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.8125rem] font-semibold leading-tight ${
                    place.distanceTag.startsWith('Solo ruta')
                      ? 'bg-[#FCECE7] text-[#7D2E14] border border-[#B05B3E]'
                      : 'bg-[#E9F1EC] text-[#21422C] border border-[#5D856B]'
                  }`}
                >
                  {place.distanceTag}
                </span>
              )}
              {place.requiresReservation && (
                <span
                  className={`inline-flex items-center gap-1 text-[0.875rem] font-semibold leading-tight ${
                    isReserved ? 'text-[#2E4F3A]' : 'text-[#73510A]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isReserved ? 'bg-[#2E4F3A]' : 'bg-[#B5892E]'
                    }`}
                  />
                  {isReserved ? 'Reservado' : 'Reservar'}
                </span>
              )}
            </div>
          )}

          <HeadingTag
            className={`line-clamp-2 text-base font-semibold tracking-[-0.01em] leading-snug ${
              isVisited ? 'text-[#2E4F3A]' : 'text-[#171A18]'
            }`}
          >
            {place.name}
          </HeadingTag>

          <p className="line-clamp-2 text-[0.875rem] text-[#525854] leading-snug mt-0.5">
            {oneLine}
          </p>
        </div>
      </button>

      {/* Sibling Check Ring Button (no nested interactive controls) */}
      <div className="flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={() => onToggleVisited(place.id)}
          aria-label={isVisited ? `Desmarcar ${place.name}` : `Marcar ${place.name} como visitado`}
          aria-pressed={isVisited}
          className="flex h-11 w-11 items-center justify-center rounded-full transition-transform active:scale-90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
        >
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 transition-colors ${
              isVisited
                ? 'border-[#2E4F3A] bg-[#2E4F3A] text-white shadow-sm'
                : 'border-[#8A8377] bg-[#FAF7F2] text-transparent hover:border-[#9E472A]'
            }`}
          >
            <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
          </span>
        </button>
        <ChevronRight className="h-4 w-4 text-[#595F5B] -ml-1.5 hidden sm:block" aria-hidden="true" />
      </div>
    </div>
  );
}
