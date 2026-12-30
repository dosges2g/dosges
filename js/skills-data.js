/* ==========================================================
   SKILLS — archivos de cada skill del menú
   ----------------------------------------------------------
   Cada skill es una lista. El orden de la lista es el orden en
   que se colocan: de izquierda a derecha y de arriba a abajo.
   Cada archivo se pone en el primer hueco libre más alto (y, a
   igual altura, el de más a la izquierda), así que si escribes
   la lista leyendo tu grid como un texto, sale tu grid.

   Cada línea es  ['RUTA DEL ARCHIVO', TAMAÑO, 'NOMBRE']

   TAMAÑO (lo que mide el lado más largo del archivo,
   en columnas de la rejilla de 12):
       2 -> normal         2,5 columnas
       3 -> un cuarto      3 columnas
       4 -> un tercio      4 columnas
       6 -> mitad de pantalla: el ANCHO ocupa 6 columnas,
            sea vertical u horizontal
   (así, una foto vertical 2:3 de tamaño 4 ocupa 4 columnas de
   ancho y una de tamaño 1 ocupa 2. Se cambia en SKILL_LAYOUT)

   NOMBRE -> el textito de encima, sin corchetes (se ponen solos).
             Si varios archivos seguidos tienen el mismo nombre,
             solo sale encima del primero. Si no quieres nombre,
             déjalo vacío o no lo pongas: ['ruta', 2]

   La clave de cada skill (photo, branding...) es la de la URL:
   index.html#photo. Tiene que coincidir con el data-skill-btn
   del botón del menú.

   Las miniaturas del home cuyo archivo esté en una skill llevan
   data-skill="photo editorial..." solas, y son las que viajan
   a su sitio al abrir esa skill.
   ========================================================== */

window.SKILL_LAYOUT = {
    longSide: {2: 4, 3: 5, 4: 6 }, // columnas del lado largo de cada tamaño (el 6 va aparte: media pantalla)
    gap: 0.5,          // rem — espacio entre archivos, en horizontal y en vertical (igual que --gap)
    labelSpace: 3.5,   // rem — espacio encima de un archivo que lleva nombre (el nombre va dentro)
    fitTolerance: 1.5  // rem — si a un archivo le falta esto o menos para caber en su fila,
                       //       se encoge un pelín en vez de bajar a la siguiente
};

/* EJEMPLOS con archivos que ya existen, para ver cómo funciona.
   Sustitúyelos por tus grids. */
