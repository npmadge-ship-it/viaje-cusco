import React, { useState } from 'react';
import {
  Check,
  AlertCircle,
  Car,
  ArrowRight,
  Phone,
  MessageCircle,
  RotateCcw,
  Plus,
  ChevronDown,
  KeyRound
} from 'lucide-react';
import {
  PLACES,
  TRANSFERS,
  TICKET_GUIDE,
  PRE_BOOKING_CHECKLIST,
  PACKING_DEFAULTS
} from '../data/tripData';
import PlaceRow from './PlaceRow';

export default function LogisticsView({
  visited,
  reserved,
  bookingChecks,
  packingChecks,
  customPacking,
  tripCodes,
  storageError = false,
  onOpenPlace,
  onToggleVisited,
  onToggleBooking,
  onTogglePacking,
  onAddPacking,
  onChangeTripCode,
  onRequestReset
}) {
  const [subTab, setSubTab] = useState('viaje');
  const [codesOpen, setCodesOpen] = useState(false);
  const [packInput, setPackInput] = useState('');

  const bookingDoneCount = PRE_BOOKING_CHECKLIST.filter((b) =>
    b.linkedPlace ? !!reserved[b.linkedPlace] : !!bookingChecks[b.id]
  ).length;

  const allPacking = [...PACKING_DEFAULTS, ...customPacking];
  const packingDoneCount = allPacking.filter((item) => !!packingChecks[item.id]).length;

  const filledCodesCount = [
    tripCodes?.flights,
    tripCodes?.hotelValle,
    tripCodes?.hotelCusco,
    tripCodes?.driverName || tripCodes?.driverPhone
  ].filter((v) => Boolean(v && v.trim())).length;

  const rawDriverPhone = (tripCodes?.driverPhone || '').trim();
  const cleanDriverDigits = rawDriverPhone.replace(/\D/g, '');
  const driverWaNumber =
    cleanDriverDigits.length === 9 ? `51${cleanDriverDigits}` : cleanDriverDigits;

  const handlePackSubmit = (e) => {
    e.preventDefault();
    const val = packInput.trim();
    if (!val) return;
    onAddPacking(val);
    setPackInput('');
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[#2E4F3A]">
          Conserjería &amp; Reservas
        </p>
        <h2 className="font-serif-editorial text-[1.85rem] font-semibold leading-tight text-[#171A18]">
          Logística del Viaje
        </h2>
      </div>

      {/* Editorial Underlined Sub-Tabs (2 clean tabs: Hoteles & Rutas, Checklists) */}
      <div
        className="flex gap-6 border-b border-[#E8E1D5]"
        role="tablist"
        aria-label="Secciones de logística"
      >
        {[
          { key: 'viaje', label: 'Hoteles & Rutas' },
          { key: 'checklists', label: 'Checklists' }
        ].map((t) => {
          const active = subTab === t.key;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSubTab(t.key)}
              className={`min-h-[44px] inline-flex items-center pb-1 text-[0.95rem] font-semibold transition-colors relative cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                active ? 'text-[#171A18]' : 'text-[#525854] hover:text-[#171A18]'
              }`}
            >
              {t.label}
              {active && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#9E472A]" />
              )}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: HOTELES, TRASLADOS & ENTRADAS */}
      {subTab === 'viaje' && (
        <div className="space-y-7">
          {/* Discreet Editable Accordion: Códigos de reserva y chofer */}
          <div className="rounded-[22px] bg-white border border-[#8A8377] overflow-hidden shadow-[0_2px_12px_rgba(23,26,24,0.03)]">
            <button
              type="button"
              onClick={() => setCodesOpen((v) => !v)}
              aria-expanded={codesOpen}
              aria-controls="trip-codes-panel"
              className="w-full min-h-[54px] flex items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer hover:bg-[#FAF7F2]/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EDE3] text-[#9E472A]">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-semibold text-[#171A18]">
                    Códigos de reserva y chofer
                  </span>
                  <span className="block text-[0.875rem] text-[#525854]">
                    {filledCodesCount > 0
                      ? `${filledCodesCount}/4 datos guardados en el celular`
                      : 'Vuelos, hoteles y contacto del chofer privado'}
                  </span>
                </span>
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#525854] transition-transform duration-200 ${
                  codesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {codesOpen && (
              <div
                id="trip-codes-panel"
                className="border-t border-[#EFE8DC] bg-[#FAF7F2]/60 px-4 py-4 space-y-3.5"
              >
                <div>
                  <label
                    htmlFor="code-flights"
                    className="block text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#525854] mb-1.5"
                  >
                    Vuelos (código / hora)
                  </label>
                  <textarea
                    id="code-flights"
                    name="flights"
                    rows={2}
                    autoComplete="off"
                    value={tripCodes?.flights || ''}
                    onChange={(e) => onChangeTripCode('flights', e.target.value)}
                    placeholder="Ida: LA 2292 (19 Ene · 08:00) · Vuelta: LA 2357 (24 Ene · 14:20)"
                    className="w-full rounded-xl border border-[#8A8377] bg-white px-3.5 py-2.5 text-[0.95rem] leading-snug text-[#171A18] placeholder:text-[#595F5B] resize-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="code-hotel-valle"
                      className="block text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#525854] mb-1.5"
                    >
                      Reserva Casa Andina Valle
                    </label>
                    <input
                      id="code-hotel-valle"
                      name="hotelValle"
                      type="text"
                      autoComplete="off"
                      value={tripCodes?.hotelValle || ''}
                      onChange={(e) => onChangeTripCode('hotelValle', e.target.value)}
                      placeholder="Ej. #CA-847291"
                      className="w-full min-h-[46px] rounded-xl border border-[#8A8377] bg-white px-3.5 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="code-hotel-cusco"
                      className="block text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#525854] mb-1.5"
                    >
                      Reserva Casa Andina Cusco
                    </label>
                    <input
                      id="code-hotel-cusco"
                      name="hotelCusco"
                      type="text"
                      autoComplete="off"
                      value={tripCodes?.hotelCusco || ''}
                      onChange={(e) => onChangeTripCode('hotelCusco', e.target.value)}
                      placeholder="Ej. #CA-902145"
                      className="w-full min-h-[46px] rounded-xl border border-[#8A8377] bg-white px-3.5 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="code-driver-name"
                      className="block text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#525854] mb-1.5"
                    >
                      Chofer privado (nombre)
                    </label>
                    <input
                      id="code-driver-name"
                      name="driverName"
                      type="text"
                      autoComplete="off"
                      value={tripCodes?.driverName || ''}
                      onChange={(e) => onChangeTripCode('driverName', e.target.value)}
                      placeholder="Ej. Carlos Quispe"
                      className="w-full min-h-[46px] rounded-xl border border-[#8A8377] bg-white px-3.5 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="code-driver-phone"
                      className="block text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-[#525854] mb-1.5"
                    >
                      WhatsApp del chofer
                    </label>
                    <input
                      id="code-driver-phone"
                      name="driverPhone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="off"
                      value={tripCodes?.driverPhone || ''}
                      onChange={(e) => onChangeTripCode('driverPhone', e.target.value)}
                      placeholder="Ej. +51 984 123 456"
                      className="w-full min-h-[46px] rounded-xl border border-[#8A8377] bg-white px-3.5 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    />
                  </div>
                </div>

                {cleanDriverDigits.length >= 6 && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <a
                      href={`https://wa.me/${driverWaNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp al chofer ${tripCodes?.driverName || 'privado'}`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9F3EC] border border-[#2E4F3A] px-3 text-sm font-semibold text-[#1E4F31] hover:bg-[#DCECE1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:${rawDriverPhone.replace(/[^\d+]/g, '')}`}
                      aria-label={`Llamar al chofer ${tripCodes?.driverName || 'privado'}`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-[#8A8377] px-3 text-sm font-semibold text-[#171A18] hover:bg-[#F3EDE3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Llamar
                    </a>
                  </div>
                )}

                {storageError ? (
                  <p role="alert" className="text-[0.875rem] font-semibold text-[#7D2E14]">
                    No se pudo guardar en este navegador (modo privado o sin espacio).
                  </p>
                ) : (
                  <p className="text-[0.875rem] font-semibold text-[#2E4F3A]">
                    ✓ Guardado automáticamente en el celular
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Hoteles Confirmados */}
          <div className="space-y-2.5">
            <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.1em] text-[#525854] px-0.5">
              Hoteles Confirmados
            </h3>
            <PlaceRow
              place={PLACES['hotel-valle']}
              showZone
              isVisited={!!visited['hotel-valle']}
              isReserved={!!reserved['hotel-valle']}
              onOpen={onOpenPlace}
              onToggleVisited={onToggleVisited}
            />
            <PlaceRow
              place={PLACES['hotel-cusco']}
              showZone
              isVisited={!!visited['hotel-cusco']}
              isReserved={!!reserved['hotel-cusco']}
              onOpen={onOpenPlace}
              onToggleVisited={onToggleVisited}
            />
            <div className="flex items-start gap-2.5 rounded-2xl bg-[#FCECE7] border border-[#EFC7B8] px-4 py-3 text-[0.875rem] font-medium text-[#7D2E14] leading-snug">
              <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Casa Andina Cusco:</strong> sin ascensor (pedir 1er piso),{' '}
                <strong>solo tarjeta (no acepta efectivo)</strong>, check-out 10:00 y dar siempre
                la dirección &ldquo;Plazoleta Limacpampa Chico 473&rdquo; (no confundir con el nuevo
                Casa Andina El Mercado en Siete Cuartones). En el Valle, consultar late check-out.
              </span>
            </div>
          </div>

          {/* Perforated Editorial Transfer Passes */}
          <div className="space-y-3">
            <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.1em] text-[#525854] px-0.5">
              Traslados Privados Confirmados
            </h3>
            <div className="space-y-3">
              {TRANSFERS.map((tr) => (
                <div
                  key={tr.id}
                  className="rounded-[22px] bg-white border border-[#E8E1D5] overflow-hidden shadow-[0_3px_14px_rgba(23,26,24,0.035)]"
                >
                  <div className="px-4 pt-4 pb-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171A18] px-2.5 py-0.5 text-[0.75rem] font-bold tracking-[0.08em] text-[#E8CB80]">
                        <Car className="h-3.5 w-3.5" aria-hidden="true" />
                        {tr.code}
                      </span>
                      <span className="text-[0.875rem] font-bold text-[#9E472A]">{tr.date}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-serif-editorial text-[1.22rem] font-semibold leading-snug text-[#171A18]">
                      <span>{tr.from}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#9E472A]" aria-hidden="true" />
                      <span>{tr.to}</span>
                    </div>
                  </div>

                  <div className="ticket-divider px-4 py-3 bg-[#FAF7F2]/75">
                    <p className="text-[0.875rem] font-semibold text-[#454B47] leading-snug">
                      {tr.stops}
                    </p>
                    <p className="mt-1 text-[0.875rem] text-[#525854] leading-snug">{tr.tip}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl bg-[#FBF3DC] border border-[#EBD69A] px-4 py-3 text-[0.875rem] font-medium text-[#5C4307] leading-snug">
              <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>Transporte por día:</strong> El <strong>chofer privado solo opera los Días 1 (Mar 19), 5 (Sáb 23) y 6 (Dom 24)</strong> — confirmar horarios exactos un día antes. Los{' '}
                <strong>Días 2, 3 y 4 en el Valle Sagrado</strong> no hay chofer privado: coordinar{' '}
                <strong>taxis seguros en recepción de Casa Andina Valle</strong>.
              </span>
            </div>
          </div>

          {/* DNI Ticket Ledger */}
          <div className="space-y-3">
            <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.1em] text-[#525854] px-0.5">
              Entradas con DNI (Tarifas Nacionales)
            </h3>

            <div className="rounded-2xl bg-[#E9F1EC] border border-[#C6DEC9] px-4 py-3.5 text-[0.875rem] text-[#21422C] leading-snug">
              <strong className="block font-serif-editorial text-[1.15rem] mb-0.5">
                No necesitan Boleto Turístico (BTC) en todo el viaje
              </strong>
              Ninguna parada requiere BTC. Llevar siempre el DNI físico original y efectivo en soles
              para Qorikancha (S/ 15–20, solo efectivo), Jardín Botánico de Písac (S/ 6–10, solo
              efectivo) y Museo Inkariy (tarifa nacional 18–64 años: S/ 27–37.50 · 65+: S/ 13–16).
            </div>

            <div className="rounded-[20px] bg-white border border-[#E8E1D5] divide-y divide-[#F1ECE3] overflow-hidden">
              {TICKET_GUIDE.map((t) => (
                <div key={t.name} className="flex items-center justify-between gap-3 px-4 py-3.5">
                  <div className="min-w-0">
                    <p className="text-[0.95rem] font-semibold text-[#171A18]">{t.name}</p>
                    <p className="text-[0.875rem] text-[#525854] mt-0.5 leading-snug">{t.note}</p>
                  </div>
                  <span className="font-serif-editorial text-[1.3rem] font-semibold text-[#9E472A] shrink-0 tabular-nums">
                    {t.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: CHECKLISTS */}
      {subTab === 'checklists' && (
        <div className="space-y-7">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.1em] text-[#525854]">
                Reservas Previas
              </h3>
              <span className="rounded-full bg-[#E9F1EC] px-2.5 py-0.5 text-[0.875rem] font-bold text-[#2E4F3A] tabular-nums">
                {bookingDoneCount}/{PRE_BOOKING_CHECKLIST.length}
              </span>
            </div>

            <div className="rounded-[20px] bg-white border border-[#E8E1D5] divide-y divide-[#F1ECE3] overflow-hidden">
              {PRE_BOOKING_CHECKLIST.map((item) => {
                const done = item.linkedPlace
                  ? !!reserved[item.linkedPlace]
                  : !!bookingChecks[item.id];
                const waText = encodeURIComponent(
                  `Hola, quisiera consultar por una reserva para 2 personas (${item.title}).`
                );
                return (
                  <div
                    key={item.id}
                    className={`px-4 py-3.5 transition-colors ${
                      done ? 'bg-[#F5F8F5]' : 'hover:bg-[#FAF7F2]/60'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={done}
                      onClick={() => onToggleBooking(item.id, item.linkedPlace)}
                      className="flex w-full items-start gap-3 text-left cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          done
                            ? 'border-[#2E4F3A] bg-[#2E4F3A] text-white'
                            : 'border-[#8A8377] bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block text-[0.95rem] font-semibold leading-snug ${
                            done ? 'line-through text-[#595F5B]' : 'text-[#171A18]'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="block text-[0.875rem] text-[#525854] mt-0.5 leading-snug">
                          {item.sub}
                        </span>
                      </span>
                    </button>

                    {(item.whatsapp || item.phone) && (
                      <div className="mt-2.5 pl-9 flex flex-wrap gap-2">
                        {item.whatsapp && (
                          <a
                            href={`https://wa.me/${item.whatsapp}?text=${waText}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`WhatsApp a ${item.title}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#E9F3EC] border border-[#2E4F3A] px-4 text-[0.875rem] font-semibold text-[#1E4F31] hover:bg-[#DCECE1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E4F3A]"
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                            WhatsApp
                          </a>
                        )}
                        {item.phone && (
                          <a
                            href={`tel:${item.phone}`}
                            aria-label={`Llamar a ${item.title}`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F3EDE3] border border-[#8A8377] px-4 text-[0.875rem] font-semibold text-[#171A18] hover:bg-[#E8DFD1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                          >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            Llamar
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-0.5">
              <h3 className="text-[0.875rem] font-bold uppercase tracking-[0.1em] text-[#525854]">
                Equipaje Enero (Capas + Lluvia)
              </h3>
              <span className="rounded-full bg-[#E9F1EC] px-2.5 py-0.5 text-[0.875rem] font-bold text-[#2E4F3A] tabular-nums">
                {packingDoneCount}/{allPacking.length}
              </span>
            </div>

            <div className="rounded-[20px] bg-white border border-[#E8E1D5] divide-y divide-[#F1ECE3] overflow-hidden">
              {allPacking.map((item) => {
                const done = !!packingChecks[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={done}
                    onClick={() => onTogglePacking(item.id)}
                    className={`flex w-full items-start gap-3 px-4 py-3.5 text-left cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E4F3A] ${
                      done ? 'bg-[#F5F8F5]' : 'hover:bg-[#FAF7F2]'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        done
                          ? 'border-[#2E4F3A] bg-[#2E4F3A] text-white'
                          : 'border-[#8A8377] bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-[0.95rem] font-semibold leading-snug ${
                          done ? 'line-through text-[#595F5B]' : 'text-[#171A18]'
                        }`}
                      >
                        {item.title}
                      </span>
                      {item.sub && (
                        <span className="block text-[0.875rem] text-[#525854] mt-0.5 leading-snug">
                          {item.sub}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handlePackSubmit} className="flex gap-2">
              <label htmlFor="packing-input" className="sr-only">
                Agregar artículo a la maleta
              </label>
              <input
                id="packing-input"
                name="packingItem"
                type="text"
                autoComplete="off"
                value={packInput}
                onChange={(e) => setPackInput(e.target.value)}
                placeholder="Agregar artículo a la maleta…"
                className="flex-1 min-h-[48px] rounded-2xl border border-[#8A8377] bg-white px-4 text-[0.95rem] text-[#171A18] placeholder:text-[#595F5B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              />
              <button
                type="submit"
                className="min-h-[48px] inline-flex items-center gap-1.5 rounded-2xl bg-[#171A18] hover:bg-[#2F3431] px-4 text-sm font-semibold text-white cursor-pointer active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Añadir
              </button>
            </form>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onRequestReset}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-2xl border border-[#9E472A] bg-white hover:bg-[#FCECE7] text-sm font-semibold text-[#9E472A] cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Restaurar checks
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
