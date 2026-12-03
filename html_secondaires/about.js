/*************************************** PAGE À PROPOS : GRILLE EN MOSAÏQUE ***************************************/
// Chaque état place les blocs en coordonnées de la maquette (1280 × 770 px, sous la barre de navigation) :
// [gauche, haut, droite, bas]. Converties en % puis transmises au CSS via --x / --y / --w / --h,
// ce qui permet une transition fluide d'un état à l'autre.
// Un bloc de taille nulle est replié (invisible) dans cet état.
// Sur mobile (≤ 768px), le CSS ignore ces variables : la page devient un accordéon.

const LARGEUR = 1280;
const HAUTEUR = 770;

// Colonne de gauche commune aux états « rubrique à droite » (maquette Frame 3)
const COLONNE_GAUCHE = {
    photo:      [0, 0, 302, 0],
    formations: [0, 0, 302, 184],
    linkedin:   [0, 184, 151, 334],
    mail:       [151, 184, 302, 334],
    insta:      [0, 334, 151, 484],
    github:     [151, 334, 302, 484],
    nom:        [0, 484, 302, 770],
    deco1:      [377, 309, 377, 309],
    deco2:      [528, 459, 528, 459],
};

const ETATS = {
    // Frame 1 : arrivée sur la page
    accueil: {
        photo:       [0, 0, 302, 384],
        nom:         [0, 384, 302, 770],
        formations:  [302, 0, 604, 234],
        deco1:       [302, 234, 453, 384],
        github:      [453, 234, 604, 384],
        linkedin:    [302, 384, 453, 534],
        deco2:       [453, 384, 604, 534],
        experiences: [604, 0, 1280, 317],
        deco3:       [604, 317, 978, 534],
        insta:       [978, 317, 1129, 467],
        mail:        [1129, 317, 1280, 467],
        competences: [302, 534, 978, 770],
        interets:    [978, 467, 1280, 770],
    },
    // Frame 2
    formations: {
        photo:       [0, 0, 302, 0],
        formations:  [0, 0, 978, 618],
        deco1:       [377, 309, 377, 309],
        deco2:       [528, 459, 528, 459],
        nom:         [0, 618, 302, 770],
        linkedin:    [302, 618, 471, 694],
        github:      [471, 618, 640, 694],
        insta:       [640, 618, 809, 694],
        mail:        [809, 618, 978, 694],
        competences: [302, 694, 978, 770],
        experiences: [978, 0, 1280, 317],
        deco3:       [978, 317, 1280, 467],
        interets:    [978, 467, 1280, 770],
    },
    // Frame 3
    experiences: {
        ...COLONNE_GAUCHE,
        experiences: [302, 0, 1280, 618],
        deco3:       [302, 618, 978, 694],
        competences: [302, 694, 978, 770],
        interets:    [978, 618, 1280, 770],
    },
    competences: {
        ...COLONNE_GAUCHE,
        experiences: [302, 0, 978, 76],
        deco3:       [302, 76, 978, 152],
        interets:    [978, 0, 1280, 152],
        competences: [302, 152, 1280, 770],
    },
    interets: {
        ...COLONNE_GAUCHE,
        experiences: [302, 0, 978, 76],
        competences: [302, 76, 978, 152],
        deco3:       [978, 0, 1280, 152],
        interets:    [302, 152, 1280, 770],
    },
};

const grille = document.querySelector('.about-page');

if (grille) {
    const blocs = grille.querySelectorAll('[data-bloc]');
    const mobile = window.matchMedia('(max-width: 768px)');

    function appliquerEtat(etat) {
        const positions = ETATS[etat];
        grille.dataset.etat = etat;

        blocs.forEach(bloc => {
            const nom = bloc.dataset.bloc;
            const [g, h, d, b] = positions[nom];
            bloc.style.setProperty('--x', (g / LARGEUR * 100) + '%');
            bloc.style.setProperty('--y', (h / HAUTEUR * 100) + '%');
            bloc.style.setProperty('--w', ((d - g) / LARGEUR * 100) + '%');
            bloc.style.setProperty('--h', ((b - h) / HAUTEUR * 100) + '%');
            bloc.classList.toggle('replie', d - g === 0 || b - h === 0);

            const ouvert = nom === etat;
            bloc.classList.toggle('ouvert', ouvert);
            const bouton = bloc.querySelector('.bloc-titre button');
            if (bouton) bouton.setAttribute('aria-expanded', ouvert);
        });

        // Le bloc nom passe en version compacte dès qu'une rubrique est ouverte
        grille.classList.toggle('compacte', etat !== 'accueil');
    }

    function basculer(rubrique) {
        const etat = grille.dataset.etat === rubrique ? 'accueil' : rubrique;
        appliquerEtat(etat);

        // Sur mobile, ramène le titre de la rubrique ouverte en haut de l'écran une fois l'accordéon déplié
        if (mobile.matches && etat !== 'accueil') {
            const bloc = grille.querySelector(`[data-bloc="${etat}"]`);
            setTimeout(() => bloc.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
        }
    }

    grille.addEventListener('click', event => {
        // Les liens (réseaux, mail) gardent leur comportement normal
        if (event.target.closest('a')) return;

        const bloc = event.target.closest('[data-bloc]');
        if (!bloc) return;

        const rubrique = bloc.querySelector('.bloc-titre') ? bloc.dataset.bloc : null;
        const ouvert = grille.dataset.etat;
        const surTitre = event.target.closest('.bloc-titre');

        // Mobile (accordéon) : seuls les titres ouvrent/ferment
        if (mobile.matches) {
            if (rubrique && surTitre) basculer(rubrique);
            return;
        }

        // Clic dans le bloc ouvert : ferme, sauf si on vient de sélectionner du texte
        if (rubrique && rubrique === ouvert) {
            if (window.getSelection().toString()) return;
            appliquerEtat('accueil');
        } else if (rubrique) {
            appliquerEtat(rubrique);
        } else if (ouvert !== 'accueil') {
            // Clic sur un autre bloc (nom, déco) : retour à l'accueil
            appliquerEtat('accueil');
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && grille.dataset.etat !== 'accueil') appliquerEtat('accueil');
    });

    // Position initiale sans animation
    grille.classList.add('sans-transition');
    appliquerEtat('accueil');
    requestAnimationFrame(() => requestAnimationFrame(() => grille.classList.remove('sans-transition')));
}
