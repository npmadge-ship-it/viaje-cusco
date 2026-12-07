import React, { useEffect, useRef } from 'react';
import { m, useDragControls, useReducedMotion } from 'motion/react';
import {
  X,
  MapPin,
  Clock,
  Ticket,
  Phone,
  MessageCircle,
  Check,
  AlertCircle,
  Umbrella,
  Navigation,
  CalendarCheck2,
  ChevronRight,
  Utensils,
  Globe
} from 'lucide-react';
import { PLACES, mapsUrl } from '../data/tripData';
import { zonePillStyle } from '../utils/zoneStyle';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function PlaceSheet({
  place,
  rainMode = false,
  isOnline = true,
  isVisited = false,
  isReserved = false,
  onClose,
  onToggleVisited,
  onToggleReserved,
  onLocateOnMap,
  onOpenPlace
}) {
  const dragControls = useDragControls();
  const prefersReducedMotion = useReducedMotion();
  const bodyRef = useRef(null);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Capture trigger focus once when sheet opens & restore when it closes
  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    return () => {
      cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      const prev = previousFocusRef.current;
      if (prev && prev.isConnected) {
        prev.focus();
      }
    };
  }, []);

  // Scroll to top and keep focus inside dialog when switching between nearby alternatives
  useEffect(() => {
    if (!place) return;
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    const focusTimer = requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.contains(document.activeElement)) {
        closeBtnRef.current?.focus();
      }
    });
    return () => cancelAnimationFrame(focusTimer);
  }, [place]);

  // Escape & Tab / Shift+Tab focus trap inside dialog
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!place) return null;

  const waMessage = encodeURIComponent(
    `Hola, quisiera consultar por una reserva para 2 personas en ${place.name}.`
  );
  const secondaryCount = [place.whatsapp, place.phone, place.website].filter(Boolean).length;
  const resolvedAlternatives = (place.nearbyAlternatives || [])
    .map((alt) => {
      const target = PLACES[alt.id];
      return target ? { ...alt, place: target } : null;
    })
    .filter(Boolean);

  return (
    <m.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.18 }}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#171A18]/50 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
      onClick={onClose}
    >
      <m.div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
        animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
        transition={
          prefersReducedMotion
            ? { duration: 0.01 }
            : { type: 'spring', damping: 32, stiffness: 360, mass: 0.9 }
        }
        drag={prefersReducedMotion ? false : 'y'}
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0 }}
        dragSnapToOrigin
        dragElastic={{ top: 0.05, bottom: 0.25 }}
        onDragEnd={(_, info) => {
          if (info.offset.y > 90 || info.velocity.y > 400) {
            onClose();
          }
        }}
        className="w-full max-w-[600px] max-h-[91vh] flex flex-col rounded-t-[32px] bg-[#FAF7F2] shadow-[0_-16px_48px_rgba(23,26,24,0.28)] overflow-hidden"
      >
        {/* Top Swipe Handle Bar (drag only here so inner iOS scroll stays untouched) */}
        <div
          onPointerDown={(e) => {
            if (!prefersReducedMotion && !e.target.closest('button')) {
              dragControls.start(e);
            }
          }}
          className="relative z-20 flex items-center justify-center min-h-[56px] px-5 shrink-0 bg-[#FAF7F2] border-b border-[#EFE8DC]/70 touch-none select-none cursor-grab active:cursor-grabbing"
        >
          <div className="h-1.5 w-12 rounded-full bg-[#CFC6B8]" aria-hidden="true" />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            onPointerDown={(e) => e.stopPropagation()}
            aria-label="Cerrar panel"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#EFE9DF] border border-[#8A8377] text-[#171A18] hover:bg-[#E5DDD0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div ref={bodyRef} className="overflow-y-auto overscroll-contain px-5 pt-4 pb-7 flex-1">
          {/* Framed Hero Photograph */}
          <div className="relative h-56 w-full overflow-hidden rounded-[22px] bg-[#E8E1D5] mb-5 ring-1 ring-black/5">
            <img
              src={place.photo}
              alt={place.name}
              width={720}
              height={448}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

            <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
              <span
                className={`rounded-full px-3 py-1 text-[0.7rem] font-bold tracking-wide shadow-sm ${zonePillStyle(
                  place.zone
                )}`}
              >
                {place.zone}
              </span>
              {place.rainSafe && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F2]/95 px-2.5 py-1 text-[0.7rem] font-bold text-[#334E5C] shadow-sm">
                  <Umbrella className="h-3.5 w-3.5" aria-hidden="true" />
                  Bajo techo
                </span>
              )}
            </div>

            {onLocateOnMap && place.coords && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLocateOnMap(place.id);
                }}
                className="absolute bottom-3 right-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FAF7F2]/95 hover:bg-white px-4 text-xs font-bold text-[#171A18] shadow-md backdrop-blur-sm active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              >
                <MapPin className="h-4 w-4 text-[#9E472A]" aria-hidden="true" />
                Ver pin en mapa
              </button>
            )}
          </div>

          {/* Editorial Headline & Italic Subhead */}
          <h2
            id="sheet-title"
            className="font-serif-editorial text-[1.95rem] font-semibold leading-[1.12] tracking-[-0.015em] text-[#171A18]"
          >
            {place.name}
          </h2>
          <p className="mt-1.5 font-serif-editorial italic text-[1.12rem] font-medium text-[#9E472A] leading-snug">
            {place.subtitle}
          </p>

          {(place.rating !== undefined || place.distanceTag) && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {place.rating != null && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF3DC] border border-[#B5892E] px-2.5 py-1 text-[0.875rem] font-bold text-[#5C4307] tabular-nums">
                  <span aria-hidden="true">★</span> {place.rating.toFixed(1)}
                  {place.reviewCount ? ` (${place.reviewCount} reseñas)` : ''}
                </span>
              )}
              {place.rating === null && (
                <span className="rounded-full bg-[#F3EDE3] border border-[#8A8377] px-2.5 py-1 text-[0.875rem] font-semibold text-[#454B47]">
                  Puntaje propio no verificado
                </span>
              )}
              {place.distanceTag && (
                <span
                  className={`rounded-full px-2.5 py-1 text-[0.875rem] font-semibold ${
                    place.distanceTag.startsWith('Solo ruta')
                      ? 'bg-[#FCECE7] text-[#7D2E14] border border-[#B05B3E]'
                      : 'bg-[#E9F1EC] text-[#21422C] border border-[#5D856B]'
                  }`}
                >
                  {place.distanceTag}
                </span>
              )}
            </div>
          )}

          {/* Editorial Narrative */}
          <p className="mt-3.5 text-[0.97rem] leading-[1.65] text-[#454B47]">
            {place.description}
          </p>

          {/* Rain Sanctuary Note */}
          {place.rainNote && (
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium ${
                rainMode
                  ? 'bg-[#E2ECF2] border border-[#B9CEDB] text-[#1F3642]'
                  : 'bg-[#E8EFF3] border border-[#CFDDE5] text-[#27404D]'
              }`}
            >
              <Umbrella className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#334E5C]" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Si llueve:</strong> {place.rainNote}
              </span>
            </div>
          )}

          {/* Important Alert */}
          {place.alert && (
            <div
              className={`mt-4 flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold ${
                place.alertType === 'important'
                  ? 'bg-[#FCECE7] text-[#7D2E14] border border-[#EFC7B8]'
                  : 'bg-[#FBF3DC] text-[#5C4307] border border-[#EBD69A]'
              }`}
            >
              <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{place.alert}</span>
            </div>
          )}

          {/* Hairline Metadata Ledger */}
          <div className="mt-5 rounded-2xl bg-white border border-[#E8E1D5] divide-y divide-[#F1ECE3]">
            <div className="flex items-start gap-3 px-4 py-3.5 text-[0.92rem]">
              <MapPin className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#2E4F3A]" aria-hidden="true" />
              <span className="text-[#171A18]">{place.address}</span>
            </div>
            <div className="flex items-start gap-3 px-4 py-3.5 text-[0.92rem]">
              <Clock className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#2E4F3A]" aria-hidden="true" />
              <span className="text-[#171A18]">{place.hours}</span>
            </div>
            {place.price && (
              <div className="flex items-start gap-3 px-4 py-3.5 text-[0.92rem]">
                <Ticket className="h-4.5 w-4.5 shrink-0 mt-0.5 text-[#2E4F3A]" aria-hidden="true" />
                <span className="text-[#171A18]">{place.price}</span>
              </div>
            )}
          </div>

          {/* Nearby Sit-Down Alternatives */}
          {resolvedAlternatives.length > 0 && (
            <div className="mt-5 rounded-2xl border border-[#E5DDD0] bg-[#F5EFE5] p-3.5">
              <div className="flex items-center gap-2 mb-2.5 px-0.5">
                <Utensils className="h-4 w-4 shrink-0 text-[#9E472A]" aria-hidden="true" />
                <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.06em] text-[#7D2E14]">
                  Si no quisieran comer acá, tienen esto cerca
                </h3>
              </div>
              <div className="space-y-2">
                {resolvedAlternatives.map((alt) => (
                  <button
                    key={alt.id}
                    type="button"
                    onClick={() => onOpenPlace && onOpenPlace(alt.id, { rainMode })}
                    className="w-full min-h-[54px] flex items-center justify-between gap-3 rounded-xl border border-[#8A8377] bg-white px-3.5 py-2.5 text-left hover:border-[#9E472A] active:scale-[0.99] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[0.95rem] font-semibold text-[#171A18] leading-snug">
                          {alt.place.name}
                        </span>
                        {alt.place.rating != null && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FBF3DC] border border-[#B5892E] px-2 py-0.5 text-[0.8125rem] font-bold text-[#5C4307] tabular-nums">
                            <span aria-hidden="true">★</span> {alt.place.rating.toFixed(1)}
                          </span>
                        )}
                      </div>
                      <p className="text-[0.875rem] text-[#525854] leading-snug mt-0.5">
                        {alt.note}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#595F5B]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quiet-Luxury Status Toggles */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {place.requiresReservation && (
              <button
                type="button"
                onClick={() => onToggleReserved(place.id)}
                aria-pressed={isReserved}
                className={`flex min-h-[52px] items-center justify-between rounded-2xl border px-4 py-2.5 text-[0.92rem] font-semibold transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                  isReserved
                    ? 'border-[#8C6610] bg-[#FBF3DC] text-[#5C4307]'
                    : 'border-[#8A8377] bg-white text-[#171A18]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck2 className="h-4.5 w-4.5 text-[#8C6610]" aria-hidden="true" />
                  {isReserved ? 'Reserva confirmada' : 'Marcar reservado'}
                </span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    isReserved
                      ? 'border-[#8C6610] bg-[#8C6610] text-white'
                      : 'border-[#8A8377] bg-white text-transparent'
                  }`}
                >
                  <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleVisited(place.id)}
              aria-pressed={isVisited}
              className={`flex min-h-[52px] items-center justify-between rounded-2xl border px-4 py-2.5 text-[0.92rem] font-semibold transition-colors active:scale-[0.985] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A] ${
                !place.requiresReservation ? 'sm:col-span-2' : ''
              } ${
                isVisited
                  ? 'border-[#2E4F3A] bg-[#E9F1EC] text-[#1F3C2A]'
                  : 'border-[#8A8377] bg-white text-[#171A18]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Check className="h-4.5 w-4.5 text-[#2E4F3A]" aria-hidden="true" />
                {isVisited ? 'Visitado' : 'Marcar como visitado'}
              </span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                  isVisited
                    ? 'border-[#2E4F3A] bg-[#2E4F3A] text-white'
                    : 'border-[#8A8377] bg-white text-transparent'
                }`}
              >
                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        {/* Sticky Balanced Bottom Action Bar */}
        <div className="shrink-0 border-t border-[#E8E1D5] bg-white/95 backdrop-blur-md px-5 py-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
          <div className="space-y-2">
            {!isOnline && (
              <p className="rounded-xl bg-[#FBF3DC] border border-[#B5892E] px-3 py-2 text-[0.875rem] font-medium text-[#5C4307] leading-snug">
                Sin señal: WhatsApp requiere datos; Google Maps funciona solo si descargaste el mapa
                de Cusco; las llamadas telefónicas sí funcionan.
              </p>
            )}

            <a
              href={mapsUrl(place.mapsQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2E4F3A] hover:bg-[#223C2B] px-4 text-[0.95rem] font-semibold text-white shadow-sm active:scale-[0.985] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <Navigation className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
              Abrir en Google Maps
            </a>

            {secondaryCount > 0 && (
              <div className={`grid gap-2 ${secondaryCount >= 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {place.whatsapp && (
                  <a
                    href={`https://wa.me/${place.whatsapp}?text=${waMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E9F3EC] hover:bg-[#DCECE1] border border-[#2E4F3A] px-3.5 text-sm font-semibold text-[#1E4F31] active:scale-[0.985] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    WhatsApp
                  </a>
                )}

                {place.phone && (
                  <a
                    href={`tel:${place.phone}`}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FAF7F2] hover:bg-[#EFE9DF] border border-[#8A8377] px-3.5 text-sm font-semibold text-[#171A18] active:scale-[0.985] transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{place.phoneDisplay || 'Llamar'}</span>
                  </a>
                )}

                {place.website && (
                  <a
                    href={place.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[46px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FAF7F2] hover:bg-[#EFE9DF] border border-[#8A8377] px-3.5 text-sm font-semibold text-[#171A18] active:scale-[0.985] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                      secondaryCount === 3 ? 'col-span-2' : ''
                    }`}
                  >
                    <Globe className="h-4 w-4 shrink-0 text-[#2E4F3A]" aria-hidden="true" />
                    Sitio web / Reservas
                  </a>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-xl text-[0.875rem] font-semibold text-[#525854] hover:bg-[#F3EDE3] hover:text-[#171A18] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              Cerrar ficha
            </button>
          </div>
        </div>
      </m.div>
    </m.div>
  );
}
