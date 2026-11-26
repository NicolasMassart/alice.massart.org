/*************************************** BARRE DE NAVIGATION ***************************************/
// Insère nav.html dans <div id="navigationMenu"> (chemin absolu : fonctionne à toutes les profondeurs)
const navPlaceholder = document.getElementById('navigationMenu');

if (navPlaceholder) {
    fetch('/nav.html')
        .then(res => res.text())
        .then(html => {
            navPlaceholder.outerHTML = html;
            // Surligne l'onglet de la section courante (y compris sur les pages détail)
            document.querySelectorAll('.menu a').forEach(link => {
                const dossier = link.pathname.replace(/[^/]*$/, '');
                const memeSection = link.pathname.split('/').length > 3 && location.pathname.startsWith(dossier);
                if (link.pathname === location.pathname || memeSection) link.classList.add('active');
            });
        });
}

function toggleMenu() {
    document.querySelector('.menu').classList.toggle('active');
}

/*************************************** FILTRES ***************************************/
// Boutons : <button data-filter="all"> ou <button data-filter="cat1 cat2">
function filterItems(filtre) {
    const categories = filtre.split(/\s+/);
    document.querySelectorAll('.image-container').forEach(item => {
        const visible = filtre === 'all' || categories.some(cat => item.classList.contains(cat));
        item.classList.toggle('hidden', !visible);
    });
    document.querySelectorAll('.filter-buttons button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filtre);
    });
}

document.querySelectorAll('.filter-buttons').forEach(groupe => {
    groupe.addEventListener('click', event => {
        const btn = event.target.closest('button[data-filter]');
        if (btn) filterItems(btn.dataset.filter);
    });
});

/*************************************** PAGE LOADER ***************************************/
const pageLoader = document.getElementById('site-loader');

if (pageLoader) {
    const hidePageLoader = () => pageLoader.classList.add('is-hidden');

    window.addEventListener('load', hidePageLoader, { once: true });
    window.addEventListener('pageshow', event => {
        if (event.persisted) hidePageLoader();
    });

    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
            return;
        }

        const link = event.target.closest('a');
        if (!link || link.target || link.hasAttribute('download')) return;

        const destination = new URL(link.href, window.location.href);
        if (
            destination.origin !== window.location.origin ||
            (destination.pathname === window.location.pathname && destination.search === window.location.search)
        ) {
            return;
        }

        pageLoader.classList.remove('is-hidden');
    });
}
