// Génère les cartes (projets, boîte à outils) à partir d'un CSV séparé par des ";"
// Colonnes : Categorie;Nom;Date;Description;Media;TypeMedia;...
// Utilisation : <div class="cartes" data-csv="projets.csv"></div>
// Une ligne qui commence par # est ignorée (fiche masquée, ex. brouillon)
// Option data-tri="date" : trie les cartes de la plus récente à la plus ancienne (dates JJ/MM/AAAA)

// Libellés affichés sur les étiquettes (sinon le nom de la catégorie est affiché tel quel)
const categoryLabels = {
  'graphisme': 'Graphisme',
  'edition': 'Édition',
  'photographie': 'Photographie',
  'jeu-video': 'Jeu vidéo',
  'experience-immersive': 'Expérience immersive',
  'doe': "Design d'objet et d'espace",
  'do': "Design d'objet",
  'de': "Design d'espace",
  'installation': 'Installation',
  'modelisation-3d': 'Modélisation 3D',
  'logiciel': 'Logiciel',
  'code-creatif': 'Code Créatif',
  'son': 'Son & Musique',
  'archeologie-des-medias': 'Archéologie des médias',
  'blender': 'Blender',
  'godot': 'Godot',
  'unity': 'Unity',
  'amos': 'AMOS',
  'template-utilisable': 'Template utilisable',
};

// Décode les entités HTML (&apos; → ', &eacute; → é, etc.)
const decodeHTML = str => {
  const el = document.createElement('textarea');
  el.innerHTML = str;
  return el.value;
};

// Retire accents, tags HTML et caractères spéciaux : "Brouillard 3D" → "brouillard-3d"
const slugify = str => decodeHTML(str)
  .toLowerCase()
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/<[^>]*>/g, "")
  .replace(/[^\w\s-]/g, "")
  .replace(/\s+/g, "-")
  .replace(/-+/g, "-")
  .replace(/^-+|-+$/g, "");

// Retire les guillemets extérieurs et transforme "" en "
const clean = (str = "") => str.trim().replace(/^"(.*)"$/, "$1").replace(/""/g, '"');

// La carte entière est déjà un lien : un <a> dans le CSV créerait un lien imbriqué (HTML invalide).
// Les liens externes vont dans le .md de la page détail.
const sansLiens = str => str.replace(/<\/?a\b[^>]*>/gi, "");

// Découpe une ligne du CSV sur les ";" qui ne sont pas entre guillemets
const decouper = ligne => ligne.split(/;(?=(?:(?:[^"]*"){2})*[^"]*$)/).map(clean);

// "13/11/2026" → nombre comparable (20261113) ; date illisible → -1 (placée à la fin)
const valeurDate = str => {
  const m = (str || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  return m ? Number(m[3]) * 10000 + Number(m[2]) * 100 + Number(m[1]) : -1;
};

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.querySelector(".cartes[data-csv]");
  if (!container) return;

  const res = await fetch(container.dataset.csv);
  const lignes = (await res.text()).trim().split(/\r?\n/).slice(1);

  if (container.dataset.tri === "date") {
    lignes.sort((a, b) => valeurDate(decouper(b)[2]) - valeurDate(decouper(a)[2]));
  }

  lignes.forEach((ligne, index) => {
    if (ligne.trim().startsWith("#")) return; // fiche masquée
    const [categorie, nom, date, description, media, typeMedia] =
      decouper(ligne).map(sansLiens);
    if (!nom) return; // ligne vide

    const carte = document.createElement("a");
    carte.className = "image-container";
    carte.href = `details/detail.html?slug=${slugify(nom)}`
      + (media ? `&media=${encodeURIComponent(media)}&typeMedia=${encodeURIComponent(typeMedia)}` : "");

    // Classes de catégorie pour le filtrage (séparateurs : virgule, point-virgule, |, espace)
    const categories = categorie
      .split(/[,;|\s]+/)
      .filter(Boolean)
      .map(cat => cat.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""));
    carte.classList.add(...categories);

    // Média : vidéo, image, ou rien
    const src = `../../src/img/${media}`;
    let mediaHTML;
    if (!media) {
      mediaHTML = `<div class="carte-media carte-media--vide"></div>`;
    } else if (typeMedia === "video") {
      mediaHTML = `<div class="carte-media"><video autoplay muted loop playsinline><source src="${src}" type="video/mp4"></video></div>`;
    } else {
      const alt = nom.replace(/<[^>]*>/g, "").replace(/"/g, "&quot;");
      mediaHTML = `<div class="carte-media duo2"><img src="${src}" alt="${alt}" loading="${index < 6 ? "eager" : "lazy"}"></div>`;
    }

    const tagsHTML = categories
      .map(cat => `<span class="carte-tag">${categoryLabels[cat] || cat}</span>`)
      .join('');

    carte.innerHTML = `${mediaHTML}
      <div class="carte-info">
        <div class="carte-info-header">
          <h3>${nom}</h3>
          <span class="carte-date">${date}</span>
        </div>
        <p class="carte-desc">${description}</p>
        <div class="carte-footer">
          <div class="carte-tags">${tagsHTML}</div>
          <span class="btn-savoir-plus">Voir →</span>
        </div>
      </div>`;
    container.appendChild(carte);
  });

  filterItems('all');

  // Pause des vidéos quand l'onglet est caché
  const videos = container.querySelectorAll('video');
  document.addEventListener('visibilitychange', () => {
    videos.forEach(v => document.hidden ? v.pause() : v.play().catch(() => {}));
  });
});
