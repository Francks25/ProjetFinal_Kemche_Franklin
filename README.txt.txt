README.txt

Projet : Portfolio — Kemche Franklin
===================================

But
---
Site one‑page responsive présentant le profil professionnel de Kemche Franklin (Systems & Security / DevOps). Le site met en avant la bio, les compétences, des projets sélectionnés et un formulaire de contact. Conçu pour un déploiement statique (hébergement simple) et une intégration facile sur GitHub Pages, Netlify ou un hébergement mutualisé.

Structure du dépôt
---
ProjetFinal_Kemche_Franklin/
  wireframe/
  prompts/
  exports_stitch/
  figma/
  site/
    index.html
    projects.html
    css/
      style.css
    js/
      app.js
    assets/
      monCV.pdf
      images/
        image1.jpg
        image2.jpg
        image3.jpg
        portrait.jpg
  README.txt

Installation et test local
---
1. Copier le dossier `site/` sur votre machine ou serveur.
2. Placer les images dans `site/assets/images/` avec les noms exacts :
   - `image1.jpg`
   - `image2.jpg`
   - `image3.jpg`
   - `portrait.jpg`
3. Placer le CV sous `site/assets/monCV.pdf`.
4. Ouvrir `site/index.html` directement dans le navigateur (double‑clic) ou lancer un serveur local depuis le dossier `site/` :
   - Python 3 : `python -m http.server 8000`
   - Puis ouvrir `http://localhost:8000/`.

Vérifications rapides
---
- Les liens d’ancrage du header (About, Skills, Projects, Contact) doivent défiler en douceur vers les sections correspondantes.
- Le bouton **Download CV** doit déclencher le téléchargement de `assets/monCV.pdf`.
- Le modal projet (bouton Details) doit s’ouvrir et se fermer (Esc ou bouton fermer).
- Le formulaire de contact doit valider les champs côté client et afficher un message de succès.
- Le menu burger doit ouvrir/fermer la navigation mobile.

Remplacement des images et du CV
---
- Portrait : `site/assets/images/portrait.jpg` — format carré recommandé, 120×120 px ou plus, optimisé WebP/JPEG, taille ≤ 150 KB.
- Projets : `site/assets/images/image1.jpg`, `image2.jpg`, `image3.jpg` — ratio 16:9 recommandé, taille ≤ 150 KB.
- CV : `site/assets/monCV.pdf` — nom exact requis pour que le lien de téléchargement fonctionne.

Sources d’images recommandées
---
Banques libres de droits : Unsplash, Pexels. Télécharger et renommer les fichiers comme indiqué ci‑dessus.

Qualité et critères de validation
---
Responsive
- Vérifier sur mobile (375px), tablette (768px) et desktop (≥1440px).
- Les grilles de projets et compétences doivent s’adapter (1→2→3 colonnes selon largeur).

Accessibilité
- Tous les champs de formulaire ont des labels visibles.
- Les modals ont `role="dialog"` et peuvent se fermer avec la touche `Esc`.
- Les éléments interactifs ont un focus visible et des cibles tactiles ≥ 44px.
- Contraste texte/CTA conforme WCAG AA (vérifier visuellement).

Performance
- Images optimisées (WebP ou JPEG compressé).
- Scripts non bloquants ; `js/app.js` chargé en bas de page.
- Lazy‑load possible pour les images si nécessaire.

Sécurité
- Liens externes `target="_blank"` utilisent `rel="noopener"`.
- Le formulaire côté client est une simulation ; prévoir un backend sécurisé pour la mise en production (validation serveur, protection anti‑spam, rate limiting).

Personnalisation rapide
---
- Couleurs / typographie : modifier les variables CSS en haut de `css/style.css`.
- Contenu : éditer les textes dans `index.html` (hero, about, projets, contact).
- Ajouter un projet : dupliquer une `article.project-card` et mettre à jour image, titre, description et attributs `data-*` pour le modal.

Déploiement
---
- Hébergement statique : déposer le dossier `site/` sur Netlify, GitHub Pages, Vercel ou un hébergement mutualisé.
- Nom de domaine : pointer le domaine vers l’hébergeur choisi.
- HTTPS : activer TLS (Let’s Encrypt ou via l’hébergeur).

Tests et recette
---
Checklist de recette :
- [ ] Liens d’ancrage fonctionnels et smooth scroll.
- [ ] Modal projet accessible et fermable.
- [ ] Formulaire affiche erreurs si champs manquants et message de succès après envoi.
- [ ] Téléchargement du CV fonctionne.
- [ ] Images correctement dimensionnées et non déformées.
- [ ] Navigation mobile : menu burger ouvre/ferme correctement.

Tests recommandés : Chrome, Firefox, Safari mobile ; exécuter un audit Lighthouse (performance, accessibilité, best practices).

Résolution des problèmes courants
---
- Éléments collés à gauche dans Figma : vérifier Auto Layout et contraintes ; recentrer le contenu dans un frame positionné à `0,0`.
- Texte qui change de taille : installer la police **Inter** localement ou remplacer par une police système.
- SVG déformés : s’assurer que chaque SVG contient un `viewBox` et pas d’attributs `width`/`height` fixes.

Crédits et ressources
---
- Design system : style technique minimaliste (palette blanche + bleu).
- Images : Unsplash, Pexels (libres de droits).
- Contact projet : kemchecalixte@gmail.com

Licence
---
Contenu du dépôt libre pour usage personnel et professionnel. Si vous souhaitez une licence spécifique (MIT, CC), ajoutez un fichier LICENSE approprié.

Notes finales
---
- Le site livré est une base statique prête à être enrichie. Pour la mise en production (réception de messages, stockage de CV, authentification), prévoir l’ajout d’un backend sécurisé.
- La mention légale et la marque déposée sont affichées dans le footer : «© 2026 Kemche Franklin. Built with precision.»
