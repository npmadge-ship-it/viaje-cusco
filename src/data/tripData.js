export const STORAGE_KEY = 'cuaderno_cusco_valle_v7';

export const mapsUrl = (query) =>
  'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);

export const PLACES = {
  // --- HOTELS ---
  'hotel-valle': {
    id: 'hotel-valle',
    name: 'Casa Andina Premium Valle Sagrado',
    subtitle: 'Hotel & Villas · 4 noches (19–23 Ene)',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Bienestar',
    rainSafe: true,
    rainCategory: 'Bienestar',
    requiresReservation: false,
    coords: [-13.2923, -72.1788],
    photo: './photos/hotel-valle.jpg',
    address: '5to Paradero Yanahuara, Urubamba, Cusco',
    hours: 'Check-in 12:00 · Check-out 10:00',
    price: 'Confirmado · Consultar late check-out',
    phone: '+51984765501',
    phoneDisplay: '984 765 501',
    mapsQuery: 'Casa Andina Premium Valle Sagrado Hotel & Villas Yanahuara Urubamba',
    description:
      'Hotel en Yanahuara con jardines amplios, alpacas residentes, fogatas de tarde, spa y restaurante Alma. No tiene piscina; las villas alejadas del lobby requieren caminar al aire libre con frío o lluvia.',
    alert: 'Check-out estándar a las 10:00. Consultar disponibilidad de late check-out al llegar el martes.',
    rainNote:
      'Spa en el recinto, sala con chimenea y cena en Alma Bar Restaurante sin salir del hotel.'
  },
  'hotel-cusco': {
    id: 'hotel-cusco',
    name: 'Casa Andina Premium Cusco',
    subtitle: 'Casona Colonial · 1 noche (23–24 Ene)',
    zone: 'Cusco Ciudad',
    section: 'logistics',
    category: 'Hotel',
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.5204, -71.9746],
    photo: './photos/hotel-cusco.jpg',
    address: 'Plazoleta Limacpampa Chico 473, Cusco',
    hours: 'Check-in 12:00 · Check-out 10:00 · Desayuno Sáb–Dom 05:00–11:00 · Custodia de maletas',
    price: 'Confirmado · Solo tarjeta (no acepta efectivo)',
    phone: '+5184232610',
    phoneDisplay: '(084) 232-610',
    mapsQuery: 'Casa Andina Premium Cusco Plazoleta Limacpampa Chico 473',
    description:
      'Casona colonial del siglo XVIII con patio empedrado y chimenea en zona peatonal: a 2 min a pie de Qorikancha, 3 min del CTTC, 5 min de Plaza de Armas y San Blas, y 13 min del Mercado San Pedro.',
    alert:
      'Sin ascensor (pedir 1er piso), solo tarjeta (no acepta efectivo) y dar siempre la dirección "Plazoleta Limacpampa Chico 473" para no confundirlo con el nuevo Casa Andina El Mercado en Siete Cuartones.',
    alertType: 'important'
  },

  // --- EAT & DRINK: VALLE SAGRADO (16 RESTAURANTES CERCANOS + 5 CAFÉS CERCANOS + 3 PÍSAC DÍA 1 + WAYOCARI) ---
  'organika-huerta': {
    id: 'organika-huerta',
    name: 'Organika La Huerta',
    subtitle: 'Cocina orgánica farm-to-table con huerta propia',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 5.0,
    reviewCount: '1.1K',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.2919, -72.1381],
    photo: './photos/alta-cocina.jpg',
    address: 'Rumichaca, Tacllancca s/n, Urubamba',
    hours: 'Lun–Dom 12:00 – 21:00',
    price: 'Ticket referencial ~S/ 85–130 p/p (fondos S/ 54–76, pastas/pizzas S/ 50–65) · Reserva recomendada · Acepta tarjeta',
    phone: '+5184287122',
    phoneDisplay: '(084) 287-122',
    mapsQuery: 'Organika La Huerta Rumichaca Tacllancca Urubamba',
    description:
      'Restaurante de cocina orgánica farm-to-table con insumos cosechados en su huerta en Rumichaca. Salón cubierto y jardines.',
    alert: 'Reserva recomendada; confirmar mesa en salón cubierto para cena (cierra 21:00).',
    rainNote: 'Salón interior cubierto disponible en caso de lluvia.',
    nearbyAlternatives: [
      { id: 'native-peruvian', note: '5 min en taxi · Cocina peruana contemporánea (cierra 21:30)' },
      { id: 'sukha-urubamba', note: '5 min en taxi · Fusión peruano-japonesa en Huincho' },
      { id: 'las-manos', note: '6 min en taxi · Brasas y salón con chimenea (hasta 22:00)' }
    ]
  },
  'destileria-andina': {
    id: 'destileria-andina',
    name: 'Destilería Andina · La Bodega',
    subtitle: 'Bar de coctelería artesanal (Caña Alta, Matacuy) y piqueos andinos',
    zone: 'Valle Sagrado',
    section: 'both',
    category: 'Restaurantes',
    exploreCategory: 'Cultura & Talleres',
    rating: 5.0,
    reviewCount: '172',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.2869, -72.2175],
    photo: './photos/cocktails.jpg',
    address: 'Km 80 Carretera del Valle, Pachar (a 10 min del hotel)',
    hours: 'Web/Mesa 24/7: Dom–Jue 10:00–18:30 · Vie–Sáb 10:00–22:00 (confirmar por WA)',
    price: 'Ticket promedio ~S/ 80 p/p · Botellas pack S/ 74–196 · Acepta tarjeta',
    phone: '+51922711557',
    whatsapp: '51922711557',
    phoneDisplay: '922 711 557',
    mapsQuery: 'Destileria Andina La Bodega Pachar Urubamba',
    description:
      'Bar de coctelería artesanal de caña andina y botánicos locales (Caña Alta, Matacuy) con piqueos andinos y catas guiadas junto a los alambiques en Pachar. No es restaurante formal; ideal en horario diurno o de almuerzo ligero.',
    alert:
      'Es bar de coctelería y piqueos (no restaurante formal). Solo plan diurno/almuerzo; confirmar horario real de enero por WhatsApp (+51 922 711 557).',
    rainNote: 'Salón cubierto junto a los alambiques de cobre para catas y piqueos bajo techo.',
    nearbyAlternatives: [
      { id: 'las-manos', note: '5 min en taxi · Mesa formal a las brasas con chimenea (~S/ 80 p/p)' },
      { id: 'organika-huerta', note: '8 min en taxi · Cocina orgánica con huerta propia (~S/ 85–130 p/p)' },
      { id: 'native-peruvian', note: '10 min en taxi · Cocina peruana contemporánea (~S/ 75–120 p/p)' }
    ]
  },
  'forno-napoli': {
    id: 'forno-napoli',
    name: 'Forno Napoli',
    subtitle: 'Pizzería napolitana artesanal con masa madre (solo cenas)',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 5.0,
    reviewCount: '134',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3066, -72.1151],
    photo: './photos/dining.jpg',
    address: 'Jr. Comercio s/n, Urubamba (a 12 min en taxi)',
    hours: 'Jue–Dom 17:00 – 21:30 · Lun–Mié cerrado',
    price: 'Ticket referencial ~S/ 75–105 p/p (pizzas napolitanas S/ 43–60, vino copa S/ 15–18) · Reserva obligatoria',
    phone: '+51903183029',
    whatsapp: '51903183029',
    phoneDisplay: '903 183 029',
    mapsQuery: 'Forno Napoli Jr Comercio Urubamba',
    description:
      'Pizzería napolitana artesanal en el centro de Urubamba con horno de alta temperatura, focaccia recién horneada, tiramisú casero y copas de vino. Ambiente cálido y tranquilo para cenar.',
    alert:
      'Solo 39 cupos por noche: reservar con anticipación por WhatsApp (+51 903 183 029). Abre únicamente de jueves a domingo desde las 17:00.',
    alertType: 'important',
    rainNote: 'Salón interior acogedor en el centro de Urubamba, ideal para noches frescas o con lluvia.',
    nearbyAlternatives: [
      { id: 'pakakuna', note: '3 min a pie · Fusión peruana en salón techado (cierra 20:30)' },
      { id: 'tierra-cocina', note: '4 min en taxi · Pastas frescas y cocina artesanal (hasta 21:30)' },
      { id: 'esencia-bistro', note: '3 min a pie · Bistró tranquilo en Jr. Grau (cierra 21:00)' }
    ]
  },
  'native-peruvian': {
    id: 'native-peruvian',
    name: 'Native Peruvian Restaurant',
    subtitle: 'Cocina peruana contemporánea en Urubamba',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.9,
    reviewCount: '1.6K',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.2989, -72.1298],
    photo: './photos/patio-colonial.jpg',
    address: 'Huincho L2 Pista, Urubamba',
    hours: 'Lun–Dom 12:00 – 21:30',
    price: 'Ticket referencial ~S/ 75–120 p/p (mismo grupo Organika) · Reserva recomendada · Acepta tarjeta',
    phone: '+51984193856',
    whatsapp: '51984193856',
    phoneDisplay: '984 193 856',
    mapsQuery: 'Native Peruvian Restaurant Huincho L2 Urubamba',
    description:
      'Restaurante de cocina peruana contemporánea sobre la pista principal en Huincho (Urubamba), con salón cubierto y carta variada para almuerzo o cena.',
    rainNote: 'Salón interior techado sobre la pista principal de Huincho.',
    nearbyAlternatives: [
      { id: 'sukha-urubamba', note: '2 min en taxi · Fusión peruano-japonesa en Huincho' },
      { id: 'organika-huerta', note: '5 min en taxi · Cocina orgánica farm-to-table' },
      { id: 'tierra-cocina', note: '5 min en taxi · Pastas y cocina artesanal en Urubamba' }
    ]
  },
  'kampu': {
    id: 'kampu',
    name: 'Kampu',
    subtitle: 'Fusión peruano-asiática en patio íntimo (solo almuerzo)',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.9,
    reviewCount: '784',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.3046, -72.1165],
    photo: './photos/brasas.jpg',
    address: 'Jr. Sagrario 342, Urubamba',
    hours: 'Mar–Jue 13:00–19:00 · Vie–Sáb 13:00–19:30 · Dom 13:00–18:00 · Lun cerrado',
    price: 'Fondos ~S/ 60–65 (rango S/ 60–120 p/p) · Confirmar pago en efectivo por WA · Reserva recomendada',
    phone: '+51974955977',
    whatsapp: '51974955977',
    phoneDisplay: '974 955 977',
    mapsQuery: 'Kampu Jr Sagrario 342 Urubamba',
    description:
      'Restaurante de patio en el centro de Urubamba atendido por su chef. Fusión peruano-asiática ideal para almuerzo: curries, moqueca de trucha, berenjena con miel y cócteles.',
    alert:
      'Confirmar por WhatsApp (+51 974 955 977) si sigue siendo solo efectivo. Cierra temprano (19:00 Mar–Jue); ideal solo para almuerzo desde las 13:00.',
    alertType: 'important',
    nearbyAlternatives: [
      { id: 'el-huacatay', note: '3 min a pie · Fusión andina gourmet en Jr. Arica' },
      { id: 'pakakuna', note: '4 min a pie · Cocina peruana e internacional (~S/ 50–85 p/p)' },
      { id: 'inkafe-yucay', note: '8 min en taxi · Cocina peruana en monasterio de Yucay' }
    ]
  },
  'pakakuna': {
    id: 'pakakuna',
    name: 'Pakakuna Restaurante',
    subtitle: 'Fusión peruana–internacional en salón techado',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.8,
    reviewCount: '425',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3061, -72.1171],
    photo: './photos/dining.jpg',
    address: 'Calle Bolívar 731, Urubamba',
    hours: 'Lun–Dom 08:00 – 20:30',
    price: 'Ticket referencial ~S/ 50–85 p/p (fondos S/ 32–47) · Reserva recomendada para cena · Acepta tarjeta',
    phone: '+51940285520',
    whatsapp: '51940285520',
    phoneDisplay: '940 285 520',
    mapsQuery: 'Pakakuna Restaurante Calle Bolivar 731 Urubamba',
    description:
      'Restaurante en el centro de Urubamba con cocina fusión peruana–internacional, carta variada y salón techado cómodo para almuerzos o cenas tempranas.',
    alert: 'Cierra a las 20:30; reservar y llegar puntual a las 19:00 si cenan aquí.',
    rainNote: 'Salón techado en el centro de Urubamba.',
    nearbyAlternatives: [
      { id: 'forno-napoli', note: '3 min a pie · Pizza napolitana artesanal (Jue–Dom hasta 21:30)' },
      { id: 'tierra-cocina', note: '3 min en taxi · Pastas frescas y cocina artesanal (hasta 21:30)' },
      { id: 'inkafe-yucay', note: '8 min en taxi · Cocina peruana con chimenea en Yucay (hasta 22:00)' }
    ]
  },
  'las-manos': {
    id: 'las-manos',
    name: 'Las Manos Cocina de Culto',
    subtitle: 'Cocina de autor a las brasas, kankacho 12 h y chimenea',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.8,
    reviewCount: '393',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.2966, -72.1565],
    photo: './photos/brasas.jpg',
    address: 'Km 71.1 Carretera Urubamba (rumbo a Yanahuara)',
    hours: 'Lun–Dom 12:00 – 22:00',
    price: 'Ticket promedio ~S/ 80 p/p · Reserva recomendada · Acepta tarjeta',
    phone: '+51978224095',
    whatsapp: '51978224095',
    phoneDisplay: '978 224 095',
    mapsQuery: 'Las Manos Cocina de Culto Km 71.1 Urubamba Valle Sagrado',
    description:
      'Cocina de autor a las brasas y horno de leña con insumos del valle; destaca el kankacho de cordero cocido 12 h. Funciona mejor al almuerzo (de noche suele estar muy vacío) y el servicio es pausado (1.5–2 h).',
    alert:
      'Reservar mesa para las 13:15 el Día 1 (Mar 19) por WA (+51 978 224 095) según el horario del traslado privado desde el aeropuerto.',
    alertType: 'important',
    rainNote: 'Salón interior con chimenea; calcular 1.5–2 h para el servicio.',
    nearbyAlternatives: [
      { id: 'organika-huerta', note: '6 min en auto · Cocina orgánica con huerta propia' },
      { id: 'native-peruvian', note: '7 min en auto · Cocina peruana contemporánea en Huincho' },
      { id: 'alma-valle', note: '5 min en auto · Cocina peruana en su hotel (Yanahuara)' }
    ]
  },
  'tierra-cocina': {
    id: 'tierra-cocina',
    name: 'Tierra Cocina Artesanal',
    subtitle: 'Pastas y cocina artesanal en Urubamba',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.7,
    reviewCount: '486',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3074, -72.1188],
    photo: './photos/patio-colonial.jpg',
    address: 'Av. Berriozábal 84, Urubamba',
    hours: 'Lun–Dom 12:30 – 21:30',
    price: 'Ticket referencial ~S/ 75–115 p/p · Reserva recomendada · Acepta tarjeta',
    phone: '+51974213502',
    whatsapp: '51974213502',
    phoneDisplay: '974 213 502',
    mapsQuery: 'Tierra Cocina Artesanal Av Berriozabal 84 Urubamba',
    description:
      'Restaurante de pastas frescas y cocina artesanal en Av. Berriozábal (Urubamba). Buena alternativa tranquila y cálida para cena.',
    rainNote: 'Salón interior cubierto sobre Av. Berriozábal.',
    nearbyAlternatives: [
      { id: 'esencia-bistro', note: '4 min en taxi · Bistró nocturno en Jr. Grau (cierra 21:00)' },
      { id: 'forno-napoli', note: '4 min en taxi · Pizza napolitana artesanal (Jue–Dom hasta 21:30)' },
      { id: 'la-dispensa-yucay', note: '8 min en taxi · Pastas y pizzas en Sonesta Yucay (hasta 22:00)' }
    ]
  },
  'ama-urubamba': {
    id: 'ama-urubamba',
    name: 'AMA Restaurant Urubamba',
    subtitle: 'Cocina saludable en casona techada (solo almuerzo)',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.6,
    reviewCount: '371',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: false,
    coords: [-13.305, -72.1137],
    photo: './photos/cover-day4.jpg',
    address: 'Av. Mariscal Castilla 800, Urubamba',
    hours: 'Lun–Dom 12:00 – 16:00 (solo almuerzo)',
    price: 'Ticket referencial ~S/ 45–75 p/p · Solo almuerzo · Acepta tarjeta',
    phone: '+51991769196',
    whatsapp: '51991769196',
    phoneDisplay: '991 769 196',
    mapsQuery: 'AMA Restaurant Av Mariscal Castilla 800 Urubamba',
    description:
      'Cocina saludable con productos del valle en casona techada en Urubamba. Atiende únicamente en horario de almuerzo.',
    rainNote: 'Casona interior techada para almuerzos tranquilos bajo techo.',
    nearbyAlternatives: [
      { id: 'kampu', note: '4 min a pie · Fusión peruano-asiática (desde 13:00)' },
      { id: 'el-huacatay', note: '5 min a pie · Fusión andina gourmet en Jr. Arica' },
      { id: 'pakakuna', note: '5 min a pie · Cocina peruana e internacional (~S/ 50–85 p/p)' }
    ]
  },
  'hawa-tambo': {
    id: 'hawa-tambo',
    name: 'Hawa (Tambo del Inka)',
    subtitle: 'Alta cocina nuevoandina en salón techado',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.6,
    reviewCount: '132',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3102, -72.1185],
    photo: './photos/alta-cocina.jpg',
    address: 'Av. Ferrocarril s/n, Urubamba',
    hours: 'Desayuno 05:30–10:00 · Almuerzo 12:30–15:00 · Cena 18:30–22:00',
    price: 'Ticket promedio S/ 165–260 p/p · Requiere reserva · Acepta tarjeta',
    phone: '+5184581777',
    phoneDisplay: '(084) 581-777 ext. 6550',
    mapsQuery: 'Restaurante Hawa Tambo del Inka Urubamba',
    description:
      'Restaurante principal de Tambo del Inka con vista a los jardines y al río Vilcanota. Alta cocina nuevoandina basada en biohuerto propio y pesca de temporada.',
    alert: 'Requiere reserva: confirmar disponibilidad para no huéspedes en el anexo 6550.',
    rainNote: 'Comedor interior techado con vista a los jardines de Tambo del Inka.',
    nearbyAlternatives: [
      { id: 'inkafe-yucay', note: '6 min en taxi · Cocina peruana en monasterio de Yucay (~S/ 90–140 p/p)' },
      { id: 'tierra-cocina', note: '4 min en taxi · Pastas y cocina artesanal (~S/ 75–115 p/p)' },
      { id: 'native-peruvian', note: '6 min en taxi · Cocina peruana contemporánea (~S/ 75–120 p/p)' }
    ]
  },
  'la-dispensa-yucay': {
    id: 'la-dispensa-yucay',
    name: 'La Dispensa Pizza e Pasta (Sonesta Yucay)',
    subtitle: 'Pastas artesanales y pizzas al horno en casona colonial',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.6,
    reviewCount: '54',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3167, -72.0879],
    photo: './photos/dining.jpg',
    address: 'Plaza Manco II 123 (Sonesta Posadas del Inca), Yucay',
    hours: 'Lun–Dom 16:00 – 22:00',
    price: 'Ticket referencial ~S/ 70–110 p/p · Acepta tarjeta · Abierto a no huéspedes',
    phone: '+5184201107',
    whatsapp: '51958223725',
    phoneDisplay: '(084) 201-107',
    mapsQuery: 'La Dispensa Pizza e Pasta Sonesta Posadas del Inca Yucay',
    description:
      'Trattoria de pastas artesanales, pizzas al horno y vinos en salón cálido dentro del antiguo monasterio colonial del hotel Sonesta Yucay (a 12 min en taxi desde Yanahuara).',
    alert:
      'Muestra pequeña en Google (54 reseñas). Confirmar mesa para no huéspedes al (084) 201-107 o WA del hotel.',
    rainNote: 'Salón interior abrigado dentro del monasterio colonial de Sonesta Yucay.',
    nearbyAlternatives: [
      { id: 'inkafe-yucay', note: 'En el mismo hotel · Cocina peruana y sopas calientes junto a la chimenea' },
      { id: 'forno-napoli', note: '7 min en taxi · Pizza napolitana artesanal en Urubamba (Jue–Dom)' },
      { id: 'tierra-cocina', note: '8 min en taxi · Pastas frescas en Av. Berriozábal' }
    ]
  },
  'cerveceria-valle': {
    id: 'cerveceria-valle',
    name: 'Cervecería del Valle Sagrado',
    subtitle: 'Cervezas artesanales, burgers y pizzas en Puente Pachar',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.5,
    reviewCount: '869',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.2856, -72.2268],
    photo: './photos/beer.jpg',
    address: 'Paradero Puente Pachar, Valle Sagrado, Urubamba',
    hours: 'Lun–Dom 12:00 – 20:00',
    price: 'Ticket promedio S/ 40–70 p/p · Sin reserva · Acepta tarjeta',
    phone: '+51997452050',
    whatsapp: '51997452050',
    phoneDisplay: '997 452 050',
    mapsQuery: 'Cerveceria del Valle Sagrado Puente Pachar Urubamba',
    description:
      'Taproom y comedor informal junto al río en Puente Pachar, práctico tras subir a Ñaupa Iglesia. Cervezas artesanales elaboradas con insumos andinos, hamburguesas y pizzas.',
    alert: 'Es taproom informal (burgers/pizzas). Pedir mesa en el salón interior si llueve.',
    rainNote: 'Cuenta con salón interior cubierto; pedir mesa adentro si hay chubasco.',
    nearbyAlternatives: [
      { id: 'las-manos', note: '6 min en taxi · Mesa formal a las brasas con chimenea (~S/ 80 p/p)' },
      { id: 'organika-huerta', note: '10 min en taxi · Cocina orgánica en salón cubierto (~S/ 85–130 p/p)' },
      { id: 'alma-valle', note: '10 min en taxi · Cocina peruana tranquila en su hotel (Yanahuara)' }
    ]
  },
  'el-huacatay': {
    id: 'el-huacatay',
    name: 'El Huacatay',
    subtitle: 'Fusión andina gourmet en Urubamba',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.5,
    reviewCount: '780',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.306, -72.1168],
    photo: './photos/patio-colonial.jpg',
    address: 'Jr. Arica 620, Urubamba',
    hours: 'Lun–Sáb 12:30 – 20:00 · Dom cerrado',
    price: 'Ticket promedio S/ 110–185 p/p · Reserva muy recomendada',
    phone: '+5184201790',
    phoneDisplay: '(084) 201-790',
    mapsQuery: 'El Huacatay Jr Arica 620 Urubamba Cusco',
    description:
      'Restaurante de fusión andina gourmet en el centro de Urubamba. Destacan el tartar de trucha, carpaccio de alpaca y platos con hierbas del valle.',
    alert:
      'Pedir salón interior y reservar con anticipación. Reseñas advierten que no siempre aceptan Visa (llevar Mastercard, Amex o efectivo).',
    nearbyAlternatives: [
      { id: 'kampu', note: '3 min a pie · Fusión peruano-asiática (desde 13:00)' },
      { id: 'pakakuna', note: '3 min a pie · Cocina peruana e internacional (~S/ 50–85 p/p)' },
      { id: 'inkafe-yucay', note: '8 min en taxi · Cocina peruana y novoandina en Yucay' }
    ]
  },
  'inkafe-yucay': {
    id: 'inkafe-yucay',
    name: 'Restaurante Inkafé (Sonesta Yucay)',
    subtitle: 'Cocina peruana y novoandina en monasterio del siglo XVIII',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.5,
    reviewCount: '220',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3172, -72.0881],
    photo: './photos/bodega-vino.jpg',
    address: 'Plaza Manco II 123 (Sonesta Posadas del Inca), Yucay',
    hours: 'Lun–Dom 06:00 – 22:00 (almuerzo y cena)',
    price: 'Ticket referencial ~S/ 90–140 p/p · Acepta tarjeta · Abierto a no huéspedes',
    phone: '+5184201107',
    whatsapp: '51958223725',
    phoneDisplay: '(084) 201-107',
    mapsQuery: 'Restaurante Inkafe Sonesta Posadas del Inca Yucay',
    description:
      'Restaurante clásico de cocina peruana y novoandina con sopas calientes, trucha, lomo saltado y platos criollos en un antiguo monasterio del siglo XVIII con chimenea y jardines en Yucay.',
    alert: 'Conviene reservar mesa junto a la chimenea para cena al (084) 201-107 o WA del hotel.',
    rainNote: 'Salón colonial amplio con chimenea encendida y acceso plano desde recepción.',
    nearbyAlternatives: [
      { id: 'la-dispensa-yucay', note: 'En el mismo hotel · Pastas artesanales y pizzas al horno (16:00–22:00)' },
      { id: 'tierra-cocina', note: '8 min en taxi · Pastas frescas en Urubamba' },
      { id: 'forno-napoli', note: '7 min en taxi · Pizza napolitana artesanal (Jue–Dom)' }
    ]
  },
  'alma-valle': {
    id: 'alma-valle',
    name: 'Alma Bar Restaurante (Casa Andina Valle)',
    subtitle: 'Cocina peruana en salón climatizado dentro del hotel',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: null,
    reviewCount: null,
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.2926, -72.1782],
    photo: './photos/dining.jpg',
    address: 'Casa Andina Premium Valle Sagrado, Yanahuara',
    hours: 'Desayuno, almuerzo y cena · Confirmar horario exacto de cocina en recepción',
    price: 'Ticket promedio ~S/ 80 p/p · En el hotel · Acepta tarjeta',
    phone: '+51984765501',
    whatsapp: '51984765501',
    phoneDisplay: '984 765 501',
    mapsQuery: 'Casa Andina Premium Valle Sagrado Hotel & Villas Yanahuara',
    description:
      'Restaurante de cocina peruana en salón climatizado dentro de Casa Andina Valle Sagrado. Práctico para la primera noche de aclimatación sin traslados: infusiones de coca, crema de quinua y trucha a la plancha.',
    alert:
      'Puntaje propio NO VERIFICADO (4.7★ / 1.2K corresponde a la ficha del hotel, no al restaurante). Confirmar horario exacto de cocina en recepción.',
    nearbyAlternatives: [
      { id: 'las-manos', note: '5 min en taxi · Cocina a las brasas con chimenea (hasta 22:00)' },
      { id: 'organika-huerta', note: '8 min en taxi · Cocina orgánica con huerta propia (hasta 21:00)' },
      { id: 'native-peruvian', note: '10 min en taxi · Cocina peruana contemporánea (hasta 21:30)' }
    ]
  },
  'sukha-urubamba': {
    id: 'sukha-urubamba',
    name: 'Sukha Urubamba Restaurante',
    subtitle: 'Fusión peruano-japonesa (Nikkei) con insumos del Valle',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: null,
    reviewCount: null,
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.2985, -72.1303],
    photo: './photos/alta-cocina.jpg',
    address: 'Sector Huincho Km 70.70 (altura Vivero Huincho), Urubamba',
    hours: 'Mar–Sáb 12:30 – 20:30 · Dom 12:30 – 17:30 · Lun cerrado',
    price: 'Ticket promedio ~S/ 80 p/p (Mesa 24/7) · Acepta tarjeta · Reservar vía Mesa 24/7 o sukhaurubamba.com',
    website: 'https://sukhaurubamba.com/',
    mapsQuery: 'Sukha Urubamba Restaurante Sector Huincho Km 70.70 Urubamba',
    description:
      'Restaurante de cocina fusión peruano-japonesa, makis y ceviches de trucha fresca en ambiente sereno a ~8 min en taxi desde Yanahuara. Calificado 5.0 en Mesa 24/7.',
    alert:
      'Puntaje propio en Google con muestra reducida (5.0 en Mesa 24/7). Cierra 20:30 Mar–Sáb (Dom 17:30, Lun cerrado); reservar por Mesa 24/7 o sukhaurubamba.com.',
    rainNote: 'Salón interior tranquilo a pocos minutos de Yanahuara.',
    nearbyAlternatives: [
      { id: 'native-peruvian', note: '2 min en taxi · Cocina peruana contemporánea (hasta 21:30)' },
      { id: 'organika-huerta', note: '5 min en taxi · Cocina orgánica farm-to-table' },
      { id: 'tierra-cocina', note: '6 min en taxi · Pastas frescas en Urubamba' }
    ]
  },

  // --- CAFETERÍAS CERCANAS: VALLE SAGRADO (5) ---
  'esencia-bistro': {
    id: 'esencia-bistro',
    name: 'Esencia - Café Bistró',
    subtitle: 'Café de especialidad, brunch y bistró nocturno',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    alsoInRestaurants: true,
    rating: 5.0,
    reviewCount: '250',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch', 'dinner'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: true,
    coords: [-13.305, -72.1155],
    photo: './photos/cover-day6.jpg',
    address: 'Jr. Grau 654, Urubamba',
    hours: 'Lun–Sáb 09:00 – 21:00 · Dom 13:00 – 21:00',
    price: 'Ticket promedio ~S/ 80 p/p · Acepta tarjeta · Reserva recomendada para cena',
    phone: '+51945946596',
    whatsapp: '51945946596',
    phoneDisplay: '945 946 596',
    mapsQuery: 'Esencia Cafe Bistro Jr Grau 654 Urubamba',
    description:
      'Café de especialidad, brunch y bistró nocturno en el centro de Urubamba. Ideal para cena tranquila bajo techo o pausa de café.',
    rainNote: 'Salón interior para cena bistró, café y postres en tardes o noches de lluvia.',
    nearbyAlternatives: [
      { id: 'tierra-cocina', note: '4 min en taxi · Pastas frescas y cocina artesanal (hasta 21:30)' },
      { id: 'forno-napoli', note: '3 min a pie · Pizza napolitana artesanal (Jue–Dom hasta 21:30)' },
      { id: 'pakakuna', note: '3 min a pie · Cocina fusión en salón techado (hasta 20:30)' }
    ]
  },
  'monkey-coffee': {
    id: 'monkey-coffee',
    name: 'Monkey Coffee Coworking',
    subtitle: 'Café de especialidad en salón interior',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    rating: 4.7,
    reviewCount: '365',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.3064, -72.1174],
    photo: './photos/cafe-especialidad.jpg',
    address: 'Jr. Huáscar 610, Urubamba',
    hours: 'Lun–Sáb 09:00 – 20:00 · Dom cerrado',
    price: 'Café y pastelería ~S/ 25–45 p/p · Sin reserva · Acepta tarjeta',
    phone: '+51956879961',
    whatsapp: '51956879961',
    phoneDisplay: '956 879 961',
    mapsQuery: 'Monkey Coffee Coworking Jr Huascar 610 Urubamba',
    description:
      'Cafetería de especialidad en el centro de Urubamba con salón interior tranquilo y atención hasta las 20:00. Buena alternativa techada para la tarde del viernes.',
    rainNote: 'Salón interior cómodo y techado en el centro de Urubamba hasta las 20:00.'
  },
  'migas-del-valle': {
    id: 'migas-del-valle',
    name: 'Migas del Valle',
    subtitle: 'Panadería de masa madre y café en Urubamba',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    rating: 4.6,
    reviewCount: '486',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.3066, -72.1164],
    photo: './photos/cover-day6.jpg',
    address: 'Calle Bolívar 559, Urubamba',
    hours: 'Lun–Dom 07:00 – 21:00',
    price: 'Panadería y café ~S/ 25–45 p/p · Sin reserva · Acepta tarjeta',
    phone: '+51910615053',
    whatsapp: '51910615053',
    phoneDisplay: '910 615 053',
    mapsQuery: 'Migas del Valle Calle Bolivar 559 Urubamba',
    description:
      'Panadería de masa madre, bollería del día y café en el centro de Urubamba. Práctica después del Mercado Modelo antes de salir hacia Pachar.',
    rainNote: 'Local techado en Calle Bolívar para café y panadería caliente.'
  },
  'su-laurent': {
    id: 'su-laurent',
    name: 'Su Laurent Urubamba',
    subtitle: 'Pastelería y café bajo techo',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    rating: 4.6,
    reviewCount: '119',
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.3046, -72.1143],
    photo: './photos/patio-colonial.jpg',
    address: 'Jr. Arica con Belén, Urubamba',
    hours: 'Lun–Dom 08:30 – 21:00',
    price: 'Pastelería y café ~S/ 25–45 p/p · Sin reserva · Acepta tarjeta',
    phone: '+51956210784',
    whatsapp: '51956210784',
    phoneDisplay: '956 210 784',
    mapsQuery: 'Su Laurent Jr Arica Belen Urubamba',
    description:
      'Pastelería y cafetería bajo techo en Urubamba. Alternativa tranquila sin esfuerzo físico para la mañana del viernes.',
    rainNote: 'Salón interior cubierto para café y pastelería en mañanas o tardes de lluvia.'
  },
  'cafe-mayu': {
    id: 'cafe-mayu',
    name: 'Café Mayu (Boulevard Tambo del Inka)',
    subtitle: 'Café peruano de especialidad en el Boulevard',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    rating: null,
    reviewCount: null,
    distanceTag: 'Cerca (5–20 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.3099, -72.1187],
    photo: './photos/cafe-especialidad.jpg',
    address: 'Av. Ferrocarril s/n, Boulevard Tambo del Inka (Puerta 2), Urubamba',
    hours: 'Sede inaugurada jul 2026 — confirmar horario por WA (+51 958 327 762) antes de ir',
    price: 'Ingreso libre por Puerta 2 (abierto a no huéspedes) · ~S/ 25–45 p/p · Acepta tarjeta',
    phone: '+51958327762',
    whatsapp: '51958327762',
    phoneDisplay: '958 327 762',
    mapsQuery: 'Cafe Mayu Boulevard Tambo del Inka Puerta 2 Urubamba',
    description:
      'Café peruano de especialidad dentro del Boulevard Tambo del Inka (Puerta 2), sin necesidad de hospedarse en el hotel. Práctico para sobremesa saliendo de Hawa.',
    alert:
      'Puntaje propio aún no verificado (sede inaugurada en julio 2026). Confirmar horario vigente por WhatsApp (+51 958 327 762) antes de ir.',
    rainNote: 'Espacio techado para sobremesa de café saliendo de Hawa sin traslados.'
  },

  // --- SOLO RUTA PÍSAC · DÍA 1 MAÑANA (3 OPCIONES VIABLES) ---
  'qumas-pisac': {
    id: 'qumas-pisac',
    name: "Q'UMAS Peruvian Cuisine",
    subtitle: 'Cocina peruana y andina a la carta en Písac',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.9,
    reviewCount: '393',
    distanceTag: 'Solo ruta Písac · Día 1 mañana (45–80 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.4223, -71.8501],
    photo: './photos/brasas.jpg',
    address: 'Calle Vigil 251, Písac',
    hours: 'Lun–Dom 09:30 – 21:00',
    price: 'A la carta (~S/ 50–90 p/p referencial) · Acepta tarjeta',
    phone: '+51932717928',
    whatsapp: '51932717928',
    phoneDisplay: '932 717 928',
    mapsQuery: 'QUMAS Peruvian Cuisine Calle Vigil 251 Pisac',
    description:
      'Restaurante de cocina peruana y andina a la carta cerca de la plaza de Písac. Práctico únicamente si desean hacer una pausa en la parada matutina del Día 1.',
    alert:
      'Solo para la ruta diurna de Písac el Día 1 (a 45–80 min en auto de Yanahuara; no ir hasta aquí para cenar de noche).'
  },
  'la-ruta-pisac': {
    id: 'la-ruta-pisac',
    name: 'La Ruta Gourmet',
    subtitle: 'Cocina peruana gourmet frente a la Plaza de Písac',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Restaurantes',
    rating: 4.7,
    reviewCount: '489',
    distanceTag: 'Solo ruta Písac · Día 1 mañana (45–80 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.421, -71.8505],
    photo: './photos/alta-cocina.jpg',
    address: 'Plaza de Armas, Písac',
    hours: 'Lun–Sáb 11:00 – 21:00 · Dom cerrado',
    price: 'A la carta (~S/ 50–90 p/p referencial) · Acepta tarjeta',
    phone: '+51900875364',
    whatsapp: '51900875364',
    phoneDisplay: '900 875 364',
    mapsQuery: 'La Ruta Gourmet Plaza de Armas Pisac',
    description:
      'Restaurante de cocina peruana gourmet en la Plaza de Armas de Písac. Recomendado solo durante la parada diurna del Día 1 (abre 11:00).',
    alert: 'Solo para la ruta diurna de Písac el Día 1 (a 45–80 min de Yanahuara). Domingos cerrado.'
  },
  'cafe-feliz-pisac': {
    id: 'cafe-feliz-pisac',
    name: 'El Café Feliz',
    subtitle: 'Cafetería saludable e infusiones en Písac',
    zone: 'Valle Sagrado',
    section: 'eat',
    category: 'Cafés',
    rating: 4.7,
    reviewCount: '176',
    distanceTag: 'Solo ruta Písac · Día 1 mañana (45–80 min)',
    mealTime: ['lunch'],
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.4217, -71.8505],
    photo: './photos/patio-colonial.jpg',
    address: 'Calle Arequipa 291, Písac',
    hours: 'Lun–Sáb 09:00 – 20:00 · Dom cerrado',
    price: 'Café e infusiones ~S/ 20–40 p/p · Sin reserva · Acepta tarjeta',
    phone: '+51936628683',
    whatsapp: '51936628683',
    phoneDisplay: '936 628 683',
    mapsQuery: 'El Cafe Feliz Calle Arequipa 291 Pisac',
    description:
      'Cafetería tranquila con infusiones, café y cocina saludable en el centro de Písac. Práctica durante la parada diurna del Día 1.',
    alert: 'Solo para la ruta diurna de Písac el Día 1 (a 45–80 min de Yanahuara). Domingos cerrado.'
  },

  // --- VIÑEDO / ENOTURISMO: VALLE SAGRADO ---
  'wayocari': {
    id: 'wayocari',
    name: 'Wayocari – Viñedos del Inca',
    subtitle: 'Vino de altura 2,940 m · 95 pts Tim Atkin MW 2026',
    zone: 'Valle Sagrado',
    section: 'both',
    category: 'Bares & Vino',
    exploreCategory: 'Cultura & Talleres',
    distanceTag: 'Cerca (5–20 min)',
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.3256, -72.0439],
    photo: './photos/bodega-vino.jpg',
    address: 'Sector Ticapata, Huayllabamba, Urubamba',
    hours: 'Lun–Sáb 09:00 – 18:00 (Cita previa)',
    price:
      'S/ 80 p/p Tour + Copa · Botella Tannat Reserve 2023 sola: S/ 200 (consultar tarifa Tour + Botella por WA)',
    phone: '+51973171143',
    whatsapp: '51973171143',
    phoneDisplay: '973 171 143',
    mapsQuery: 'Viñedos del Inca Wayocari Ticapata Huayllabamba Urubamba',
    description:
      'Viñedo a ~2,940 m de altitud en Sector Ticapata (Huayllabamba). Recorrido guiado de 1 h y cata del Tannat Reserve 2023 (95 pts Tim Atkin MW 2026). Teléfono de respaldo: 981 444 879.',
    alert: 'Reserva obligatoria: NO aceptan visitas sin cita previa (walk-ins rechazados en puerta).',
    alertType: 'important',
    rainNote: 'La degustación y explicación enológica se realizan en espacio cubierto.'
  },

  // --- EAT & DRINK: CUSCO CIUDAD ---
  'pachapapa': {
    id: 'pachapapa',
    name: 'Pachapapa',
    subtitle: 'Cocina cusqueña en patio colonial de San Blas',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.515, -71.9741],
    photo: './photos/patio-colonial.jpg',
    address: 'Carmen Bajo 120 (esq. Plazoleta San Blas), Cusco',
    hours: 'Lun–Dom 12:00 – 22:00',
    price: 'Ticket promedio ~S/ 80 p/p · Acepta tarjeta',
    phone: '+51905453842',
    whatsapp: '51905453842',
    phoneDisplay: '905 453 842',
    mapsQuery: 'Pachapapa Plazoleta San Blas 120 Cusco',
    description:
      'Restaurante cusqueño frente a la iglesia de San Blas con patio, horno de barro, arpa andina en vivo y salones interiores. Destacan el lechón, quinotto y platos al horno.',
    alert: 'El cuy al horno tarda aprox. 1 hora y tiene precio alto. Cuesta empinada a pie desde el centro.'
  },
  'cicciolina': {
    id: 'cicciolina',
    name: 'Cicciolina',
    subtitle: 'Tapas bar y cocina contemporánea cusqueña',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    rainCategory: 'Gastronomía & Vino',
    requiresReservation: true,
    coords: [-13.5162, -71.9772],
    photo: './photos/bodega-vino.jpg',
    address: 'Calle Palacio 110, 2do piso, Cusco',
    hours: 'Lun–Dom 12:30 – 21:15',
    price: '~S/ 100–150 p/p (tapas S/ 28–45, fondos S/ 55–95) · Acepta tarjeta',
    phone: '+5184255763',
    phoneDisplay: '(084) 255-763',
    mapsQuery: 'Cicciolina Calle Palacio 110 Cusco',
    description:
      'Restaurante y tapas bar en el segundo piso de una casona colonial en el centro histórico. Cocina de producto peruano con técnica mediterránea y cava amplia de vinos.',
    alert: 'Cierra puntual a las 21:15; 2do piso solo por escaleras. Si cenan aquí, reservar a las 19:00.',
    rainNote: 'La barra de Cicciolina Tapas Bar funciona bajo techo con vino por copa y tapas calientes.'
  },
  'oculto': {
    id: 'oculto',
    name: 'Oculto',
    subtitle: 'Cocina de autor, vinos seleccionados y coctelería',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5174, -71.9752],
    photo: './photos/alta-cocina.jpg',
    address: 'Calle Ruinas 459, Centro Histórico, Cusco',
    hours: 'Mar–Dom 12:30 – 22:30 · Lun 17:30 – 22:30',
    price: '~S/ 85–120 p/p · Formato tapas/platos chicos para compartir · Acepta tarjeta',
    phone: '+51920827998',
    whatsapp: '51920827998',
    phoneDisplay: '920 827 998',
    mapsQuery: 'Oculto Restaurante Calle Ruinas 459 Cusco',
    description:
      'Restaurante de cocina contemporánea, coctelería y vinos a 4 min caminando del hotel. Porciones chicas pensadas para compartir; sillas algo rígidas para sobremesas largas.'
  },
  'mauka': {
    id: 'mauka',
    name: 'Mauka by Pía León',
    subtitle: 'Biodiversidad peruana en Palacio Nazarenas',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5151, -71.9769],
    photo: './photos/dining.jpg',
    address: 'Plazoleta Nazarenas 223, Cusco',
    hours: 'Lun–Dom 12:00 – 15:30 y 18:30 – 22:00',
    price: 'A la carta >S/ 200 p/p · Menú degustación ~S/ 350–600 p/p · Acepta tarjeta',
    phone: '+5184582222',
    phoneDisplay: '(084) 582-222',
    mapsQuery: 'Mauka Belmond Palacio Nazarenas Cusco',
    description:
      'Restaurante dirigido por Pía León dentro del antiguo convento de Palacio Nazarenas. Cocina centrada en raíces andinas, tubérculos y vinos sudamericanos.'
  },
  'chicha': {
    id: 'chicha',
    name: 'Chicha por Gastón Acurio',
    subtitle: 'Cocina regional cusqueña contemporánea',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5168, -71.9803],
    photo: './photos/brasas.jpg',
    address: 'Plaza Regocijo 261, 2do piso, Cusco',
    hours: 'Lun–Dom 12:00 – 22:30',
    price: '~S/ 100–180 p/p (entradas S/ 24–49, fondos S/ 59–88, postres S/ 23–42) · Acepta tarjeta',
    phone: '+5184240520',
    phoneDisplay: '(084) 240-520',
    mapsQuery: 'Chicha por Gaston Acurio Plaza Regocijo 261 Cusco',
    description:
      'Restaurante de cocina regional cusqueña en el segundo piso de una casona en Plaza Regocijo. Destacan las papas nativas con cremas, cebiche de trucha y pachamanca a la olla.',
    alert: 'Acceso al 2do piso solo por escaleras (sin ascensor). Porciones abundantes, conviene compartir entradas.'
  },
  'morena': {
    id: 'morena',
    name: 'Morena Peruvian Kitchen',
    subtitle: 'Cocina peruana contemporánea frente a la Plaza de Armas',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5157, -71.979],
    photo: './photos/dining.jpg',
    address: 'Portal Harinas 181, Plaza de Armas, Cusco',
    hours: 'Lun–Dom 12:00 – 23:00',
    price: '~S/ 60–160 p/p (entradas S/ 32–52, fondos S/ 62–82) · Acepta tarjeta',
    phone: '+51993652202',
    whatsapp: '51993652202',
    phoneDisplay: '993 652 202',
    mapsQuery: 'Morena Peruvian Kitchen Portal Harinas 181 Cusco',
    description:
      'Restaurante frente a la Plaza de Armas con servicio constante y amplia carta peruana. Destacan ceviche, tiradito, alpaca, guacamole y postres de cacao; reseñas recomiendan evitar el lomo saltado. No tiene mesas adaptadas para silla de ruedas.',
    alert: 'Reservar con ~2 semanas de anticipación y pedir mesa junto al ventanal.'
  },
  'yaku': {
    id: 'yaku',
    name: 'Yaku Cocina de Altura',
    subtitle: 'Cocina peruana con música andina en vivo',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Restaurantes',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5173, -71.9805],
    photo: './photos/alta-cocina.jpg',
    address: 'Calle San Juan de Dios 214 (esq. Plaza Regocijo 209), Cusco',
    hours: 'Lun–Dom 11:00 – 22:30',
    price: '~S/ 60–120 p/p · Acepta tarjeta',
    phone: '+51921752764',
    whatsapp: '51921752764',
    phoneDisplay: '921 752 764',
    mapsQuery: 'Yaku Cocina de Altura San Juan de Dios 214 Cusco',
    description:
      'Restaurante de cocina peruana junto a Plaza Regocijo con servicio atento, música andina en vivo y patio techado con calefactores. Sin acceso para silla de ruedas.'
  },
  'cercania': {
    id: 'cercania',
    name: 'Cercanía Pan y Café',
    subtitle: 'Panadería de masa madre y café de especialidad',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Cafés',
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.5193, -71.9762],
    photo: './photos/dining.jpg',
    address:
      'Plazoleta Santa Catalina 219 (café con mesas) · Santo Domingo junto a Qorikancha (Obrador chico para llevar)',
    hours: 'Lun–Sáb 08:30 – 20:30 (Dom cerrado)',
    price: 'Café ~S/ 10–14 · Bollería S/ 12–16 · Pan masa madre S/ 12 · Acepta tarjeta',
    mapsQuery: 'Cercania Pan y Cafe Cusco',
    description:
      'Panadería de masa madre, croissants, bollería y café de especialidad en dos locales céntricos a pocos minutos de Qorikancha y del hotel.',
    alert:
      'Domingo cerrado. Espacio pequeño en Santa Catalina; el Obrador junto a Qorikancha es solo para llevar. Sin acceso silla de ruedas.',
    rainNote: 'El local de Santa Catalina tiene mesas interiores para pausar bajo techo.'
  },
  'three-monkeys': {
    id: 'three-monkeys',
    name: 'Three Monkeys Coffee',
    subtitle: 'Café de especialidad · #26 del mundo 2026',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Cafés',
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.5179, -71.9781],
    photo: './photos/cafe-especialidad.jpg',
    address: 'Pasaje Pampa de la Alianza 474, Cusco',
    hours: 'Lun–Sáb 08:00 – 21:30 · Dom 09:00 – 20:30',
    price: 'Precios altos para el promedio local · Acepta tarjeta',
    mapsQuery: 'Three Monkeys Coffee Cusco Pasaje Pampa de la Alianza 474',
    description:
      'Cafetería y tostadora de café cusqueño de especialidad (#26 del mundo 2026) con métodos filtrados y espresso. Puede haber esperas de 10+ min en horas pico; cuenta con acceso para silla de ruedas.',
    rainNote: 'Local interior para café filtrado mientras pasa la lluvia.'
  },
  'cicciolina-cafe': {
    id: 'cicciolina-cafe',
    name: 'Cicciolina Café',
    subtitle: 'Desayunos, pastelería artesanal y café matutino',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Cafés',
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.5173, -71.975],
    photo: './photos/cover-day6.jpg',
    address: 'Calle Ruinas 465, Cusco',
    hours: 'Lun–Dom 07:00 – 21:30',
    price: 'Abierto desde las 07:00 · A 4 min del hotel',
    phone: '+5184595942',
    phoneDisplay: '(084) 595-942',
    mapsQuery: 'Cicciolina Cafe Calle Ruinas 465 Cusco',
    description:
      'Panadería y café de Cicciolina a 4 min del hotel: brioches, tartas caseras, huevos y café desde las 07:00, práctico la mañana del domingo antes del vuelo.'
  },
  'florencia-fortunata': {
    id: 'florencia-fortunata',
    name: 'Florencia y Fortunata',
    subtitle: 'Café de especialidad (#100 mundial 2025) por caficultoras peruanas',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Cafés',
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.5157, -71.9797],
    photo: './photos/cafe-especialidad.jpg',
    address: 'Calle Suecia 332, Centro Histórico, Cusco',
    hours: 'Lun–Dom 08:00 – 20:30',
    price: 'Cappuccino S/ 8 · Acepta tarjeta · Abierto domingo',
    mapsQuery: 'Florencia y Fortunata Calle Suecia 332 Cusco',
    description:
      'Cafetería de tueste propio enfocada en productoras y tostadoras peruanas. Práctica el domingo por la mañana tras caminar por el Mercado de San Pedro y para comprar café en grano.',
    alert: 'Suele haber espera de 5–10 min en mañanas y NO tienen café descafeinado.',
    rainNote: 'Salón interior para tomar un V60 o flat white bajo techo.'
  },
  'xapiri-ground': {
    id: 'xapiri-ground',
    name: 'Xapiri Ground',
    subtitle: 'Galería de arte indígena amazónico y café de especialidad',
    zone: 'Cusco Ciudad',
    section: 'both',
    category: 'Cafés',
    exploreCategory: 'Museos & Arte',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: false,
    coords: [-13.5152, -71.9741],
    photo: './photos/ceramics.jpg',
    address: 'Plazoleta de San Blas 630, Cusco',
    hours: 'Lun–Dom 09:00 – 20:00',
    price: 'Ingreso libre a la galería · Café y tienda de comercio justo · Acepta tarjeta',
    phone: '+5184234816',
    phoneDisplay: '(084) 234-816',
    mapsQuery: 'Xapiri Ground Plazoleta de San Blas 630 Cusco',
    description:
      'Espacio cultural en plena Plazoleta de San Blas que combina galería de arte indígena amazónico, tienda de comercio justo y barra de café de especialidad. Parada 100% bajo techo durante el paseo del sábado.',
    rainNote: 'Galería y barra de café completamente techadas en la Plazoleta de San Blas.'
  },
  'museo-del-pisco': {
    id: 'museo-del-pisco',
    name: 'Museo del Pisco',
    subtitle: 'Barra de piscos artesanales, catas y piqueos',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Bares & Vino',
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: false,
    coords: [-13.5176, -71.9768],
    photo: './photos/pisco-bar.jpg',
    address: 'Calle Santa Catalina Ancha 398, Cusco',
    hours: 'Lun–Dom 12:00 – 23:00',
    price: 'Ingreso libre · Cócteles ~S/ 30–35 · Cata de 6 cócteles S/ 120 · Acepta tarjeta',
    phone: '+51990997996',
    whatsapp: '51990997996',
    phoneDisplay: '990 997 996',
    mapsQuery: 'Museo del Pisco Santa Catalina Ancha 398 Cusco',
    description:
      'Barra especializada en pisco peruano en el centro histórico con catas guiadas de cepas aromáticas y no aromáticas, cócteles con botánicos andinos y piqueos.',
    alert:
      'Cuando hay música en vivo el volumen puede ser alto para conversar; ir por tragos/catas y piqueos, no por fondos.',
    rainNote: 'Barra interior para catas guiadas de piscos artesanales y piqueos.'
  },
  'garibaldi': {
    id: 'garibaldi',
    name: 'Garibaldi Cocktail Bar',
    subtitle: 'Coctelería clásica y de autor en el centro',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Bares & Vino',
    rainSafe: true,
    requiresReservation: true,
    coords: [-13.5186, -71.9759],
    photo: './photos/cocktails.jpg',
    address: 'Calle Maruri 320, interior 102, Cusco',
    hours: 'Lun–Sáb 17:00 – 00:00 (Dom cerrado)',
    price: 'Cócteles S/ 30–40 · Reserva obligatoria · Acepta tarjeta',
    phone: '+51932449225',
    whatsapp: '51932449225',
    phoneDisplay: '932 449 225',
    mapsQuery: 'Garibaldi Cocktail Bar Calle Maruri 320 Cusco',
    description:
      'Bar de coctelería clásica y de autor a 3 min caminando de Casa Andina Cusco. Negronis, Martinis y tragos con destilados peruanos en local pequeño y sin ruido excesivo.',
    alert:
      'Reserva obligatoria por WhatsApp (932 449 225). Está dentro de un patio (interior 102), espacio chico y tranquilo para conversar.'
  },
  'the-library': {
    id: 'the-library',
    name: 'The Library (Speakeasy)',
    subtitle: 'Bar oculto detrás de una biblioteca en la Plaza',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Bares & Vino',
    rainSafe: true,
    rainCategory: 'Cafés & Bares',
    requiresReservation: true,
    coords: [-13.517, -71.9792],
    photo: './photos/pisco-bar.jpg',
    address: 'Portal de Comercio 121 (Plaza de Armas), Cusco',
    hours: 'Jue–Sáb 18:30 – 00:00 · Mar, Mié y Dom 18:30 – 22:00 (Lun cerrado)',
    price: 'Cócteles ~S/ 30–45 · Reserva recomendada · Acepta tarjeta',
    phone: '+51976615122',
    whatsapp: '51976615122',
    phoneDisplay: '976 615 122',
    mapsQuery: 'The Library Speakeasy Portal de Comercio 121 Cusco',
    description:
      'Speakeasy con acceso por Portal de Comercio 121 detrás de Micaela (moviendo un estante de libros). Coctelería clásica y de autor, piqueos y acceso para silla de ruedas.',
    rainNote: 'Bar interior en la Plaza de Armas para tomar una copa bajo techo.'
  },
  'senzo-bar': {
    id: 'senzo-bar',
    name: 'Senzo Bar (Palacio Nazarenas)',
    subtitle: 'Copa final en el claustro de Palacio Nazarenas',
    zone: 'Cusco Ciudad',
    section: 'eat',
    category: 'Bares & Vino',
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.5153, -71.9767],
    photo: './photos/patio-colonial.jpg',
    address: 'Plazoleta Nazarenas 223, Cusco',
    hours: 'Belmond indica 11:00–23:00 (Maps marca cierre 22:30)',
    price: 'Precios Belmond 5 estrellas · Código de vestimenta informal elegante (smart casual)',
    phone: '+5184582222',
    phoneDisplay: '(084) 582-222',
    mapsQuery: 'Senzo Bar Belmond Palacio Nazarenas Cusco',
    description:
      'Bar del hotel Belmond Palacio Nazarenas con coctelería botánica y carta de vinos en ambiente tranquilo.',
    alert: 'Cierre temprano (22:30–23:00); confirmar acceso para no huéspedes en (084) 582-222.'
  },

  // --- EXPLORE: VALLE SAGRADO ---
  'awana-kancha': {
    id: 'awana-kancha',
    name: 'Awana Kancha',
    subtitle: 'Museo vivo de camélidos y textilería tradicional',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.4579, -71.8834],
    photo: './photos/alpacas.jpg',
    address: 'Km 23 Carretera Cusco–Písac',
    hours: 'Lun–Dom 08:00 – 17:00',
    price: 'Ingreso gratis (propina voluntaria) · Tienda de precios fijos altos (bufandas S/ 220–500+)',
    phone: '+51994114094',
    whatsapp: '51994114094',
    phoneDisplay: '994 114 094',
    mapsQuery: 'Awana Kancha Cusco Valle Sagrado',
    description:
      'Parada en ruta hacia el Valle Sagrado para ver llamas, alpacas, vicuñas y guanacos junto a demostraciones de hilado y tintes naturales. Cuenta con baños limpios, café pequeño y acceso para silla de ruedas.'
  },
  'mirador-taray': {
    id: 'mirador-taray',
    name: 'Mirador de Taray',
    subtitle: 'Balcón panorámico sobre el río Vilcanota',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Caminatas',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.4282, -71.8565],
    photo: './photos/cover-day1.jpg',
    address: 'Carretera Cusco–Písac, Taray',
    hours: 'Acceso libre 24 h',
    price: 'Gratis · Parada de 10–15 min desde el auto (omitir si hay neblina o lluvia fuerte)',
    mapsQuery: 'Mirador de Taray Valle Sagrado Cusco',
    description:
      'Mirador en carretera con vista despejada de las chacras de maíz, el río Vilcanota y los cerros del valle. Parada breve antes de bajar al pueblo de Písac.'
  },
  'mercado-pisac': {
    id: 'mercado-pisac',
    name: 'Mercado Artesanal de Písac',
    subtitle: 'Mercado artesanal de textiles y cerámica en el pueblo',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.4227, -71.8467],
    photo: './photos/market.jpg',
    address: 'Plaza Constitución y Calle Espinar, Písac',
    hours: 'Lun–Dom 09:00 – 17:00 (se llena desde 11:00)',
    price: 'Ingreso gratis · Baños públicos de pago (llevar monedas y efectivo)',
    mapsQuery: 'Mercado Artesanal de Pisac Calle Espinar Cusco',
    description:
      'Mercado artesanal de textiles, cerámica y joyería en la Plaza Constitución y Calle Espinar del pueblo de Písac.',
    alert:
      'Alto riesgo de acrílico vendido como alpaca y sobreprecios iniciales (regatear 20–30%). Para alpaca certificada usar CTTC, KUNA o Sol Alpaca.'
  },
  'jardin-pisac': {
    id: 'jardin-pisac',
    name: 'Jardín Botánico Felipe Marín Moreno',
    subtitle: 'Jardín histórico de flora andina y orquídeas en el centro de Písac',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.4227, -71.8473],
    photo: './photos/cover-day4.jpg',
    address: 'Calle Pardo s/n (a 2 cuadras de la Plaza de Písac)',
    hours: 'Lun–Dom 09:00 – 17:00',
    price: 'S/ 6–10 efectivo en puerta',
    mapsQuery: 'Jardin Botanico Felipe Marin Moreno Pisac',
    description:
      'Jardín fundado en 1917 con cactáceas, orquídeas y plantas nativas. Remanso tranquilo a pasos del mercado para descansar de las multitudes sin subir a las ruinas.'
  },
  'yucay-ruta': {
    id: 'yucay-ruta',
    name: 'Caminata Cultural por Yucay',
    subtitle: 'Andenes Pacaypata, Sayri Túpac y Cultura Viva',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Caminatas',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.3189, -72.0864],
    photo: './photos/arquitectura-inca.jpg',
    address: 'Plaza Manco II, Yucay, Urubamba',
    hours: 'Caminata libre · Museo de Cultura Viva Lun–Dom 09:00–18:00',
    price: 'Caminata gratis · Confirmar si Museo de Cultura Viva cobra ingreso',
    phone: '+51989675717',
    phoneDisplay: '989 675 717',
    mapsQuery: 'Plaza Manco II Yucay Museo de Cultura Viva Urubamba',
    description:
      'Caminata plana por el pueblo de Yucay uniendo los andenes incas de Pacaypata, muros del Palacio de Sayri Túpac, Templo Santiago Apóstol y Museo de Cultura Viva. Mantener ventana máxima de 1 h 30 min antes de Wayocari (11:00).'
  },
  'ceramica-seminario': {
    id: 'ceramica-seminario',
    name: 'Taller Cerámica Seminario',
    subtitle: 'Casa-taller de Pablo Seminario y Marilú Behar',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: false,
    coords: [-13.3082, -72.1195],
    photo: './photos/cover-day3.jpg',
    address: 'Av. Berriozábal 405 (Google Maps marca 184), Urubamba',
    hours: 'Lun–Dom 09:00 – 18:00',
    price: 'Confirmar costo de visita guiada por WA · Acepta tarjeta',
    phone: '+51931701673',
    whatsapp: '51931701673',
    phoneDisplay: '931 701 673',
    mapsQuery: 'Ceramica Seminario Av Berriozabal 405 Urubamba',
    description:
      'Taller y galería de cerámica contemporánea en arcilla roja del valle inspirada en iconografía precolombina. Recorrido por patios, hornos, salas de modelado y tienda. No tiene baño adaptado para silla de ruedas.',
    rainNote: 'Salas de exhibición, video de proceso y áreas de modelado cubiertas.'
  },
  'chichubamba': {
    id: 'chichubamba',
    name: 'Talleres Artesanales en Chichubamba',
    subtitle: 'Agroturismo local: taller de chocolate artesanal o cerámica',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: true,
    coords: [-13.3145, -72.1268],
    photo: './photos/ceramics.jpg',
    address: 'Comunidad de Chichubamba, Urubamba (a 10 min del hotel)',
    hours: 'Con cita previa (turnos de 1.5 a 2 h, mañana o tarde)',
    price: 'Confirmar tarifa por persona vía WhatsApp (efectivo en soles)',
    phone: '+51984625555',
    whatsapp: '51984625555',
    phoneDisplay: '984 625 555',
    mapsQuery: 'Chichubamba Urubamba',
    description:
      'Comunidad rural pegada a Urubamba (Asociación Agroturismo Chichubamba) donde familias locales dictan talleres cortos bajo techo de chocolate del grano a la barra, cerámica o apicultura. Cero esfuerzo físico y a 10 min en taxi. Teléfono alterno: 973 861 786.',
    alert: 'Reserva previa obligatoria por WhatsApp (984 625 555 / 973 861 786) para confirmar horario y tarifa.',
    rainNote: 'Talleres cortos 100% bajo techo a 10 min en taxi de Casa Andina Valle.'
  },
  'mercado-urubamba': {
    id: 'mercado-urubamba',
    name: 'Mercado Modelo de Urubamba',
    subtitle: 'Mercado local de 3 niveles: frutas, quesos y jugos',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.3046, -72.1162],
    photo: './photos/market.jpg',
    address: 'Jr. Palacio 635, Urubamba',
    hours: 'Lun–Sáb desde 05:00 (mejor de mañana; Maps marca Dom cerrado)',
    price: 'Ingreso gratis · Efectivo chico (menú 2do piso ~S/ 10)',
    mapsQuery: 'Mercado Modelo de Urubamba Cusco',
    description:
      'Mercado local de 3 niveles con frutas, quesos frescos, panes, comidas y jugos del valle. Infraestructura local básica; conviene recorrerlo por la mañana.',
    rainNote: 'Nave techada para recorrido matutino breve.'
  },
  'museo-inkariy': {
    id: 'museo-inkariy',
    name: 'Museo Inkariy',
    subtitle: '9 culturas del antiguo Perú en dioramas a escala real',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Museos & Arte',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: false,
    coords: [-13.321, -71.9795],
    photo: './photos/museum.jpg',
    address: 'Km 53 Carretera Calca–Urubamba, Valle Sagrado',
    hours: 'Lun–Dom 09:00 – 17:00',
    price:
      'Nacional 18–64 años con DNI: S/ 27–37.50 (confirmar en boletería) · 65+: S/ 13–16 · Guiado opcional S/ 32',
    phone: '+51984666698',
    whatsapp: '51984666698',
    phoneDisplay: '984 666 698',
    mapsQuery: 'Museo Inkariy Km 53 Calca Urubamba',
    description:
      'Museo privado didáctico que recorre 9 civilizaciones prehispánicas (Caral, Chavín, Paracas, Mochica, Nazca, Wari, Lambayeque, Chimú e Inca) mediante dioramas a escala real. No tiene restaurante y es 100% accesible para silla de ruedas.',
    rainNote:
      'Recorrido 100% bajo techo durante 1.5 a 2 horas; llegando a las 15:00 hay 2 h completas antes del cierre.'
  },
  'naupa-iglesia': {
    id: 'naupa-iglesia',
    name: 'Ñaupa Iglesia (Choquequilla)',
    subtitle: 'Portal inca tallado en roca viva a 15 min del hotel',
    zone: 'Valle Sagrado',
    section: 'explore',
    category: 'Caminatas',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.2815, -72.237],
    photo: './photos/cover-day1.jpg',
    address: 'Sector Pachar, a 15 min de Casa Andina Valle',
    hours: 'Acceso libre diurno (07:00–17:00) · Salir 10:30–10:45 para empatar con apertura 12:00 en Pachar',
    price: 'Gratis · Subida empinada de 15–20 min por escalones (sin placas ni baños)',
    mapsQuery: 'Naupa Iglesia Pachar Urubamba Cusco',
    description:
      'Recinto inca tallado en la ladera de Pachar con altar de roca y vista abierta del valle. Parada corta y sin multitudes; no cuenta con señalización interpretativa ni servicios.',
    alert:
      'Subida empinada: usar las escaleras del lado IZQUIERDO (las de la derecha están erosionadas y resbalosas). Descartar si llovió fuerte esa mañana.',
    alertType: 'important'
  },

  // --- EXPLORE: CUSCO CIUDAD ---
  'qorikancha': {
    id: 'qorikancha',
    name: 'Qorikancha (Templo del Sol)',
    subtitle: 'Recinto inca y claustro de Santo Domingo a 2 min del hotel',
    zone: 'Cusco Ciudad',
    section: 'explore',
    category: 'Museos & Arte',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: false,
    coords: [-13.52, -71.9756],
    photo: './photos/arquitectura-inca.jpg',
    address: 'Plazoleta Santo Domingo / Av. El Sol, Cusco',
    hours: 'Lun–Sáb 08:30 – 17:30 · Dom 14:00 – 17:00',
    price: 'S/ 15–20 adultos · SOLO EFECTIVO en soles con DNI (no entra en BTC)',
    phone: '+5184249176',
    phoneDisplay: '(084) 249-176',
    mapsQuery: 'Qorikancha Templo del Sol Cusco',
    description:
      'Principal recinto ceremonial del Tahuantinsuyo integrado al claustro colonial de Santo Domingo, con muros curvos de andesita pulida, galerías cubiertas y pinacoteca. Se recorre sin problemas bajo lluvia.',
    alert:
      'Ingreso por Plazoleta Santo Domingo (no confundir con el Museo de Sitio subterráneo). Boletería solo efectivo.',
    rainNote: 'Claustro techado, recintos incas interiores y pinacoteca a 2 min del hotel.'
  },
  'ruta-san-blas': {
    id: 'ruta-san-blas',
    name: 'Circuito Peatonal Centro & San Blas',
    subtitle: '12 Ángulos · Mirador · 7 Borreguitos · Sapantiana',
    zone: 'Cusco Ciudad',
    section: 'explore',
    category: 'Caminatas',
    rainSafe: false,
    requiresReservation: false,
    coords: [-13.5137, -71.9755],
    photo: './photos/cover-day5.jpg',
    address: 'Inicio desde Casa Andina Limacpampa → Hatun Rumiyoc → San Blas',
    hours: 'Sábado 23 · Paseo 14:30 (si llueve temprano, pasar directo a CTTC y Qorikancha)',
    price: 'Gratis (S/ 0 en los 4 hitos) · Zapatillas con suela antideslizante',
    mapsQuery: 'Acueducto de Sapantiana Calle Siete Borreguitos San Blas Cusco',
    description:
      'Caminata urbana por 4 hitos gratuitos: Piedra de los 12 Ángulos, calles y Mirador de San Blas, Calle 7 Borreguitos y Acueducto de Sapantiana. Cuestas empinadas con escalones resbalosos bajo lluvia y sin baños públicos en la ruta.'
  },
  'cttc': {
    id: 'cttc',
    name: 'Centro de Textiles Tradicionales (CTTC)',
    subtitle: 'Museo vivo gratuito y textiles auténticos a 3 min del hotel',
    zone: 'Cusco Ciudad',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: true,
    rainCategory: 'Museos & Arte',
    requiresReservation: false,
    coords: [-13.5201, -71.9765],
    photo: './photos/alpacas.jpg',
    address: 'Av. El Sol 603, Cusco',
    hours: 'Lun–Vie 08:00 – 19:00 · Sáb 08:00 – 17:00 (Dom cerrado)',
    price: 'Ingreso libre al museo · Textiles certificados · Llevar efectivo de respaldo (tarjeta por confirmar)',
    phone: '+5184236880',
    phoneDisplay: '(084) 236-880',
    mapsQuery: 'Centro de Textiles Tradicionales del Cusco Av El Sol 603',
    description:
      'Museo vivo gratuito y centro textil a 3 min a pie del hotel: tejedoras de comunidades cusqueñas muestran hilado, tintes naturales y telar de cintura, con tienda de piezas auténticas. Para prendas certificadas de baby alpaca, complementar con KUNA (Portal de Panes 127, 08:00–22:00) y Sol Alpaca (Calle Triunfo 352, 08:00–22:00; también tiene tiendas dentro de ambos Casa Andina).',
    rainNote: 'Exhibición textil y tienda 100% bajo techo a una cuadra de Qorikancha.'
  },
  'mercado-san-pedro': {
    id: 'mercado-san-pedro',
    name: 'Mercado Central de San Pedro',
    subtitle: 'Mercado de abastos a 13 min a pie del hotel',
    zone: 'Cusco Ciudad',
    section: 'explore',
    category: 'Cultura & Talleres',
    rainSafe: true,
    requiresReservation: false,
    coords: [-13.5214, -71.9838],
    photo: './photos/market.jpg',
    address: 'Calle Thupaq Amaru 477, Cusco',
    hours: 'Lun–Vie y Dom 06:30 – 16:00 · Sáb 06:30 – 18:00',
    price: 'Gratis · Menús S/ 7–15 · Llevar efectivo en billetes chicos',
    mapsQuery: 'Mercado Central de San Pedro Cusco',
    description:
      'Mercado cubierto con estructura metálica diseñada por Gustave Eiffel. Práctico el domingo temprano para comprar chocolate cusqueño, quesos, panes locales, granos andinos y tomar jugo recién exprimido.',
    alert: 'Mejor entre 07:00 y 10:00. Evitar los baños del mercado y cuidar cartera/celular en pasillos angostos.'
  }
};

