# Changelog

## 1.2.0
- **Photos dans les widgets** : nouvel onglet **Widgets** dans l'espace admin. Choisis un univers (ou « Tous les univers »), un widget (horloge, météo, calendrier, compte à rebours, scène), puis une photo depuis ton iPhone ou ton ordinateur. Deux affichages : photo en fond (l'heure, la météo… restent visibles) ou photo seule. L'aperçu montre le vrai widget ; la liste « Photos déjà placées » permet de modifier ou supprimer. Les photos sont recadrées au carré, réduites et envoyées dans Supabase Storage (ou gardées dans le navigateur en mode local). Supprimer un univers supprime aussi ses photos de widgets.
- **Mobile / tablette / ordinateur** : seul le visuel central s'adapte à la hauteur de l'écran, le reste garde sa taille — le bouton « Continuer » reste visible sans défiler (testé de 375 × 667 à 1920 × 1080, portrait et paysage). Tablette et ordinateur passent en plein écran avec une colonne centrale de 600–640 px.
- **Corrections** : bouton « × » du menu qui chevauchait le titre ; libellé « Paiement bientôt disponible » qui débordait du bouton (les boutons s'adaptent maintenant au texte) ; rangée de catégories écrasée sur « Choisis ton univers » (sur tablette et ordinateur, les catégories passent sur plusieurs lignes) ; menu plus compact, sur deux colonnes dès la tablette.
- **Fond et bas de page** : dégradé vert profond constant en bas de l'écran ; sur grand écran, les côtés du décor sont un agrandissement flouté de la même image, centré sur l'écran CarPlay (plus de bandes sans rapport avec l'image).
- Nettoyage : une déclaration CSS invalide retirée.

## 1.1.0
- Défilement : l'image d'accueil et le sol dégradé suivent désormais le contenu quand un écran défile (avant, le bas de page remontait seul).
- Boutons : tous les boutons (principal, univers, menu, fermer, admin) partagent la même finition Chrome et prennent la couleur de l'univers choisi par le client.
- Widgets : entrée animée, flottement, halo lumineux et reflet qui balaie chaque widget ; version sans mouvement si l'iPhone est réglé sur « Réduire les animations ».

## 1.0.0 (final, sans paiement)
- Projet découpé : `index.html`, `css/`, `js/`, `assets/` (image d'accueil de 237 Ko en base64 sortie du code).
- Écran « Choisis ton univers » : le changement de style se fait **uniquement au glissement vertical** (haut = suivant, bas = précédent), sans clic ni défilement automatique ; molette, flèches du clavier et indicateur de position ajoutés.
- Administration : connexion serveur (Supabase Auth) + droits en base (RLS), remplace le code PIN navigateur ; mode local clairement signalé comme non sécurisé.
- Univers : réordonner, activer/désactiver. Avis : modifier, ordre, activer/désactiver, validation de la note. Nouvel onglet Contenus (vision, widgets, comment ça marche, FAQ, conditions, confidentialité, contact). Confirmation avant chaque suppression.
- Images : contrôle du type et de la taille, redimensionnement, envoi dans Supabase Storage (3 Mo max, jpeg/png/webp), suppression des fichiers devenus inutiles.
- Données : base Supabase (document versionné, 30 versions conservées), verrou contre l'écrasement, export JSON, refus d'enregistrer si le chargement a échoué.
- Retirés : lien de paiement Stripe, logo Apple Pay du bouton, faux avis d'exemple, code PIN.
- Bouton d'accès complet : « Paiement bientôt disponible », prix indiqué comme indicatif.
- Ajoutés : panneau « Tout savoir sur les widgets », icônes, image de partage et manifest (références qui renvoyaient une erreur 404).
- Inchangés : identité visuelle, thème vert, boutons Chrome, univers, widgets, illustrations.