window.SKILLS = {

    'photo': [
        ['media/projects/amas/amas_in_1.webp', 4, 'AMAS'],
        ['media/projects/amas/amas_in_10.webp', 3, 'AMAS'],
        ['media/projects/amas/amas_in_3.webp', 3, 'AMAS'],
        ['media/projects/amas/amas_in_5.webp', 3, 'AMAS'],
        ['media/projects/amas/amas_in_7.webp', 4, 'AMAS'],
        ['media/projects/amas/amas_in_6.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_8.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_2.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_9.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_12.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_11.webp', 2, 'AMAS'],
        ['media/projects/amas/amas_in_4.webp', 4, 'AMAS'],
        ['media/projects/maschera/maschera_in_1.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/maschera_in_3.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/9.webp', 2, 'MASCHERA'],
        ['media/projects/maschera/7.webp', 2, 'MASCHERA'],
        ['media/projects/maschera/maschera_in_11.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/maschera_in_4.webp', 3, 'MASCHERA'],
        ['media/projects/maschera/8.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/13.webp', 4, 'MASCHERA'], 
        ['media/projects/maschera/10.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/4.webp', 2, 'MASCHERA'],
        ['media/projects/maschera/16.webp', 2, 'MASCHERA'],
        ['media/projects/maschera/11.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/12.webp', 4, 'MASCHERA'],
        ['media/projects/maschera/14.webp', 3, 'MASCHERA'],
        ['media/pg/como.webp', 4, 'PLAYGROUND'],
        ['media/pg/como3.webp', 4, 'PLAYGROUND'],
        ['media/pg/como2.webp', 4, 'PLAYGROUND'],
        ['media/pg/pg_random_1.jpg', 4, 'PLAYGROUND'],
        ['media/pg/pg_col_5.webp', 3, 'PLAYGROUND'],
        ['media/pg/pg_col_7.webp', 3, 'PLAYGROUND'],
        ['media/pg/pg_random_4.webp', 3, 'PLAYGROUND'],
        ['media/pg/como4.webp', 6, 'PLAYGROUND'],
        ['media/pg/pg_col_14.webp', 2, 'PLAYGROUND'],
        ['media/pg/como5.webp', 4, 'PLAYGROUND'],
    ],

    'branding': [
        ['media/projects/carrot/carrot_in_4.webp', 4, 'CARROT'],
        ['media/projects/carrot/carrot_in_6.webp', 4, 'CARROT'],
        ['media/projects/carrot/carrot_in_3.webp', 4, 'CARROT'],
        ['media/projects/carrot/carrot_in_2.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_in_14.webp', 6, 'CARROT'],
        ['media/projects/carrot/carrot_in_9.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_in_13.webp', 2, 'CARROT'],
        ['media/projects/carrot/carrot_in_12.webp', 2, 'CARROT'],
        ['media/projects/carrot/carrot_in_11.webp', 2, 'CARROT'],
        ['media/projects/carrot/carrot_12.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_8.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_3.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_4.webp', 2, 'CARROT'],
        ['media/projects/carrot/carrot_5.webp', 6, 'CARROT'],
        ['media/projects/carrot/carrot_6.webp', 4, 'CARROT'],
        ['media/projects/carrot/carrot_9.webp', 3, 'CARROT'],
        ['media/projects/carrot/carrot_13.webp', 6, 'CARROT'],
        ['media/projects/carrot/carrot_11.webp', 2, 'CARROT'],
        ['media/projects/carrot/carrot_1.webp', 2, 'CARROT'],
        ['media/projects/carrot/web.mp4', 4, 'CARROT'],
        ['media/projects/libeen/libeen_in_1.webp', 3, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_3.webp', 3, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_5.webp', 2, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_6.webp', 3, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_15.webp', 4, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_10.webp', 4, 'LIBEEN'],
        ['media/projects/libeen/tarjeton.webp', 3, 'LIBEEN'],
        ['media/projects/libeen/web.mp4', 6, 'LIBEEN'],
        ['media/projects/libeen/paraguas.webp', 3, 'LIBEEN'],
    ],

    'motion-graphics': [
        ['media/projects/beluma/beluma_1.mp4', 12, 'BELUMA', 'ON'],
        ['media/projects/beluma/beluma_2.mp4', 4, 'BELUMA'],
        ['media/projects/beluma/beluma_3.mp4', 4, 'BELUMA'],
        ['media/projects/beluma/beluma_4.mp4', 4, 'BELUMA'],
        ['media/projects/libeen/libeen_in_2.mp4', 6, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_14.mp4', 6, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_12.mp4', 6, 'LIBEEN'],
        ['media/projects/libeen/libeen_in_4.mp4', 6, 'LIBEEN'],
        ['media/projects/carrot/carrot_in_1.mp4', 12, 'CARROT'],
        ['media/projects/carrot/carrot_2.mp4', 4, 'CARROT'],
        ['media/projects/carrot/carrot_3.mp4', 4, 'CARROT'],
        ['media/projects/carrot/carrot_4.mp4', 4, 'CARROT'],
        ['media/projects/carrot/carrot_in_5.mp4', 4, 'CARROT'],
        ['media/projects/carrot/carrot_teaser2.mp4', 4, 'CARROT'],
        ['media/projects/carrot/carrot_teaser3.mp4', 4, 'CARROT'],
        ['https://media.dosges.work/media/projects/madame/madame_1.mp4', 12, 'MADAME', 'ON'],
        ['media/projects/madame/madame_2.mp4', 4, 'MADAME'],
        ['media/projects/madame/madame_3.mp4', 4, 'MADAME'],
        ['media/projects/madame/madame_4.mp4', 4, 'MADAME'],
        ['media/projects/madame/madame_5.mp4', 4, 'MADAME'],
        ['media/projects/madame/madame_6.mp4', 4, 'MADAME'],
        ['media/projects/madame/madame_7.mp4', 4, 'MADAME'],
        ['media/projects/lerond/lerond_1.mp4', 6, 'LE ROND'],
        ['media/projects/lerond/lerond_2.mp4', 6, 'LE ROND']
    ],

    'art-direction': [
        ['media/projects/maschera/maschera_in_5.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/13.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/maschera_in_1.webp', 6, 'MASCHERA'],
        ['media/projects/loewe/loewe_in_1.webp', 3, 'LOEWE'],
        ['media/projects/loewe/loewe.webp', 6, 'LOEWE'],
        ['media/projects/loewe/loewe_in_3.webp', 6, 'LOEWE'],
        ['media/projects/loewe/loewe_in_2.webp', 3, 'LOEWE'],
        ['media/projects/udit/udit_2.webp', 6, 'UDIT'],
        ['media/projects/udit/udit_1.webp', 6, 'UDIT'],
        ['media/projects/udit/udit_3.webp', 6, 'UDIT'],
        ['media/projects/udit/udit_4.webp', 6, 'UDIT'],
        ['media/projects/udit/udit_in_13.webp', 6, 'UDIT'],
        ['media/projects/udit/udit_in_3.webp', 6, 'UDIT'],
    ],

    'editorial': [
        ['media/projects/amas/poster1.webp', 4, 'AMAS'],
        ['media/projects/amas/poster2.webp', 4, 'AMAS'],
        ['media/projects/amas/poster3.webp', 4, 'AMAS'],
        ['media/pg/poster4.webp', 4, 'PLAYGROUND'],
        ['media/pg/poster5.webp', 4, 'PLAYGROUND'],
        ['media/pg/poster6.webp', 4, 'PLAYGROUND'],
        ['media/projects/maschera/CARTEL1.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/CARTEL2.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/postal3.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/postal1.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/postal2.webp', 6, 'MASCHERA'],
        ['media/projects/maschera/postal4.webp', 6, 'MASCHERA'],
        ['media/projects/dualitat/dualitat.webp', 12, 'DUALITAT'],
        ['media/projects/dualitat/dualitat_2.webp', 4, 'DUALITAT'],
        ['media/projects/dualitat/dualitat_3.webp', 4, 'DUALITAT'],
        ['media/projects/dualitat/dualitat_4.webp', 4, 'DUALITAT'],
        // ['media/projects/triza/triza_in_7.webp', 6, 'TRIZA'],
        // ['media/projects/triza/in.webp', 6, 'TRIZA'],
        ['media/projects/lukinik/lukinik_in_9.webp', 6, 'BEYOND THE EYE'],
        ['media/projects/lukinik/in.webp', 6, 'BEYOND THE EYE'],
        ['media/projects/lukinik/in1.webp', 6, 'BEYOND THE EYE'],
        ['media/projects/lukinik/in2.webp', 6, 'BEYOND THE EYE'],
        ['media/projects/lukinik/book.mp4', 12, 'BEYOND THE EYE'],
    ],

    'websites': [
        ['media/projects/bigtoys/bigtoys_in_1.mp4', 6, 'BIG TOYS'],
        ['media/projects/bigtoys/bigtoys_in_3.mp4', 6, 'BIG TOYS'],
        ['media/projects/bigtoys/bigtoys_in_2.webp', 3, 'BIG TOYS'],
        ['media/projects/bigtoys/bigtoys_in_5.webp', 3, 'BIG TOYS'],
        ['media/projects/bigtoys/bigtoys_in_6.webp', 3, 'BIG TOYS']
    ]
};