export const ITINERARY = [
  {
    id: 'd1',
    weekday: 'Mar',
    dayNum: '19',
    month: 'Ene',
    zone: 'Valle Sagrado',
    coverPhoto: './photos/cover-day1.jpg',
    title: 'Llegada y Aclimatación en el Valle',
    summary:
      'Noche 1/4 en el Valle Sagrado (2,870 m): ruta con chofer privado por Awana Kancha, Taray, Písac y Jardín Botánico, almuerzo en Las Manos y descanso en Yanahuara.',
    stepsGoal: 'Valle Sagrado · Noche 1/4 · Chofer privado',
    moments: [
      {
        id: 'd1-m1',
        time: '08:00 – 09:30',
        label: 'Arribo LA 2292 & Salida al Valle',
        note: 'Encuentro con el chofer privado en el aeropuerto y bajada hacia el Valle Sagrado.',
        isMilestone: true,
        icon: 'plane'
      },
      {
        id: 'd1-m2',
        time: '09:30 – 12:30',
        label: 'Ruta de Bajada: Awana Kancha, Taray y Písac',
        note: '09:30 Awana Kancha · 10:30 Mirador Taray (omitir si hay neblina) · 11:15 Mercado de Písac + pausa tranquila en el Jardín Botánico a 2 cuadras (S/ 6–10 efectivo).',
        places: ['awana-kancha', 'mirador-taray', 'mercado-pisac', 'jardin-pisac']
      },
      {
        id: 'd1-m3',
        time: '12:30 – 13:15',
        label: 'Traslado Písac → Urubamba',
        note: '45 min en el auto privado rumbo a Urubamba.',
        isMilestone: true,
        icon: 'car'
      },
      {
        id: 'd1-m4',
        time: '13:15 – 15:00',
        label: 'Almuerzo en Urubamba',
        note: 'Cocina a las brasas y kankacho 12 h. Servicio pausado.',
        places: ['las-manos']
      },
      {
        id: 'd1-m5',
        time: '15:15 – 19:00',
        label: 'Check-in y Tarde de Aclimatación',
        note: 'Check-in disponible desde 12:00. Siesta, caminata suave por los jardines, alpacas y fogata de las 18:00.',
        places: ['hotel-valle']
      },
      {
        id: 'd1-m6',
        time: '19:30 – 21:00',
        label: 'Cena Ligera sin Salir del Hotel',
        note: 'Primer día de altura: cenar ligero en Alma dentro del hotel (confirmar horario exacto de cocina en recepción) y descansar temprano.',
        places: ['alma-valle']
      }
    ]
  },
  {
    id: 'd2',
    weekday: 'Mié',
    dayNum: '20',
    month: 'Ene',
    zone: 'Valle Sagrado',
    coverPhoto: './photos/cover-day2.jpg',
    title: 'Vino de Altura, Fusión y Bistró en Urubamba',
    summary:
      'Noche 2/4 en el Valle: mañana en Yucay o cerámica, cata en Wayocari, almuerzo en Kampu o El Huacatay, tarde en Inkariy y cena en Esencia o Tierra.',
    stepsGoal: 'Valle Sagrado · Noche 2/4 · Taxis en recepción',
    moments: [
      {
        id: 'd2-m1',
        time: '08:00 – 09:00',
        label: 'Desayuno en el Hotel',
        note: 'Desayuno buffet en Casa Andina Valle y pedir taxi seguro en recepción para las 09:00 (sin chofer privado en días 2–4).',
        isMilestone: true,
        icon: 'coffee'
      },
      {
        id: 'd2-m2',
        time: '09:15 – 10:45',
        label: 'Mañana Cultural',
        note: 'En Yucay calcular ventana máxima de 1 h 30 min para llegar puntual a Wayocari (11:00).',
        options: [
          { key: 'A', label: 'Yucay Cultural', placeId: 'yucay-ruta' },
          { key: 'B', label: 'Cerámica Seminario', placeId: 'ceramica-seminario' }
        ]
      },
      {
        id: 'd2-m3',
        time: '11:00 – 12:15',
        label: 'Tour y Cata de Vino',
        note: 'A 10 min en taxi desde Yucay. Reserva obligatoria (sin walk-ins).',
        places: ['wayocari']
      },
      {
        id: 'd2-m4',
        time: '12:45 – 14:45',
        label: 'Almuerzo en Urubamba',
        note: 'Kampu: abre 13:00, fusión peruano-asiática (confirmar por WA si es solo efectivo). El Huacatay: fusión andina gourmet (pedir salón interior).',
        options: [
          { key: 'A', label: 'Kampu', placeId: 'kampu' },
          { key: 'B', label: 'El Huacatay', placeId: 'el-huacatay' }
        ]
      },
      {
        id: 'd2-m5',
        time: '15:00 – 17:00',
        label: 'Tarde Bajo Techo',
        note: 'Museo Inkariy cierra a las 17:00 (taxi hacia Calca). Opción B: descanso y lectura en el hotel.',
        options: [
          { key: 'A', label: 'Museo Inkariy', placeId: 'museo-inkariy' },
          { key: 'B', label: 'Tarde Libre en el Hotel', placeId: 'hotel-valle' }
        ]
      },
      {
        id: 'd2-m6',
        time: '17:00 – 19:00',
        label: 'Ducha, Abrigo y Pausa Pre-Cena',
        note: 'Regreso a Yanahuara: ducha, abrigo y descanso antes de salir a cenar.',
        isMilestone: true,
        icon: 'clock'
      },
      {
        id: 'd2-m7',
        time: '19:30 – 21:00',
        label: 'Cena en Urubamba',
        note: 'Esencia: bistró en Jr. Grau 654 (~S/ 80 p/p, cierra 21:00). Tierra: pastas frescas y cocina artesanal en Av. Berriozábal 84 (cierra 21:30).',
        options: [
          { key: 'A', label: 'Esencia Bistró', placeId: 'esencia-bistro' },
          { key: 'B', label: 'Tierra Cocina', placeId: 'tierra-cocina' }
        ]
      }
    ]
  },
  {
    id: 'd3',
    weekday: 'Jue',
    dayNum: '21',
    month: 'Ene',
    zone: 'Valle Sagrado',
    coverPhoto: './photos/cover-day3.jpg',
    title: 'Mercado Modelo, Pachar y Cena Orgánica',
    summary:
      'Noche 3/4 en el Valle: Mercado Modelo, Ñaupa Iglesia o Migas del Valle, almuerzo en Cervecería del Valle (Pachar), descanso y cena en Organika o Native.',
    stepsGoal: 'Valle Sagrado · Noche 3/4 · Taxis en recepción',
    moments: [
      {
        id: 'd3-m1',
        time: '08:00 – 09:15',
        label: 'Desayuno y Salida',
        note: 'Desayuno sin apuro y taxi coordinado en recepción a las 09:15 hacia el centro de Urubamba.',
        isMilestone: true,
        icon: 'coffee'
      },
      {
        id: 'd3-m2',
        time: '09:30 – 10:30',
        label: 'Mercado Modelo de Urubamba',
        note: 'Mejor hora para frutas, quesos, panes y jugos en el 3er piso. Llevar efectivo chico.',
        places: ['mercado-urubamba']
      },
      {
        id: 'd3-m3',
        time: '10:45 – 11:40',
        label: 'Opcional Activo o Panadería en Urubamba',
        note: 'Salir en taxi a las 11:40 rumbo a Pachar (20 min) para llegar puntual al mediodía. En Ñaupa Iglesia subir por escaleras de la IZQUIERDA (omitir si llovió).',
        options: [
          { key: 'A', label: 'Ñaupa Iglesia', placeId: 'naupa-iglesia' },
          { key: 'B', label: 'Migas del Valle', placeId: 'migas-del-valle' }
        ]
      },
      {
        id: 'd3-m4',
        time: '12:00 – 14:30',
        label: 'Almuerzo y Cata en Pachar',
        note: 'Abre puntual a las 12:00 junto al río. Cervezas artesanales, burgers y pizzas (S/ 40–70 p/p); pedir salón interior si llueve. Si prefieren mesa formal cerca, tocar la ficha para ver opciones a 6–10 min.',
        places: ['cerveceria-valle']
      },
      {
        id: 'd3-m5',
        time: '15:00 – 18:45',
        label: 'Pausa y Descanso en el Hotel',
        note: 'Regreso en taxi desde Pachar a Casa Andina Valle: siesta, ducha y tarde libre sin traslados extra.',
        isMilestone: true,
        icon: 'clock'
      },
      {
        id: 'd3-m6',
        time: '19:00 – 21:00',
        label: 'Cena en el Valle',
        note: 'Organika La Huerta (5.0★): cocina orgánica farm-to-table en Rumichaca (~S/ 85–130 p/p, cierra 21:00). Native Peruvian (4.9★): cocina contemporánea en Huincho (~S/ 75–120 p/p, cierra 21:30).',
        options: [
          { key: 'A', label: 'Organika La Huerta', placeId: 'organika-huerta' },
          { key: 'B', label: 'Native Peruvian', placeId: 'native-peruvian' }
        ]
      }
    ]
  },
  {
    id: 'd4',
    weekday: 'Vie',
    dayNum: '22',
    month: 'Ene',
    zone: 'Valle Sagrado',
    coverPhoto: './photos/cover-day4.jpg',
    title: 'Chichubamba, Hawa y Café de Especialidad',
    summary:
      'Noche 4/4 en el Valle: Chichubamba o Su Laurent, almuerzo en Hawa o Destilería Andina, café en Mayu o Monkey Coffee, maletas y cena en Pakakuna o Forno Napoli.',
    stepsGoal: 'Valle Sagrado · Noche 4/4 · Taxis en recepción',
    moments: [
      {
        id: 'd4-m1',
        time: '08:30 – 10:00',
        label: 'Desayuno y Mañana Libre en el Hotel',
        note: 'Mañana tranquila en jardines de Yanahuara. Coordinar taxi en recepción si eligen salir a las 10:00.',
        isMilestone: true,
        icon: 'coffee'
      },
      {
        id: 'd4-m2',
        time: '10:15 – 12:00',
        label: 'Actividad de Mañana (Opcional)',
        note: 'Opción A: taller bajo techo de chocolate o cerámica en Chichubamba (10 min en taxi). Opción B: pastelería y café bajo techo en Su Laurent.',
        options: [
          { key: 'A', label: 'Taller Chichubamba', placeId: 'chichubamba' },
          { key: 'B', label: 'Su Laurent', placeId: 'su-laurent' }
        ]
      },
      {
        id: 'd4-m3',
        time: '12:30 – 14:45',
        label: 'Almuerzo en el Valle',
        note: 'Opción A: Hawa en Tambo del Inka (S/ 165–260, reservar ext. 6550). Opción B: Destilería Andina en Pachar (bar de coctelería y piqueos, ~S/ 80; si prefieren mesa formal cerca, ver alternativas dentro de la ficha).',
        options: [
          { key: 'A', label: 'Hawa (Tambo del Inka)', placeId: 'hawa-tambo' },
          { key: 'B', label: 'Destilería Andina', placeId: 'destileria-andina' }
        ]
      },
      {
        id: 'd4-m4',
        time: '15:00 – 16:45',
        label: 'Tarde Bajo Techo',
        note: 'Opción A: Café Mayu en Boulevard Tambo del Inka (confirmar horario por WA 958 327 762). Opción B: Monkey Coffee en Urubamba (4.7★, salón interior hasta 20:00).',
        options: [
          { key: 'A', label: 'Café Mayu', placeId: 'cafe-mayu' },
          { key: 'B', label: 'Monkey Coffee', placeId: 'monkey-coffee' }
        ]
      },
      {
        id: 'd4-m5',
        time: '17:00 – 18:45',
        label: 'Pausa y Maletas en el Hotel',
        note: 'Descanso, ducha, preparar maletas para el check-out del sábado y fogata.',
        isMilestone: true,
        icon: 'luggage'
      },
      {
        id: 'd4-m6',
        time: '19:00 – 21:00',
        label: 'Última Cena en el Valle',
        note: 'Pakakuna (4.8★): fusión en salón techado en Calle Bolívar 731 (~S/ 50–85 p/p, cierra 20:30). Forno Napoli (5.0★): pizza napolitana artesanal en Jr. Comercio (~S/ 75–105 p/p, solo 39 cupos/noche, reservar por WA).',
        options: [
          { key: 'A', label: 'Pakakuna', placeId: 'pakakuna' },
          { key: 'B', label: 'Forno Napoli', placeId: 'forno-napoli' }
        ]
      }
    ]
  },
  {
    id: 'd5',
    weekday: 'Sáb',
    dayNum: '23',
    month: 'Ene',
    zone: 'Cusco Ciudad',
    coverPhoto: './photos/cover-day5.jpg',
    title: 'Cusco Peatonal: Chicha, San Blas y Morena',
    summary:
      'Noche 1/1 en Cusco: traslado privado al mediodía, almuerzo en Chicha, paseo por San Blas y Xapiri Ground, CTTC y Qorikancha, pausa en hotel y cierre en Morena.',
    stepsGoal: 'Cusco Ciudad · Noche 1/1 · Chofer privado + peatonal',
    moments: [
      {
        id: 'd5-m1',
        time: '08:30 – 10:15',
        label: 'Desayuno y Check-out',
        note: 'Check-out 10:00 en Casa Andina Valle; encuentro con el chofer privado a las 10:30.',
        isMilestone: true,
        icon: 'luggage'
      },
      {
        id: 'd5-m2',
        time: '10:30 – 12:15',
        label: 'Traslado Valle → Cusco',
        note: 'Llegada ~12:15 a Plazoleta Limacpampa Chico 473 (check-in disponible desde las 12:00).',
        places: ['hotel-cusco']
      },
      {
        id: 'd5-m3',
        time: '12:45 – 14:20',
        label: 'Almuerzo en Cusco',
        note: 'Plaza Regocijo 261, 2do piso por escaleras · ~S/ 100–180 p/p.',
        places: ['chicha']
      },
      {
        id: 'd5-m4',
        time: '14:30 – 15:45',
        label: 'Paseo Peatonal Centro & San Blas',
        note: 'Bajar al centro antes de las 15:45. Si llueve temprano, pasar directo a CTTC y Qorikancha.',
        places: ['ruta-san-blas', 'xapiri-ground']
      },
      {
        id: 'd5-m5',
        time: '16:00 – 17:30',
        label: 'Bajo Techo: Textiles, Templo del Sol o Café',
        note: 'Entrar primero a CTTC (cierra 17:00) y luego a Qorikancha (cierra 17:30 · S/ 15–20 solo efectivo).',
        options: [
          { key: 'A', label: 'CTTC + Qorikancha', placeIds: ['cttc', 'qorikancha'] },
          { key: 'B', label: 'Three Monkeys', placeId: 'three-monkeys' },
          { key: 'C', label: 'Cercanía', placeId: 'cercania' }
        ]
      },
      {
        id: 'd5-m6',
        time: '17:30 – 19:15',
        label: 'Pausa en Casa Andina Cusco',
        note: 'A 2 minutos a pie de Qorikancha: descanso de piernas, ducha, abrigo y cambio de ropa sin apuro.',
        isMilestone: true,
        icon: 'clock'
      },
      {
        id: 'd5-m7',
        time: '19:30 – 21:30',
        label: 'Cena de Cierre en Cusco',
        note: 'Morena cierra 23:00 (pedir ventanal). Si eligen Cicciolina, reservar 19:00 porque cierra puntual a las 21:15.',
        options: [
          { key: 'A', label: 'Morena', placeId: 'morena' },
          { key: 'B', label: 'Oculto', placeId: 'oculto' },
          { key: 'C', label: 'Cicciolina', placeId: 'cicciolina' }
        ]
      },
      {
        id: 'd5-m8',
        time: '21:45 – 23:00',
        label: 'Copa Final',
        note: 'Garibaldi queda a 3 min del hotel y exige reserva previa por WhatsApp.',
        options: [
          { key: 'A', label: 'Garibaldi', placeId: 'garibaldi' },
          { key: 'B', label: 'The Library', placeId: 'the-library' },
          { key: 'C', label: 'Museo del Pisco', placeId: 'museo-del-pisco' }
        ]
      }
    ]
  },
  {
    id: 'd6',
    weekday: 'Dom',
    dayNum: '24',
    month: 'Ene',
    zone: 'Cusco Ciudad',
    coverPhoto: './photos/cover-day6.jpg',
    title: 'San Pedro, Café y Vuelo de Regreso',
    summary:
      'Caminata matutina al Mercado San Pedro, check-out a las 10:00, café con compras de baby alpaca y traslado privado al vuelo LA 2357.',
    stepsGoal: 'Cusco Ciudad · Regreso · Chofer privado (LA 2357)',
    moments: [
      {
        id: 'd6-m1',
        time: '08:00 – 09:30',
        label: 'Caminata Matutina',
        note: 'Domingos 06:30–16:00; mejor antes de las 10:00.',
        places: ['mercado-san-pedro']
      },
      {
        id: 'd6-m2',
        time: '09:30 – 10:00',
        label: 'Check-out y Maletas en Custodia',
        note: 'Dejar maletas antes de las 10:00. Desayuno en domingo: 05:00–11:00.',
        isMilestone: true,
        icon: 'luggage'
      },
      {
        id: 'd6-m3',
        time: '10:00 – 11:30',
        label: 'Café y Últimas Compras',
        note: 'Baby alpaca en domingo: KUNA (Portal de Panes 127) y Sol Alpaca (Calle Triunfo 352 + tiendas dentro de ambos Casa Andina).',
        options: [
          { key: 'A', label: 'Florencia y Fortunata', placeId: 'florencia-fortunata' },
          { key: 'B', label: 'Cicciolina Café', placeId: 'cicciolina-cafe' }
        ]
      },
      {
        id: 'd6-m4',
        time: '11:50 – 14:20',
        label: 'Traslado al Aeropuerto & Vuelo LA 2357',
        note: 'Estar en recepción 11:40 en Plazoleta Limacpampa Chico 473 para encuentro con el chofer privado. Vuelo sale 14:20.',
        isMilestone: true,
        icon: 'plane'
      }
    ]
  }
];

