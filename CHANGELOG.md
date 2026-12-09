# Changelog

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
