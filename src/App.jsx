import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, LazyMotion, MotionConfig, m } from 'motion/react';
import { CalendarDays, MapPin, Compass, Briefcase, AlertCircle } from 'lucide-react';
import {
  DEFAULT_DAY_CHOICES,
  ITINERARY,
  PACKING_DEFAULTS,
  PLACES,
  PRE_BOOKING_CHECKLIST,
  STORAGE_KEY
} from './data/tripData';
import ItineraryView from './components/ItineraryView';
import GuideView from './components/GuideView';
import LogisticsView from './components/LogisticsView';
import PlaceSheet from './components/PlaceSheet';

const MapView = lazy(() => import('./components/MapView'));
const loadMotionFeatures = () => import('./utils/motionFeatures').then((res) => res.default);

const LEGACY_STORAGE_KEYS = ['cuaderno_cusco_valle_v6', 'cuaderno_cusco_valle_v5_2'];
const VALID_DAY_IDS = new Set(ITINERARY.map((d) => d.id));
const VALID_BOOKING_IDS = new Set(PRE_BOOKING_CHECKLIST.map((b) => b.id));
const VALID_PACKING_DEFAULT_IDS = new Set(PACKING_DEFAULTS.map((p) => p.id));
const VALID_MOMENT_OPTIONS = new Map();
ITINERARY.forEach((day) => {
  day.moments.forEach((moment) => {
    if (moment.options) {
      VALID_MOMENT_OPTIONS.set(
        moment.id,
        new Set(moment.options.map((opt) => opt.key))
      );
    }
  });
});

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

function sanitizePlaceFlags(obj) {
  if (!obj || typeof obj !== 'object') return {};
  const clean = {};
  Object.entries(obj).forEach(([id, val]) => {
    if (PLACES[id] && val) clean[id] = true;
  });
  return clean;
}

function sanitizeDayChoices(obj) {
  const clean = { ...DEFAULT_DAY_CHOICES };
  if (!obj || typeof obj !== 'object') return clean;
  Object.entries(obj).forEach(([momentId, key]) => {
    const allowed = VALID_MOMENT_OPTIONS.get(momentId);
    if (allowed && typeof key === 'string' && allowed.has(key)) {
      clean[momentId] = key;
    }
  });
  return clean;
}

function sanitizeDayNotes(obj) {
  if (!obj || typeof obj !== 'object') return {};
  const clean = {};
  Object.entries(obj).forEach(([dayId, note]) => {
    if (VALID_DAY_IDS.has(dayId) && typeof note === 'string') {
      clean[dayId] = note;
    }
  });
  return clean;
}

function sanitizeBookingChecks(obj) {
  if (!obj || typeof obj !== 'object') return {};
  const clean = {};
  Object.entries(obj).forEach(([id, val]) => {
    if (VALID_BOOKING_IDS.has(id) && val) clean[id] = true;
  });
  return clean;
}

function sanitizeCustomPacking(arr) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        item.id.trim() !== '' &&
        typeof item.title === 'string' &&
        item.title.trim() !== ''
    )
    .map((item) => ({
      id: item.id,
      title: item.title,
      sub: typeof item.sub === 'string' ? item.sub : 'Agregado por ustedes'
    }));
}

function sanitizePackingChecks(obj, customPacking) {
  if (!obj || typeof obj !== 'object') return {};
  const validIds = new Set([...VALID_PACKING_DEFAULT_IDS, ...customPacking.map((i) => i.id)]);
  const clean = {};
  Object.entries(obj).forEach(([id, val]) => {
    if (validIds.has(id) && val) clean[id] = true;
  });
  return clean;
}

function sanitizeTripCodes(obj) {
  const clean = { ...DEFAULT_TRIP_CODES };
  if (!obj || typeof obj !== 'object') return clean;
  Object.keys(DEFAULT_TRIP_CODES).forEach((key) => {
    if (typeof obj[key] === 'string') clean[key] = obj[key];
  });
  return clean;
}

function loadInitialState() {
  const base = defaultState();
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const candidate = localStorage.getItem(legacyKey);
        if (candidate) {
          raw = candidate;
          break;
        }
      }
    }
    if (!raw) return base;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return base;

    const customPacking = sanitizeCustomPacking(parsed.customPacking);
    return {
      ...base,
      activeTab: ['itinerario', 'mapa', 'guia', 'logistica'].includes(parsed.activeTab)
        ? parsed.activeTab
        : 'itinerario',
      activeDay: VALID_DAY_IDS.has(parsed.activeDay) ? parsed.activeDay : 'd1',
      largeText: Boolean(parsed.largeText),
      dayChoices: sanitizeDayChoices(parsed.dayChoices),
      visited: sanitizePlaceFlags(parsed.visited),
      reserved: sanitizePlaceFlags(parsed.reserved),
      dayNotes: sanitizeDayNotes(parsed.dayNotes),
      bookingChecks: sanitizeBookingChecks(parsed.bookingChecks),
      packingChecks: sanitizePackingChecks(parsed.packingChecks, customPacking),
      customPacking,
      tripCodes: sanitizeTripCodes(parsed.tripCodes)
    };
  } catch {
    return base;
  }
}

