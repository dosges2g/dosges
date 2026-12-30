/* ==========================================================
   PROYECTOS — todo el contenido de cada proyecto
   ----------------------------------------------------------
   El script.js construye con esto, al cargar la página:
     - la galería del home (nombre, categorías y miniaturas)
     - la página de cada proyecto (fotos, títulos, textos y créditos)
   El HTML que genera es el mismo que había en el index, así que
   se ve exactamente igual; solo cambia dónde se escribe.

   PROJECTS_ORDER -> el orden del home. También es el orden de
                     PROJECT01, PROJECT02... y de NEXT PROJECT.
                     Un proyecto que no esté aquí no se muestra
                     (es como tenerlo comentado).

   Cada proyecto (la clave es su id: la URL /maschera, #maschera):
     name      -> nombre (título grande de abajo, NEXT PROJECT y home)
     nameShort -> opcional: versión corta para móvil
     homeName  -> opcional: si en el home tiene que salir distinto
     cats      -> categorías que salen en el home al lado del nombre
     tags      -> los 3 títulos grandes de la columna derecha:
                  ['AUDIOVISUAL', 'COLL'] -> AUDIOVISUAL [COLL]
                  ['FASHION']             -> FASHION (sin corchete)
                  (el cuarto, PROJECT01..., se pone solo)
     intro     -> opcional: primeros párrafos (antes del salto grande)
     texts     -> párrafos del texto. Se separan solos con una línea
                  en blanco. Se puede usar HTML: <br>, <a href="">...
                  Un '<br>' al principio de un párrafo = más aire
     credits   -> ['ETIQUETA', 'VALOR'] o ['ETIQUETA', ['LÍNEA 1', 'LÍNEA 2']]
     media     -> fotos, gifs y vídeos en orden, con su ruta.
                  Para que en FULLSCREEN ocupe las dos columnas:
                  ['media/projects/libeen/libeen_in_4.mp4', 'full']
   ========================================================== */
