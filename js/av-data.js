/* ==========================================================
   AUDIOVISUAL — datos de cada vídeo
   ----------------------------------------------------------
   Cada proyecto es un objeto. El orden de la lista es el
   orden de la cuadrícula.

   clip     -> preview de 3s (1920x1080) en media/av/
   link     -> a dónde lleva el clic (vimeo, youtube...)
   info     -> bloque 1: siempre NAME y CLIENT
   work     -> bloque 2: DATE, AREAS, TOOL (si lo grabaste tú)
               y el software (EDITING, ANIMATIONS...)
   credits  -> bloque 3: créditos, libres según el proyecto

   Cada línea es ['ETIQUETA', 'VALOR'].
   Si el valor tiene varias líneas, usa una lista:
   ['DANCERS', ['NOMBRE 1', 'NOMBRE 2']]
   Si un bloque no tiene nada, déjalo vacío: credits: []

   embed    -> opcional. Los enlaces de YouTube/Vimeo se ven en
               un overlay dentro de la web. Pon  embed: false
               para que ese vídeo se abra en pestaña nueva
               (p. ej. si YouTube bloquea verlo fuera de su web)

   Las etiquetas largas (p. ej. COSTUME DESIGN) se parten
   solas en dos líneas con guion si no caben en la columna.
   ========================================================== */

/* Lo que se ve a la izquierda cuando no hay ningún vídeo con hover.
   Mismo formato: ['ETIQUETA', 'TEXTO']. La etiqueta puede ir vacía: '' */
window.AV_IDLE = [
    ['', 'MOVE OVER A VIDEO TO SEE ITS INFO']
];

/* Texto fijo de arriba en la versión móvil (una línea por elemento) */
window.AV_INTRO_MOBILE = [
    'WELCOME TO THE AV SECTION.',
    'CLICK ON A PROJECT TO SEE THE FULL VIDEO.'
];