function tryPersist(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [persisted, setPersisted] = useState(() => {
    const initial = loadInitialState();
    return { state: initial, storageError: !tryPersist(initial) };
  });
  const { state, storageError } = persisted;

  const setState = useCallback((updater) => {
    setPersisted((prev) => {
      const next = typeof updater === 'function' ? updater(prev.state) : updater;
      return { state: next, storageError: !tryPersist(next) };
    });
  }, []);

  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true
  );
  const [sheetState, setSheetState] = useState({ placeId: null, rainMode: false });
  const [mapFocus, setMapFocus] = useState({ placeId: null, filter: 'Todos', key: 0 });
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const resetDialogRef = useRef(null);
  const resetCancelBtnRef = useRef(null);
  const resetPreviousFocusRef = useRef(null);
  const [toast, setToast] = useState('');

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
    [setState, showToast]
  );

  const handleToggleReserved = useCallback(
    (placeId) => {
      setState((s) => {
        const next = !s.reserved[placeId];
        showToast(next ? 'Reserva confirmada' : 'Reserva pendiente');
        return { ...s, reserved: { ...s.reserved, [placeId]: next } };
      });
    },
    [setState, showToast]
  );

  const handleChooseOption = useCallback(
    (momentId, choiceKey) => {
      setState((s) => ({
        ...s,
        dayChoices: { ...s.dayChoices, [momentId]: choiceKey }
      }));
      showToast(`Opción ${choiceKey} seleccionada`);
    },
    [setState, showToast]
  );

  const handleChangeDayNote = useCallback(
    (dayId, value) => {
      setState((s) => ({
        ...s,
        dayNotes: { ...s.dayNotes, [dayId]: value }
      }));
    },
    [setState]
  );

  const handleChangeTripCode = useCallback(
    (field, value) => {
      setState((s) => ({
        ...s,
        tripCodes: { ...s.tripCodes, [field]: value }
      }));
    },
    [setState]
  );

  const handleToggleBooking = useCallback(
    (id, linkedPlace) => {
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
    },
    [setState]
  );

  const handleTogglePacking = useCallback(
    (id) => {
      setState((s) => ({
        ...s,
        packingChecks: { ...s.packingChecks, [id]: !s.packingChecks[id] }
      }));
    },
    [setState]
  );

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
    [setState, showToast]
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

  const handleOpenDayMap = useCallback(
    (dayId) => {
      setState((s) => ({ ...s, activeDay: dayId, activeTab: 'mapa' }));
      setMapFocus((f) => ({ placeId: null, filter: 'Día actual', key: f.key + 1 }));
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [setState]
  );

  const handleLocateOnMap = useCallback(
    (placeId) => {
      setMapFocus((f) => ({ placeId, filter: 'Todos', key: f.key + 1 }));
      setState((s) => ({ ...s, activeTab: 'mapa' }));
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [setState]
  );

  const handleClearMapFocus = useCallback(() => {
    setMapFocus((f) => (f.placeId === null ? f : { ...f, placeId: null }));
  }, []);

  useEffect(() => {
    if (!resetModalOpen) return undefined;
    resetPreviousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = requestAnimationFrame(() => {
      resetCancelBtnRef.current?.focus();
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setResetModalOpen(false);
        return;
      }
      if (e.key === 'Tab' && resetDialogRef.current) {
        const focusables = Array.from(
          resetDialogRef.current.querySelectorAll(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !resetDialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !resetDialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      const prev = resetPreviousFocusRef.current;
      if (prev && prev.isConnected) {
        prev.focus();
      }
    };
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
                  className={`min-h-[44px] min-w-[44px] shrink-0 rounded-full px-3 text-[0.875rem] font-bold border transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A] ${
                    state.largeText
                      ? 'bg-[#171A18] border-[#171A18] text-[#FAF7F2]'
                      : 'bg-white border-[#8A8377] text-[#171A18]'
                  }`}
                >
                  {state.largeText ? 'A−' : 'A+'}
                </button>
              </div>
            </header>

            {storageError && (
              <div
                role="alert"
                className="mx-4 mt-3 flex items-start gap-2 rounded-2xl bg-[#FCECE7] border border-[#B05B3E] px-3.5 py-2.5 text-[0.875rem] font-semibold text-[#7D2E14]"
              >
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  El navegador no permite guardar cambios (modo privado o sin espacio). Tus notas y
                  checks no se conservarán al cerrar.
                </span>
              </div>
            )}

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
                      storageError={storageError}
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
                        isOnline={isOnline}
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
                      storageError={storageError}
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
                      <span className="text-[0.75rem] font-semibold leading-none whitespace-nowrap">
                        {label}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Luxury Editorial Bottom Sheet with Swipe-to-Dismiss */}
            <AnimatePresence>
              {activeSheetPlace && (
                <PlaceSheet
                  key="place-sheet"
                  place={activeSheetPlace}
                  rainMode={sheetState.rainMode}
                  isOnline={isOnline}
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
                  ref={resetDialogRef}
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
                      ref={resetCancelBtnRef}
                      type="button"
                      onClick={() => setResetModalOpen(false)}
                      className="flex-1 min-h-[48px] rounded-2xl border border-[#8A8377] bg-white text-[0.92rem] font-semibold text-[#171A18] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E472A]"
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
