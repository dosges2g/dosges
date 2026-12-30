$(document).ready(function() {

    console.log('se cargo');

    // ==========================================================
    // PROYECTOS DESDE js/projects-data.js
    // Antes de todo lo demás: se construyen la galería del home y la página
    // de cada proyecto con el mismo HTML que había en el index, así el resto
    // del script funciona igual que siempre.
    // ==========================================================
    (function renderProjects() {
        var P = window.PROJECTS, order = window.PROJECTS_ORDER;
        if (!P || !order || !$('#gallery').length) return;
        var isVid = s => /\.(mp4|webm|mov)(\?|#|$)/i.test(s);
        var attr = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        var TAG_CLS = ['left big wait', 'right big wait minustop', 'right big wait'];
        var gallery = '', pages = '';

        order.forEach(function(id) {
            var p = P[id];
            if (!p) { console.warn('projects-data.js → "' + id + '" está en PROJECTS_ORDER pero no existe en PROJECTS'); return; }
            var name = p.name || id.toUpperCase();

            // home
            gallery += '<div class="g-proj" data-project="' + attr(id) + '">' +
                '<a class="g-name"><span>' + (p.homeName || name) + '</span></a>' +
                '<a class="g-cats"><span>' + (p.cats || '') + '</span></a>' +
                '<div class="g-thumbs"></div></div>';

            // títulos grandes (el cuarto, PROJECT01..., lo rellena autoFillProjects)
            var tags = (p.tags || []).slice(0, 3).map(function(t, i) {
                t = Array.isArray(t) ? t : [t];
                return '<span class="' + TAG_CLS[i] + '">' + t[0] + (t[1] ? ' <b>&nbsp;[' + t[1] + ']</b>' : '') + '</span>';
            }).join('') + '<span class="left big wait"></span>';

            // textos: párrafos separados por una línea; intro + salto grande + texto
            var para = a => (a || []).map(t => '<span>' + t + '</span>').join(' <br><br> ');
            var texts = (p.intro && p.intro.length)
                ? para(p.intro) + ' <br><br><br><br><br> ' + para(p.texts)
                : para(p.texts);

            // créditos: si un valor tiene varias líneas, la etiqueta ocupa las mismas
            var labels = '', values = '';
            (p.credits || []).forEach(function(c) {
                var vals = Array.isArray(c[1]) ? c[1] : [c[1]];
                labels += '<span class="wait">' + c[0] + new Array(vals.length).join('<br>') + '</span>';
                values += '<span class="wait">' + vals.join(' <br> ') + '</span>';
            });

            // fotos y vídeos ( ['ruta', 'full'] -> data-full )
            var media = (p.media || []).map(function(m) {
                var src = Array.isArray(m) ? m[0] : m;
                var full = Array.isArray(m) && m.slice(1).some(x => String(x).toLowerCase() === 'full');
                var fa = full ? ' data-full' : '';
                // data-lazy: no se descargan hasta que se abre el proyecto (loadProjectMedia)
                return isVid(src)
                    ? '<div class="video proj_foto"' + fa + '><video data-lazy="' + attr(src) + '" muted loop playsinline preload="none"></video></div>'
                    : '<div class="foto1 proj_foto"' + fa + '><img data-lazy="' + attr(src) + '" alt="" decoding="async"></div>';
            }).join('');

            var title1 = p.nameShort
                ? '<span class="title title1 bte">' + name + '.</span><span class="title title1 bte-ph">' + p.nameShort + '.</span>'
                : '<span class="title title1">' + name + '.</span>';

            pages += '<div id="' + attr(id) + '" class="fullProj hidden" data-name="' + attr(name) + '"' +
                    (p.nameShort ? ' data-name-short="' + attr(p.nameShort) + '"' : '') + '>' +
                '<div class="page2">' +
                    '<div class="miniaturas"></div>' +
                    '<div class="overlay"><img src="" alt=""><video autoplay loop muted playsinline><source src="" type="video/mp4"></video></div>' +
                    title1 +
                    '<section class="desarrollo">' +
                        '<div class="fr1">' +
                            '<div class="col-left">' + media + '</div>' +
                            '<div class="col-right">' +
                                '<div class="text1 proj_txts">' + tags + '</div>' +
                                '<br><br><br><br>' +
                                '<div class="texts proj_txts">' + texts + '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="franja5">' +
                            '<div class="credits proj_txts"><span>' + labels + '</span><span>' + values + '</span></div>' +
                            '<span class="pretitle title2txt">NEXT PROJECT</span>' +
                            '<span class="title title2txt"></span>' +
                        '</div>' +
                    '</section>' +
                '</div>' +
            '</div>';
        });

        $('#gallery').html(gallery);
        $('#projects').replaceWith(pages);
    })();

    var isHome = $('#gallery').length > 0;

    // CARGA DE FOTOS Y VÍDEOS DE CADA PROYECTO
    // Al entrar en la web no se descarga nada de los proyectos (solo las miniaturas del home).
    // Las fotos se cargan al abrir el proyecto; los vídeos solo leen sus medidas
    // y empiezan a descargarse cuando aparecen en pantalla.
    function loadProjectMedia($p) {
        $p.find('.col-left [data-lazy]').each(function() {
            var src = this.getAttribute('data-lazy');
            this.removeAttribute('data-lazy');
            if (this.tagName === 'VIDEO') {
                this.preload = 'metadata';
                this.src = src;
                if (videoIO) videoIO.observe(this);
            } else {
                this.src = src;
            }
        });
    }
    // vídeos de proyecto: se reproducen al verse y se paran (y callan) al salir de pantalla
    var videoIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entries) {
        entries.forEach(function(en) {
            var v = en.target;
            if (en.isIntersecting) {
                var pr = v.play();
                if (pr && pr.catch) pr.catch(function() {});
            } else {
                v.pause();
                v.muted = true;
            }
        });
    }) : null;
    var skillDx = 0; // cuánto están desplazadas las skills a la derecha (dentro de un proyecto)

    // NUMERACIÓN Y "NEXT PROJECT" AUTOMÁTICOS
    // Se rellenan solos según el orden de los proyectos (.fullProj) en el HTML,
    // así se pueden reordenar sin tocar textos. En el HTML pueden quedar vacíos:
    //   - el último título grande de arriba  -> <span class="left big wait"></span>
    //   - el nombre del siguiente proyecto    -> <span class="title title2txt"></span>
    // El nombre de cada proyecto se define en su propio bloque (opcional):
    //   <div id="lukinik" class="fullProj hidden" data-name="BEYOND THE EYE" data-name-short="BEYOND">
    //   data-name       -> nombre que sale en "next project" (si no está, se usa el id en mayúsculas)
    //   data-name-short -> versión corta para móvil (si no está, se usa data-name)
    var PROJECT_FIRST_NUMBER = 1; // 1 -> PROJECT01, PROJECT02...  (pon 0 para empezar en PROJECT00)
    var mqMobile = window.matchMedia('(max-width: 768px)');

    function projectName($p) {
        var full = $p.attr('data-name') || $p.attr('id').toUpperCase();
        var short = $p.attr('data-name-short');
        return (mqMobile.matches && short) ? short : full;
    }

    function autoFillProjects() {
        var $projs = $('.fullProj');
        $projs.each(function(i) {
            var $p = $(this);
            // número: PROJECT01, PROJECT02... (siempre con dos cifras)
            var n = String(i + PROJECT_FIRST_NUMBER).padStart(2, '0');
            $p.find('.text1 > span').last().text('PROJECT' + n);
            // siguiente proyecto (después del último vuelve al primero)
            var $next = $projs.eq((i + 1) % $projs.length);
            $p.find('.title.title2txt').text(projectName($next) + '.');
        });
    }
    autoFillProjects();
    // al pasar de escritorio a móvil (o al revés) cambia entre nombre largo y corto
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', autoFillProjects);

    // RUTAS: /maschera, /amas... (con file:// se usa #maschera)
    var useHash = location.protocol === 'file:';
    var basePath = location.pathname.replace(/[^\/]*$/, '');

    function projectUrl(id) {
        return useHash ? '#' + id : basePath + id;
    }
    function homeUrl() {
        return useHash ? basePath + 'index.html' : basePath;
    }
    function pushProjectUrl(id) {
        try { history.pushState({ project: id }, '', projectUrl(id)); } catch (e) {}
    }
    function setDocTitle(id) {
        document.title = id ? 'dosges — ' + id : 'dosges';
    }
    function projectFromUrl() {
        var params = new URLSearchParams(location.search);
        var candidates = [params.get('p'), location.hash.replace('#', ''), location.pathname.split('/').pop()];
        for (var i = 0; i < candidates.length; i++) {
            var c = candidates[i];
            if (c && /^[a-z0-9-]+$/.test(c) && $('#' + c + '.fullProj').length) return c;
        }
        return null;
    }
    // ir a una URL; si solo cambia el #, recarga igualmente
    function goTo(url) {
        var a = document.createElement('a');
        a.href = url;
        var samePage = a.href.split('#')[0] === location.href.split('#')[0];
        window.location.href = url;
        if (samePage) window.location.reload();
    }

    // SKILLS (datos en js/skills-data.js): rutas index.html#photo, /#branding...
    var SKILLS = window.SKILLS || {};
    var currentSkill = null;
    function fileName(path) {
        return String(path || '').split('/').pop().split('?')[0].toLowerCase();
    }
    function isSkill(key) {
        return !!key && Object.prototype.hasOwnProperty.call(SKILLS, key);
    }
    function skillFromUrl() {
        var h = location.hash.replace('#', '');
        return isSkill(h) ? h : null;
    }
    function skillUrl(key) {
        return homeUrl() + '#' + key;
    }
    // líneas mal escritas en skills-data.js (p. ej. falta una coma entre dos líneas):
    // se saltan y se avisa en la consola, para que la web no se rompa
    Object.keys(SKILLS).forEach(function(key) {
        var list = Array.isArray(SKILLS[key]) ? SKILLS[key] : [];
        if (!Array.isArray(SKILLS[key])) console.warn('skills-data.js → "' + key + '" no es una lista [ ... ]');
        SKILLS[key] = list.filter(function(row, n) {
            var ok = Array.isArray(row) && typeof row[0] === 'string' && row[0].trim() !== '';
            if (!ok) console.warn('skills-data.js → en "' + key + '", el archivo nº ' + (n + 1) +
                ' no es válido. Lo más probable: falta una coma al final de esa línea.', row);
            return ok;
        });
    });

    // archivo -> skills en las que aparece (para el data-skill de las miniaturas)
    var skillsByFile = {};
    Object.keys(SKILLS).forEach(function(key) {
        (SKILLS[key] || []).forEach(function(row) {
            var f = fileName(row[0]);
            skillsByFile[f] = skillsByFile[f] || [];
            if (skillsByFile[f].indexOf(key) < 0) skillsByFile[f].push(key);
        });
    });



    //ANIMACION LETRAS HOME
    setTimeout(() => {
        var spans = $('#dosges span, #menu span, #gallery span, #about span, #menu-ph-btn span, #av-ph span');
        spans.each(function() {
            $(this).css('transform', 'translateY(0%)');
        });
        $('#about .proj_foto').css('opacity', '1');

        var revealsWithCells = false;
        if ($('#audiov').length) {
            $('#cellsAnim .cell').css('display', 'block');
            animateCells(true);
            $('#audiov').show();
            revealsWithCells = true;
        } else if ($('#pg').length) {
            $('#cellsAnim .cell').css('display', 'block');
            animateCells(true);
            $('#pg > div').css('opacity', '1');
            $('.pgtxt').css('color', 'rgb(147 147 147)');
            revealsWithCells = true;
        }

        // capa de llegada tras un fundido de color
        var $arrive = $('#theme-fade.arrive');
        if ($arrive.length) {
            if (revealsWithCells) {
                // los cuadraditos ya tapan la pantalla: se cambia sin que se note
                requestAnimationFrame(() => $arrive.remove());
            } else {
                // páginas sin cuadraditos (home, about): la capa se desvanece
                $arrive.removeClass('show');
                setTimeout(() => $arrive.remove(), 900);
            }
        }
    }, 300);

    setTimeout(() => {

        if ($('#about').length) {
            function applyFixedPosition() {
                if ($(window).width() > 768) {
                    $('#about .ab-ontop span').css('position', 'fixed');
                    $('.ontop2').css('height', '3rem');

                    $(window).on("scroll", function() {
                        var $colLeft = $(".col-left");
                        var $colRight = $(".col-right");
                        if (!$colLeft.length) return; // (en el about no hay columnas)

                        var rect = $colLeft[0].getBoundingClientRect();
                        var windowHeight = $(window).height();

                        if (rect.bottom < windowHeight) {
                            $colRight.css("position", "revert-layer");
                        } else {
                            $colRight.css("position", "sticky");
                        }
                    });
                } else {
                    // móvil: el about va en una columna normal (CSS), sin nada fijo
                    $('#about .ab-ontop span').css('position', '');
                    $('.ontop2').css('height', '');
                    $('#about .proj_foto').css({ position: '', marginTop: '' });
                }
            } applyFixedPosition();

            $(window).resize(function() {
                applyFixedPosition();
            });
        }
    }, 1600);


    //CELLSANIM AL PINCHAR PROYECTO
    //crear cuadricula
    const rows = 20;
    const cols = 20;
    const cellsAnim = $('#cellsAnim');
    const transition = $('#transicion');

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const cell = $('<div class="cell"></div>');
            cell.css({
                top: (i * 5) + '%',
                left: (j * 5) + '%'
            });
            cellsAnim.append(cell);
        }
    }
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const cellT = $('<div class="cellT"></div>');
            cellT.css({
                top: (i * 5) + '%',
                left: (j * 5) + '%'
            });
            transition.append(cellT);
        }
    }

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    //funcion animateCells
    function animateCells(showForScroll = true) {
        var cells = cellsAnim.find('.cell');
        var shuffledCells = shuffle(cells.toArray());
        var totalCells = rows * cols;
        var animationDuration = 1500; 
        var delay = animationDuration / totalCells;

        cellsAnim.show();

        $(shuffledCells).each(function(index) {
            setTimeout(() => {
                $(this).css('background-color', 'transparent');
            }, index * delay);
            
        });
        
        setTimeout(() => {
            $(shuffledCells).css('background-color', 'var(--b)');
            $(shuffledCells).css('display', '');
            $('#coverDoble').hide();
            cellsAnim.hide();
            if (showForScroll) {
                $('#forscroll').show();
            }
        }, animationDuration + 500);
    }


    // CORTINA DE TRANSICION ENTRE PÁGINAS
    function transCurtain() {
        var cellsT = transition.find('.cellT');
        var shuffledCellsT = shuffle(cellsT.toArray());
        var totalCellsT = rows * cols;
        var animationDuration = 1300; 
        var delay = animationDuration / totalCellsT;

        transition.show();

        $(shuffledCellsT).each(function(index) {
            setTimeout(() => {
                $(this).css('background-color', 'var(--b)');
            }, index * delay);
            
        });
        
        setTimeout(() => {
            $(shuffledCellsT).css('background-color', 'transparent');
            $(shuffledCellsT).css('display', '');
            transition.hide();
            $('.desarrollo').hide();
        }, animationDuration + 700);
    }


    // SALIR DE UNA PÁGINA
    // entre audiovisual y el resto cambia el fondo: en vez de la cortina de
    // cuadrados, toda la pantalla funde suave al color de la página de destino
    var THEME_FADE = 1; // s
    function pageExit(goingToAv) {
        // en fullscreen el fondo también es oscuro, como en audiovisual
        var onDark = $('body').hasClass('page-av') || $('body').hasClass('fs-on');
        if (goingToAv !== onDark) {
            var color = goingToAv ? '#0a0a0a' : '#ebebe9';
            var $fade = $('<div id="theme-fade"></div>')
                .css({ 'background-color': color, 'transition-duration': THEME_FADE + 's' })
                .appendTo('body');
            // la página de destino arrancará tapada con esta misma capa
            try { sessionStorage.setItem('dosgesFade', color); } catch (e) {}
            $fade[0].offsetWidth;
            $fade.addClass('show');
            return THEME_FADE * 1000 + 50;
        }
        $('#transicion .cellT').css('display', 'block');
        transCurtain();
        return 1300;
    }

    // al volver con atrás/adelante desde la caché del navegador, quitar el fundido
    window.addEventListener('pageshow', function(e) {
        if (e.persisted) $('#theme-fade').remove();
    });

    // VOLVER A HOME CON DOSGES / PROJECTS
    $('#dosges, #projs').click(function() {
        // desde una skill: vuelta al home sin recargar, con las miniaturas viajando
        if (isHome && currentSkill && !currentProjectId) {
            goView(null);
            return;
        }
        var wait = pageExit(false);
        setTimeout(() => {
            if (currentProjectId) {
                $('#' + currentProjectId).addClass('hidden');
                currentProjectId = null;
                try { sessionStorage.setItem('dosgesBackHome', '1'); } catch (e) {}
            }
            window.location.href = homeUrl();
        }, wait);

    });


    //AL PINCHAR EN UN PROYECTO
    var currentProjectId = null;

    var projDirect = false; // true = proyecto abierto desde gallery (sin cover)

    function isMobile() {
        return window.matchMedia('(max-width: 768px)').matches;
    }
    // el home es siempre gallery
    function galleryActive() {
        return $('#gallery').length > 0;
    }

    // punto de entrada único: decide gallery (nuevo) o list (como antes)
    function openProject(projectFull, opts) {
        opts = opts || {};
        if (opts.push !== false) pushProjectUrl(projectFull);
        setDocTitle(projectFull);
        if (!$('body').hasClass('fs-ready')) scheduleFsBtn(); // botón de fullscreen
        if (galleryActive()) {
            openProjectDirect(projectFull, opts.fromGallery !== false);
        } else {
            openProjectCover(projectFull);
        }
    }

    // LIST: animación de siempre con cover
    function openProjectCover(projectFull) {
        $('#cellsAnim .cell').css('display', 'block');
        $('#coverDoble').show();
        $('#cover2').css({
            'background-size': '100%',
            'opacity': '1',
            'background-image': 'url(' + projMedia(projectFull, projectFull + '2_cover.webp') + ')'
        });
        $('#coverDoble').css('background-image', 'url(' + projMedia(projectFull, projectFull + '_cover.webp') + ')');

        animateCells(true);

        // esconder el home (gallery/list, filtros, degradado) y volver arriba
        $('body').addClass('proj-open');
        window.scrollTo({ top: 0, behavior: 'instant' });
        $('#projs').css('pointer-events', 'all');

        setTimeout(() => { 
            $('main').css('background-image', 'none');
        }, 1500);     

        if (currentProjectId) {
            $('#' + currentProjectId).addClass('hidden');
        }

        loadProjectMedia($('#' + projectFull));
        $('#' + projectFull).removeClass('hidden');
        currentProjectId = projectFull;
    }

    // GALLERY: sin cover; el proyecto aparece directamente (celdas)
    // y las miniaturas del home vuelan a la tira de arriba
    function openProjectDirect(projectFull, flyThumbs) {
        var $proj = $('#' + projectFull);

        // posiciones de las miniaturas en el home, antes de esconderlo
        var fromRects = {};
        if (flyThumbs) {
            $('.g-proj[data-project="' + projectFull + '"] .g-thumb.show:not(.cut)').each(function() {
                fromRects[$(this).attr('data-src')] = this.getBoundingClientRect();
            });
        }

        projDirect = true;
        $('#cellsAnim .cell').css('display', 'block');
        animateCells(false);

        $('body').addClass('proj-open');
        placeSkillMenu(true);
        $('#projs').css('pointer-events', 'all');

        if (currentProjectId) {
            $('#' + currentProjectId).addClass('hidden');
        }
        loadProjectMedia($proj);
        $proj.removeClass('hidden');
        currentProjectId = projectFull;
        window.scrollTo({ top: 0, behavior: 'instant' });

        prepareDirect($proj);
        flyToMiniaturas($proj, fromRects);
    }

    // deja el proyecto en su estado "abierto": contenido visible, sin cover
    function prepareDirect($proj) {
        $proj.addClass('direct');
        $('#cover2').css({ 'background-image': 'none', 'opacity': '0' });
        $('#coverDoble').hide();
        $('.title').css({ 'transition': 'none', 'color': 'rgb(203 203 203)' });
        $('.title')[0] && $('.title')[0].offsetWidth;
        $('.title').css('transition', '');
        $proj.find('.desarrollo').show();
        actualizarMiniaturas($proj.attr('id'));
        placeMiniaturas($proj);
        markInView($proj);
        checkVideoInView();
    }

    // lo que ya está en pantalla lo revela la animación de celdas grande,
    // así que no repetimos su animación individual
    function markInView($proj) {
        var vh = window.innerHeight;
        $proj.find('section.desarrollo div.proj_foto').not('.no-anim').each(function() {
            var r = this.getBoundingClientRect();
            if (r.top < vh && r.bottom > 0) {
                $(this).addClass('visible animated');
                var src = $(this).find('img, video').attr('src');
                $proj.find('.miniaturas img[src="' + src + '"], .miniaturas video[src="' + src + '"]').parent().css('opacity', 1);
            }
        });
        $proj.find('section.desarrollo div.proj_txts span').each(function() {
            var r = this.getBoundingClientRect();
            if (r.top < vh && r.bottom > 0) $(this).addClass('visible animated');
        });
        txt0onView();
    }

    function placeEl($el, r) {
        $el.css({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    }

    // animación miniaturas del home -> miniaturas del proyecto
    function flyToMiniaturas($proj, fromRects) {
        // en móvil no hay tira de miniaturas: no hay nada a donde volar
        if (isMobile()) {
            $proj.find('.miniaturas').addClass('show').children('div').addClass('show');
            return;
        }
        var $layer = $('<div class="fly-layer"></div>').appendTo('body');
        var clones = [];

        // la tira se mide ya colocada donde acabará (en móvil está abajo)
        var $minisBox = $proj.find('.miniaturas');
        var wasShown = $minisBox.hasClass('show');
        $minisBox.addClass('show');
        var targets = $proj.find('.miniaturas .miniatura').map(function() {
            return this.getBoundingClientRect();
        }).get();
        if (!wasShown) $minisBox.removeClass('show');

        $proj.find('.miniaturas .miniatura').each(function(i) {
            var $media = $(this).children('img, video');
            if (!$media.length) return;
            var src = $media.attr('src');
            var to = targets[i];
            var from = fromRects[src];
            var finalOpacity = this.style.opacity === '1' ? 1 : 0.5;
            var $c = $media.is('video')
                ? $('<video muted playsinline preload="auto"></video>').attr('src', src)
                : $('<img alt="">').attr('src', src);
            $c.addClass('fly-thumb').appendTo($layer);
            placeEl($c, from || to);
            $c.css('opacity', from ? 1 : 0);
            clones.push({ $c: $c, to: to, from: from, finalOpacity: finalOpacity, i: i });
        });

        $layer[0].offsetWidth; // fijar la posición inicial antes de animar
        requestAnimationFrame(() => {
            var n = 0;
            clones.forEach(o => {
                if (o.from) {
                    // las que estaban en el home viajan a su sitio
                    o.$c.css('transition-delay', (o.i * 25) + 'ms');
                    placeEl(o.$c, o.to);
                } else {
                    // las nuevas (vídeos y las que no cabían) aparecen al llegar
                    o.$c.css('transition-delay', (900 + n++ * 50) + 'ms');
                }
                o.$c.css('opacity', o.finalOpacity);
            });
        });

        // cuando acaban las celdas, cambiamos los clones por las miniaturas reales
        setTimeout(() => {
            var $minis = $proj.find('.miniaturas');
            var $divs = $minis.children('div');
            $divs.css('transition', 'none');
            $minis.addClass('show');
            $divs.addClass('show');
            $minis[0] && $minis[0].offsetWidth;
            $layer.remove();
            requestAnimationFrame(() => $divs.css('transition', ''));
        }, 2200);
    }



    // GALLERY (solo en el home)
    var fitGallery = function() {};
    if ($('#gallery').length) {

        // miniaturas: los webp de cada proyecto, cortando al llegar a la columna 10
        function fitThumbs($thumbs) {
            if (isMobile()) {
                $thumbs.children('.g-thumb').removeClass('cut'); // carrusel: se ven todas
                return;
            }
            if (!$thumbs.data('ready') || !$thumbs.is(':visible')) return;
            var limit = $thumbs[0].clientWidth;
            var cut = false;
            $thumbs.children('.g-thumb').removeClass('cut').each(function() {
                if (cut || this.offsetLeft + this.offsetWidth > limit + 1) {
                    cut = true;
                    $(this).addClass('cut');
                }
            });
        }
        function fitAllThumbs() {
            $('.g-thumbs').each(function() { fitThumbs($(this)); });
        }

        fitGallery = fitAllThumbs; // para la vuelta desde una skill

        // móvil: junto al nombre, solo la primera categoría (la primera de .g-cats)
        $('.g-proj').each(function() {
            var label = ($(this).find('.g-cats').text().split(',')[0] || '').trim();
            if (label) {
                $('<a class="g-cat1"><span></span></a>').find('span').text(label).end()
                    .insertAfter($(this).find('.g-name'));
            }
        });

        // MINIATURAS LIGERAS
        // El home pide las fotos ya reducidas; dentro del proyecto se ven a resolución completa.
        //   'cloudflare' -> Cloudflare las reduce al vuelo (hay que activar Images > Transformations
        //                   en el panel de Cloudflare). Solo funciona en la web publicada:
        //                   en local o abriendo el archivo se usan las originales.
        //   'carpeta'    -> usa copias pequeñas tuyas en una carpeta "thumbs" junto a cada foto:
        //                   media/projects/carrot/foto.webp -> media/projects/carrot/thumbs/foto.webp
        //   false        -> originales (como antes)
        // Si una versión reducida falla, se carga la original.
        var THUMBS = 'cloudflare';
        var THUMB_SIZE = 600; // px del lado largo
        var isLive = /^https?:$/.test(location.protocol) && !/^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname);
        function thumbPath(file) {
            if (THUMBS === 'cloudflare' && isLive) {
                var u = new URL(file, location.href);
                var abs = u.pathname + u.search; // con el ?v= del deploy: si cambias la foto, cambia la miniatura
                return '/cdn-cgi/image/width=' + THUMB_SIZE + ',height=' + THUMB_SIZE + ',fit=scale-down,quality=80' + abs;
            }
            if (THUMBS === 'carpeta') return file.replace(/([^\/]+)$/, 'thumbs/$1');
            return file;
        }

        $('.g-proj').each(function() {
            var $thumbs = $(this).find('.g-thumbs');
            var files = obtenerMedios($(this).data('project')).filter(f => /\.webp(\?|#|$)/i.test(f));

            var loads = files.map(file => new Promise(resolve => {
                var img = new Image();
                img.className = 'g-thumb';
                img.alt = '';
                img.setAttribute('data-src', file);
                // skills en las que está este archivo (las que lo hacen viajar al abrirlas)
                if (skillsByFile[fileName(file)]) img.setAttribute('data-skill', skillsByFile[fileName(file)].join(' '));
                img.onload = function() {
                    // si el archivo trae márgenes vacíos, la miniatura usa solo la foto
                    var box = contentBox(img);
                    var thumb = box ? cropToCanvas(img, box, file) : img;
                    var w = box ? box.w : img.naturalWidth;
                    var h = box ? box.h : img.naturalHeight;
                    thumb.classList.add(h > w ? 'v' : 'h');
                    if (thumb !== img) img.replaceWith(thumb);
                    resolve();
                };
                var small = thumbPath(file);
                img.onerror = function() {
                    if (small !== file && !img.dataset.fallback) { img.dataset.fallback = '1'; img.src = file; return; } // falla la reducida: la original
                    img.remove(); resolve();
                };
                img.decoding = 'async';
                img.src = small;
                $thumbs.append(img);
            }));

            Promise.all(loads).then(() => {
                $thumbs.data('ready', true);
                fitThumbs($thumbs);
                $thumbs.children('.g-thumb').each(function(i) {
                    setTimeout(() => $(this).addClass('show'), 300 + i * 70);
                });
            });
        });

        // MÁRGENES DENTRO DEL ARCHIVO
        // detecta bordes transparentes o del color de fondo de la web
        // y devuelve la caja de la foto real (null si no hay márgenes)
        var bgRGB = (getComputedStyle(document.body).backgroundColor.match(/\d+/g) || [235, 235, 233]).map(Number);

        function contentBox(img) {
            var W = img.naturalWidth, H = img.naturalHeight;
            var scale = Math.min(1, 200 / Math.max(W, H));
            var w = Math.max(1, Math.round(W * scale)), h = Math.max(1, Math.round(H * scale));
            var c = document.createElement('canvas');
            c.width = w; c.height = h;
            var ctx = c.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            var d;
            try { d = ctx.getImageData(0, 0, w, h).data; } catch (e) { return null; } // p. ej. abriendo en local (file://)

            function isEmpty(i) {
                if (d[i + 3] < 16) return true;
                return Math.abs(d[i] - bgRGB[0]) <= 6 && Math.abs(d[i + 1] - bgRGB[1]) <= 6 && Math.abs(d[i + 2] - bgRGB[2]) <= 6;
            }
            function colEmpty(x) { for (var y = 0; y < h; y++) if (!isEmpty((y * w + x) * 4)) return false; return true; }
            function rowEmpty(y) { for (var x = 0; x < w; x++) if (!isEmpty((y * w + x) * 4)) return false; return true; }

            var l = 0, r = w - 1, t = 0, b = h - 1;
            while (l < r && colEmpty(l)) l++;
            while (r > l && colEmpty(r)) r--;
            while (t < b && rowEmpty(t)) t++;
            while (b > t && rowEmpty(b)) b--;

            var cw = r - l + 1, ch = b - t + 1;
            if (cw >= w * 0.97 && ch >= h * 0.97) return null; // sin márgenes
            if (cw < w * 0.1 || ch < h * 0.1) return null;     // imagen casi vacía: no tocar
            return { x: l / scale, y: t / scale, w: cw / scale, h: ch / scale };
        }

        function cropToCanvas(img, box, file) {
            var outW = Math.min(600, Math.round(box.w));
            var outH = Math.max(1, Math.round(outW * box.h / box.w));
            var c = document.createElement('canvas');
            c.width = outW; c.height = outH;
            c.getContext('2d').drawImage(img, box.x, box.y, box.w, box.h, 0, 0, outW, outH);
            c.className = 'g-thumb';
            c.setAttribute('data-src', file);
            if (img.getAttribute('data-skill')) c.setAttribute('data-skill', img.getAttribute('data-skill'));
            return c;
        }

        var resizeTimer;
        $(window).on('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(fitAllThumbs, 150);
        });

        // abrir proyecto desde la galería (nombre o miniatura)
        $('#gallery').on('click', '.g-name, .g-thumb', function(event) {
            event.preventDefault();
            event.stopPropagation(); // que no salte el overlay de imágenes
            openProject($(this).closest('.g-proj').data('project'), { fromGallery: true });
        });
    }

    
    
    // ACCIONES CON SCROLL 
    $(window).scroll(function() {
        const cover2 = $('#cover2');
        const cover2Height = cover2.height();
        const backgroundSize = cover2.css('background-size');
        const scrollTop = $(this).scrollTop();
        const windowHeight = $(window).height();
        const documentHeight = $(document).height();
        const tolerance = 5;


        if (isHome && currentProjectId && projDirect) {
            // gallery: no hay cover, el título se queda en gris
            $('.title').css('color', 'rgb(203 203 203)');
        } else if (isHome && currentProjectId) {
            // reducir cover2
            if (scrollTop > cover2Height / 4) {
                cover2.css('background-size', '8%');
            } else {
                cover2.css('background-size', '100%');
            }

        // miniaturas, title, desarrollo
        if (backgroundSize && backgroundSize.includes('8%')) {
                showMiniaturas();
                cover2.css('opacity', '0');
                $('.desarrollo').show();
                $('.title').css('color', 'rgb(203 203 203)');
            } else {
                hideMiniaturas();
                cover2.css('opacity', '1');
                $('.desarrollo').hide();
                $('.title').css('color', '');
            }
        }

        // NEXT PROJECT: cuando los créditos se ven enteros, el nombre grande de
        // abajo cambia directamente al del siguiente proyecto; si subes, vuelve
        updateNextTitle();
        if (nextShown) $('.title').css('color', '');
    });

    var nextShown = false;
    function updateNextTitle() {
        var $c = $('.fullProj:not(.hidden) .credits');
        var show = false;
        if (currentProjectId && $c.length && $c.is(':visible')) {
            var r = $c[0].getBoundingClientRect();
            var pb = parseFloat(getComputedStyle($c[0]).paddingBottom) || 0; // el aire de debajo no cuenta
            show = r.height > 0 && r.top >= 0 && (r.bottom - pb) <= window.innerHeight;
        }
        if (show === nextShown) return;
        nextShown = show;
        if (show) {
            // mientras se leen los créditos, se van descargando las fotos del siguiente
            var $cur = $('.fullProj:not(.hidden)'), $all = $('.fullProj');
            loadProjectMedia($all.eq(($all.index($cur) + 1) % $all.length));
            $('.title').css('color', '');
            $('.title2txt').css('transform', 'scaleY(1)');
            $('.title1').css({ transform: 'scaleY(0)', bottom: '-1.5rem' });
        } else {
            $('.title2txt').css('transform', '');
            $('.title1').css({ transform: 'scaleY(1)', bottom: '' });
        }
    }

   

    // MINIATURAS DINAMICAS    
    let currentImageFiles = [];

    // RUTAS DE MEDIA
    // media/projects/<proyecto>/  -> covers y archivos de cada proyecto
    // media/av/                   -> audiovisual
    // media/pg/                   -> playground
    function projMedia(projId, file) {
        return 'media/projects/' + projId + '/' + file;
    }

    // lee los archivos de cada proyecto directamente de su HTML (.col-left),
    // así no hay que mantener listas a mano. Devuelve la ruta completa.
    function obtenerMedios(projId) {
        return $('#' + projId + ' .col-left').find('img, video').map(function() {
            return $(this).attr('src') || $(this).attr('data-lazy') || '';
        }).get().filter(f => f);
    }

    function actualizarMiniaturas(projId) {
        const $miniaturasContainer = $('#' + projId + ' .miniaturas');
        if ($miniaturasContainer.length === 0) {
            return;
        }

        const mediaFiles = obtenerMedios(projId); 
        currentImageFiles = mediaFiles.map(file => file.split('/').pop());

        // cada proyecto construye su tira una sola vez
        if ($miniaturasContainer.data('built')) return;
        $miniaturasContainer.data('built', true);
        $miniaturasContainer.empty();
        const columnCount = mediaFiles.length;
        $miniaturasContainer.css('grid-template-columns', `repeat(${columnCount}, 1fr)`);

        mediaFiles.forEach(file => {
            const $miniaturaDiv = $('<div class="miniatura"></div>');
            const fileExtension = file.split('?')[0].split('.').pop().toLowerCase(); // sin el ?v= del deploy
            
            if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(fileExtension)) {
                const $img = $(`<img src="${file}" alt="">`);
                $miniaturaDiv.append($img);
            } else if (['mp4', 'webm', 'mov'].includes(fileExtension)) {
                const $video = $(`<video src="${file}" muted></video>`);
                $miniaturaDiv.append($video);
            }

            $miniaturasContainer.append($miniaturaDiv);
        });
    }

    function checkVisibleProject(mutationsList, observer) {
        const projActual = $('.fullProj:not(.hidden)');
        if (projActual.length > 0) {

            const projActualId = projActual.attr('id');
            actualizarMiniaturas(projActualId);

            // Desconectar el observer cuando se encuentra un elemento
            observer.disconnect();
        }
    }

    const observer1 = new MutationObserver(checkVisibleProject);
    function startObserver() {
        observer1.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class']
        });
    }

    checkVisibleProject();
    startObserver();

        
    




    // MOSTRAR MINIATURAS
    function showMiniaturas() {
        var miniaturas = $('.miniaturas');
        var divs = miniaturas.find('div').toArray();
        var shuffledDivs = shuffle(divs);
        var totalDuration = 800;
        var delay = totalDuration / shuffledDivs.length;

        miniaturas.addClass('show');

        $(shuffledDivs).each(function(index) {
            setTimeout(() => {
                $(this).addClass('show');
            }, index * delay);
        });
    }

    // ESCONDER MINIATURAS
    function hideMiniaturas() {
        var miniaturas = $('.miniaturas');
        miniaturas.removeClass('show');
        miniaturas.find('div').removeClass('show');
    }

    // OVERLAY
   function showOverlay(mediaSrc, isVideo = false) {
        if (isVideo) {
            $('.overlay img').hide(); 
            $('.overlay video').show().attr('src', mediaSrc); 
        } else {
            $('.overlay video').hide(); 
            $('.overlay img').show().attr('src', mediaSrc); 
        }
        $('body').addClass('overlay-open'); // menú por debajo del visor y sin clics
        setMenuFocus(false);
        hideSkSound();
        muteSkillSound();
        $('.overlay').fadeIn();
        $('.overlay').css('display', 'flex');
        prepareSound();
    }

    // al pinchar en miniatura
    $(document).on('click', '.miniatura', function() {
        var mediaSrc;
        if ($(this).find('video').length) {
            mediaSrc = $(this).find('video').attr('src');
            showOverlay(mediaSrc, true); 
        } else {
            mediaSrc = $(this).find('img').attr('src');
            showOverlay(mediaSrc); 
        }
    });

    // al pinchar en imagen
    $(document).on('click', 'img', function() {
        var mediaSrc = $(this).attr('src');
        var mediaName = mediaSrc.split('/').pop();
        if (currentImageFiles.includes(mediaName)) {
            showOverlay(mediaSrc);
        }
    });

    // al pinchar en video
    $(document).on('click', 'video', function() {
        var mediaSrc = $(this).attr('src');
        showOverlay(mediaSrc, true);
    });

    // manejo de carrusel con hover en miniaturas
    $(document).on('mouseenter', '.miniatura', function() {
        if ($('.overlay').css('display') === 'flex') {
            var mediaSrc;
            if ($(this).find('video').length) {
                mediaSrc = $(this).find('video').attr('src');
                $('.overlay video').show().attr('src', mediaSrc); 
                $('.overlay img').hide(); 
            } else {
                mediaSrc = $(this).find('img').attr('src');
                $('.overlay img').show().attr('src', mediaSrc); 
                $('.overlay video').hide(); 
            }
            prepareSound();
        }
    });

    // salir del overlay
    $('.overlay').on('click', function(event) {
        if (!$(event.target).is('img') && !$(event.target).is('video')) {
            closeOverlay();
        }
    });

    function closeOverlay() {
        resetSound();
        $('.overlay video').each(function() { this.pause(); this.muted = true; });
        $('.overlay').fadeOut(function() { $('body').removeClass('overlay-open'); });
    }

    // BOTÓN SOUND ON / SOUND OFF en los vídeos con sonido del overlay
    // centrado sobre el vídeo; se oculta si el ratón sale del vídeo o no se
    // mueve en 3s, y vuelve a aparecer al moverlo encima
    var $soundBtn = $('<button type="button" id="sound-btn">SOUND ON</button>').appendTo('body');
    var soundVideo = null, soundHasAudio = false, soundHideT = null;

    function overlayVideo() {
        var v = $('.fullProj:not(.hidden) .overlay video')[0];
        return v && $(v).is(':visible') ? v : null;
    }
    function videoHasAudio(v) {
        if (typeof v.mozHasAudio !== 'undefined') return v.mozHasAudio;                 // Firefox
        if (v.audioTracks) return v.audioTracks.length > 0;                              // Safari
        if (typeof v.webkitAudioDecodedByteCount !== 'undefined') return v.webkitAudioDecodedByteCount > 0; // Chrome
        return true; // si el navegador no lo dice, mostramos el botón
    }
    function placeSoundBtn() {
        if (!soundVideo) return;
        var r = soundVideo.getBoundingClientRect();
        $soundBtn.css({ left: (r.left + r.width / 2) + 'px', top: (r.top + r.height / 2) + 'px' });
    }
    function setSoundLabel() {
        $soundBtn.text(soundVideo && !soundVideo.muted ? 'SOUND OFF' : 'SOUND ON');
    }
    function showSoundBtn() {
        if (!soundVideo || !soundHasAudio) return;
        placeSoundBtn();
        $soundBtn.addClass('show');
        clearTimeout(soundHideT);
        soundHideT = setTimeout(hideSoundBtn, 3000);
    }
    function hideSoundBtn() {
        clearTimeout(soundHideT);
        $soundBtn.removeClass('show');
    }
    function resetSound() {
        hideSoundBtn();
        if (soundVideo) soundVideo.muted = true;
        soundVideo = null;
        soundHasAudio = false;
        setSoundLabel();
    }
    function prepareSound() {
        resetSound();
        var v = overlayVideo();
        if (!v) return;
        soundVideo = v;
        v.muted = true;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(() => {});
        setSoundLabel();
        // la pista de audio se detecta cuando el vídeo ya ha empezado
        var tries = 0;
        (function check() {
            if (soundVideo !== v) return;
            if (videoHasAudio(v)) { soundHasAudio = true; showSoundBtn(); return; }
            if (++tries < 12) setTimeout(check, 250);
        })();
    }

    $soundBtn.on('click', function(event) {
        event.stopPropagation(); // que no cierre el overlay
        if (!soundVideo) return;
        soundVideo.muted = !soundVideo.muted;
        if (!soundVideo.muted) {
            var pr = soundVideo.play();
            if (pr && pr.catch) pr.catch(() => {});
        }
        setSoundLabel();
        showSoundBtn();
    });

    // ratón encima del vídeo y moviéndose -> se ve; fuera -> se oculta
    $(document).on('mousemove', function(e) {
        if (!soundVideo || !soundHasAudio || !overlayIsOpen()) return;
        var r = soundVideo.getBoundingClientRect();
        var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        if (inside) showSoundBtn(); else hideSoundBtn();
    });
    // en móvil: al tocar el vídeo
    $(document).on('touchstart', '.overlay video', function() { showSoundBtn(); });
    $(window).on('resize', placeSoundBtn);

    // PASAR DE UNA IMAGEN A OTRA CON EL OVERLAY ABIERTO
    // ordenador: flechas ← →  (Esc cierra) · móvil: deslizar izquierda / derecha
    // recorre todos los archivos del proyecto en su orden (fotos, gifs y vídeos)
    function overlayIsOpen() {
        return $('.fullProj:not(.hidden) .overlay').is(':visible');
    }
    function overlayStep(dir) {
        var $ov = $('.fullProj:not(.hidden) .overlay');
        var current = $ov.find('img:visible').attr('src') || $ov.find('video:visible').attr('src');
        var list = obtenerMedios(currentProjectId).filter(f => /\.(jpe?g|png|webp|gif|mp4|webm|mov)(\?|#|$)/i.test(f));
        var i = list.indexOf(current);
        if (i < 0 || list.length < 2) return;
        var next = list[(i + dir + list.length) % list.length];
        showOverlay(next, /\.(mp4|webm|mov)(\?|#|$)/i.test(next));
    }

    $(document).on('keydown', function(event) {
        if (!overlayIsOpen()) return;
        if (event.key === 'ArrowRight') { event.preventDefault(); overlayStep(1); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); overlayStep(-1); }
        else if (event.key === 'Escape') { closeOverlay(); }
    });

    var swipeX = null, swipeY = null;
    $('.overlay').on('touchstart', function(e) {
        var t = e.originalEvent.touches[0];
        swipeX = t.clientX; swipeY = t.clientY;
    }).on('touchend', function(e) {
        if (swipeX === null) return;
        var t = e.originalEvent.changedTouches[0];
        var dx = t.clientX - swipeX, dy = t.clientY - swipeY;
        swipeX = swipeY = null;
        // deslizamiento claramente horizontal de al menos 40px
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            e.preventDefault(); // que no cuente como toque para cerrar
            overlayStep(dx < 0 ? 1 : -1);
        }
    });


    // ANIMATECELLS2 PARA LAS IMÁGENES QUE APARECEN
    // crear animacion
    const rows2 = 10;
    const cols2 = 10;

    function createCells(cellsAnim2) {
        for (let i = 0; i < rows2; i++) {
            for (let j = 0; j < cols2; j++) {
                const cell2 = $('<div class="cells2"></div>');
                cell2.css({
                    top: (i * 10) + '%',
                    left: (j * 10) + '%'
                });
                cellsAnim2.append(cell2);
            }
        }
    }

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function animateCells2(cellsAnim2) {
        var cells2 = cellsAnim2.find('.cells2');
        var shuffledCells2 = shuffle(cells2.toArray());
        var totalCells2 = rows2 * cols2;
        var animationDuration2 = 500;
        var delay2 = animationDuration2 / totalCells2;

        cellsAnim2.show();
        $(shuffledCells2).each(function(index) {
            setTimeout(() => {
                $(this).css('background-color', 'transparent');
            }, index * delay2);
        });

        setTimeout(() => {
            $(shuffledCells2).css('background-color', 'var(--b)');
            cellsAnim2.hide();
        }, animationDuration2 + 200);
    }

    // llamar a la animacion cuando las imagenes aparecen un 50%
    var $elements = $('section.desarrollo div.proj_foto').not('.no-anim');

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var $target = $(entry.target);

                if (!$target.hasClass('animated')) {
                    $target.addClass('visible animated'); 

                    var $cellsAnimOverlay = $('<div class="cellsAnim2"></div>');
                    createCells($cellsAnimOverlay);
                    $target.append($cellsAnimOverlay);

                    animateCells2($cellsAnimOverlay);

                    setTimeout(() => {
                        $cellsAnimOverlay.remove();
                    }, 700); 
                    
                    txt0onView();

                    var mediaSrc = $target.find('img, video').attr('src');
                    var minSrc = $('.miniaturas img[src="' + mediaSrc + '"], .miniaturas video[src="' + mediaSrc + '"]');
                    minSrc.parent().css('opacity', 1);
                }
            }
        });
    }, {
        threshold: 0.5 
    });

    $elements.each(function() {
        observer.observe(this);
    });

    function txt0onView() {
        var foto0 = $('.foto0.proj_foto');
        if (foto0.hasClass('visible')) {
            setTimeout(() => {
                $('.txt0 div').css('opacity', '1');
            }, 1300); 
        }
    }


    // ANIMACION PERSIANAS PARA EL TEXTO QUE APARECE
    // crear animacion
    const createTextRows = (spanElement) => {
        const fontSize = parseFloat(spanElement.css('font-size'));
        const spanHeight = spanElement.height();
        const rowCount = Math.ceil(spanHeight / fontSize);
        
        const $rowsContainer = $('<div class="rowsContainer"></div>');
        for (let i = 0; i < rowCount; i++) {
            const row = $('<div class="textRow"></div>');
            row.css({
                top: (i * fontSize) + 'pt',
                height: fontSize + 'pt'
            });
            $rowsContainer.append(row);
        }
        
        spanElement.append($rowsContainer);
    };

    const animateTextRows = (spanElement) => {
        const rows = spanElement.find('.textRow');
        const waitTime = spanElement.hasClass('wait') ? 900 : 400;
        const animationDuration = 700;

        $(rows).each(function(index) {
            setTimeout(() => {
                $(this).css('transition', `height ${animationDuration}ms`);
                $(this).css('height', '0pt');
            }, waitTime);
        });

        setTimeout(() => {
            $(rows).css('height', '');
        }, animationDuration + waitTime);
    };

    // llamar a la animacion de texto cuando este entero visible
    var $textElements = $('section.desarrollo div.proj_txts span');
    var textObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var $target = $(entry.target);

                if (!$target.hasClass('animated')) {
                    $target.addClass('visible animated'); 

                    createTextRows($target);

                    animateTextRows($target);

                    setTimeout(() => {
                        $target.find('.rowsContainer').remove();
                    }, 1300); 
                }
            }
        });
    }, {
        threshold: 0.9 // casi entero (con 1 exacto, medio píxel lo dejaba sin animar)
    });

    $textElements.each(function() {
        textObserver.observe(this);
    });

    

    // TEXTOS QUE NO CABEN EN LA COLUMNA FIJA
    // la columna derecha sigue fija (títulos arriba, miniaturas encajadas);
    // si el bloque de textos es más alto que su hueco, avanza con el scroll de
    // la página, píxel a píxel, hasta que se ve el último párrafo
    // TIRA DE MINIATURAS: su borde derecho llega hasta el hueco que dejan
    // las líneas sangradas de los títulos (FOOD, CARROT...), con 1rem de aire.
    // Se mide sobre los títulos reales, así encaja sea cual sea el ancho de columnas.
    function placeMiniaturas($proj) {
        var $minis = $proj.find('.miniaturas');
        if (window.matchMedia('(max-width: 768px)').matches) { $minis.css('right', ''); return; }
        var indent = $proj.find('.col-right .text1 .right')[0];
        if (!indent) return;
        var r = indent.getBoundingClientRect();
        if (!r.width) return; // proyecto aún oculto: no se puede medir
        var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        $minis.css('right', (document.documentElement.clientWidth - r.left + rem) + 'px');
    }

    function scrollColTexts() {
        $('.fullProj:not(.hidden)').each(function() { placeMiniaturas($(this)); });
        if (window.matchMedia('(max-width: 768px)').matches) return;
        $('.fullProj:not(.hidden) .fr1').each(function() {
            var $texts = $(this).find('.col-right .texts');
            var t = $texts[0];
            if (!t) return;
            var max = t.scrollHeight - t.clientHeight;
            $texts.toggleClass('overflowing', max > 1);
            if (max <= 1) { t.scrollTop = 0; return; }
            // cuánto se ha bajado desde que la columna se quedó fija
            var stuck = -$(this).find('.col-left')[0].getBoundingClientRect().top;
            t.scrollTop = Math.max(0, Math.min(max, stuck));
        });
    }
    $(window).on('scroll resize', scrollColTexts);

    // MÓVIL: al llegar al final del proyecto se ocultan las miniaturas de abajo;
    // en cuanto vuelves a subir, reaparecen
    function miniaturasAtEnd() {
        var $minis = $('.fullProj:not(.hidden) .miniaturas');
        if (!$minis.length) return;
        var atEnd = window.matchMedia('(max-width: 768px)').matches &&
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 10;
        $minis.toggleClass('hide-end', atEnd);
    }
    $(window).on('scroll resize', miniaturasAtEnd);
    if (document.fonts) document.fonts.ready.then(scrollColTexts); // la fuente cambia la posición de los títulos

        // REPRODUCIR VIDEO SI ESTA VISIBLE
    var videos = $('.video video');

    function checkVideoInView() {
        videos.each(function() {
            var video = $(this)[0];
            var rect = video.getBoundingClientRect();
            var inView = (
                rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
                rect.bottom > 0 &&
                rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
                rect.right > 0
            );
            if (inView) {
                if (!video.getAttribute('src') && !video.currentSrc) return; // aún sin cargar
                var pr = video.play();
                if (pr && pr.catch) pr.catch(function() {});
            } else {
                video.pause();
                video.muted = true; // fuera de pantalla deja de sonar
            }
        });
    }

    $(window).on('scroll resize', checkVideoInView);
    checkVideoInView();



    // NEXT PROJECT
    $('.title2txt').click(function(){
        var currentProject = $('.fullProj:not(.hidden)');
        var nextProject = currentProject.next('.fullProj');
        if (nextProject.length === 0) {
            nextProject = $('.fullProj').first();
        }
        switchProject(nextProject.attr('id'));
    });

    function rearmObservers() {
        $textElements.removeClass('visible animated');
        $textElements.each(function() {
            textObserver.observe(this);
        });
        $elements.removeClass('visible animated');
        $elements.each(function() {
            observer.observe(this);
        });
    }

    // pasar de un proyecto abierto a otro (next project o atrás/adelante)
    function switchProject(nextProjectId, push) {
        var currentProject = $('.fullProj:not(.hidden)');
        var nextProject = $('#' + nextProjectId);
        if (!nextProject.length || nextProject.is(currentProject)) return;

        if (push !== false) pushProjectUrl(nextProjectId);
        setDocTitle(nextProjectId);

        $('#transicion .cellT').css('display', 'block');
        transCurtain();
        textObserver.disconnect();
        observer.disconnect();

        setTimeout(() => {        
            if (fsOn) fsResetProject(currentProject);
            currentProject.addClass('hidden').removeClass('direct');
            
            hideMiniaturas();

            window.scrollTo({ top: 0, behavior: 'instant' });
            $('.title2txt').css('transform', '');
            $('.title1').css('transform', 'scaleY(1)');
            $('.title1').css('bottom', '');
            nextShown = false;

            var spans = $('#dosges span, #menu span');
            spans.each(function() {
                $(this).css('transform', 'translateY(100%)');
                $(this).css('transition', 'transform 0.2s ease-in-out');
            });

            currentProjectId = nextProjectId;

            if (projDirect) {
                loadProjectMedia(nextProject);
                nextProject.removeClass('hidden');
                rearmObservers();
                prepareDirect(nextProject);
                if (fsOn) { fsApplyInstant(nextProject); markInView(nextProject); }
            } else {
                $('#cover2').css({
                    'background-size': '100%',
                    'opacity': '1',
                    'background-image': 'url(' + projMedia(nextProjectId, nextProjectId + '2_cover.webp') + ')'
                });    
                $('.desarrollo').hide();
                startObserver();
                loadProjectMedia(nextProject);
                nextProject.removeClass('hidden');
            }

        }, 1400);

        setTimeout(() => {        
            $('#cellsAnim .cell').css('display', 'block');
            animateCells(!projDirect);
            if (projDirect) {
                // la cortina esconde .desarrollo al terminar; en gallery lo queremos visible
                nextProject.find('.desarrollo').show();
                showMiniaturas();
            }
        }, 2000);

        setTimeout(() => {
            var spans = $('#dosges span, #menu span');
            spans.each(function() {
                $(this).css('transform', 'translateY(0%)');
                $(this).css('transition', 'transform 1.2s ease-in-out');
            });
            if (!projDirect) rearmObservers();
        }, 3000);
    }
    

    
    
    


    //PLAYGROUND
    $('#playgr').click(function() {
        var wait = pageExit(false);

        setTimeout(() => {
            window.location.href = 'playground.html';
        }, wait); 

    });
        

    var originalContent = $('#pg').html(); 
    for (var i = 0; i < 15; i++) {
        $('#pg').append(originalContent);
    }

    $('#pg > div.rr, #pg > div.rc').each(function() {
        $(this).on('click', function() {
            var currentHeight = $(this).outerHeight();
            var newHeight = currentHeight * 1.8;

            if ($(this).css('transform') === 'none') {
                $(this).css({
                    'transform': 'scale(1.8)', 
                    'transform-origin': 'top right', 
                    'margin-bottom': (newHeight - currentHeight) + 'px' 
                });
            } else {
                $(this).css({
                    'transform': '', 
                    'margin-bottom': '0' 
                });
            }
        });
    });
    $('#pg > div.ll, #pg > div.lc').each(function() {
        $(this).on('click', function() {
            var currentHeight = $(this).outerHeight();
            var newHeight = currentHeight * 1.8;

            if ($(this).css('transform') === 'none') {
                $(this).css({
                    'transform': 'scale(1.8)', 
                    'transform-origin': 'top left', 
                    'margin-bottom': (newHeight - currentHeight) + 'px' 
                });
            } else {
                $(this).css({
                    'transform': '', 
                    'margin-bottom': '0' 
                });
            }
        });
    });


    // AV
    $('#av').click(function() {
        var wait = pageExit(true);
        
        setTimeout(() => {
            window.location.href = 'audiovisual.html';
        }, wait); 

        $('#av').css({
            "pointer-events": "none"
        });
        $('#projs, #playgr').css({
            "text-decoration-color": ""
        });
    });

    // ABOUT
    $('#abt').click(function() {
        var wait = pageExit(false);

        setTimeout(() => {
            window.location.href = 'about.html';
        }, wait); 
        

    });



    // MENÚ SUPERIOR: con el ratón encima de una palabra del menú (con un poco de
    // margen alrededor), todo lo demás se atenúa para que se lean bien; al salir, vuelve
    var $menuDim = $('<div id="menu-dim"></div>').appendTo('body');
    var MENU_HOVER_PAD = 8; // px de margen alrededor de cada palabra
    var canHoverMenu = window.matchMedia('(hover: hover) and (min-width: 769px)');
    function setMenuFocus(on) {
        if (on !== $('body').hasClass('menu-focus')) $('body').toggleClass('menu-focus', on);
    }
    function overMenuWord(x, y) {
        var hit = false;
        $('#dosges a span, #menu > a span, #skill-menu .skill-btn span, #menu-about a span').each(function() {
            var r = this.getBoundingClientRect();
            if (!r.width) return;
            if (x >= r.left - MENU_HOVER_PAD && x <= r.right + MENU_HOVER_PAD &&
                y >= r.top - MENU_HOVER_PAD && y <= r.bottom + MENU_HOVER_PAD) { hit = true; return false; }
        });
        return hit;
    }
    $(document).on('mousemove', function(e) {
        if (!canHoverMenu.matches) { setMenuFocus(false); return; }
        // con el visor de imágenes o el reproductor abiertos, el menú no cuenta
        if ($('body').hasClass('overlay-open') || $('body').hasClass('fs-on') || $('html').hasClass('av-modal-on')) { setMenuFocus(false); return; }
        setMenuFocus(overMenuWord(e.clientX, e.clientY));
    });
    $(document.documentElement).on('mouseleave', function() { setMenuFocus(false); });

    // hora local en directo
    function updateTime() {
        const options = { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
        const currentTime = new Intl.DateTimeFormat([], options).format(new Date());
        $('#localtime').text(`${currentTime} MAD`);
    }

    setInterval(updateTime, 1000);
    updateTime();


    // LAST EDITED: Cloudflare cambia %%LAST_EDITED%% por la fecha de cada deploy.
    // Si se ve la web sin pasar por Cloudflare (en local), pone la fecha de hoy.
    (function() {
        var M = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
        var d = new Date();
        var today = M[d.getMonth()] + '.' + ('0' + d.getDate()).slice(-2) + '.' + d.getFullYear();
        $('span').each(function() {
            if (this.textContent.indexOf('%%LAST_EDITED%%') > -1)
                this.textContent = this.textContent.replace('%%LAST_EDITED%%', today);
        });
    })();
    
   



    // responsive
    // capa negra al 15% sobre la web con el menú abierto: bloquea los clics
    // de fuera y, al tocarla, cierra el menú
    var $menuOverlay = $('<div id="menu-overlay"></div>').appendTo('body');
    $menuOverlay.on('click', function(event) {
        event.preventDefault();
        $('#menu-ph-btn-close').trigger('click');
    });

    // elementos del desplegable, en orden, para la cascada
    function menuItems() {
        // en el orden en que se ven (en móvil el CSS los reordena)
        var els = $('#menu').find('#projs, .skill-btn, #av, #playgr, #abt, #menu-about > a').filter(':visible').get();
        els.sort(function(a, b) { return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
        return $(els);
    }
    // TIEMPOS: abrir y cerrar duran MENU_TOTAL en total, haya los elementos que haya
    // abrir:  el desplegable baja durante todo el tiempo; los textos empiezan
    //         a MENU_DELAY y el último termina justo al final
    // cerrar: primera mitad, los textos se van (de abajo arriba);
    //         segunda mitad, se recoge el desplegable
    var MENU_TOTAL = 0.8;   // s
    var MENU_DELAY = 0.2;   // s antes del primer texto al abrir
    var MENU_FADE = 0.3;    // s que tarda cada texto en aparecer
    var MENU_FADE_OUT = 0.2;
    var menuClosing = null;
    function menuStep(n, span, fade) {
        return n > 1 ? Math.max(0, span - fade) / (n - 1) : 0;
    }

    $('#menu-ph-btn').click(function() {
        if (menuClosing) return;
        $(this).hide();
        var $m = $('#menu');
        // altura = contenido + relleno (1.5rem arriba y abajo); se mide antes de animar
        var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        var contentH = $m[0].scrollHeight;
        $m.addClass('open').css('padding', '1.5rem 1rem');
        $menuOverlay.addClass('show');
        $m.css('height', (contentH + 3 * rem) + 'px');
            if (isHome && !currentSkill) {
                $('#projs').css('text-decoration-color', 'var(--t)');
            }else if ($('#pg').length) {
                $('#playgr').css('text-decoration-color', 'var(--t)');
            }else if ($('#audiov').length) {
                $('#av').css('text-decoration-color', 'var(--t)');
            }else if ($('#about').length) {
                $('#abt').css('text-decoration-color', 'var(--t)');
            }
        $('#projs, #playgr, #av, #abt').css('color', 'var(--t)');
        $('#projs, #playgr, #av, #abt').css('pointer-events', 'all');
        $('main #menu-ph #menu-ph-btn-close').css('display', 'block');

        // aparecen en cascada y el último acaba a los MENU_TOTAL
        $m.css('transition', 'height ' + MENU_TOTAL + 's ease, padding ' + MENU_TOTAL + 's ease');
        var $items = menuItems();
        var step = menuStep($items.length, MENU_TOTAL - MENU_DELAY, MENU_FADE);
        $items.each(function(i) {
            this.style.transitionDuration = MENU_FADE + 's';
            this.style.transitionDelay = (MENU_DELAY + i * step) + 's';
        });
        $m[0].offsetWidth;
        $m.addClass('items-on');
    });

    $('#menu-ph-btn-close').click(function() {
        if (menuClosing || !$('#menu').hasClass('open')) return;
        var $m = $('#menu');
        var $items = menuItems();
        var n = $items.length;

        // primera mitad: los textos se van en cascada, de abajo arriba
        var half = MENU_TOTAL / 2;
        var step = menuStep(n, half, MENU_FADE_OUT);
        $items.each(function(i) {
            this.style.transitionDuration = MENU_FADE_OUT + 's';
            this.style.transitionDelay = ((n - 1 - i) * step) + 's';
        });
        $m.removeClass('items-on');
        $('#projs, #playgr, #av, #abt').css('pointer-events', '');

        // segunda mitad: se recoge el desplegable y se va la capa
        menuClosing = setTimeout(function() {
            $('#menu-ph-btn-close').hide();
            $m.css('transition', 'height ' + half + 's ease, padding ' + half + 's ease');
            $menuOverlay.css('transition-duration', half + 's').removeClass('show');
            $m.css('height', '');
            $m.css('padding', '');
            $('#projs, #playgr, #av, #abt').css('color', '');
            $('#projs, #playgr, #av, #abt').css('text-decoration-color', 'transparent');
            $('main #menu-ph #menu-ph-btn').css('display', 'block');

            menuClosing = setTimeout(function() {
                menuClosing = null;
                $m.removeClass('open').css('transition', '');
                $menuOverlay.css('transition-duration', '');
                $items.css({ 'transition-delay': '', 'transition-duration': '' });
            }, half * 1000);
        }, half * 1000);
    });


    // AUDIOVISUAL: cuadrícula de clips + info del vídeo seleccionado
    if ($('#av-grid').length && window.AV_PROJECTS) {
        var avData = window.AV_PROJECTS;
        var $avGrid = $('#av-grid');
        var $avInfo = $('#av-info');
        var avHover = null;        // índice del vídeo con el ratón encima
        var avShown = -1;          // índice cuya info se muestra
        var avInView = [];
        var isMobileAv = () => window.matchMedia('(max-width: 768px)').matches;

        function esc(t) {
            return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
        }
        function line(t) {
            return '<span class="avi-line"><span>' + esc(t) + '</span></span>';
        }
        // un bloque de filas etiqueta / valor; las filas son grids, así que si
        // la etiqueta ocupa 2 líneas, el valor deja el hueco debajo (y al revés)
        function blockHtml(block) {
            return '<div class="avi-block">' + block.map(function(row) {
                var vals = Array.isArray(row[1]) ? row[1] : [row[1]];
                return '<div class="avi-row">' +
                    '<div class="avi-label" data-label="' + esc(row[0]) + '">' + line(row[0]) + '</div>' +
                    '<div class="avi-value">' + vals.map(line).join('') + '</div>' +
                '</div>';
            }).join('') + '</div>';
        }

        // texto fijo de arriba en móvil
        if (window.AV_INTRO_MOBILE) {
            $('<div id="av-intro"></div>')
                .html(window.AV_INTRO_MOBILE.map(esc).join('<br>'))
                .insertBefore('#av-info-wrap');
        }

        // texto de arriba: al bajar se queda al 50%, al subir vuelve al 100%
        var avLastY = window.scrollY;
        $(window).on('scroll', function() {
            var y = window.scrollY;
            if (Math.abs(y - avLastY) < 4) return; // ignorar micro-movimientos
            $('#av-intro').toggleClass('dim', y > avLastY && y > 10);
            avLastY = y;
        });

        // construir la cuadrícula: cada celda = vídeo + ficha (la ficha solo se ve en móvil)
        avData.forEach(function(p, i) {
            var $cell = $('<div class="av-cell"></div>');
            var $item = $('<a class="av-item" target="_blank"></a>').attr('href', p.link || '#').attr('data-i', i);
            var $v = $('<video muted loop playsinline autoplay preload="auto"></video>').attr('src', p.clip);
            $item.append($v);

            var more = [p.work, p.credits].filter(b => b && b.length);
            var $meta = $('<div class="av-meta"></div>').html(
                '<div class="av-meta-head">' + blockHtml(p.info || []) +
                    (more.length ? '<button type="button" class="av-toggle">[+ INFO]</button>' : '') +
                '</div>' +
                (more.length ? '<div class="av-more"><div class="av-more-inner">' + more.map(blockHtml).join('') + '</div></div>' : '')
            );

            $cell.append($item, $meta);
            $avGrid.append($cell);
        });
        var $avItems = $avGrid.find('.av-item');
        var avVideos = $avItems.find('video').toArray();

        // + INFO / - INFO
        $avGrid.on('click', '.av-toggle', function() {
            var $meta = $(this).closest('.av-meta');
            var open = !$meta.hasClass('open');
            $meta.toggleClass('open', open);
            $(this).text(open ? '[- INFO]' : '[+ INFO]');
            applyMetaWidth($meta);
        });

        // la columna de etiquetas mide lo que la etiqueta más larga que se ve:
        // plegado (NAME, CLIENT) o desplegado (todas), así el texto toca el marco
        function widestLabel($labels) {
            var w = 0;
            $labels.find('.avi-line > span').each(function() {
                w = Math.max(w, this.offsetWidth);
            });
            return Math.ceil(w);
        }
        function sizeMeta($meta) {
            $meta.css('--lab', '');           // tope (5.5rem) para partir las largas
            fitAvLabels($meta);
            $meta.data('labClosed', widestLabel($meta.find('.av-meta-head .avi-label')));
            $meta.data('labOpen', widestLabel($meta.find('.avi-label')));
            $meta.addClass('no-anim');
            applyMetaWidth($meta);
            $meta[0].offsetWidth;
            $meta.removeClass('no-anim');
        }
        function applyMetaWidth($meta) {
            var w = $meta.hasClass('open') ? $meta.data('labOpen') : $meta.data('labClosed');
            if (w) $meta.css('--lab', w + 'px');
        }

        // pinta los tres bloques; las filas son grids, así que si la etiqueta
        // ocupa 2 líneas, el valor deja el hueco debajo (y al revés)
        function renderAvInfo(i) {
            if (i === avShown) return;
            avShown = i;
            // 'idle' = ningún vídeo seleccionado
            var blocks = i === 'idle'
                ? [window.AV_IDLE || []]
                : [avData[i].info, avData[i].work, avData[i].credits];
            blocks = blocks.filter(b => b && b.length);
            var html = blocks.map(blockHtml).join('');

            $avInfo.removeClass('in').html(html);
            fitAvLabels($avInfo);
            $avInfo.find('.avi-line > span').each(function(k) {
                this.style.transitionDelay = (k * 12) + 'ms';
            });
            $avInfo[0].offsetWidth;
            $avInfo.addClass('in');
        }

        // etiquetas que no caben en la columna -> se parten con guion
        function fitAvLabels($scope) {
            $scope.find('.avi-label').each(function() {
                var $label = $(this);
                var label = $label.attr('data-label');
                $label.html(line(label)); // partir de la etiqueta entera
                var maxW = $label.width();
                if (!maxW) return;        // oculta: no se puede medir
                var $probe = $label.find('.avi-line > span').first();
                if ($probe[0].offsetWidth <= maxW + 0.5) return;

                // reparto de palabras en líneas que quepan
                var words = label.split(/[\s-]+/);
                var lines = [], current = '';
                words.forEach(function(w) {
                    var test = current ? current + ' ' + w : w;
                    $probe.text(test + '-');
                    if (current && $probe[0].offsetWidth > maxW + 0.5) {
                        lines.push(current);
                        current = w;
                    } else {
                        current = test;
                    }
                });
                lines.push(current);
                $label.html(lines.map((l, k) => line(k < lines.length - 1 ? l + '-' : l)).join(''));
            });
        }

        // reproducir / congelar según hover y visibilidad
        // (con el reproductor abierto, todo congelado)
        var avModalOpen = false;
        function syncAvVideos() {
            avVideos.forEach(function(v, i) {
                var play = !avModalOpen && avInView[i] && (avHover === null || avHover === i);
                if (play) {
                    var pr = v.play();
                    if (pr && pr.catch) pr.catch(() => {});
                } else {
                    v.pause();
                }
            });
        }

        function setAvHover(i) {
            avHover = i;
            $avItems.removeClass('active dim');
            if (i !== null) {
                $avItems.eq(i).addClass('active');
                $avItems.not($avItems.eq(i)).addClass('dim');
                renderAvInfo(i);
            } else {
                renderAvInfo('idle');
            }
            syncAvVideos();
        }

        $avItems.on('mouseenter', function() {
            if (isMobileAv() || avModalOpen) return;
            setAvHover(+$(this).attr('data-i'));
        });
        $avGrid.on('mouseleave', function() {
            if (isMobileAv() || avModalOpen) return;
            setAvHover(null);
        });

        // REPRODUCTOR EN OVERLAY para enlaces de YouTube y Vimeo
        function embedUrl(link) {
            var m;
            try { var u = new URL(link); } catch (e) { return null; }
            var host = u.hostname.replace(/^www\./, '');
            if (host === 'youtu.be') {
                m = u.pathname.slice(1);
                return m ? 'https://www.youtube.com/embed/' + m + '?autoplay=1&rel=0' : null;
            }
            if (host.endsWith('youtube.com')) {
                m = u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/) || [])[1];
                return m ? 'https://www.youtube.com/embed/' + m + '?autoplay=1&rel=0' : null;
            }
            if (host.endsWith('vimeo.com')) {
                // vimeo.com/ID o vimeo.com/ID/HASH (vídeos ocultos)
                var parts = u.pathname.split('/').filter(Boolean);
                if (!/^\d+$/.test(parts[0] || '')) return null;
                var url = 'https://player.vimeo.com/video/' + parts[0] + '?autoplay=1';
                if (parts[1]) url += '&h=' + parts[1];
                return url;
            }
            return null;
        }

        var $avModal = $('<div id="av-modal"><div class="av-modal-frame"></div></div>').appendTo('body');

        // vídeo propio (sin enlace externo): sin link -> el clip; link a un .mp4 -> ese archivo
        function localVideo(p) {
            if (!p.link) return p.clip || null;
            return /\.(mp4|webm|mov)(\?|#|$)/i.test(p.link) ? p.link : null;
        }

        function openAvModal(src, isFile) {
            avModalOpen = true;
            syncAvVideos();
            var $frame = $avModal.find('.av-modal-frame');
            if (isFile) {
                // reproductor normal del navegador, con sonido y controles
                $frame.html('<video controls autoplay playsinline></video>');
                var v = $frame.find('video')[0];
                v.src = src;
                var pr = v.play();
                if (pr && pr.catch) pr.catch(() => {});
            } else {
                $frame.html(
                    '<iframe src="' + src + '" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>'
                );
            }
            $('html').addClass('av-modal-on');
            $avModal.addClass('show');
        }

        function closeAvModal() {
            if (!avModalOpen) return;
            $avModal.find('video').each(function() { this.pause(); });
            $avModal.removeClass('show');
            $('html').removeClass('av-modal-on');
            setTimeout(() => $avModal.find('.av-modal-frame').empty(), 300); // corta el vídeo
            avModalOpen = false;
            if (isMobileAv()) { syncAvVideos(); } else { setAvHover(null); }
        }

        $avItems.on('click', function(event) {
            var p = avData[+$(this).attr('data-i')];
            var file = localVideo(p);
            if (file) {
                event.preventDefault();
                event.stopPropagation();
                openAvModal(file, true);
                return;
            }
            // embed: false en av-data.js -> se abre en pestaña nueva
            var src = p.embed === false ? null : embedUrl($(this).attr('href'));
            if (!src) return; // otros enlaces (Instagram...) se abren en pestaña nueva
            event.preventDefault();
            event.stopPropagation();
            openAvModal(src);
        });

        // pinchar fuera del vídeo o pulsar Esc cierra
        $avModal.on('click', function(event) {
            if (!$(event.target).closest('.av-modal-frame').length) closeAvModal();
        });
        $(document).on('keydown', function(event) {
            if (event.key === 'Escape') closeAvModal();
        });

        // solo se reproducen los que están en pantalla
        var avObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(e) {
                avInView[+$(e.target).attr('data-i')] = e.isIntersecting;
            });
            syncAvVideos();
        });
        $avItems.each(function() { avObserver.observe(this); });

        // volver a medir las etiquetas cuando cambia el ancho real del panel
        // (al aparecer la sección, al redimensionar) y al cargar las fuentes
        function refitAv() {
            var i = avShown;
            avShown = -1;
            renderAvInfo(i === -1 ? 'idle' : i);
        }
        var avLastW = 0;
        new ResizeObserver(function() {
            var w = $avInfo[0].clientWidth;
            if (w && w !== avLastW) {
                avLastW = w;
                refitAv();
            }
        }).observe($avInfo[0]);

        // fichas de móvil: medir etiquetas cuando cambia el ancho
        var avMetaW = 0;
        function fitMetas() {
            var w = $avGrid[0].clientWidth;
            if (!isMobileAv() || w === avMetaW) return;
            avMetaW = w;
            $avGrid.find('.av-meta').each(function() { sizeMeta($(this)); });
        }
        new ResizeObserver(fitMetas).observe($avGrid[0]);

        if (document.fonts) document.fonts.ready.then(function() {
            refitAv();
            avMetaW = 0;
            fitMetas();
        });

        renderAvInfo('idle');
    }

    // ==========================================================
    // SKILLS: MOTION GRAPHICS, PHOTO, BRANDING...
    // Vista dentro del home (index.html#photo). Los archivos, tamaños
    // y nombres se definen en js/skills-data.js; aquí no hay que tocar nada.
    // ==========================================================
    var SK = $.extend({ longSide: { 1: 3, 2: 4, 3: 5, 4: 6 }, gap: 0.5, labelSpace: 3.5 },
                      window.SKILL_LAYOUT || {});
    var skGrids = {};     // skill -> { $grid, items }
    var skBusy = false;   // transición en marcha

    function mediaRatio(m) {
        if (m.tagName === 'VIDEO') return m.videoWidth && m.videoHeight ? m.videoWidth / m.videoHeight : null;
        return m.naturalWidth && m.naturalHeight ? m.naturalWidth / m.naturalHeight : null;
    }

    // reproducir solo los vídeos de la skill abierta que están en pantalla
    var skVideoObs = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entries) {
        entries.forEach(function(e) {
            var v = e.target;
            if (e.isIntersecting && $(v).closest('.sk-grid').hasClass('active')) {
                var pr = v.play();
                if (pr && pr.catch) pr.catch(() => {});
            } else {
                v.pause();
                v.muted = true; // fuera de pantalla deja de sonar
                if (v === skSoundVid) skSoundLabel();
            }
        });
    }) : null;

    // crea (una sola vez) los elementos de una skill; empiezan a cargar ya
    function buildSkill(key) {
        if (skGrids[key]) return skGrids[key];
        var $grid = $('<div class="sk-grid"></div>').attr('data-skill', key).appendTo('#skill-view');
        var prevName = null;
        var items = (SKILLS[key] || []).map(function(row) {
            var src = row[0];
            var size = +row[1] || 2;
            var name = row[2] ? String(row[2]).trim() : '';
            var showLabel = !!name && name !== prevName; // mismo nombre seguido: solo en el primero
            prevName = name || null;

            var $it = $('<div class="sk-item"></div>').attr('data-file', fileName(src));
            // 4º campo 'ON' en un vídeo: lleva botón SOUND ON al pasar por encima
            if (/^on$/i.test(String(row[3] || '').trim()) && /\.(mp4|webm|mov)(\?|#|$)/i.test(src)) $it.attr('data-sound', '1');
            if (showLabel) $('<span class="sk-label"></span>').text('[' + name + ']').appendTo($it);

            var media;
            if (/\.(mp4|webm|mov)(\?|#|$)/i.test(src)) {
                media = document.createElement('video');
                media.muted = true;
                media.loop = true;
                media.playsInline = true;
                media.setAttribute('muted', '');
                media.setAttribute('playsinline', '');
                media.preload = 'metadata';
            } else {
                media = new Image();
                media.alt = '';
            }
            var item = { el: $it[0], media: media, size: size, label: showLabel, name: name, ratio: null };
            item.ready = new Promise(function(resolve) {
                function done() {
                    item.ratio = mediaRatio(media);
                    resolve();
                    if (currentSkill === key) scheduleSkLayout(); // si llega tarde, se recoloca
                }
                if (media.tagName === 'VIDEO') {
                    media.addEventListener('loadedmetadata', done, { once: true });
                } else {
                    media.addEventListener('load', done, { once: true });
                }
                media.addEventListener('error', done, { once: true });
            });
            media.src = src;
            $it.append(media).appendTo($grid);
            if (media.tagName === 'VIDEO' && skVideoObs) skVideoObs.observe(media);
            return item;
        });
        skGrids[key] = { $grid: $grid, items: items };
        return skGrids[key];
    }

    // lista para colocar: espera a saber las proporciones (máx. 2,5 s)
    function readySkill(key) {
        var g = buildSkill(key);
        return Promise.race([
            Promise.all(g.items.map(it => it.ready)),
            new Promise(r => setTimeout(r, 2500))
        ]);
    }

    // COLOCAR: rejilla de 12 columnas, siempre de margen a margen.
    // Se busca el hueco libre más bajo (y, a igual altura, el de más a la izquierda)
    // y se rellena con los siguientes archivos de la lista: los que mejor encajan
    // en su ancho, escalados juntos para que lleguen justo de un borde al otro.
    // Así el tamaño de cada archivo (1, 2, 3, 4, 6, 12) marca la proporción entre ellos
    // y la fila siempre cierra. En móvil: tamaños 1 y 2 a media pantalla, el resto entero.
    function layoutSkill(key) {
        var g = skGrids[key];
        if (!g) return;
        var grid = g.$grid[0];
        var W = grid.clientWidth;
        if (!W || !g.items.length) return;
        var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        var gap = SK.gap * rem, labelSpace = SK.labelSpace * rem;
        var mobile = isMobile();
        var unit = (W + gap) / 12;
        function span(n) { return Math.min(W, Math.min(n, 12) * unit - gap); }

        // ancho "natural" de cada archivo según su tamaño (antes de ajustarlo al hueco)
        var nat = g.items.map(function(it) {
            var ratio = it.ratio || 1, w;
            if (mobile) {
                w = W;                                             // móvil: una sola columna, todo el ancho
            } else if (it.size === 12) {
                w = W;                                             // todo el ancho (como dos de 6)
            } else if (it.size === 6) {
                w = span(6);                                       // media pantalla de ancho
            } else {
                var L = span(SK.longSide[it.size] || it.size + 2); // lado largo
                w = ratio >= 1 ? L : L * ratio;
            }
            return { w: Math.min(w, W), ratio: ratio };
        });

        // huecos: tramos horizontales con la altura a la que ya hay algo encima.
        // Cada archivo ocupa su ancho + un gap a su derecha, por eso el total es W + gap
        var segs = [{ x: 0, w: W + gap, y: 0, top: true }];
        function merge() {
            for (var k = segs.length - 1; k > 0; k--) {
                if (Math.abs(segs[k].y - segs[k - 1].y) < 0.5) {
                    segs[k - 1].w += segs[k].w;
                    segs[k - 1].top = segs[k - 1].top && segs[k].top;
                    segs.splice(k, 1);
                }
            }
        }
        var TOO_MUCH = Math.log(1.6); // escalar más de x1,6 (o menos de x0,6) deforma demasiado el diseño
        var i = 0, bottom = 0, guard = 0;
        // cambio de nombre (de proyecto): empieza un bloque nuevo
        function startsGroup(n) { return n > 0 && g.items[n].name !== g.items[n - 1].name; }

        while (i < g.items.length && guard++ < 1000) {
            // nuevo proyecto: salto por debajo de todo lo anterior y su primera fila
            // empieza alineada arriba (todos a la altura de la imagen con nombre)
            if (startsGroup(i) && !segs.every(s => s.top)) {
                var maxY0 = Math.max.apply(null, segs.map(s => s.y));
                segs = [{ x: 0, w: W + gap, y: maxY0 + labelSpace, top: true }];
            }
            // un 12 siempre va en fila propia, de margen a margen, debajo de todo lo anterior
            if (!mobile && g.items[i].size === 12 && segs.length > 1) {
                var maxY = Math.max.apply(null, segs.map(s => s.y));
                segs = [{ x: 0, w: W + gap, y: maxY, top: false }];
            }
            var si = 0;
            segs.forEach(function(s, k) { if (s.y < segs[si].y - 0.5) si = k; });
            var seg = segs[si];

            // cuántos archivos seguidos entran mejor en este hueco
            var best = 1, bestErr = Infinity, sum = 0;
            for (var k = 1; i + k - 1 < g.items.length; k++) {
                if (k > 1 && !mobile && g.items[i + k - 1].size === 12) break; // el 12 no se mete en un hueco
                if (k > 1 && startsGroup(i + k - 1)) break;                       // ni se mezclan proyectos
                sum += nat[i + k - 1].w;
                var s = (seg.w - k * gap) / sum;
                var err = Math.abs(Math.log(Math.max(s, 0.001)));
                if (err < bestErr) { bestErr = err; best = k; }
                if (s < 1) break; // ya no caben más
            }
            var sumN = 0;
            for (k = 0; k < best; k++) sumN += nat[i + k].w;
            var scale = (seg.w - best * gap) / sumN;
            var groupEnd = i + 1;
            while (groupEnd < g.items.length && !startsGroup(groupEnd)) groupEnd++;
            var isLast = i + best >= groupEnd; // últimos archivos de este proyecto

            // hueco demasiado estrecho o ancho para lo que viene: se sube al nivel
            // del vecino más bajo y se prueba otra vez (queda un poco de aire debajo)
            if (bestErr > TOO_MUCH && segs.length > 1 && !(isLast && scale > 1)) {
                var l = segs[si - 1], r = segs[si + 1];
                seg.y = Math.min(l ? l.y : Infinity, r ? r.y : Infinity);
                seg.top = false;
                merge();
                continue;
            }
            // los últimos archivos de cada proyecto no se inflan para cerrar la fila
            if (isLast && scale > 1.5) scale = 1;

            var x = seg.x, parts = [];
            for (k = 0; k < best; k++) {
                var it = g.items[i + k], n = nat[i + k];
                var w = n.w * scale, h = w / n.ratio;
                var y = seg.top ? seg.y : seg.y + (it.label ? labelSpace : gap);
                it.el.style.left = x + 'px';
                it.el.style.top = y + 'px';
                it.el.style.width = w + 'px';
                it.el.style.height = h + 'px';
                parts.push({ x: x, w: w + gap, y: y + h, top: false });
                bottom = Math.max(bottom, y + h);
                x += w + gap;
            }
            var rest = seg.x + seg.w - x;
            if (rest > 1) parts.push({ x: x, w: rest, y: seg.y, top: seg.top });
            else parts[parts.length - 1].w += rest; // redondeos: que cierre exacto
            segs.splice.apply(segs, [si, 1].concat(parts));
            merge();
            i += best;
        }
        grid.style.height = bottom + 'px';
    }

    var skLayoutT;
    function scheduleSkLayout() {
        clearTimeout(skLayoutT);
        skLayoutT = setTimeout(function() { if (currentSkill) layoutSkill(currentSkill); }, 120);
    }
    $(window).on('resize', scheduleSkLayout);

    // SKILLS DENTRO DE UN PROYECTO: el bloque entero se va a la derecha, hasta el
    // margen, para no chocar con los títulos del proyecto. Fuera, vuelve a su sitio.
    // force = colocarlas como si hubiera un proyecto abierto (para la vuelta al home)
    function placeSkillMenu(animate, force) {
        var sm = $('#skill-menu')[0];
        if (!sm) return;
        var on = (force || $('body').hasClass('proj-open')) && !isMobile();
        var dx = 0;
        if (on) {
            var right = 0;
            $(sm).find('.skill-btn span').each(function() {
                right = Math.max(right, this.getBoundingClientRect().right - skillDx);
            });
            var menuRight = $('#menu')[0].getBoundingClientRect().right;
            dx = Math.max(0, Math.round(menuRight - right));
        }
        sm.style.transition = animate ? 'transform 1s cubic-bezier(.76, 0, .24, 1)' : 'none';
        sm.style.transform = dx ? 'translateX(' + dx + 'px)' : '';
        skillDx = dx;
        if (!animate) { sm.offsetWidth; sm.style.transition = ''; }
    }
    $(window).on('resize', function() { placeSkillMenu(false); });
    if (document.fonts) document.fonts.ready.then(function() { placeSkillMenu(false); });

    // menú: tachado en la skill abierta; PROJECTS se destacha (CSS: body.skill-open)
    function updateSkillMenu() {
        $('.skill-btn').removeClass('active');
        if (currentSkill) $('.skill-btn[data-skill-btn="' + currentSkill + '"]').addClass('active');
    }

    // TRANSICIÓN ENTRE VISTAS
    // lo que está en pantalla y también existe en la vista de destino se queda
    // (por encima de las celdas) y viaja a su nuevo sitio y tamaño; lo demás
    // desaparece con las celdas
    function inViewport(r) {
        return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
    }
    // archivo -> { el, rect } de una vista (null = home)
    function mediaIn(skill, onlyInView) {
        var map = {};
        var $els = skill
            ? (skGrids[skill] ? skGrids[skill].$grid.find('.sk-item') : $())
            : $('#gallery .g-thumb.show:not(.cut)');
        $els.each(function() {
            var f = this.getAttribute('data-file') || fileName(this.getAttribute('data-src'));
            if (!f || map[f]) return;
            var r = this.getBoundingClientRect();
            if (onlyInView && !inViewport(r)) return;
            map[f] = { el: this, rect: r };
        });
        return map;
    }
    function filesOf(skill) {
        var set = {};
        if (skill) {
            (SKILLS[skill] || []).forEach(row => { set[fileName(row[0])] = true; });
        } else {
            $('#gallery .g-thumb').each(function() { set[fileName(this.getAttribute('data-src'))] = true; });
        }
        return set;
    }
    function cloneMedia(el) {
        var m = $(el).is('.sk-item') ? el.querySelector('img, video') : el;
        var c;
        if (m.tagName === 'CANVAS') {
            c = document.createElement('canvas');
            c.width = m.width;
            c.height = m.height;
            c.getContext('2d').drawImage(m, 0, 0);
        } else if (m.tagName === 'VIDEO') {
            c = document.createElement('video');
            c.muted = true;
            c.loop = true;
            c.playsInline = true;
            c.src = m.currentSrc || m.src;
            try { c.currentTime = m.currentTime; } catch (e) {}
            var pr = c.play();
            if (pr && pr.catch) pr.catch(() => {});
        } else {
            c = new Image();
            c.alt = '';
            c.src = m.currentSrc || m.src;
        }
        c.className = 'fly-thumb';
        return c;
    }

    // skill = 'photo', 'branding'... o null para volver al home
    function goView(skill, opts) {
        opts = opts || {};
        if (skBusy || skill === currentSkill) return;
        if (skill && !isSkill(skill)) return;
        skBusy = true;
        muteSkillSound();
        if (opts.push !== false) pushViewUrl(skill);
        setDocTitle(skill);

        // tapar ya: las celdas esconden todo menos lo que va a viajar
        var from = opts.fly === false ? {} : mediaIn(currentSkill, true);
        $('#cellsAnim .cell').css('display', 'block');
        cellsAnim.show();

        var targetFiles = filesOf(skill);
        var $layer = $('<div class="fly-layer"></div>').appendTo('body');
        var clones = [];
        Object.keys(from).forEach(function(f) {
            if (!targetFiles[f]) return;
            var c = cloneMedia(from[f].el);
            placeEl($(c), from[f].rect);
            $layer.append(c);
            clones.push({ f: f, c: c });
        });

        (skill ? readySkill(skill) : Promise.resolve()).then(function() {
            $layer[0].offsetWidth; // fijar la posición de salida antes de animar

            // cambiar de vista
            if (currentSkill && skGrids[currentSkill]) skGrids[currentSkill].$grid.removeClass('active');
            currentSkill = skill;
            $('body').toggleClass('skill-open', !!skill);
            updateSkillMenu();
            window.scrollTo({ top: 0, behavior: 'instant' });
            if (skill) {
                skGrids[skill].$grid.addClass('active');
                layoutSkill(skill);
            } else {
                fitGallery();
            }

            // destino de cada miniatura que viaja
            var to = mediaIn(skill, false);
            var hidden = [];
            clones.forEach(function(o) {
                var t = to[o.f];
                o.to = t && t.el.getBoundingClientRect();
                if (o.to && inViewport(o.to)) {
                    t.el.style.visibility = 'hidden';
                    hidden.push(t.el);
                } else {
                    o.to = null;
                }
            });

            animateCells(false);
            requestAnimationFrame(function() {
                clones.forEach(function(o, i) {
                    if (o.to) {
                        o.c.style.transitionDelay = (i * 25) + 'ms';
                        placeEl($(o.c), o.to);
                    } else {
                        o.c.style.opacity = 0; // su sitio queda fuera de pantalla
                    }
                });
            });

            // al aterrizar, se cambian los clones por los reales
            setTimeout(function() {
                hidden.forEach(el => { el.style.visibility = ''; });
                $layer.remove();
            }, 1000 + clones.length * 25 + 100);
            setTimeout(function() { skBusy = false; }, 1700);
        });
    }

    function pushViewUrl(skill) {
        try {
            if (skill) history.pushState({ skill: skill }, '', skillUrl(skill));
            else history.pushState({ project: null }, '', homeUrl());
        } catch (e) {}
    }

    // cerrar la skill de golpe (al ir con atrás/adelante a un proyecto)
    function closeSkillNow() {
        if (currentSkill && skGrids[currentSkill]) skGrids[currentSkill].$grid.removeClass('active');
        currentSkill = null;
        $('body').removeClass('skill-open');
        updateSkillMenu();
    }

    // SONIDO AL PASAR POR ENCIMA (fuera del visor):
    //  - skills: los vídeos con 'ON' en skills-data.js
    //  - proyectos: los vídeos de la columna de fotos que tengan pista de audio
    // Botón rojo SOUND ON / SOUND OFF centrado sobre el vídeo, como en el visor.
    // Se oculta al salir o si el ratón no se mueve en 3 s. Solo suena un vídeo
    // a la vez, y se silencia al salir de pantalla.
    var $skSound = $('<button type="button" id="sk-sound">SOUND ON</button>').appendTo('body');
    var skSoundVid = null, skSoundT = null;

    function skSoundLabel() {
        $skSound.text(skSoundVid && !skSoundVid.muted ? 'SOUND OFF' : 'SOUND ON');
    }
    function placeSkSound() {
        if (!skSoundVid) return;
        var r = skSoundVid.getBoundingClientRect();
        $skSound.css({ left: (r.left + r.width / 2) + 'px', top: (r.top + r.height / 2) + 'px' });
    }
    function showSkSound(v) {
        skSoundVid = v;
        skSoundLabel();
        placeSkSound();
        $skSound.addClass('show');
        clearTimeout(skSoundT);
        skSoundT = setTimeout(hideSkSound, 3000);
    }
    function hideSkSound() {
        clearTimeout(skSoundT);
        $skSound.removeClass('show');
    }
    function muteSkillSound(except) {
        $('#skill-view video, .fullProj .col-left video').each(function() { if (this !== except) this.muted = true; });
        skSoundLabel();
    }

    // vídeo con sonido bajo un elemento (o null)
    function soundVideoAt(el) {
        if (!el) return null;
        if (currentSkill) return $(el).closest('#skill-view .sk-item[data-sound]').find('video')[0] || null;
        if (currentProjectId && !$('body').hasClass('overlay-open')) {
            var v = $(el).closest('.fullProj:not(.hidden) .col-left .proj_foto').find('video')[0];
            return v && videoHasAudio(v) ? v : null;
        }
        return null;
    }
    var mouseX = -1, mouseY = -1;
    // en móvil (sin ratón) el botón solo sale al tocar el vídeo, nunca al hacer scroll
    var soundHover = window.matchMedia('(hover: hover)');
    $(document).on('mousemove', function(e) {
        if (!soundHover.matches) return;
        mouseX = e.clientX; mouseY = e.clientY;
        if (e.target === $skSound[0]) { if (skSoundVid) showSkSound(skSoundVid); return; }
        var v = soundVideoAt(e.target);
        if (v) showSkSound(v); else hideSkSound();
    });
    // al hacer scroll con el ratón quieto, mira qué vídeo queda debajo
    $(window).on('scroll', function() {
        if (!soundHover.matches || mouseX < 0 || !(currentSkill || currentProjectId)) return;
        var el = document.elementFromPoint(mouseX, mouseY);
        if (el === $skSound[0]) return;
        var v = soundVideoAt(el);
        if (v) showSkSound(v); else hideSkSound();
    });
    // móvil: al tocar el vídeo
    $(document).on('touchstart', '#skill-view .sk-item[data-sound] video', function() { showSkSound(this); });
    $(window).on('scroll resize', function() { if ($skSound.hasClass('show')) placeSkSound(); });

    $skSound.on('click', function(event) {
        event.stopPropagation();
        if (!skSoundVid) return;
        var turnOn = skSoundVid.muted;
        muteSkillSound(skSoundVid);
        skSoundVid.muted = !turnOn;
        if (turnOn) {
            var pr = skSoundVid.play();
            if (pr && pr.catch) pr.catch(() => {});
        }
        skSoundLabel();
        showSkSound(skSoundVid);
    });

    // en la vista de skill los clics no abren el visor de imágenes de los proyectos
    $('#skill-view').on('click', function(event) {
        event.stopPropagation();
    });

    // BOTONES DE SKILL (en todas las páginas)
    $('.skill-btn').on('mouseenter', function() {
        var key = $(this).attr('data-skill-btn');
        if (isHome && isSkill(key)) buildSkill(key); // adelanta la carga
    }).on('click', function(event) {
        event.preventDefault();
        var key = $(this).attr('data-skill-btn');
        if ($('#menu').hasClass('open')) $('#menu-ph-btn-close').trigger('click');
        if (isHome && !currentProjectId && isSkill(key)) {
            goView(key);
            return;
        }
        // desde un proyecto u otra página: se carga el home ya en esa skill
        var wait = pageExit(false);
        setTimeout(function() { goTo(skillUrl(key)); }, wait);
    });

    // ==========================================================
    // FULLSCREEN MODE (solo dentro de un proyecto)
    // Cambia la forma de ver el contenido, no el contenido:
    //  - el botón viaja al centro y pasa a EXIT FULLSCREEN
    //  - se ocultan PROJECTS, AUDIOVISUAL, las skills y ABOUT (queda DOSGES)
    //  - la columna de textos se va entera por la derecha
    //  - las fotos pasan de 1 columna a 2, en el mismo orden del HTML
    //    (cada una cae en la columna más corta)
    //  - data-full en un .proj_foto: ocupa las dos columnas. Las fotos de antes
    //    ajustan el ancho de sus dos columnas para acabar a la misma altura,
    //    así no queda hueco encima del elemento ancho
    //  - fondo oscuro y textos claros, como en audiovisual
    //  - las miniaturas solo aparecen con el visor de imágenes abierto
    // Las fotos se recolocan con FLIP: se mide dónde estaban, se cambia el
    // layout, y cada una viaja desde su sitio antiguo hasta el nuevo.
    // ==========================================================
    var FS_DUR = 1000, FS_EASE = 'cubic-bezier(.76, 0, .24, 1)';
    var fsOn = false, fsBusy = false;
    var $fsBtn = $();

    if (isHome) {
        var $fsWrap = $('<div id="fs-wrap"><button type="button" id="fs-btn">' +
            '<span class="fs-mask"><span class="fs-label">FULLSCREEN MODE</span></span>' +
            '<i class="fs-c tl"></i><i class="fs-c tr"></i><i class="fs-c bl"></i><i class="fs-c br"></i>' +
            '</button></div>').appendTo('body');
        $fsBtn = $fsWrap.find('#fs-btn');
        $fsBtn.on('click', function(event) {
            event.preventDefault();
            event.stopPropagation();
            setFullscreen(!fsOn);
        });
    }

    function fsProj() { return currentProjectId ? $('#' + currentProjectId) : $(); }
    function fsViewW() { return document.documentElement.clientWidth; }

    // SITIO DEL BOTÓN: justo en medio entre el final del texto de AUDIOVISUAL
    // (sin los espacios del tachado) y el principio de las skills
    function placeFsBtnBase() {
        var b = $fsBtn[0], av = $('#av span')[0], sk = $('#skill-menu')[0];
        if (!b || !av || !sk) return;
        var tn = av.firstChild, avRight;
        if (tn && tn.nodeType === 3) {
            var t = tn.textContent, s0 = t.search(/\S/), e0 = t.replace(/\s+$/, '').length;
            var rg = document.createRange();
            rg.setStart(tn, Math.max(0, s0));
            rg.setEnd(tn, e0);
            avRight = rg.getBoundingClientRect().right;
        } else {
            avRight = av.getBoundingClientRect().right;
        }
        var skLeft = sk.getBoundingClientRect().left - skillDx; // posición original de las skills
        if (!skLeft || !avRight) return;
        var wrapLeft = b.parentNode.getBoundingClientRect().left;
        b.style.left = ((avRight + skLeft) / 2 - b.offsetWidth / 2 - wrapLeft) + 'px';
    }
    placeFsBtnBase();
    if (document.fonts) document.fonts.ready.then(function() { placeFsBtnBase(); if (fsOn) placeFsBtn(false); });
    $(window).on('resize', function() { placeFsBtnBase(); if (fsOn) placeFsBtn(false); });

    // APARECE 3 s DESPUÉS DEL CONTENIDO DEL PROYECTO
    // (las celdas tardan ~2 s en descubrirlo, así que sale a los ~5 s de abrirlo)
    var FS_BTN_REVEAL = 2000, FS_BTN_DELAY = 3000, fsReadyT = null;
    function scheduleFsBtn() {
        clearTimeout(fsReadyT);
        $('body').removeClass('fs-ready');
        fsReadyT = setTimeout(function() {
            placeFsBtnBase();
            $('body').addClass('fs-ready');
        }, FS_BTN_REVEAL + FS_BTN_DELAY);
    }

    function fsRatio(el) {
        var m = el.querySelector('img, video');
        if (!m) return null;
        if (m.tagName === 'VIDEO') return m.videoWidth && m.videoHeight ? m.videoWidth / m.videoHeight : null;
        return m.naturalWidth && m.naturalHeight ? m.naturalWidth / m.naturalHeight : null;
    }

    // COLOCAR LAS FOTOS EN DOS COLUMNAS
    function fsLayout($proj) {
        var col = $proj.find('.col-left')[0];
        if (!col || !$proj.hasClass('fs-layout')) return;
        var W = col.clientWidth;
        if (!W) return;
        var g = parseFloat(getComputedStyle(col).columnGap) || 0;
        var y = 0, seg = [];

        function place(el, x, top, w, r) {
            var h = w / r;
            el.style.left = x + 'px';
            el.style.top = top + 'px';
            el.style.width = w + 'px';
            el.style.height = h + 'px';
            return h;
        }
        // un tramo de fotos entre elementos data-full
        function flush(beforeFull) {
            if (!seg.length) return;
            var rs = seg.map(el => fsRatio(el) || 1.5);
            // una sola foto antes de un data-full: también a todo el ancho
            if (seg.length === 1 && beforeFull) {
                y += place(seg[0], 0, y, W, rs[0]) + g;
                seg = [];
                return;
            }
            var cw = (W - g) / 2, h = [0, 0], colOf = [];
            seg.forEach(function(el, i) {
                var c = h[0] <= h[1] ? 0 : 1;
                colOf.push(c);
                h[c] += cw / rs[i] + g;
            });
            var w = [cw, cw];
            // antes de un data-full: anchos de columna para que acaben igual de altas
            if (beforeFull && h[0] && h[1]) {
                var A = [0, 0], n = [0, 0];
                seg.forEach(function(el, i) { A[colOf[i]] += 1 / rs[i]; n[colOf[i]]++; });
                var w0 = ((n[1] - n[0]) * g + (W - g) * A[1]) / (A[0] + A[1]);
                w0 = Math.max(0.3 * (W - g), Math.min(0.7 * (W - g), w0)); // sin pasarse de 30/70
                w = [w0, W - g - w0];
            }
            var x = [0, w[0] + g], yy = [y, y];
            seg.forEach(function(el, i) {
                var c = colOf[i];
                yy[c] += place(el, x[c], yy[c], w[c], rs[i]) + g;
            });
            y = Math.max(yy[0], yy[1]);
            seg = [];
        }

        $(col).children('.proj_foto').each(function() {
            if (this.hasAttribute('data-full')) {
                flush(true);
                y += place(this, 0, y, W, fsRatio(this) || 1.5) + g;
            } else {
                seg.push(this);
            }
        });
        flush(false);
        col.style.height = Math.max(0, y - g) + 'px';
    }
    function fsClearLayout($proj) {
        $proj.find('.col-left > .proj_foto').each(function() {
            this.style.left = this.style.top = this.style.width = this.style.height = '';
        });
        $proj.find('.col-left').css('height', '');
    }
    var fsRelayT;
    function fsRelayoutSoon() {
        clearTimeout(fsRelayT);
        fsRelayT = setTimeout(function() {
            if (!fsOn || fsBusy) return;
            fsLayout(fsProj());
            placeFsBtn(false);
        }, 120);
    }
    $('.fullProj .col-left img').on('load', fsRelayoutSoon);
    $('.fullProj .col-left video').on('loadedmetadata', fsRelayoutSoon);
    $(window).on('resize', fsRelayoutSoon);

    // botón: en fullscreen se centra en la pantalla (solo en horizontal)
    function placeFsBtn(animate) {
        var b = $fsBtn[0];
        if (!b) return;
        var cur = b.style.transform;
        b.style.transition = 'none';
        b.style.transform = 'none';
        var r = b.getBoundingClientRect();
        var dx = fsOn ? Math.round(fsViewW() / 2 - (r.left + r.width / 2)) : 0;
        b.style.transform = cur;
        b.offsetWidth;
        b.style.transition = animate ? '' : 'none';
        b.style.transform = dx ? 'translateX(' + dx + 'px)' : '';
        if (!animate) { b.offsetWidth; b.style.transition = ''; }
    }
    // texto del botón: se va hacia abajo y entra el nuevo
    function setFsLabel(text, animate) {
        var $l = $fsBtn.find('.fs-label');
        if (!animate) { $l.text(text); return; }
        $l.css('transform', 'translateY(110%)');
        setTimeout(function() {
            $l.css({ transition: 'none', transform: 'translateY(-110%)' }).text(text);
            $l[0].offsetWidth;
            $l.css({ transition: '', transform: '' });
        }, 260);
    }

    function setFullscreen(on) {
        if (on === fsOn || fsBusy) return;
        var $proj = fsProj();
        if (on && (!$proj.length || isMobile())) return;
        fsBusy = true;
        setMenuFocus(false); // el botón está en la zona del menú: que no se quede atenuado

        var vh = window.innerHeight;
        var $items = $proj.find('.col-left > .proj_foto');
        var colR = $proj.find('.col-right')[0];

        // 1. dónde está todo ahora
        var anchor = null, anchorTop = 0;
        $items.each(function() {
            var r = this.getBoundingClientRect();
            if (r.bottom > 0 && r.top < vh) { anchor = this; anchorTop = r.top; return false; }
        });
        var before = $items.map(function() { return this.getBoundingClientRect(); }).get();
        var crBefore = colR ? colR.getBoundingClientRect() : null;

        // 2. cambiar de layout (y de colores)
        fsOn = on;
        $('body').toggleClass('fs-on', on);
        $proj.toggleClass('fs-layout', on);
        if (on) fsLayout($proj); else fsClearLayout($proj);
        // que la foto que se estaba mirando siga en el mismo sitio de la pantalla
        if (anchor) {
            var d = anchor.getBoundingClientRect().top - anchorTop;
            if (Math.abs(d) > 0.5) window.scrollTo({ top: window.scrollY + d, behavior: 'instant' });
        }

        // 3. dónde queda todo
        var after = $items.map(function() { return this.getBoundingClientRect(); }).get();
        var crAfter = colR ? colR.getBoundingClientRect() : null;

        // 4. cada cosa vuelve visualmente a donde estaba...
        var moved = [];
        $items.each(function(i) {
            var a = before[i], b = after[i];
            if (!a.width || !b.width) return;
            var aOff = a.bottom < 0 || a.top > vh, bOff = b.bottom < 0 || b.top > vh;
            if (aOff && bOff) return; // fuera de pantalla antes y después: no hace falta
            var dy = Math.max(-vh, Math.min(vh, a.top - b.top));
            this.style.transition = 'none';
            this.style.transformOrigin = '0 0';
            this.style.transform = 'translate(' + (a.left - b.left) + 'px, ' + dy + 'px) scale(' + (a.width / b.width) + ')';
            moved.push(this);
        });
        if (colR) {
            colR.style.transition = 'none';
            colR.style.transform = 'translateX(' + (crBefore.left - crAfter.left) + 'px)';
        }
        document.body.offsetWidth;

        // 5. ...y viaja a su sitio nuevo
        requestAnimationFrame(function() {
            var tr = 'transform ' + FS_DUR + 'ms ' + FS_EASE;
            moved.forEach(function(el) { el.style.transition = tr; el.style.transform = ''; });
            if (colR) { colR.style.transition = tr; colR.style.transform = ''; }
        });
        placeFsBtn(true);
        setFsLabel(on ? 'EXIT FULLSCREEN' : 'FULLSCREEN MODE', true);

        setTimeout(function() {
            moved.forEach(function(el) { el.style.transition = ''; el.style.transformOrigin = ''; });
            if (colR) colR.style.transition = '';
            fsBusy = false;
            scrollColTexts();   // recoloca la tira de miniaturas ya con la columna en su sitio
            updateNextTitle();
            checkVideoInView();
        }, FS_DUR + 60);
    }

    // al cambiar de proyecto con el fullscreen puesto (bajo la cortina, sin animación)
    function fsResetProject($proj) {
        $proj.removeClass('fs-layout');
        fsClearLayout($proj);
        $proj.find('.col-right').css({ transform: '', transition: '' });
    }
    function fsApplyInstant($proj) {
        $proj.addClass('fs-layout');
        fsLayout($proj);
    }
    // al pasar a móvil, fuera fullscreen
    var fsMq = window.matchMedia('(max-width: 768px)');
    function fsMqChange() {
        if (!fsMq.matches || !fsOn) return;
        fsResetProject(fsProj());
        fsOn = false;
        $('body').removeClass('fs-on');
        setFsLabel('FULLSCREEN MODE', false);
        placeFsBtn(false);
    }
    if (fsMq.addEventListener) fsMq.addEventListener('change', fsMqChange);

    // ROUTER: abrir el proyecto / la skill de la URL y gestionar atrás/adelante
    if (isHome) {
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

        var initialSkill = skillFromUrl();
        var initialProject = initialSkill ? null : projectFromUrl();
        if (initialSkill) {
            try { history.replaceState({ skill: initialSkill }, '', skillUrl(initialSkill)); } catch (e) {}
            goView(initialSkill, { push: false, fly: false });
        } else if (initialProject) {
            try { history.replaceState({ project: initialProject }, '', projectUrl(initialProject)); } catch (e) {}
            openProject(initialProject, { push: false, fromGallery: false });
        } else {
            try { history.replaceState({ project: null }, '', location.href); } catch (e) {}
        }
        $('body').removeClass('boot-hash');

        // venimos de un proyecto: las skills arrancan a la derecha y vuelven a su sitio
        var backHome = false;
        try { backHome = sessionStorage.getItem('dosgesBackHome') === '1'; sessionStorage.removeItem('dosgesBackHome'); } catch (e) {}
        if (backHome && !initialSkill && !initialProject) {
            placeSkillMenu(false, true);
            setTimeout(function() { placeSkillMenu(true); }, 450);
        }

        window.addEventListener('popstate', function(e) {
            var st = e.state || {};
            var skill = isSkill(st.skill) ? st.skill : skillFromUrl();
            var id = skill ? null : (st.project || projectFromUrl());
            if (skill) {
                // de un proyecto a una skill: se carga de nuevo ya en la skill
                if (currentProjectId) { window.location.reload(); return; }
                if (skill !== currentSkill) goView(skill, { push: false });
            } else if (id) {
                if (currentSkill) closeSkillNow();
                if (!currentProjectId) {
                    openProject(id, { push: false, fromGallery: false });
                } else if (id !== currentProjectId) {
                    switchProject(id, false);
                }
            } else if (currentSkill) {
                goView(null, { push: false });
            } else if (currentProjectId) {
                // vuelta al home
                var wait = pageExit(false);
                try { sessionStorage.setItem('dosgesBackHome', '1'); } catch (e) {}
                setTimeout(() => window.location.reload(), wait);
            }
        });
    }

});