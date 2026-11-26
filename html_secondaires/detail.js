// Page détail partagée (projets & boîte à outils)
// URL : details/detail.html?slug=<nom-du-fichier-md>&media=<image de fond>
// Le rendu (markdown, galerie, lightbox) vit dans detail-render.js, partagé avec le panneau desktop de projets.html

const urlParams = new URLSearchParams(window.location.search);
const slug = urlParams.get('slug');
const media = urlParams.get('media');
const contentEl = document.getElementById('content');

// Image floutée en fond
let bg = null;
if (media) {
    bg = document.createElement('div');
    bg.id = 'detail-bg';
    bg.style.backgroundImage = `url('../../../src/img/${media}')`;
    document.body.prepend(bg);
}

if (!slug) {
    contentEl.innerHTML = `<h2>Page non spécifiée</h2><p>Utilisez le lien « Retour » ci-dessus.</p>`;
} else {
    renderDetailMarkdown(`${slug}.md`, contentEl, { bgEl: bg });
}
