export type AppId =
  | 'combustible'
  | 'transporte'
  | 'radio'
  | 'juegos'
  | 'briscatro'
  | 'savedemocracy'
  | 'finanzas'
  | 'luz'
  | 'tiempo'
  | 'alimentos'
  | 'biblioteca'
  | 'festivos'
  | 'prospecto'
  | 'rito'
  | 'loteria'
  | 'trenes'
  | 'buses'
  | 'runas';

export interface SuiteApp {
  id: AppId;
  name: string;
  url: string;
  description: string;
  category: string;
  route: string;
  keywords: string[];
}

export const SUITE_APPS: SuiteApp[] = [
  {
    id: 'combustible',
    name: 'Combustible by XivIoT',
    url: 'https://xiviot.com/combustible/',
    description: 'Precios oficiales en España, gasolineras baratas y previsión a 7 días.',
    category: 'Movilidad y ahorro',
    route: '/combustible',
    keywords: ['combustible', 'gasolina', 'diésel', 'gasolineras', 'precios', 'españa', 'ahorro'],
  },
  {
    id: 'transporte',
    name: 'Transporte Público Granada by XivIoT',
    url: 'https://xiviot.com/transporte/',
    description: 'Líneas, paradas y tiempos de paso del transporte urbano y metropolitano en Granada.',
    category: 'Granada',
    route: '/transporte',
    keywords: ['transporte', 'granada', 'autobús', 'metro', 'tranvía', 'paradas', 'líneas'],
  },
  {
    id: 'radio',
    name: 'Radio by XivIoT',
    url: 'https://xiviot.com/radio/',
    description: 'Emisoras en directo, búsqueda global y reproducción continua.',
    category: 'Audio en directo',
    route: '/radio',
    keywords: ['radio', 'audio', 'emisoras', 'música', 'directo', 'streaming'],
  },
  {
    id: 'juegos',
    name: 'Juegos by XivIoT',
    url: 'https://xiviot.com/juegos/',
    description: 'Catálogo de juegos web minimalistas y partidas rápidas en cualquier dispositivo.',
    category: 'Entretenimiento',
    route: '/juegos',
    keywords: ['juegos', 'videojuegos', 'partidas', 'ocio', 'entretenimiento', 'arcade'],
  },
  {
    id: 'briscatro',
    name: 'Briscatro by XivIoT',
    url: 'https://xiviot.com/briscatro/',
    description: 'Juego de cartas táctico basado en la brisca española con combos, comodines y nuevas mecánicas.',
    category: 'Juego de cartas',
    route: '/briscatro',
    keywords: ['briscatro', 'brisca', 'cartas', 'baraja española', 'estrategia', 'combos', 'comodines', 'juego'],
  },
  {
    id: 'savedemocracy',
    name: 'Save Democracy by XivIoT',
    url: 'https://xiviot.com/savedemocracy/',
    description: 'Juego de rol y simulación política global al estilo Plague Inc. para expandir o defender la democracia.',
    category: 'Rol y simulación',
    route: '/savedemocracy',
    keywords: [
      'save democracy',
      'savedemocracy',
      'democracia',
      'política',
      'simulación',
      'rol',
      'estrategia',
      'plague',
      'juego',
    ],
  },
  {
    id: 'finanzas',
    name: 'Finanzas by XivIoT',
    url: 'https://xiviot.com/finanzas/',
    description: 'Control de gastos, ingresos, presupuestos y seguimiento financiero personal.',
    category: 'Economía personal',
    route: '/finanzas',
    keywords: ['finanzas', 'dinero', 'gastos', 'ingresos', 'presupuesto', 'ahorro', 'economía'],
  },
  {
    id: 'luz',
    name: 'Luz by XivIoT',
    url: 'https://xiviot.com/luz/',
    description: 'Precio de la electricidad hora a hora, franjas baratas y calculadora de consumo sin conexión.',
    category: 'Energía y ahorro',
    route: '/luz',
    keywords: ['luz', 'electricidad', 'pvpc', 'redata', 'elecz', 'tarifa', 'franjas', 'consumo', 'electrodomésticos'],
  },
  {
    id: 'tiempo',
    name: 'Tiempo by XivIoT',
    url: 'https://xiviot.com/tiempo/',
    description: 'Previsión meteorológica minimalista con Open-Meteo, ciudades favoritas, viento, UV y caché offline.',
    category: 'Meteorología',
    route: '/tiempo',
    keywords: ['tiempo', 'clima', 'previsión', 'lluvia', 'temperatura', 'viento', 'uv', 'open-meteo'],
  },
  {
    id: 'alimentos',
    name: 'Alimentos by XivIoT',
    url: 'https://xiviot.com/alimentos/',
    description: 'Escáner de códigos de barras con Open Food Facts, alertas de alérgenos e historial local para el súper.',
    category: 'Nutrición y compra',
    route: '/alimentos',
    keywords: ['alimentos', 'supermercado', 'código de barras', 'escáner', 'open food facts', 'alérgenos', 'gluten', 'lactosa'],
  },
  {
    id: 'biblioteca',
    name: 'Biblioteca by XivIoT',
    url: 'https://xiviot.com/biblioteca/',
    description: 'Catálogo personal de libros con escáner ISBN, Open Library, notas, préstamos y acceso sin conexión.',
    category: 'Lectura y catálogo',
    route: '/biblioteca',
    keywords: ['biblioteca', 'libros', 'isbn', 'lectura', 'open library', 'préstamos', 'reseñas'],
  },
  {
    id: 'festivos',
    name: 'Festivos by XivIoT',
    url: 'https://xiviot.com/festivos/',
    description: 'Calendario anual de festivos nacionales, regionales y locales con detección de puentes y consulta offline.',
    category: 'Calendario y puentes',
    route: '/festivos',
    keywords: ['festivos', 'calendario', 'puentes', 'vacaciones', 'nager', 'días no laborables', 'offline'],
  },
  {
    id: 'prospecto',
    name: 'Prospecto by XivIoT',
    url: 'https://xiviot.com/prospecto/',
    description: 'Consulta rápida y clara de prospectos y medicamentos.',
    category: 'Salud e información',
    route: '/prospecto',
    keywords: ['prospecto', 'medicamentos', 'salud', 'farmacia', 'cima', 'dosis'],
  },
  {
    id: 'rito',
    name: 'Rito by XivIoT',
    url: 'https://xiviot.com/rito/',
    description: 'Calendario de competiciones, partidos y estadísticas de League of Legends y Valorant.',
    category: 'Esports y estadísticas',
    route: '/rito',
    keywords: [
      'rito',
      'riot',
      'league of legends',
      'lol',
      'valorant',
      'esports',
      'calendario',
      'competiciones',
      'estadísticas',
    ],
  },
  {
    id: 'loteria',
    name: 'Lotería by XivIoT',
    url: 'https://xiviot.com/loteria/',
    description: 'Comprobación rápida de resultados, premios y sorteos oficiales de la Lotería SELAE.',
    category: 'Sorteos SELAE',
    route: '/loteria',
    keywords: [
      'loteria',
      'lotería',
      'selae',
      'resultados',
      'comprobar',
      'sorteos',
      'premios',
      'décimo',
      'decimo',
      'primitiva',
      'euromillones',
      'bonoloto',
      'navidad',
    ],
  },
  {
    id: 'trenes',
    name: 'Trenes by XivIoT',
    url: 'https://xiviot.com/trenes/',
    description: 'Seguimiento en tiempo real de trenes de Cercanías, Media Distancia y AVE con paradas, horarios e información.',
    category: 'Ferrocarril en directo',
    route: '/trenes',
    keywords: [
      'trenes',
      'tren',
      'cercanías',
      'cercanias',
      'media distancia',
      'ave',
      'renfe',
      'adif',
      'horarios',
      'paradas',
      'tiempo real',
      'ferrocarril',
    ],
  },
  {
    id: 'buses',
    name: 'Buses by XivIoT',
    url: 'https://xiviot.com/buses/',
    description: 'Seguimiento en tiempo real de autobuses de la red Alsa con paradas, horarios e información de trayectos.',
    category: 'Autobuses Alsa',
    route: '/buses',
    keywords: [
      'buses',
      'bus',
      'autobuses',
      'autobus',
      'autobús',
      'alsa',
      'horarios',
      'paradas',
      'tiempo real',
      'trayectos',
      'estaciones',
    ],
  },
  {
    id: 'runas',
    name: 'Runas by XivIoT',
    url: 'https://xiviot.com/runas/',
    description: 'Runas y composiciones de los mejores jugadores de League of Legends listas para usar en tus partidas.',
    category: 'League of Legends',
    route: '/runas',
    keywords: [
      'runas',
      'runes',
      'league of legends',
      'lol',
      'builds',
      'composiciones',
      'objetos',
      'campeones',
      'probuilds',
      'partidas',
      'mejores jugadores',
    ],
  },
];
