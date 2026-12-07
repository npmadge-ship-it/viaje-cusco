import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { CalendarDays, MapPin, Compass, Briefcase } from 'lucide-react';
import { DEFAULT_DAY_CHOICES, PLACES, STORAGE_KEY } from './data/tripData';
import ItineraryView from './components/ItineraryView';
import GuideView from './components/GuideView';
import LogisticsView from './components/LogisticsView';
import PlaceSheet from './components/PlaceSheet';

const MapView = lazy(() => import('./components/MapView'));
const loadMotionFeatures = () => import('./utils/motionFeatures').then((res) => res.default);

const DEFAULT_TRIP_CODES = {
  flights: 'Ida: LA 2292 (19 Ene · 08:00) · Vuelta: LA 2357 (24 Ene · 14:20)',
  hotelValle: '',
  hotelCusco: '',
  driverName: '',
  driverPhone: ''
};

const defaultState = () => ({
  activeTab: 'itinerario',
  activeDay: 'd1',
  largeText: false,
  visited: {},
  reserved: {},
  dayChoices: { ...DEFAULT_DAY_CHOICES },
  dayNotes: {},
  bookingChecks: {},
  packingChecks: {},
  customPacking: [],
  tripCodes: { ...DEFAULT_TRIP_CODES }
});

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...parsed,
      activeTab: ['itinerario', 'mapa', 'guia', 'logistica'].includes(parsed.activeTab)
        ? parsed.activeTab
        : 'itinerario',
      dayChoices: { ...base.dayChoices, ...(parsed.dayChoices || {}) },
      visited: parsed.visited || {},
      reserved: parsed.reserved || {},
      dayNotes: parsed.dayNotes || {},
      bookingChecks: parsed.bookingChecks || {},
      packingChecks: parsed.packingChecks || {},
      customPacking: Array.isArray(parsed.customPacking) ? parsed.customPacking : [],
      tripCodes: { ...DEFAULT_TRIP_CODES, ...(parsed.tripCodes || {}) }
    };
  } catch {
    return defaultState();
  }
}