window.PROJECTS_ORDER = ['maschera', 'carrot', 'canva', 'udit', 'amas', 'libeen', 'bigtoys', 'loewe', 'triza'];
window.PROJECTS = {
    maschera: {
        name: 'MASCHERA',
        cats: 'AV, ART DIRECTION, CREATIVE DIRECTION',
        tags: [['AUDIOVISUAL', 'COLL'], ['BRANDING', 'TH'], ['FASHION']],
        intro: [
            'MASCHERA: A NEW COSTUME FOR PULCINELLA',
            'FULL CREATION AND DEVELOPTMENT OF A FASHION COLLECTION CONCEPT AND IMAGE.'
        ],
        texts: [
            'THIS PROJECT AIMS TO EXPLORE THE SYNERGIES BETWEEN DANCE, GRAPHIC DESIGN AND FASHION, USING MOVEMENT AS A NARRATIVE TOOL TO CONVEY BRAND IDENTITY.',
            "FULL DEVELOPTMENT OF A COMOREHENSIVE VISUAL PROPOSAL FOR ALEJANDRA HERGUETA'S BRAND, INSPIRED BY THE CHARACTER OF PULCINELLA FROM THE COMEDIA DELL' ARTE.",
            'EVERY ELEMENT, FROM GRAPHIC DESIGN TO AUDIOVISUAL FORMAT, IS CAREFULLY CRAFTED TO REINFORCE THE IDENTITY AND CONCEPT OF THE COLLECTION, AND DANCE SERVES AS THE GUIDING THREAD THAT BRINGS THE PIECES TO LIFE, ALLOWING THE MESSAGE TO BE COMMUNICATED IN A DEEPER, MORE INTUITIVE AND EMOTIONALLY RESONANT WAY.'
        ],
        credits: [
            ['DATE', '05.2025'],
            ['AREAS', 'CREATIVE DIRECTION, EDITION'],
            ['CUSTUME DESIGN', 'ALEJANDRA HERGUETA'],
            ['DOP', 'MARTÍN NAVARRO'],
            ['TOOL', 'SONY FX30'],
            ['EDITING', 'DAVINCI'],
            ['POST-PRODUCTION', 'LIGHTROOM, PHOTOSHOP'],
            ['DANCERS', ['MANUELA DOMERCQ', 'JUANA CASO', 'DANIELA ROMERO', 'SARA GOMEZ', 'HENAR REPULLÉS', 'URTXI ORTEGA']]
        ],
        media: [
            'media/projects/maschera/maschera_in_1.webp',
            'https://media.dosges.work/media/projects/maschera/maschera_in_1b.gif',
            'https://media.dosges.work/media/projects/maschera/maschera_in_2.mp4',
            'media/projects/maschera/maschera_in_3.webp',
            'media/projects/maschera/maschera_in_4.webp',
            'media/projects/maschera/maschera_in_5.webp',
            'media/projects/maschera/maschera_in_6.mp4',
            'media/projects/maschera/maschera_in_7.webp',
            'media/projects/maschera/maschera_in_8.webp',
            'https://media.dosges.work/media/projects/maschera/maschera_in_8.mp4',
            'https://media.dosges.work/media/projects/maschera/maschera_in_8b.mp4',
            'media/projects/maschera/maschera_in_9.webp',
            'media/projects/maschera/maschera_in_9.mp4',
            'media/projects/maschera/maschera_in_9b.mp4',
            'media/projects/maschera/maschera_in_9c.webp',
            'media/projects/maschera/maschera_in_10.webp',
            'media/projects/maschera/maschera_in_11.webp',
            'https://media.dosges.work/media/projects/maschera/maschera_in_11.mp4',
            'media/projects/maschera/maschera_in_12.webp',
            'media/projects/maschera/maschera_in_13.webp',
            'media/projects/maschera/maschera_in_14.webp',
            'media/projects/maschera/maschera_in_15.webp',
            'https://media.dosges.work/media/projects/maschera/maschera_in_13.mp4'
        ]
    },

    carrot: {
        name: 'CARROT',
        cats: 'BRANDING, AUDIOVISUAL',
        tags: [['BRANDING', 'CMP'], ['FOOD', 'BT'], ['CARROT']],
        texts: [
            'A REBRANDING FOR THE MIAMI RESTAURANT CHAIN, NOW ALSO IN NEW YORK. NEW NAME, NEW FACE, NEW CLAIM AND A NEW WAY OF TALKING TO PEOPLE.',
            'DROPPING THE "EXPRESS" WAS THE FIRST STEP: THE BRAND WAS NEVER JUST ABOUT SPEED, IT WAS ABOUT GOOD FOOD THAT FITS INTO EVERYDAY LIFE. CARROT KEEPS WHAT PEOPLE ALREADY LOVED AND GIVES IT A SHORTER, BOLDER AND MORE PERSONAL PRESENCE, BOTH IN THE RESTAURANTS AND ON SOCIAL MEDIA.',
            'DEVELOPED AT BIG TOYS. AS PART OF THE CREATIVE TEAM, I WORKED ON THE DEVELOPMENT OF THE NEW IDENTITY AND ITS APPLICATIONS, AND EDITED THE AUDIOVISUAL PIECES.'
        ],
        credits: [
            ['DATE', '10.2025'],
            ['AREAS', 'BRANDING, AUDIOVISUAL'],
            ['AGENCY', 'BIG TOYS'],
            ['ROLE', 'CREATIVE TEAM, BRANDING DEVELOPTMENT, EDITING']
        ],
        media: [
            'media/projects/carrot/carrot_in_7.gif',
            'media/projects/carrot/carrot_in_1.mp4',
            'media/projects/carrot/carrot_in_1.webp',
            'media/projects/carrot/carrot_in_2.webp',
            'media/projects/carrot/carrot_in_3.webp',
            'media/projects/carrot/carrot_in_4.webp',
            'media/projects/carrot/carrot_in_5.mp4',
            'media/projects/carrot/carrot_in_6.webp',
            'media/projects/carrot/carrot_in_7.mp4',
            'media/projects/carrot/carrot_in_8.webp',
            'media/projects/carrot/carrot_in_9.webp',
            'media/projects/carrot/carrot_in_10.webp',
            'media/projects/carrot/carrot_in_11.webp',
            'media/projects/carrot/carrot_in_12.webp',
            'media/projects/carrot/carrot_in_13.webp',
            'media/projects/carrot/carrot_in_14.webp'
        ]
    },

    canva: {
        name: 'CANVA',
        cats: 'ADVERTISING',
        tags: [['ADVERTISING', 'CMP'], ['CAMPAIGN', 'BT'], ['TECHOLOGY']],
        intro: [
            'CANVA. HAY COSAS QUE NO DEBERÍAN CAMBIAR.',
            'A CAMPAIGN THAT CELEBRATES SPANISH CULTURE, LITTLE BUSINESSES, HABITS AND OUR PARTICULAR WAY TO BE.'
        ],
        texts: [
            'Under the creative platform “Bring Out the Best in You,” we developed a campaign for Canva Spain built around a key idea: Canva isn’t here to change what’s authentic, but to give you more tools.',
            'From that tension emerged a campaign that celebrates everything that’s part of our everyday culture and shows how Canva can help enhance it without erasing its essence.',
            'Featuring Joaquín Reyes, we created a relatable, humorous, and deeply local world where the tool integrates naturally into quintessentially Spanish situations.',
            'The project was rolled out through three audiovisual pieces, each set in a different everyday context, with 30-second, 20-second, and 10-second adaptations, social media posts, PerMar content, and a system of digital adaptations designed to bring the campaign to various formats and touchpoints.'
        ],
        credits: [
            ['DATE', '05.2026'],
            ['AREAS', 'ADVERTISING, ART DIRECTION, AUDIOVISUAL'],
            ['MEDIA', 'DIGITAL, OOH, RADIO, SOCIALS'],
            ['ROLE', 'ART DIRECTION, CREATIVE CREW, DESIGNER']
        ],
        media: [
            'https://media.dosges.work/media/projects/canva/01.mp4',
            'media/projects/canva/02.webp',
            'media/projects/canva/03.webp',
            'https://media.dosges.work/media/projects/canva/04.mp4',
            'media/projects/canva/05.webp',
            'https://media.dosges.work/media/projects/canva/06.mp4',
            'https://media.dosges.work/media/projects/canva/07.mp4',
            'https://media.dosges.work/media/projects/canva/08.mp4',
            'https://media.dosges.work/media/projects/canva/10.mp4',
            'https://media.dosges.work/media/projects/canva/11.mp4',
            'https://media.dosges.work/media/projects/canva/12.mp4',
            'https://media.dosges.work/media/projects/canva/13.mp4',
            'https://media.dosges.work/media/projects/canva/11.mp4',
            'media/projects/canva/15.webp',
        ]
    },

    udit: {
        name: 'UDIT',
        cats: 'ADVERTISING',
        tags: [['ADVERTISING', 'CMP'], ['CAMPAIGN', 'BT'], ['EDUCATION']],
        intro: [
            'UDIT. WHERE BEING YOURSELF HAS A FUTURE.',
            'A NEW ADVERTISING CAMPAIGN FOR THE UNIVERSITY OF DESIGN, INNOVATION AND TECHNOLOGY IN MADRID.'
        ],
        texts: [
            'CHOOSING WHAT TO STUDY OFTEN MEANS CHOOSING BETWEEN WHAT YOU LOVE AND WHAT YOU ARE EXPECTED TO BECOME. THIS CAMPAIGN CHALLENGES THAT IDEA, UNDERSTANDING INDIVIDUALITY NOT AS SOMETHING TO GROW OUT OF, BUT AS SOMETHING TO BUILD A FUTURE UPON.',
            "THE ELEVATOR BECOMES THE CENTRAL NARRATIVE DEVICE OF THE CAMPAIGN, A METAPHOR FOR THE JOURNEY THROUGH UNIVERSITY. EACH FLOOR REPRESENTS A DIFFERENT STAGE OF PERSONAL AND PROFESSIONAL GROWTH, WHERE MOVING FORWARD DOESN'T MEAN LEAVING WHO YOU ARE BEHIND.",
            'DEVELOPED AT BIG TOYS AS PART OF THE CREATIVE TEAM.'
        ],
        credits: [
            ['DATE', '03.2026'],
            ['AREAS', 'ADVERTISING, ART DIRECTION, AUDIOVISUAL'],
            ['MEDIA', 'DIGITAL, OOH, RADIO, CINEMA'],
            ['ROLE', 'ART DIRECTION, CREATIVE CREW, DESIGNER & ARTWORKER']
        ],
        media: [
            'https://media.dosges.work/media/projects/udit/udit_in_1.mp4',
            'media/projects/udit/udit_in_2.webp',
            'media/projects/udit/udit_in_3.webp',
            'https://media.dosges.work/media/projects/udit/udit_in_4.mp4',
            'media/projects/udit/udit_in_5.webp',
            'https://media.dosges.work/media/projects/udit/udit_in_7.mp4',
            'media/projects/udit/udit_in_8.webp',
            'media/projects/udit/udit_in_9.webp',
            'media/projects/udit/udit_in_10.mp4',
            'media/projects/udit/udit_in_11.webp',
            'media/projects/udit/udit_in_12.webp',
            'media/projects/udit/udit_in_13.webp',
            'media/projects/udit/udit_in_14.webp',
            'media/projects/udit/udit_in_15.webp'
        ]
    },

    amas: {
        name: 'AMAS',
        cats: 'PHOTOGRAPHY, EDITORIAL',
        tags: [['PHOTOGRAPHY', 'PRS'], ['DANCE', 'PB'], ['COLECTIVO HAMBRIENTAS']],
        texts: [
            'AMAS. HOLDING AND BEING HELD. A STORY OF CARE BETWEEN TWO WOMEN, WHERE GIVING ONESELF AND BEING HELD BECOMES AN ACT OF RESISTANCE, TRANSFORMATION AND SHARED LIFE.',
            'PHOTOGRAPHS TAKEN FOR THIS PROJECT CREATED BY THE HAMBRIENTAS COLLECTIVE [SARA GOMEZ AND DANIELA ROMERO]'
        ],
        credits: [
            ['DATE', '10.2025'],
            ['AREAS', 'PHOTOGRAPHY'],
            ['TOOL', 'FUJIFILM X-S10'],
            ['POST-PRODUCTION', 'LIGHTROOM, PHOTOSHOP']
        ],
        media: [
            'media/projects/amas/amas_in_1.webp',
            'media/projects/amas/amas_in_2.webp',
            'media/projects/amas/amas_in_3.webp',
            'media/projects/amas/amas_in_4.webp',
            'media/projects/amas/amas_in_5.webp',
            'media/projects/amas/amas_in_6.webp',
            'media/projects/amas/amas_in_7.webp',
            'media/projects/amas/amas_in_8.webp',
            'media/projects/amas/amas_in_9.webp',
            'media/projects/amas/amas_in_10.webp',
            'media/projects/amas/amas_in_11.webp',
            'media/projects/amas/amas_in_12.webp'
        ]
    },

    libeen: {
        name: 'LIBEEN',
        cats: 'BRANDING, MOTION',
        tags: [['BRANDING', 'CMP'], ['HOUSING', 'BT'], ['LIBEEN']],
        intro: [
            'LIBEEN.',
            'A NEW IDENTITY FOR A SMART HOUSING BRAND.'
        ],
        texts: [
            'LIBEEN HELPS YOUNG PEOPLE BUY THEIR FIRST HOME. BUT WHAT IT REALLY OFFERS IS WHAT COMES AFTER: THE BEGINNING OF THE REST OF YOUR LIFE.',
            "SO WE LEFT THE ROOFS, KEYS AND LITTLE HOUSES OUT OF IT. THE WHOLE IDENTITY IS BUILT ON THREE DOTS, AN OPEN ENDING THAT RUNS THROUGH THE LOGO AND THE GRAPHIC SYSTEM. A BRAND THAT DOESN'T SHOUT, AND FEELS MORE LIKE SOMEONE YOU'D WANT TO TALK TO.",
            'DEVELOPED AT BIG TOYS. AS PART OF THE CREATIVE TEAM, I WORKED ON THE DEVELOPMENT OF THE NEW IDENTITY AND ITS APPLICATIONS, AND CREATED THE AUDIOVISUAL PIECES.'
        ],
        credits: [
            ['DATE', '10.2026'],
            ['AREAS', 'BRANDING, MOTION'],
            ['AGENCY', 'BIG TOYS'],
            ['ROLE', 'CREATIVE TEAM, BRANDING DEVELOPTMENT, EDITING']
        ],
        media: [
            'media/projects/libeen/libeen_in_1.webp',
            'media/projects/libeen/libeen_in_2.mp4',
            'media/projects/libeen/libeen_in_3.webp',
            'media/projects/libeen/libeen_in_4.mp4',
            'media/projects/libeen/libeen_in_5.webp',
            'media/projects/libeen/libeen_in_6.webp',
            'media/projects/libeen/libeen_in_7.mp4',
            'media/projects/libeen/libeen_in_8.mp4',
            'media/projects/libeen/libeen_in_9.mp4',
            'media/projects/libeen/libeen_in_10.webp',
            'media/projects/libeen/libeen_in_11.webp',
            'media/projects/libeen/libeen_in_12.mp4',
            'media/projects/libeen/libeen_in_13.webp',
            'media/projects/libeen/libeen_in_14.mp4',
            'media/projects/libeen/libeen_in_15.webp'
        ]
    },

    bigtoys: {
        name: 'BIG TOYS',
        homeName: 'BIGTOYS',
        cats: 'WEBSITE, CODE',
        tags: [['WEBSITE', 'CMP'], ['DESIGN', 'BT'], ['AGENCY']],
        intro: [
            'BIG TOYS WEBSITE.',
            'DESIGN AND DEVELOPMENT OF THE DIGITAL PORTFOLIO FOR BIG TOYS, AN INDEPENDENT CREATIVE AGENCY BASED IN MADRID AND MIAMI.'
        ],
        texts: [
            "THE IDEA WAS TO CREATE A DIGITAL SPACE THAT NOT ONLY SHOWCASES THE AGENCY'S WORK, BUT ALSO REFLECTS ITS OWN CREATIVE PERSONALITY. A WEBSITE THAT ACTS AS AN EXTENSION OF ITS VISUAL IDENTITY, WHERE TYPOGRAPHY, MOTION AND INTERACTION BECOME PART OF THE WAY THE PROJECTS ARE PRESENTED AND EXPERIENCED.",
            'THE PROJECT ENCOMPASSES BOTH THE VISUAL DESIGN AND THE WEB DEVELOPMENT, UNDERSTANDING THE TWO PROCESSES AS PART OF THE SAME CREATIVE EXERCISE.',
            '<br>VISIT WEBSITE: <a href="https://bigtoys.agency/" style="text-decoration: underline;" target="_blank">BIGTOYS.AGENCY</a>'
        ],
        credits: [
            ['DATE', '05.2025'],
            ['AREAS', 'WEBSITE DESIGN & DEVELOPTMENT'],
            ['TOOL', 'VSCODE'],
            ['WITH', '_NUMERO28'],
            ['AWARDS', 'ONE SHOW MIAMI 2025 - WEBSITE: BRONZE']
        ],
        media: [ 
            'https://media.dosges.work/media/projects/bigtoys/bigtoys_in_1.mp4',
            'media/projects/bigtoys/bigtoys_in_2.webp',
            'https://media.dosges.work/media/projects/bigtoys/bigtoys_in_3.mp4',
            'https://media.dosges.work/media/projects/bigtoys/bigtoys_in_4.mp4',
            'media/projects/bigtoys/bigtoys_in_5.webp',
            'media/projects/bigtoys/bigtoys_in_6.webp',
            'https://media.dosges.work/media/projects/bigtoys/bigtoys_in_7.mp4',
            'media/projects/bigtoys/bigtoys_in_8.webp',
            'https://media.dosges.work/media/projects/bigtoys/bigtoys_in_9.mp4'
        ]
    },

    loewe: {
        name: 'LOEWE',
        cats: '3D DESIGN, ART DIRECTION',
        tags: [['3D DESIGN', 'COLL'], ['PUBLICITY', 'RD'], ['PRODUCT']],
        intro: [
            'CAT EYE SUNGLASSES',
            'CONCEPT: THE COMEBACK OF THE 70s.'
        ],
        texts: [
            "THE AIM OF THIS CAMPAIGN IS TO SHOW <br>THE POINT WHERE RETRO AND MODERN CONVERGE. <br><br> THE PRODUCT WORKS HAND IN HAND WITH THE 'MID CENTURY MODERN' INTERIOR DESIGN TREND, WHICH IS BASED ON THE FUNCTIONALITY OF THE ELEMENTS OF THE MID-TWENTIETH CENTURY BUT SEEKING A MORE FUTURISTIC AESTHETIC. THE CONTROLLED COLORFULNESS OF THE 70'S IS NOTICEABLE IN THE WARM LIGHTING COMING FROM SMALL LIGHT SOURCES.",
            'THE WOODEN FURNITURE COMBINED WITH DECORATIVE ELEMENTS OF THOSE YEARS, SEEK TO ACHIEVE THIS RETRO NOSTALGIC AESTHETIC THAT IS SO MUCH STARRING THE CURRENT TRENDS, THUS PERFECTLY INCORPORATING THIS PIECE OF LOEWE.'
        ],
        credits: [
            ['DATE', '04.2024'],
            ['AREAS', '3D DESIGN, BRANDING'],
            ['MODELING', 'CINEMA 4D'],
            ['RENDERS', 'REDSHIFT']
        ],
        media: [
            'media/projects/loewe/loewe_in_1.webp',
            'media/projects/loewe/loewe_in_2.webp',
            'media/projects/loewe/loewe_in_3.webp',
            'media/projects/loewe/loewe.webp',
            'media/projects/loewe/loewe_in_4_0.mp4'
        ]
    },

    triza: {
        name: 'TRIZA',
        cats: 'EDITORIAL',
        tags: [['EDITORIAL', 'COLL'], ['MAGAZINE', 'RD'], ['MUSIC']],
        intro: [
            'TRIZA MUSIC MAGAZINE.',
            'THE EMERGING MUSIC SCENE FROM A DECONSTRUCTED, URBAN AND UNDISCOVERED PERSPECTIVE.'
        ],
        texts: [
            'A PROJECT THAT SEEKS TO ENCOURAGE MUSICAL EXPLORATION BUT FROM A CASUAL AND NATURAL APPROACH, AIMING TO CONNECT SMALL ARTISTS WITH EACH OTHER AND WITH THE PEOPLE, WITHOUT PAYING TOO MUCH ATTENTION TO THE NUMBERS AND STATISTICS.',
            "WITH A TONE CLOSE TO WHAT IS THE CURRENT YOUTH MINDSET ABOUT ART, TRIZA FOCUSES MAINLY ON INFORMALITY AND FRESHNESS, SEPARATING ITSELF FROM OTHER MORE CONVENTIONAL OR CENSORED MEDIA. THIS IS EXPLAINED BY THE TAGLINE: 'PORQUE SÍ' OR 'JUST BECAUSE', WHICH MEANS TO DO THINGS BECAUSE YOU BELIEVE IN THEM, BECAUSE THEY WORK. FOR YOU AND NOT FOR OTHERS.",
            'AND THEREFORE, THE PROJECT IS BUILT ON IRREGULAR GRIDS, TEXTS THAT ARE CUT OR OVERLAID WITH IMAGES AND PRETTY MUCH UNCONVENTIONAL ELEMENTS IN THE PUBLISHING WORLD.'
        ],
        credits: [
            ['DATE', '05.2024'],
            ['AREAS', 'EDITORIAL'],
            ['LAYOUT', 'INDESIGN'],
            ['IN COLLAB W', 'DIEGO ARQUEZ']
        ],
        media: [
            'media/projects/triza/triza_in_1.webp',
            'media/projects/triza/triza_in_2.webp',
            'media/projects/triza/triza_in_3.webp',
            'media/projects/triza/triza_in_4.webp',
            'media/projects/triza/triza_in_5.webp',
            'media/projects/triza/triza_in_6.webp',
            'media/projects/triza/triza_in_7.webp',
            'media/projects/triza/triza_in_8.webp'
        ]
    },

    // (estaba comentado en el index: no está en PROJECTS_ORDER)
    dualitat: {
        name: 'DUALITAT',
        cats: 'PHOTOGRAPHY',
        tags: [['PHOTOGRAPHY', 'COLL'], ['CONCEPTUAL', 'ND'], ['PERSONAL']],
        texts: [
            'THE STRUGGLE BETWEEN THE INTERNAL AND THE EXTERNAL EXPERIENCED BY PEOPLE WITH DISSOCIATIVE DISORDERS.',
            "THE FEELING OF BEING A SPECTATOR OF ONE'S OWN BODY, THE SENSATION OF DIFFERENT SELVES COEXISTING IN THE SAME ORGANISM, AS A RESULT OF DEPERSONALIZATION.",
            'AN ATTEMPT TO SOMEHOW BRING OUT SOMETHING THAT IS CARRIED SO DEEP INSIDE.'
        ],
        credits: [
            ['DATE', '05.2023'],
            ['AREAS', 'PHOTOGRAPHY'],
            ['TOOL', 'FUJIFILM X-S10'],
            ['POST-PRODUCTION', 'LIGHTROOM, PHOTOSHOP']
        ],
        media: [
            'media/projects/dualitat/dualitat_in_1.webp',
            'media/projects/dualitat/dualitat_in_2.webp',
            'media/projects/dualitat/dualitat_in_3.webp',
            'media/projects/dualitat/dualitat_in_4.webp'
        ]
    },

    // (estaba comentado en el index: no está en PROJECTS_ORDER)
    lukinik: {
        name: 'BEYOND THE EYE',
        nameShort: 'BEYOND',
        cats: 'EDITORIAL, BRANDING',
        tags: [['EXHIBITION', 'COLL'], ['BRANDING', 'RD'], ['CONCEPTUAL']],
        intro: [
            'LUKE&NIK: BEYOND THE EYE',
            'A REFRESHING VIEW IN CONTEMPORARY COMMERCIAL PHOTOGRAPHY.'
        ],
        texts: [
            "THIS PROJECT INCLUDES THE DESIGN OF A 3D MODEL OF THE EXHIBITION VENUE AND THE FULL EDITORIAL PROJECT OF THE CATALOG, WHICH FEATURES ALL THE SHOWCASE'S PRINTS, WITH NOTES AND COMMENTS ON THE CREATIVE PROCESS.",
            'THE WHOLE IDENTITY FOLLOWS A STYLE MARKED BY IRREGULARITY, WHERE THE HANDMADE AND MANUAL TAKE OVER THE PATTERNS AND RULES. SHAPES TRY NOT TO BE TOO RIGID OR GEOMETRIC. THE PRINTED ELEMENTS USE A PARTIALLY UNCONSTRAINED GRID TO MANTAIN THE RANDOM, ASYMETRIC AND UNEVEN AESTHETIC.',
            'BUT IT MAKES MUCH MORE SENSE IF YOU SEE THE WHOLE THING:',
            '<a class="fulluk" download="BEYONDTHEEYE_FULLPROJECT" href="media/projects/lukinik/DOSSIER_RG_L&amp;N.pdf" target="_blank">&gt;READ THE FULL PROJECT HERE</a>',
            '<a class="fulluk" download="BEYONDTHEEYE_FULLCATALOG" href="media/projects/lukinik/CATALOG_RG_L&amp;N.pdf" target="_blank">&gt;SEE CATALOG HERE</a>'
        ],
        credits: [
            ['DATE', '03.2024'],
            ['AREAS', 'EDITORIAL, BRANDING, 3D DESIGN'],
            ['LAYOUT', 'INDESIGN'],
            ['MODELING', 'CINEMA 4D'],
            ['RENDERS', 'REDSHIFT']
        ],
        media: [
            'media/projects/lukinik/lukinik_in_1.webp',
            'media/projects/lukinik/lukinik_in_2.webp',
            'media/projects/lukinik/lukinik_in_3.webp',
            'media/projects/lukinik/lukinik_in_4.webp',
            'media/projects/lukinik/lukinik_in_5.webp',
            'media/projects/lukinik/lukinik_in_6.webp',
            'media/projects/lukinik/lukinik_in_7.webp',
            'media/projects/lukinik/lukinik_in_8.webp',
            'media/projects/lukinik/lukinik_in_9.webp'
        ]
    }
};