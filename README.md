# E-Portfolio — Génie Électrique, INP-ENSEEIHT

Site statique (HTML/CSS/JavaScript purs), bilingue FR / EN, prêt pour GitHub Pages.

## Structure
```
eportfolio/
├── index.html      structure de la page
├── style.css       apparence
├── script.js       CONTENU (FR + EN) et comportements  ← fichier à éditer
├── README.md
└── assets/
    ├── images/     photo.jpg, images de projets
    └── documents/  cv.pdf, rapports
```

## Personnaliser
1. Ouvrez `script.js` : tout le contenu est en haut du fichier.
2. `PROFILE` : nom, e-mail, GitHub, LinkedIn.
3. Remplacez les textes entre `[crochets]` dans les blocs `fr` ET `en`.
4. Photo : `assets/images/photo.jpg`. CV : `assets/documents/cv.pdf` (nom exact).
5. Image d'un projet : déposez-la dans `assets/images/` puis renseignez `img:"assets/images/mon-image.jpg"`.
   Lien d'un projet : `link:"https://github.com/..."`.
6. Supprimez l'étiquette « EXEMPLE » en retirant la ligne `<span class="demo">` dans `script.js` quand les projets sont réels.

Aucune installation requise : double-cliquez sur `index.html` pour tester en local.
