// Rendu partagé d'une fiche détail (markdown + galerie masonry + lightbox)
// Utilisé par detail.js (page complète) et projets/panel.js (panneau latéral desktop)

// Affiche le markdown d'une fiche dans `container`.
// options.imgPrefixFrom/imgPrefixTo : réécrit les chemins d'image/vidéo codés en dur dans les .md
// (toujours "../../../src/img/...", pensés pour details/detail.html) quand le document hôte est ailleurs.
function renderDetailMarkdown(mdUrl, container, options = {}) {
    return fetch(mdUrl)
        .then(response => {
            if (!response.ok) throw new Error(`Fichier non trouvé : ${mdUrl}`);
            return response.text();
        })
        .then(markdown => afficherMarkdown(markdown, container, options))
        .catch(error => {
            container.innerHTML = `<h2>Erreur</h2><p>${error.message}</p>`;
        });
}

function afficherMarkdown(markdown, container, { bgEl, setTitle = true, imgPrefixFrom, imgPrefixTo } = {}) {
    if (imgPrefixFrom && imgPrefixTo) {
        markdown = markdown.split(imgPrefixFrom).join(imgPrefixTo);
    }

    const lines = markdown.split(/\r?\n/);
    const entete = { titre: '', date: '', position: 'center center' };
    let contentStart = 0;

    for (let i = 0; i < lines.length; i++) {
        const match = lines[i].trim().match(/^(titre|date|position)\s*:\s*(.*)$/);
        if (match) {
            entete[match[1]] = match[2].replace(/^"|"$/g, '');
        } else if (lines[i].trim() === '' && entete.titre) {
            contentStart = i + 1;
            break;
        }
    }

    if (bgEl) bgEl.style.backgroundPosition = entete.position;
    if (setTitle && entete.titre) document.title = `${decodeTitre(entete.titre)} — Alice Massart`;

    let headerHtml = '';
    if (entete.titre) headerHtml += `<h1>${entete.titre}</h1>`;
    if (entete.date) headerHtml += `<p class="detail-date">${entete.date}</p>`;

    container.innerHTML = headerHtml + marked.parse(lines.slice(contentStart).join('\n'));

    // Chargement différé : les images hors écran n'attendent pas de se charger
    container.querySelectorAll('img').forEach(img => img.loading = 'lazy');

    // Coloration syntaxique (si highlight.js est chargé par la page)
    if (window.hljs) container.querySelectorAll('pre code').forEach(el => hljs.highlightElement(el));

    // Transforme la section "## Galerie" en galerie masonry
    container.querySelectorAll('h2').forEach(h2 => {
        if (h2.textContent.trim().toLowerCase() !== 'galerie') return;
        const galerie = document.createElement('div');
        galerie.className = 'detail-galerie';
        let next = h2.nextElementSibling;
        while (next && next.tagName !== 'H2') {
            const sibling = next.nextElementSibling;
            if (next.tagName === 'VIDEO') {
                galerie.appendChild(next);
            } else {
                next.querySelectorAll('img, video').forEach(el => galerie.appendChild(el));
                next.remove();
            }
            next = sibling;
        }
        h2.replaceWith(galerie);
        initGalerie(galerie);
    });

    container.querySelectorAll('.detail-galerie img, .detail-galerie video').forEach(el => {
        el.addEventListener('click', () => openLightbox(el));
    });
}

function decodeTitre(html) {
    const el = document.createElement('div');
    el.innerHTML = html;
    return el.textContent;
}

/*************************************** GALERIE MASONRY ***************************************/
const nbColonnes = () => window.innerWidth <= 600 ? 2 : 3;

// Ratio hauteur / largeur du média (1 tant qu'il n'est pas chargé)
function ratioMedia(el) {
    const w = el.tagName === 'VIDEO' ? el.videoWidth : el.naturalWidth;
    const h = el.tagName === 'VIDEO' ? el.videoHeight : el.naturalHeight;
    return w && h ? h / w : 1;
}

function mediaPret(el) {
    return new Promise(resolve => {
        if (el.tagName === 'VIDEO') {
            if (el.readyState >= 1) return resolve();
            el.addEventListener('loadedmetadata', resolve, { once: true });
        } else {
            if (el.complete && el.naturalWidth) return resolve();
            el.addEventListener('load', resolve, { once: true });
        }
        el.addEventListener('error', resolve, { once: true });
        setTimeout(resolve, 5000);
    });
}

// Place chaque média, dans l'ordre, dans la colonne la plus courte
function layoutGalerie(galerie) {
    const n = nbColonnes();
    const hauteurs = new Array(n).fill(0);
    const colonnes = hauteurs.map(() => {
        const col = document.createElement('div');
        col.className = 'galerie-colonne';
        return col;
    });
    galerie.medias.forEach(el => {
        const plusCourte = hauteurs.indexOf(Math.min(...hauteurs));
        colonnes[plusCourte].appendChild(el);
        hauteurs[plusCourte] += ratioMedia(el);
    });
    galerie.replaceChildren(...colonnes);
    galerie.nbColonnes = n;
    // Sortir une vidéo du DOM la met en pause : on relance celles en autoplay
    galerie.querySelectorAll('video[autoplay]').forEach(v => v.play().catch(() => {}));
}

function initGalerie(galerie) {
    galerie.medias = Array.from(galerie.children);
    layoutGalerie(galerie);
    Promise.all(galerie.medias.map(mediaPret)).then(() => layoutGalerie(galerie));
    window.addEventListener('resize', () => {
        if (galerie.nbColonnes !== nbColonnes()) layoutGalerie(galerie);
    });
}

/*************************************** LIGHTBOX ***************************************/
function openLightbox(el) {
    const lightbox = document.getElementById('lightbox');
    const lightboxInner = document.getElementById('lightbox-inner');
    if (!lightbox || !lightboxInner) return;

    const clone = document.createElement(el.tagName === 'VIDEO' ? 'video' : 'img');
    if (el.tagName === 'VIDEO') {
        clone.src = el.currentSrc || el.src || el.querySelector('source')?.src;
        clone.controls = true;
        clone.autoplay = true;
    } else {
        clone.src = el.src;
        clone.alt = el.alt;
    }
    clone.id = 'lightbox-media';
    lightboxInner.replaceChildren(clone);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxInner = document.getElementById('lightbox-inner');
    if (!lightbox || !lightboxInner) return;
    lightbox.classList.remove('open');
    lightboxInner.replaceChildren();
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');
    if (!lightbox) return;

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) closeLightbox();
    });
    lightboxClose?.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeLightbox();
    });
});
