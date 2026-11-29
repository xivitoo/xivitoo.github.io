export type AppId = 'radio' | 'rito' | 'combustible' | 'transporte' | 'prospecto';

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
    id: 'radio',
    name: 'Radio by XivIoT',
    url: 'https://xivitoo.github.io/radio',
    description: 'Emisoras en directo, búsqueda global y reproducción continua.',
    category: 'Audio en directo',
    route: '/radio',
    keywords: ['radio', 'audio', 'emisoras', 'música', 'directo', 'streaming'],
  },
  {
    id: 'rito',
    name: 'Rito by XivIoT',
    url: 'https://xivitoo.github.io/rito',
    description: 'Rutinas, hábitos y seguimiento diario con enfoque minimalista.',
    category: 'Hábitos y rutinas',
    route: '/rito',
    keywords: ['rito', 'hábitos', 'rutinas', 'diario', 'seguimiento', 'productividad'],
  },
  {
    id: 'combustible',
    name: 'Combustible by XivIoT',
    url: 'https://xivitoo.github.io/combustible',
    description: 'Precios oficiales en España, gasolineras baratas y previsión a 7 días.',
    category: 'Movilidad y ahorro',
    route: '/combustible',
    keywords: ['combustible', 'gasolina', 'diésel', 'gasolineras', 'precios', 'españa', 'ahorro'],
  },
  {
    id: 'transporte',
    name: 'Transporte Público Granada by XivIoT',
    url: 'https://xivitoo.github.io/transporte',
    description: 'Líneas, paradas y tiempos de paso del transporte urbano y metropolitano en Granada.',
    category: 'Granada',
    route: '/transporte',
    keywords: ['transporte', 'granada', 'autobús', 'metro', 'tranvía', 'paradas', 'líneas'],
  },
  {
    id: 'prospecto',
    name: 'Prospecto by XivIoT',
    url: 'https://xivitoo.github.io/prospecto',
    description: 'Consulta rápida y clara de prospectos y medicamentos.',
    category: 'Salud e información',
    route: '/prospecto',
    keywords: ['prospecto', 'medicamentos', 'salud', 'farmacia', 'cima', 'dosis'],
  },
];
