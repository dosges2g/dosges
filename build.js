/* ==========================================================
   build.js — lo ejecuta Cloudflare en cada deploy
   (Settings > Build > Build command:  node build.js)

   1. Marca cada archivo con su propia versión: style.css?v=…, fotos?v=…
      La versión sale del contenido del archivo, así que solo cambia
      cuando cambias ese archivo: el navegador vuelve a descargar lo que
      has cambiado y lo demás lo sigue sacando de su caché.
   2. Pone la fecha del deploy en el "LAST EDITED" del about.

   En tu ordenador no hace falta ejecutarlo: la web funciona igual
   con los ?v=dev y el %%LAST_EDITED%% (el script pone la fecha de hoy).
   ========================================================== */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = __dirname;
const hashes = {};

// versión de un archivo = 8 primeros caracteres del hash de su contenido
function versionOf(rel) {
    const clean = rel.replace(/^\.\//, '');
    if (clean in hashes) return hashes[clean];
    const file = path.join(ROOT, clean);
    let v = null;
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
        v = crypto.createHash('md5').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
    }
    hashes[clean] = v;
    return v;
}

// fecha tipo DEC.30.2026 (hora de Madrid)
function deployDate() {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Madrid', month: 'short', day: '2-digit', year: 'numeric'
    }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    return `${get('month').toUpperCase()}.${get('day')}.${get('year')}`;
}

// rutas de fotos y vídeos propios entre comillas o paréntesis: 'media/…/foto.webp'
const MEDIA = /(['"(])((?:\.\/)?media\/[^'"()\s?#]+?\.(?:webp|jpe?g|png|gif|avif|svg|mp4|webm|mov))(?=['")])/gi;
// enlaces al CSS y a los JS en los HTML: css/style.css?v=dev
const ASSETS = /((?:css|js)\/[^'"\s?#]+\.(?:css|js))\?v=dev/g;

function processFile(rel, isHtml) {
    const file = path.join(ROOT, rel);
    if (!fs.existsSync(file)) return;
    let txt = fs.readFileSync(file, 'utf8');
    let count = 0;

    txt = txt.replace(MEDIA, (m, q, p) => {
        const v = versionOf(p);
        if (!v) return m; // el archivo no está en el repo (p. ej. un vídeo en R2): se deja igual
        count++;
        return `${q}${p}?v=${v}`;
    });

    if (isHtml) {
        txt = txt.replace(ASSETS, (m, p) => {
            count++;
            return `${p}?v=${versionOf(p) || Date.now().toString(36)}`;
        });
        txt = txt.split('%%LAST_EDITED%%').join(deployDate());
    }

    fs.writeFileSync(file, txt);
    console.log(`build.js: ${rel} (${count} rutas con versión)`);
}

// primero los datos y el script (sus versiones son las que se escriben en los HTML)
['js/projects-data.js', 'js/skills-data.js', 'js/av-data.js'].forEach(f => processFile(f, false));
fs.readdirSync(ROOT).filter(f => f.endsWith('.html')).forEach(f => processFile(f, true));