export const TRANSFERS = [
  {
    id: 'tr-1',
    code: 'DÍA 1',
    date: 'Mar 19 Ene · 08:00',
    from: 'Aeropuerto Cusco (Vuelo LA 2292)',
    to: 'Casa Andina Valle (Yanahuara)',
    stops: '09:30 Awana Kancha · 10:30 Mirador Taray · 11:15 Mercado y Jardín Botánico de Písac · 13:15 Almuerzo Las Manos',
    tip: 'Chofer privado confirmado (opera solo Días 1, 5 y 6). Reservar mesa en Las Manos para las 13:15.'
  },
  {
    id: 'tr-2',
    code: 'DÍA 5',
    date: 'Sáb 23 Ene · 10:30',
    from: 'Casa Andina Valle',
    to: 'Casa Andina Premium Cusco',
    stops: 'Traslado privado puerta a puerta en auto (~1 h 45 min)',
    tip: 'Check-out 10:00 en Yanahuara; llegada ~12:15 a Plazoleta Limacpampa Chico 473 (check-in disponible desde las 12:00).'
  },
  {
    id: 'tr-3',
    code: 'DÍA 6',
    date: 'Dom 24 Ene · 11:50',
    from: 'Casa Andina Premium Cusco',
    to: 'Aeropuerto Cusco (CUZ)',
    stops: 'Vuelo LA 2357 · Salida 14:20 rumbo a Lima',
    tip: 'Check-out 10:00 (maletas en custodia para café y compras). Estar en recepción 11:40 para encuentro con el chofer privado.'
  }
];

