// Grille des références (references.csv) + fenêtre modale au clic
// Colonnes : Categorie;Nom;Artiste;Date;Media;TypeMedia;Description
// Description : facultative (laisser vide après le dernier ";"), peut contenir du HTML et des ";"

// Libellés des catégories affichés dans la modale
const categoryLabels = {
    'webdesign': 'Webdesign',
    'jeu-ia-genart': 'Jeu vidéo / IA / Generative Art',
    'graphisme': 'Graphisme / Illustration',
    'animation': 'Animation',
    'photo': 'Photographie',
    'modelisation3D': 'Modélisation 3D',
    'DOE': "Design d'objet et d'espace",
    'textile': 'Textile',
    'son': 'Son et musique',
    'art-sciences': 'Art et Sciences',
    'litterature': 'Littérature',
};

// Texte brut pour l'attribut alt : sans balises HTML ni guillemets
const texteAlt = str => str.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").replace(/"/g, "&quot;").trim();

document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.getElementById("imageGrid");

    const res = await fetch("references.csv");
    const text = await res.text();
    const lignes = text.trim().split(/\r?\n/).slice(1);

    lignes.forEach((ligne, index) => {
        const [categorie = "", nom = "", artiste = "", date = "", media = "", typeMedia = "", ...reste] = ligne.split(";");
        const description = reste.join(";").trim();
        if (!nom.trim()) return;

        const ref = {
            categories: categorie.trim().split(/\s+/).filter(Boolean),
            nom: nom.trim(),
            artiste: artiste.trim(),
            date: date.trim(),
            mediaPath: "../../src/img/refs/" + media.trim(),
            estVideo: typeMedia.trim().toLowerCase() === "video",
            description,
        };

        // Vignette cliquable (div + role="button" : un <button> ne peut pas contenir de bloc)
        const container = document.createElement("div");
        container.classList.add("image-container", ...ref.categories);
        container.tabIndex = 0;
        container.setAttribute("role", "button");
        container.setAttribute("aria-label", `${texteAlt(ref.nom)}, ${texteAlt(ref.artiste)}`);

        const mediaHTML = ref.estVideo
            ? `<video autoplay muted loop playsinline><source src="${ref.mediaPath}" type="video/mp4"></video>`
            : `<img src="${ref.mediaPath}" alt="${texteAlt(ref.nom)}" loading="${index < 6 ? "eager" : "lazy"}">`;
        container.innerHTML = `<div class="duo2">${mediaHTML}</div>`;

        container.addEventListener("click", () => ouvrirModale(ref, container));
        container.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                ouvrirModale(ref, container);
            }
        });

        grid.appendChild(container);
    });

    filterItems('all');
});

/*************************************** MODALE ***************************************/
const modale = document.getElementById("refModal");
const modaleMedia = modale.querySelector(".ref-modal-media");
const modaleInfo = modale.querySelector(".ref-modal-info");
let vignetteOrigine = null;

function ouvrirModale(ref, vignette) {
    vignetteOrigine = vignette;

    modaleMedia.innerHTML = ref.estVideo
        ? `<video autoplay muted loop playsinline controls src="${ref.mediaPath}"></video>`
        : `<img src="${ref.mediaPath}" alt="${texteAlt(ref.nom)}">`;

    const tags = ref.categories
        .map(cat => `<span>${categoryLabels[cat] || cat}</span>`)
        .join("");

    modaleInfo.innerHTML = `
        <h2 id="refModalTitre"><em>${ref.nom}</em></h2>
        <p class="ref-modal-artiste">${ref.artiste}</p>
        <p class="ref-modal-date">${ref.date}</p>
        ${ref.description ? `<p class="ref-modal-desc">${ref.description}</p>` : ""}
        ${tags ? `<div class="ref-modal-tags">${tags}</div>` : ""}
    `;

    // Les liens du CSV s'ouvrent dans un nouvel onglet
    modaleInfo.querySelectorAll("a").forEach(link => {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });

    modale.classList.add("open");
    modale.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modale.querySelector(".ref-modal-close").focus();
}

function fermerModale() {
    if (!modale.classList.contains("open")) return;
    modale.classList.remove("open");
    modale.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modaleMedia.querySelector("video")?.pause();
    vignetteOrigine?.focus();
}

modale.addEventListener("click", e => {
    if (e.target === modale) fermerModale();
});
modale.querySelector(".ref-modal-close").addEventListener("click", fermerModale);
document.addEventListener("keydown", e => {
    if (e.key === "Escape") fermerModale();
});