window.AV_PROJECTS = [
    {
        clip: 'https://media.dosges.work/media/projects/maschera/maschera_in_2.mp4',
        link: 'https://vimeo.com/1089539831/1a9d6336f1',
        info: [
            ['NAME', 'MASCHERA'],
            ['CLIENT', 'HERGUETA OCHANDO']
        ],
        work: [
            ['DATE', '05.2025'],
            ['AREAS', ['CREATIVE DIRECTION', 'CHOREOGRAPHY', 'EDITION', 'COLOR']],
            ['TOOL', 'SONY FX30'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['COSTUME DESIGN', 'ALEJANDRA HERGUETA'],
            ['DOP', 'MARTÍN NAVARRO'],
            ['DANCERS', ['MANUELA DOMERCQ', 'JUANA CASO', 'DANIELA ROMERO', 'SARA GOMEZ', 'HENAR REPULLÉS', 'URTXI ORTEGA']],
            ['MUSIC', 'MAESTRO ESPADA'],
            ['SPACE', 'TEATRO LA USINA']
        ]
    },
    {
        clip: 'media/projects/canva/01.mp4',
        info: [
            ['NAME', 'HAY COSAS QUE NO DEBERÍAN CAMBIAR'],
            ['CLIENT', 'CANVA']
        ],
        work: [
            ['DATE', '03.2026'],
            ['AREAS', ['CREATIVE CREW']]
        ],
        credits: [
            ['PRODUCTION COMPANY', 'POSSIBLE'],
            ['EXECUTIVE PRODUCER', 'CRISTINA PINEDA'],
            ['DIRECTOR', 'PABLO ARREBA'],
            ['PRODUCER', 'COVADONGA FERNANDEZ-CASTAÑO'],
            ['DOP', 'JORGE ROIG'],
            ['EDITOR', 'PABLO ARCE'],
            ['HERO', 'JOAQUIN REYES'],
            ['CREATIVE AGENCY', 'BIG TOYS'],

        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/av_ctz.mp4',
        link: 'https://www.instagram.com/reel/CzMWsO8i4TU/',
        info: [
            ['NAME', 'UNIVERSO CORTÁZAR'],
            ['CLIENT', 'TRÁSTULO']
        ],
        work: [
            ['DATE', '11.2023'],
            ['AREAS', ['FILMING', 'EDITING']],
            ['TOOL', 'FUJIFILM X-S10'],
            ['EDITING', 'FINAL CUT PRO']
        ],
        credits: []
    },
    {
        clip: 'https://media.dosges.work/media/av/av_umc.mp4',
        link: 'https://youtu.be/f5N_nlMGm6I',
        embed: false, // la música tiene reclamación de derechos: YouTube no deja verlo insertado
        info: [
            ['NAME', 'UN MISMO COMPÁS'],
            ['CLIENT', 'TEATRO REAL']
        ],
        work: [
            ['DATE', '02.2024'],
            ['AREAS', ['FILMING', 'EDITING', 'COLORING']],
            ['TOOL', 'SONY PMW-EX3'],
            ['EDITING', 'PREMIERE PRO'],
            ['ANIMATIONS', 'CINEMA 4D']
        ],
        credits: []
    },
    {
        clip: 'https://media.dosges.work/media/av/av_vg.mp4',
        info: [
            ['NAME', 'OK, THX.'],
            ['PERSONAL']
        ],
        work: [
            ['DATE', '11.2024'],
            ['AREAS', ['PHOTOS', 'EDITING', 'MOTION']],
            ['TOOL', 'FUJIFILM X-S10'],
            ['EDITING', 'AFTER EFFECTS']
        ],
        credits: []
    },
    {
        clip: 'https://media.dosges.work/media/projects/carrot/carrot_in_7.mp4',
        info: [
            ['NAME', 'ENJOY REAL FOOD'],
            ['CLIENT', 'CARROT']
        ],
        work: [
            ['DATE', '07.2026'],
            ['AREAS', ['CREATIVE IDEA', 'SCRIPT', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['VOICEOVER', 'JESS FISHER'],
            ['LOCATION', 'MIAMI']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/east.mp4',
        info: [
            ['NAME', 'EAST VILLAGE'],
            ['CLIENT', 'SKINNY LOUIE']
        ],
        work: [
            ['DATE', '06.2026'],
            ['AREAS', ['CREATIVE IDEA', 'SCRIPT', 'ASSISTANT DIRECTOR', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['LOCATION', 'MIAMI']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/gall.mp4',
        info: [
            ['NAME', 'PARK SLOPE'],
            ['CLIENT', 'SKINNY LOUIE']
        ],
        work: [
            ['DATE', '07.2026'],
            ['AREAS', ['CREATIVE IDEA', 'SCRIPT', 'DIRECTION', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['LOCATION', 'MIAMI']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/hotel.mp4',
        info: [
            ['NAME', 'LAUDERDALE'],
            ['CLIENT', 'SKINNY LOUIE']
        ],
        work: [
            ['DATE', '08.2026'],
            ['AREAS', ['CREATIVE IDEA', 'SCRIPT', 'ASSISTANT DIRECTOR', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['LOCATION', 'MIAMI']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/penn.mp4',
        info: [
            ['NAME', 'PENN STATION'],
            ['CLIENT', 'SKINNY LOUIE']
        ],
        work: [
            ['DATE', '09.2026'],
            ['AREAS', ['CREATIVE IDEA', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['LOCATION', 'NEW YORK']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/east.mp4',
        info: [
            ['NAME', 'UPPER EAST SIDE'],
            ['CLIENT', 'SKINNY LOUIE']
        ],
        work: [
            ['DATE', '07.2026'],
            ['AREAS', ['CREATIVE IDEA', 'EDIT', 'COLOR']],
            ['TOOL', 'SONY FX6'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
            ['DOP', 'FINI MAZA'],
            ['LOCATION', 'NEW YORK']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/av_bibo.mp4',
        link: 'https://vimeo.com/1034012529',
        info: [
            ['NAME', 'BREATHE IN, BREATHE OUT'],
            ['CLIENT', '180 MADRID']
        ],
        work: [
            ['DATE', '10.2024'],
            ['AREAS', ['FILMING', 'EDITING']],
            ['TOOL', 'FUJIFILM X-S10'],
            ['EDITING', 'DAVINCI']
        ],
        credits: [
            ['DANCERS', ['JESUS GALLEGO', 'PAULA INFANTES', 'ARIADNA ZAITEGUI']],
            ['MUSIC', 'DREYMA'],
            ['SPACE', '180 MADRID']
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/mtv.mp4',
        info: [
            ['NAME', 'BAÑO DE REALIDAD'],
            ['CLIENT', 'MTV']
        ],
        work: [
            ['DATE', '05.2025'],
            ['AREAS', ['CASE STUDY', 'EDIT', 'MOTION GRAPHICS']],
            ['EDITING', 'AFTER EFFECTS']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
        ]
    },
    {
        clip: 'https://media.dosges.work/media/av/udit.mp4',
        info: [
            ['NAME', 'LA ATÍPICA UNIVERSIDAD'],
            ['CLIENT', 'UDIT']
        ],
        work: [
            ['DATE', '02.2025'],
            ['AREAS', ['CASE STUDY', 'EDIT', 'MOTION GRAPHICS']],
            ['EDITING', 'AFTER EFFECTS']
        ],
        credits: [
            ['CREATIVE TEAM', 'BIG TOYS AGENCY'],
        ]
    },
    
];