export const TICKET_GUIDE = [
  {
    name: 'Qorikancha (Templo del Sol)',
    note: 'No entra en BTC. Entrada por Plazoleta Santo Domingo. SOLO EFECTIVO en soles con DNI.',
    price: 'S/ 15–20'
  },
  {
    name: 'Jardín Botánico de Písac',
    note: 'A 2 cuadras de la Plaza de Písac · 09:00–17:00 · Solo efectivo.',
    price: 'S/ 6–10'
  },
  {
    name: 'Museo Inkariy (Valle Sagrado)',
    note: 'Tarifa nacional 18–64 años con DNI (confirmar monto vigente al 984 666 698). 65+: S/ 13–16; guiado opcional S/ 32.',
    price: 'S/ 27–37.50'
  }
];

export const PRE_BOOKING_CHECKLIST = [
  {
    id: 'res-las-manos',
    linkedPlace: 'las-manos',
    title: 'Las Manos (Mar 19 · 13:15)',
    sub: 'Reservar almuerzo del Día 1 según horario del traslado privado (~S/ 80 p/p)',
    phone: '+51978224095',
    whatsapp: '51978224095'
  },
  {
    id: 'res-wayocari',
    linkedPlace: 'wayocari',
    title: 'Wayocari – Viñedos del Inca (Mié 20 · 11:00)',
    sub: 'Reserva obligatoria (sin walk-ins) · Consultar tarifa Tour + Botella',
    phone: '+51973171143',
    whatsapp: '51973171143'
  },
  {
    id: 'res-kampu',
    linkedPlace: 'kampu',
    title: 'Kampu (Mié 20 · 13:00 · Opción A)',
    sub: 'Almuerzo fusión · Confirmar por WA si sigue siendo solo efectivo',
    phone: '+51974955977',
    whatsapp: '51974955977'
  },
  {
    id: 'res-huacatay',
    linkedPlace: 'el-huacatay',
    title: 'El Huacatay (Mié 20 · 12:45 · si eligen B)',
    sub: 'Fusión andina (S/ 110–185 p/p) · Pedir salón interior · Llevar Mastercard/Amex o efectivo',
    phone: '+5184201790'
  },
  {
    id: 'res-esencia',
    linkedPlace: 'esencia-bistro',
    title: 'Esencia - Café Bistró (Mié 20 · 19:30 · Opción A)',
    sub: 'Cena bistró en Jr. Grau 654 (~S/ 80 p/p, cierra 21:00)',
    phone: '+51945946596',
    whatsapp: '51945946596'
  },
  {
    id: 'res-tierra',
    linkedPlace: 'tierra-cocina',
    title: 'Tierra Cocina Artesanal (Mié 20 · 19:30 · si eligen B)',
    sub: 'Pastas frescas y cocina artesanal en Av. Berriozábal 84 (cierra 21:30)',
    phone: '+51974213502',
    whatsapp: '51974213502'
  },
  {
    id: 'res-organika',
    linkedPlace: 'organika-huerta',
    title: 'Organika La Huerta (Jue 21 · 19:00 · Opción A)',
    sub: 'Cocina orgánica farm-to-table en Rumichaca (cierra 21:00) · Pedir salón cubierto',
    phone: '+5184287122'
  },
  {
    id: 'res-native',
    linkedPlace: 'native-peruvian',
    title: 'Native Peruvian (Jue 21 · 19:00 · si eligen B)',
    sub: 'Cocina peruana contemporánea en Huincho L2, Urubamba (cierra 21:30)',
    phone: '+51984193856',
    whatsapp: '51984193856'
  },
  {
    id: 'res-chichubamba',
    linkedPlace: 'chichubamba',
    title: 'Talleres Chichubamba (Vie 22 · 10:15 · si eligen A)',
    sub: 'Confirmar taller privado bajo techo de chocolate o cerámica y tarifa',
    phone: '+51984625555',
    whatsapp: '51984625555'
  },
  {
    id: 'res-hawa',
    linkedPlace: 'hawa-tambo',
    title: 'Hawa – Tambo del Inka (Vie 22 · 12:30 · Opción A)',
    sub: 'Ticket S/ 165–260 · Confirmar mesa para no huéspedes en el anexo 6550',
    phone: '+5184581777'
  },
  {
    id: 'res-destileria',
    linkedPlace: 'destileria-andina',
    title: 'Destilería Andina (Vie 22 · 12:30 · si eligen B)',
    sub: 'Bar de coctelería y piqueos (~S/ 80) · Confirmar horario de enero por WA',
    phone: '+51922711557',
    whatsapp: '51922711557'
  },
  {
    id: 'res-pakakuna',
    linkedPlace: 'pakakuna',
    title: 'Pakakuna Restaurante (Vie 22 · 19:00 · Opción A)',
    sub: 'Salón techado en Calle Bolívar 731 (~S/ 50–85 p/p) · Cierra 20:30, llegar puntual',
    phone: '+51940285520',
    whatsapp: '51940285520'
  },
  {
    id: 'res-forno-napoli',
    linkedPlace: 'forno-napoli',
    title: 'Forno Napoli (Vie 22 · 19:00 · si eligen B)',
    sub: 'Pizza napolitana artesanal (~S/ 75–105 p/p) · Solo 39 cupos/noche, reservar por WA',
    phone: '+51903183029',
    whatsapp: '51903183029'
  },
  {
    id: 'res-chicha',
    linkedPlace: 'chicha',
    title: 'Chicha por Gastón Acurio (Sáb 23 · 12:45)',
    sub: 'Almuerzo en Plaza Regocijo 261 (2do piso por escaleras)',
    phone: '+5184240520'
  },
  {
    id: 'res-morena',
    linkedPlace: 'morena',
    title: 'Morena Peruvian Kitchen (Sáb 23 · 19:30)',
    sub: 'Reservar con ~2 semanas de anticipación y pedir mesa junto al ventanal',
    phone: '+51993652202',
    whatsapp: '51993652202'
  },
  {
    id: 'res-garibaldi',
    linkedPlace: 'garibaldi',
    title: 'Garibaldi Cocktail Bar (Sáb 23 · 21:45)',
    sub: 'Reserva obligatoria · Calle Maruri 320, interior 102 (a 3 min del hotel)',
    phone: '+51932449225',
    whatsapp: '51932449225'
  },
  {
    id: 'res-hotel-cusco',
    linkedPlace: 'hotel-cusco',
    title: 'Casa Andina Premium Cusco (Sáb 23)',
    sub: 'Pedir habitación en 1er piso (sin ascensor) · Confirmar sede Plazoleta Limacpampa Chico 473',
    phone: '+5184232610'
  },
  {
    id: 'res-validar-traslados',
    title: 'Reconfirmar horarios de recojo con el chofer privado',
    sub: 'Solo opera Días 1 (08:00 · LA 2292), 5 (10:30 Valle → Limacpampa 473) y 6 (11:50 → LA 2357). Días 2–4: taxis en recepción.'
  }
];

