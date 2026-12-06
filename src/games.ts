import { Game } from './types';

/** Juegos principales de la saga, en orden de lanzamiento. */
export const GAMES: Game[] = [
  {
    id: 'loz', title: 'The Legend of Zelda', year: 1986, platform: 'NES',
    accent: '#7a9a3a', accent2: '#2f4a1d',
    goals: ['Reunir los 8 fragmentos de la Trifuerza de la Sabiduría', 'Conseguir la Espada Mágica', 'Derrotar a Ganon'],
  },
  {
    id: 'zelda2', title: 'Zelda II: The Adventure of Link', year: 1987, platform: 'NES',
    accent: '#b5523b', accent2: '#4a1f14',
    goals: ['Completar los 6 palacios', 'Conseguir la Trifuerza del Valor', 'Derrotar a Dark Link'],
  },
  {
    id: 'alttp', title: 'A Link to the Past', year: 1991, platform: 'Super Nintendo',
    accent: '#5b7fc4', accent2: '#1d2d56',
    goals: ['Conseguir los 3 Colgantes de la Virtud', 'Obtener la Espada Maestra', 'Rescatar a las 7 doncellas', 'Derrotar a Ganon'],
  },
  {
    id: 'la', title: "Link's Awakening", year: 1993, platform: 'Game Boy',
    accent: '#4aa6a0', accent2: '#15403d',
    goals: ['Reunir los 8 Instrumentos de las Sirenas', 'Despertar al Pez Viento', 'Explorar toda la isla Koholint'],
  },
  {
    id: 'oot', title: 'Ocarina of Time', year: 1998, platform: 'Nintendo 64',
    accent: '#3f9a5a', accent2: '#123d22',
    goals: ['Conseguir las 3 Piedras Espirituales', 'Obtener la Espada Maestra', 'Aprender todas las canciones de la ocarina', 'Despertar a los sabios', 'Derrotar a Ganondorf'],
  },
  {
    id: 'mm', title: "Majora's Mask", year: 2000, platform: 'Nintendo 64',
    accent: '#a15bb5', accent2: '#3b1a47',
    goals: ['Detener la caída de la luna', 'Despertar a los 4 gigantes', 'Reunir todas las máscaras'],
  },
  {
    id: 'oos', title: 'Oracle of Seasons', year: 2001, platform: 'Game Boy Color',
    accent: '#d1873a', accent2: '#52300f',
    goals: ['Reunir las 8 Esencias de la Naturaleza', 'Dominar el Bastón de las Estaciones'],
  },
  {
    id: 'ooa', title: 'Oracle of Ages', year: 2001, platform: 'Game Boy Color',
    accent: '#4f8fd1', accent2: '#16335a',
    goals: ['Reunir las 8 Esencias del Tiempo', 'Viajar entre el pasado y el presente'],
  },
  {
    id: 'ww', title: 'The Wind Waker', year: 2002, platform: 'GameCube',
    accent: '#2fa3c9', accent2: '#0e3f55',
    goals: ['Conseguir las 3 Perlas', 'Restaurar la Espada Maestra', 'Reunir los fragmentos de la Trifuerza del Valor', 'Derrotar a Ganondorf'],
  },
  {
    id: 'fsa', title: 'Four Swords Adventures', year: 2004, platform: 'GameCube',
    accent: '#c4553f', accent2: '#4d1b12',
    goals: ['Completar todos los niveles', 'Derrotar al jefe final'],
  },
  {
    id: 'mc', title: 'The Minish Cap', year: 2004, platform: 'Game Boy Advance',
    accent: '#59a85b', accent2: '#1d4a1f',
    goals: ['Reunir los 4 Elementos', 'Fusionar piedras de fusión (Kinstones)', 'Completar la colección de figuritas', 'Derrotar a Vaati'],
  },
  {
    id: 'tp', title: 'Twilight Princess', year: 2006, platform: 'GameCube / Wii',
    accent: '#8566b8', accent2: '#2a1d4d',
    goals: ['Recuperar las Lágrimas de Luz', 'Reunir los fragmentos del Espejo del Crepúsculo', 'Conseguir la Espada Maestra', 'Derrotar a Ganondorf'],
  },
  {
    id: 'ph', title: 'Phantom Hourglass', year: 2007, platform: 'Nintendo DS',
    accent: '#3c8fc9', accent2: '#123a5c',
    goals: ['Completar el Templo del Rey del Océano', 'Recolectar los tesoros del mar', 'Derrotar a Bellum'],
  },
  {
    id: 'st', title: 'Spirit Tracks', year: 2009, platform: 'Nintendo DS',
    accent: '#79a63e', accent2: '#2f4513',
    goals: ['Recuperar las Vías Espirituales', 'Visitar la Torre de los Dioses', 'Derrotar a Malladus'],
  },
  {
    id: 'ss', title: 'Skyward Sword', year: 2011, platform: 'Wii',
    accent: '#58b4d8', accent2: '#154960',
    goals: ['Evolucionar la Espada Divina hasta la Espada Maestra', 'Reunir las partes de la Canción del Héroe', 'Derrotar a Demise'],
  },
  {
    id: 'albw', title: 'A Link Between Worlds', year: 2013, platform: 'Nintendo 3DS',
    accent: '#b25aa0', accent2: '#451b3d',
    goals: ['Rescatar a los 7 sabios', 'Derrotar a Yuga', 'Conseguir todos los objetos de Ravio'],
  },
  {
    id: 'tfh', title: 'Tri Force Heroes', year: 2015, platform: 'Nintendo 3DS',
    accent: '#d4a02e', accent2: '#573f0a',
    goals: ['Completar los niveles en equipo de tres', 'Conseguir todos los trajes', 'Derrotar a Gritta'],
  },
  {
    id: 'botw', title: 'Breath of the Wild', year: 2017, platform: 'Switch / Wii U',
    accent: '#5fb5a0', accent2: '#1a463c',
    goals: ['Liberar las 4 Bestias Divinas', 'Completar todos los santuarios', 'Recuperar los recuerdos', 'Derrotar a Ganon Calamidad'],
  },
  {
    id: 'totk', title: 'Tears of the Kingdom', year: 2023, platform: 'Switch',
    accent: '#c9a84a', accent2: '#4d3b0e',
    goals: ['Despertar a los sabios', 'Completar todos los santuarios', 'Construir un vehículo con Ultramano', 'Derrotar a Ganondorf'],
  },
  {
    id: 'eow', title: 'Echoes of Wisdom', year: 2024, platform: 'Switch',
    accent: '#e08aa8', accent2: '#58203a',
    goals: ['Rescatar a Link', 'Cerrar las grietas del reino', 'Recolectar todos los ecos'],
  },
];

export const getGame = (id: string): Game | undefined => GAMES.find((g) => g.id === id);
