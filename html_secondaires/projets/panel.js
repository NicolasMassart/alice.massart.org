// Fiche projet pour projets.html : clique sur une carte → fiche affichée dans #detailPanel au lieu de
// naviguer vers detail.html. Desktop (≥769px) : panneau latéral, grille → liste verticale défilante.
// Mobile (<769px) : même panneau, mais affiché en modale plein écran (voir le CSS @media max-width:768px).
// Les .md référencent toujours des images en "../../../src/img/..." (pensées pour details/detail.html,
// 3 niveaux sous la racine) ; projets.html est 2 niveaux sous la racine, d'où la réécriture ci-dessous.

const IMG_PREFIX_FROM = '../../../src/img/';
const IMG_PREFIX_TO = '../../src/img/';

const main = document.querySelector('.page_liste main');
const cartesContainer = document.querySelector('.cartes[data-csv]');
const panel = document.getElementById('detailPanel');
const panelContent = panel?.querySelector('.detail-panel-content');
const panelClose = panel?.querySelector('.panel-close');

if (main && cartesContainer && panel) {
    cartesContainer.addEventListener('click', e => {
        const link = e.target.closest('a.image-container');
        if (!link) return;
        e.preventDefault();
        openPanel(link.href);
    });

    panelClose.addEventListener('click', () => closePanel());

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && panel.classList.contains('open')) closePanel();
    });

    // Clic en dehors de la fiche : sur desktop, en dehors du panneau ET de la grille ; en modale
    // mobile, le panneau occupe tout l'écran (fond sombre), donc un clic directement sur son fond
    // (pas sur la carte ni le bouton de fermeture) doit aussi fermer, comme la lightbox/.ref-modal.
    document.addEventListener('click', e => {
        if (!panel.classList.contains('open')) return;
        if (e.target === panel) { closePanel(); return; }
        if (panel.contains(e.target) || cartesContainer.contains(e.target)) return;
        closePanel();
    });

    window.addEventListener('popstate', () => {
        const slug = new URLSearchParams(location.search).get('slug');
        if (slug) openPanel(location.href, false);
        else closePanel(false);
    });

    window.addEventListener('resize', updatePanelMaxHeight);
    window.addEventListener('load', updatePanelMaxHeight);
    updatePanelMaxHeight();

    // Fiche ouverte au chargement via lien direct (?slug=...)
    const initialSlug = new URLSearchParams(location.search).get('slug');
    if (initialSlug) openPanel(location.href, false);
}

// Hauteur exacte de l'espace restant sous la barre de filtre, pour que le panneau/la liste ne
// dépasse jamais le bas de l'écran (--panel-max-height, lu par main.css). Un calc() CSS fixe ne
// peut pas connaître la hauteur réelle de la barre de filtre (elle peut passer sur 2 lignes selon
// la largeur), donc on la mesure directement.
// Important : on additionne des tailles intrinsèques (offsetHeight, marges/paddings calculés),
// jamais getBoundingClientRect() — cette dernière est relative au viewport, donc fausse dès que
// la page est déjà scrollée (ce qui faisait grandir --panel-max-height au lieu de le limiter).
function updatePanelMaxHeight() {
    const pageListe = document.querySelector('.page_liste');
    const filterButtons = document.querySelector('.filter-buttons');
    if (!pageListe || !filterButtons) return;

    const navHauteur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-hauteur')) || 0;
    const pageListeStyle = getComputedStyle(pageListe);
    const filterButtonsStyle = getComputedStyle(filterButtons);

    const topOffset = navHauteur
        + parseFloat(pageListeStyle.marginTop)
        + parseFloat(pageListeStyle.paddingTop)
        + filterButtons.offsetHeight
        + parseFloat(filterButtonsStyle.marginBottom);

    const maxHeight = Math.max(200, window.innerHeight - topOffset - parseFloat(pageListeStyle.paddingBottom));
    document.documentElement.style.setProperty('--panel-max-height', `${Math.round(maxHeight)}px`);
}

function openPanel(href, pushHistory = true) {
    const url = new URL(href, location.href);
    const slug = url.searchParams.get('slug');
    const media = url.searchParams.get('media');
    const typeMedia = url.searchParams.get('typeMedia');
    if (!slug) return;

    main.classList.add('panel-open');
    panel.classList.add('open');
    panelContent.innerHTML = '<span class="loader"></span>';
    document.body.style.overflow = 'hidden';
    updatePanelMaxHeight();

    if (pushHistory) {
        const params = new URLSearchParams({ slug });
        if (media) { params.set('media', media); params.set('typeMedia', typeMedia || ''); }
        history.pushState({ slug }, '', `?${params.toString()}`);
    }

    renderDetailMarkdown(`details/${slug}.md`, panelContent, {
        setTitle: false,
        imgPrefixFrom: IMG_PREFIX_FROM,
        imgPrefixTo: IMG_PREFIX_TO,
    });
}

function closePanel(pushHistory = true) {
    panel.classList.remove('open');
    main.classList.remove('panel-open');
    document.body.style.overflow = '';
    if (pushHistory) history.pushState({}, '', location.pathname);
}