export const PACKING_DEFAULTS = [
  {
    id: 'pack-shoes',
    title: 'Zapatillas con buena suela antideslizante',
    sub: 'Esencial para adoquines mojados en Cusco, calles de Yucay y escalones de Ñaupa Iglesia'
  },
  {
    id: 'pack-rain',
    title: 'Casaca impermeable / poncho ligero',
    sub: 'Llevar siempre en la mochila de día para chubascos de tarde en enero'
  },
  {
    id: 'pack-layers',
    title: 'Capas térmicas para la noche',
    sub: 'Chompa de alpaca/polar o casaca ligera de pluma cuando baja el sol'
  },
  {
    id: 'pack-sun',
    title: 'Bloqueador solar, lentes de sol y gorra',
    sub: 'Radiación intensa en las mañanas despejadas de altura'
  },
  {
    id: 'pack-dni',
    title: 'DNI físico original siempre encima',
    sub: 'Indispensable para tarifas nacionales en museos (Qorikancha e Inkariy)'
  },
  {
    id: 'pack-cash',
    title: 'Efectivo en soles en billetes chicos (S/ 10, S/ 20)',
    sub: 'Para Qorikancha y Jardín Botánico de Písac (solo efectivo), Mercado de Písac, Urubamba y San Pedro'
  }
];

export const DEFAULT_DAY_CHOICES = {
  'd2-m2': 'A',
  'd2-m4': 'A',
  'd2-m5': 'A',
  'd2-m7': 'A',
  'd3-m3': 'A',
  'd3-m6': 'A',
  'd4-m2': 'A',
  'd4-m3': 'A',
  'd4-m4': 'A',
  'd4-m6': 'A',
  'd5-m5': 'A',
  'd5-m7': 'A',
  'd5-m8': 'A',
  'd6-m3': 'A'
};

export function getDayPlaceIds(day, dayChoices) {
  const ids = [];
  day.moments.forEach((m) => {
    if (m.isMilestone) return;
    if (m.options) {
      const key = dayChoices[m.id] || m.options[0].key;
      const opt = m.options.find((o) => o.key === key) || m.options[0];
      if (opt.placeIds) ids.push(...opt.placeIds);
      else if (opt.placeId) ids.push(opt.placeId);
    } else if (m.places) {
      ids.push(...m.places);
    }
  });
  return [...new Set(ids)];
}