export default function App() {
  const [state, setState] = useState(loadInitialState);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true
  );
  const [sheetState, setSheetState] = useState({ placeId: null, rainMode: false });
  const [mapFocus, setMapFocus] = useState({ placeId: null, filter: 'Todos', key: 0 });
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('text-large', !!state.largeText);
  }, [state.largeText]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const showToast = useCallback((msg) => setToast(msg), []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const switchTab = (tab) => {
    setState((s) => ({ ...s, activeTab: tab }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenPlace = useCallback((placeId, opts = {}) => {
    setSheetState({ placeId, rainMode: !!opts.rainMode });
  }, []);

  const handleCloseSheet = useCallback(() => {
    setSheetState({ placeId: null, rainMode: false });
  }, []);

  const handleToggleVisited = useCallback(
    (placeId) => {
      setState((s) => {
        const next = !s.visited[placeId];
        showToast(next ? 'Marcado como visitado' : 'Desmarcado');
        return { ...s, visited: { ...s.visited, [placeId]: next } };
      });
    },
    [showToast]
  );

  const handleToggleReserved = useCallback(
    (placeId) => {
      setState((s) => {
        const next = !s.reserved[placeId];
        showToast(next ? 'Reserva confirmada' : 'Reserva pendiente');
        return { ...s, reserved: { ...s.reserved, [placeId]: next } };
      });
    },
    [showToast]
  );

  const handleChooseOption = useCallback(
    (momentId, choiceKey) => {
      setState((s) => ({
        ...s,
        dayChoices: { ...s.dayChoices, [momentId]: choiceKey }
      }));
      showToast(`Opción ${choiceKey} seleccionada`);
    },
    [showToast]
  );

  const handleChangeDayNote = useCallback((dayId, value) => {
    setState((s) => ({
      ...s,
      dayNotes: { ...s.dayNotes, [dayId]: value }
    }));
  }, []);

  const handleChangeTripCode = useCallback((field, value) => {
    setState((s) => ({
      ...s,
      tripCodes: { ...s.tripCodes, [field]: value }
    }));
  }, []);

  const handleToggleBooking = useCallback((id, linkedPlace) => {
    setState((s) => {
      if (linkedPlace) {
        return {
          ...s,
          reserved: { ...s.reserved, [linkedPlace]: !s.reserved[linkedPlace] }
        };
      }
      return {
        ...s,
        bookingChecks: { ...s.bookingChecks, [id]: !s.bookingChecks[id] }
      };
    });
  }, []);

  const handleTogglePacking = useCallback((id) => {
    setState((s) => ({
      ...s,
      packingChecks: { ...s.packingChecks, [id]: !s.packingChecks[id] }
    }));
  }, []);

  const handleAddPacking = useCallback(
    (title) => {
      setState((s) => ({
        ...s,
        customPacking: [
          ...s.customPacking,
          { id: 'pack-custom-' + Date.now(), title, sub: 'Agregado por ustedes' }
        ]
      }));
      showToast('Agregado al equipaje');
    },
    [showToast]
  );

  const handleConfirmReset = () => {
    setState((s) => ({
      ...s,
      visited: {},
      reserved: {},
      bookingChecks: {},
      packingChecks: {}
    }));
    setResetModalOpen(false);
    showToast('Todos los checks fueron restaurados');
  };

  const handleOpenDayMap = useCallback((dayId) => {
    setState((s) => ({ ...s, activeDay: dayId, activeTab: 'mapa' }));
    setMapFocus((f) => ({ placeId: null, filter: 'Día actual', key: f.key + 1 }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleLocateOnMap = useCallback((placeId) => {
    setMapFocus((f) => ({ placeId, filter: 'Todos', key: f.key + 1 }));
    setState((s) => ({ ...s, activeTab: 'mapa' }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleClearMapFocus = useCallback(() => {
    setMapFocus((f) => (f.placeId === null ? f : { ...f, placeId: null }));
  }, []);

  useEffect(() => {
    if (!resetModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setResetModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resetModalOpen]);

  const activeSheetPlace = sheetState.placeId ? PLACES[sheetState.placeId] : null;

  const navItems = [
    { id: 'itinerario', label: 'Itinerario', Icon: CalendarDays },
    { id: 'mapa', label: 'Mapa', Icon: MapPin },
    { id: 'guia', label: 'Guía', Icon: Compass },
    { id: 'logistica', label: 'Logística', Icon: Briefcase }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadMotionFeatures} strict>
        <div className="min-h-screen bg-[#EFEAE1] flex justify-center">
          <div className="paper-canvas w-full max-w-[600px] min-h-screen shadow-[0_0_60px_rgba(23,26,24,0.09)] relative pb-[124px]">
            {/* Quiet Luxury Masthead */}
            <header className="sticky top-0 z-30 bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#E8E1D5] px-5 pt-[calc(12px+env(safe-area-inset-top,0px))] pb-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#9E472A]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        isOnline ? 'bg-[#2E4F3A]' : 'bg-[#B5892E]'
                      }`}
                    />
                    {isOnline ? (
                      <>
                        <span>Valle &amp; Cusco ·</span>
                        <span className="whitespace-nowrap">19–24 Ene</span>
                      </>
                    ) : (
                      <span>Sin conexión · 19–24 Ene</span>
                    )}
                  </div>
                  <h1 className="font-serif-editorial text-[1.68rem] font-semibold leading-none tracking-[-0.015em] text-[#171A18] mt-1">
                    Cuaderno de Viaje
                  </h1>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setState((s) => {
                      const next = !s.largeText;
                      showToast(next ? 'Lectura amplia activada' : 'Lectura estándar');
                      return { ...s, largeText: next };
                    });
                  }}
                  aria-label={state.largeText ? 'A− Lectura estándar' : 'A+ Agrandar lectura'}
                  aria-pressed={state.largeText}
                  className={`min-h-[44px] min-w-[44px] shrink-0 rounded-full px-3 text-[0.8125rem] font-bold border transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                    state.largeText
                      ? 'bg-[#171A18] border-[#171A18] text-[#FAF7F2]'
                      : 'bg-white border-[#DDD5C8] text-[#171A18]'
                  }`}
                >
                  {state.largeText ? 'A−' : 'A+'}
                </button>
              </div>
            </header>

            {/* Main Content with Subtle 160ms Tab Transition */}
            <main className="px-4 pt-5 pb-6">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={state.activeTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  {state.activeTab === 'itinerario' && (
                    <ItineraryView
                      activeDayId={state.activeDay}
                      onSelectDay={(id) => setState((s) => ({ ...s, activeDay: id }))}
                      dayChoices={state.dayChoices}
                      onChooseOption={handleChooseOption}
                      visited={state.visited}
                      reserved={state.reserved}
                      dayNotes={state.dayNotes}
                      onChangeDayNote={handleChangeDayNote}
                      onOpenPlace={handleOpenPlace}
                      onToggleVisited={handleToggleVisited}
                      onOpenDayMap={handleOpenDayMap}
                    />
                  )}

                  {state.activeTab === 'mapa' && (
                    <Suspense
                      fallback={
                        <div className="flex h-[56vh] min-h-[390px] items-center justify-center rounded-[26px] border border-[#E4DDD2] bg-white text-sm font-semibold text-[#525854]">
                          Cargando mapa interactivo…
                        </div>
                      }
                    >
                      <MapView
                        key={mapFocus.key}
                        activeDayId={state.activeDay}
                        dayChoices={state.dayChoices}
                        visited={state.visited}
                        focusPlaceId={mapFocus.placeId}
                        initialFilter={mapFocus.filter}
                        onClearFocus={handleClearMapFocus}
                        onOpenPlace={handleOpenPlace}
                      />
                    </Suspense>
                  )}

                  {state.activeTab === 'guia' && (
                    <GuideView
                      visited={state.visited}
                      reserved={state.reserved}
                      onOpenPlace={handleOpenPlace}
                      onToggleVisited={handleToggleVisited}
                    />
                  )}

                  {state.activeTab === 'logistica' && (
                    <LogisticsView
                      visited={state.visited}
                      reserved={state.reserved}
                      bookingChecks={state.bookingChecks}
                      packingChecks={state.packingChecks}
                      customPacking={state.customPacking}
                      tripCodes={state.tripCodes}
                      onOpenPlace={handleOpenPlace}
                      onToggleVisited={handleToggleVisited}
                      onToggleBooking={handleToggleBooking}
                      onTogglePacking={handleTogglePacking}
                      onAddPacking={handleAddPacking}
                      onChangeTripCode={handleChangeTripCode}
                      onRequestReset={() => setResetModalOpen(true)}
                    />
                  )}
                </m.div>
              </AnimatePresence>
            </main>

            {/* Floating Warm-Ivory Bottom Navigation Dock (4 tabs) */}
            <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] z-40 px-3 pb-[calc(10px+env(safe-area-inset-bottom,0px))] pt-1 pointer-events-none">
              <nav
                aria-label="Navegación principal"
                className="pointer-events-auto grid grid-cols-4 items-center rounded-[28px] bg-white/95 backdrop-blur-xl border border-[#E5DDD0] p-1.5 shadow-[0_12px_34px_rgba(23,26,24,0.14)]"
              >
                {navItems.map(({ id, label, Icon }) => {
                  const active = state.activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => switchTab(id)}
                      className={`flex flex-col items-center justify-center gap-1 min-h-[54px] rounded-[22px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                        active
                          ? 'bg-[#171A18] text-[#FAF7F2] shadow-sm'
                          : 'text-[#525854] hover:text-[#171A18]'
                      }`}
                    >
                      <Icon className="h-[19px] w-[19px] stroke-[1.9]" aria-hidden="true" />
                      <span className="text-[0.6875rem] font-semibold leading-none">{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Luxury Editorial Bottom Sheet with Swipe-to-Dismiss */}
            <AnimatePresence>
              {activeSheetPlace && (
                <PlaceSheet
                  key={activeSheetPlace.id}
                  place={activeSheetPlace}
                  rainMode={sheetState.rainMode}
                  isVisited={!!state.visited[activeSheetPlace.id]}
                  isReserved={!!state.reserved[activeSheetPlace.id]}
                  onClose={handleCloseSheet}
                  onToggleVisited={handleToggleVisited}
                  onToggleReserved={handleToggleReserved}
                  onLocateOnMap={handleLocateOnMap}
                  onOpenPlace={handleOpenPlace}
                />
              )}
            </AnimatePresence>

            {/* Restore Checks Modal */}
            {resetModalOpen && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-[#171A18]/50 backdrop-blur-[3px] p-5 animate-fade-in"
                role="dialog"
                aria-modal="true"
                aria-labelledby="reset-modal-title"
                onClick={() => setResetModalOpen(false)}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-[380px] rounded-[28px] bg-[#FAF7F2] p-6 shadow-2xl border border-[#E8E1D5]"
                >
                  <h3
                    id="reset-modal-title"
                    className="font-serif-editorial text-[1.5rem] font-semibold text-[#171A18]"
                  >
                    ¿Restaurar todos los checks?
                  </h3>
                  <p className="mt-2 text-[0.92rem] text-[#525854] leading-relaxed">
                    Se desmarcarán los lugares visitados, reservas confirmadas y listas de equipaje.
                    Tus notas y códigos de reserva se conservarán intactos.
                  </p>
                  <div className="mt-5 flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setResetModalOpen(false)}
                      className="flex-1 min-h-[48px] rounded-2xl border border-[#DCD4C7] bg-white text-[0.92rem] font-semibold text-[#171A18] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="flex-1 min-h-[48px] rounded-2xl bg-[#9E472A] text-[0.92rem] font-semibold text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171A18]"
                    >
                      Sí, restaurar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Toast */}
            {toast && (
              <div
                role="status"
                aria-live="polite"
                className="fixed bottom-[94px] left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#171A18] px-4 py-2 text-[0.8125rem] font-semibold text-[#FAF7F2] shadow-lg whitespace-nowrap"
              >
                {toast}
              </div>
            )}
          </div>
        </div>
      </LazyMotion>
    </MotionConfig>
  );
}
