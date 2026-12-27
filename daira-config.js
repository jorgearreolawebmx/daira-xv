/* =====================================================================
   DAIRA · MIS XV AÑOS — datos editables de la invitación
   Cambia aquí los textos; no hace falta tocar daira.js ni daira.css.
   DEMO: fecha, nombres, lugares, horarios e invitados son INVENTADOS.
   ===================================================================== */
window.DAIRA = {
  nombre: 'Daira',

  fechaTexto: 'Sábado 11 de diciembre de 2027',            // la cuenta regresiva se cambia en design.js (targetUtc)
  fechaRasca: { dia: '11', mes: 'Diciembre', anio: '2027' },

  // Portada: fotos que se alternan con acercamiento y alejamiento lento
  portadas: ['assets/web/portada.webp', 'assets/web/portada-2.webp', 'assets/web/portada-3.webp', 'assets/web/portada-4.webp'],
  portadaSegundos: 6,

  whatsapp: '529613805924',        // recibe las confirmaciones (Invita Xalapa)
  confirmarAntesDe: '20 de noviembre',
  maxPersonas: 6,

  bienvenida: 'Hay sueños que tardan quince años en abrir sus alas. Hoy el mío levanta el vuelo y quiero que estés ahí.',

  papas: [
    { rol: 'Mi mamá', nombre: 'Marisol Aldana' },
    { rol: 'Mi papá', nombre: 'Ernesto Villaseñor' }
  ],
  padrinos: [
    { rol: 'Mi madrina', nombre: 'Lorena Quiroz' },
    { rol: 'Mi padrino', nombre: 'Julián Aldana' }
  ],

  ceremonia: {
    hora: '5:00 p.m.',
    lugar: 'Parroquia Santa Aurelia',
    direccion: 'Calle de los Encinos 118, Xalapa, Ver.',
    mapa: 'https://maps.google.com/?q=Xalapa,+Veracruz'
  },
  recepcion: {
    hora: '7:30 p.m.',
    lugar: 'Jardín Las Mariposas',
    direccion: 'Camino al Mirador 45, Xalapa, Ver.',
    mapa: 'https://maps.google.com/?q=Xalapa,+Veracruz'
  },

  vestimentaNota: 'El color verde está reservado para la quinceañera.',

  programa: [
    { hora: '5:00 p.m.', titulo: 'Misa', texto: 'Doy gracias por mis quince años.' },
    { hora: '7:30 p.m.', titulo: 'Recepción', texto: 'Bienvenidos al jardín.' },
    { hora: '8:30 p.m.', titulo: 'Cena', texto: 'Compartiremos la mesa.' },
    { hora: '9:30 p.m.', titulo: 'Vals', texto: 'El baile con mi papá.' },
    { hora: '10:00 p.m.', titulo: 'Brindis', texto: 'Levantemos la copa juntos.' },
    { hora: '10:30 p.m.', titulo: 'Se abre la pista', texto: 'A bailar toda la noche.' },
    { hora: '12:00 a.m.', titulo: 'Pastel', texto: 'Un dulce cierre.' }
  ],

  // Galería dentro del marco de mariposas
  retratos: ['1846', '1690', '1734', '1826', '1789', '1801', '1849', '1965', '1862'],

  // Fotos fijas entre secciones
  ventanas: {
    familia: 'assets/web/foto-v3.webp',
    celebracion: 'assets/web/foto-pronto.webp',
    mesa: 'assets/web/foto-lugar.webp',
    vestimenta: 'assets/web/foto-regalos.webp',
    galeria: 'assets/web/foto-v4.webp',
    confirmar: 'assets/web/foto-v5.webp',
    cierre: 'assets/web/foto-cierre.webp'
  },

  albumUrl: '',                    // vacío = el botón avisa que abrirá el día de la fiesta

  regalosTexto: 'Tu compañía es mi mejor regalo. Si deseas tener un detalle conmigo, aquí están mis mesas de regalos.',
  amazonUrl: 'https://www.amazon.com.mx/wedding/home',
  liverpoolUrl: 'https://mesaderegalos.liverpool.com.mx/',
  lluviaSobres: 'También habrá lluvia de sobres durante la celebración.',

  cierre: 'Te espero para celebrar juntos',

  // Crédito de Invita Xalapa (última sección)
  credito: { whatsapp: '529613805924', telefono: '961 380 5924', web: 'https://invitaxalapa.jorge-arreola-fotografia.com/?categoria=xv-anos#invitaciones' },

  musica: 'assets/cancion.mp3'     // vacío = sin música
};
