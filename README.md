# NYVRA (démonstration)
Il faut Node.js 20 ou plus.

    npm install
    npm run dev

Ouvre l’adresse affichée. L’adresse « Network » permet de tester sur un téléphone du même Wi-Fi.

## Mise en ligne (GitHub Pages)
Le navigateur ne sait pas lire `src/main.tsx` : publier les fichiers tels quels donne une page blanche. Il faut compiler.
1. Envoie tous les fichiers à la racine du dépôt, dossier caché `.github` compris.
2. GitHub → Settings → Pages → Source : **GitHub Actions**.
3. Chaque push sur `main` compile (`npm run build`) et publie. Suivi dans l’onglet Actions.

Vercel et Netlify compilent aussi seuls (commande `npm run build`, dossier `dist`).

## Admin
Admin : #/admin. Pour publier tes changements : exporter content.json, le placer dans public/, puis relancer le déploiement.

## Urgence et réassurance (admin → Textes et Produits)
- « Offre fin » : date de fin du code NYVRA10 (AAAA-MM-JJ HH:MM). Passée, l’offre disparaît et le code ne marche plus. Vide : pas de compte à rebours.
- « Offre texte », « Stock seuil », « Réassurance liste » : textes affichés. Les stocks et anciens prix se règlent par produit.
- Garde des chiffres vrais : un faux stock, un faux prix barré ou un faux compte à rebours est une pratique commerciale trompeuse. Les stocks actuels sont de démonstration.

Reste à faire : espace client, commandes, clients, fournisseurs, tableau de bord, Three.js.
