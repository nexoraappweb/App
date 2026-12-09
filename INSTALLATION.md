# Installation et publication

## 1. Décompresser
Décompresse `DASHMADE_FINAL.zip` : tu obtiens le dossier `DASHMADE_FINAL`.

## 2. Fichiers à publier
Tout le contenu du dossier, **sauf** `database/`, `config/`, `README.md`, `INSTALLATION.md`, `CHANGELOG.md` (ils ne servent pas aux visiteurs ; les publier ne présente aucun danger, ils ne contiennent aucun secret). À publier : `index.html`, `css/`, `js/`, `assets/`, `manifest.webmanifest`. Garde la même arborescence.

## 3. Publier le site (GitHub Pages)
1. Ouvre ton dépôt GitHub, bouton **Add file › Upload files**.
2. Glisse les fichiers et dossiers listés ci-dessus à la racine du dépôt (ils remplacent l'ancien `index.html`).
3. **Commit changes**. Après 1 à 2 minutes, le site est à jour. (Tout autre hébergeur statique convient : il suffit de déposer les mêmes fichiers.)

À ce stade le site fonctionne en **mode local**. Pour une administration protégée et des modifications visibles par tous, continue.

## 4. Créer et configurer Supabase (une seule fois)
1. Crée un compte sur supabase.com, puis **New project** (choisis une région en Europe, note le mot de passe de base de données).
2. Dans **Authentication › Sign In / Providers**, désactive **Allow new users to sign up** (personne d'autre ne doit pouvoir créer de compte).
3. Dans **Authentication › Users › Add user**, crée ton compte administrateur (e-mail + mot de passe solide, coche « Auto confirm »).
4. Dans **SQL Editor**, exécute dans cet ordre (copier-coller le contenu, puis Run) :
   1. `database/schema.sql`
   2. `database/policies.sql`
   3. cette ligne, avec ton e-mail : `insert into public.admin_users (user_id) select id from auth.users where email = 'TON@EMAIL';`
5. Aucune migration à exécuter pour cette version (`database/migrations/`).

## 5. Configurer les variables
Dans Supabase › **Project Settings › API**, copie **Project URL** et la clé **anon / publishable**. Ouvre `js/config.js` et renseigne :
```js
window.DM_SUPABASE = { url: "https://xxxx.supabase.co", anonKey: "ta-clé-anon" };
```
(`config/.env.example` liste ces variables.) Ne copie **jamais** la clé `service_role`. Republie ensuite `js/config.js` (étape 3).

## 6. Vérifier que tout fonctionne
1. Ouvre ton site : les écrans s'affichent, le bouton final indique « Paiement bientôt disponible ».
2. Ouvre `https://ton-site/?admin` : un formulaire de connexion apparaît. Connecte-toi avec le compte de l'étape 4.
3. Réalisations › ajoute une image : elle apparaît dans le carrousel de l'écran « Choisis ton univers ».
4. Recharge la page, ouvre le site depuis un autre appareil : l'image est toujours là.
5. Sur l'écran des styles, glisse vers le haut / le bas : le style change. Un simple clic ne change rien.
6. Teste la déconnexion, puis une connexion avec un autre compte : elle doit être refusée.
Si l'enregistrement échoue, l'espace admin affiche une erreur rouge : rien n'est perdu silencieusement.

## Ce que je n'ai pas pu faire à ta place
Créer le projet Supabase, exécuter le SQL, renseigner `js/config.js` et publier : ces étapes demandent tes accès.
