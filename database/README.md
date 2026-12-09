# Base de données Dashmade (Supabase)

Ordre d'exécution dans Supabase › SQL Editor :

1. `schema.sql` : tables, relations, index, historique.
2. `policies.sql` : sécurité (RLS), droits, bucket d'images.
3. Créer ton compte admin (Authentication › Users › Add user), puis exécuter, en remplaçant l'e-mail :
   `insert into public.admin_users (user_id) select id from auth.users where email = 'TON@EMAIL';`
4. `migrations/` : à exécuter dans l'ordre des numéros, seulement s'il y en a (aucune pour l'instant).

Tous les scripts peuvent être relancés sans danger.
