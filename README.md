# Mozart Coffee · Radès

Next.js 15, React, TypeScript, Tailwind, Framer Motion et Lucide. Utiliser Node 24 et npm.

## Démo locale

Dans le dossier du projet, lancer `npm ci` puis `npm run dev`. Ouvrir http://localhost:3000 et http://localhost:3000/admin. Pour le serveur optimisé, arrêter le serveur de développement puis lancer `npm run build && npm start`. HTTPS ou localhost est nécessaire pour Web Crypto.

Sans variables, créer un mot de passe au premier accès à /admin. Le verrou PBKDF2 est limité au navigateur. Toute personne contrôlant son stockage peut le réinitialiser. Données, photos et compteur de chargements sont locaux à cette origine. Effacer les données du site réinitialise la démo et supprime les modifications. Pour partager les modifications entre plusieurs appareils, connecter Supabase avant diffusion. Les nouvelles photos sont réduites à 960 px puis encodées en WebP. Le stockage du navigateur est limité.

## Contenu

Tous les produits, prix et disponibilités sont des exemples à confirmer auprès de Mozart Coffee à Radès. Les 24 visuels de la carte et la bannière sont des illustrations générées par IA. Le logo est une interprétation du visuel de [Mozart Coffee Lounge](https://www.instagram.com/mozart_coffee_lounge/). Lien Maps fourni par le client. Téléphone et horaires à compléter après vérification. Valider avec le propriétaire et remplacer les exemples avant de retirer la mention de démonstration dans Informations du café.

Modifier app/data.ts puis lancer `node seed.mjs > supabase/seed.sql` pour régénérer le jeu initial. Les données déjà enregistrées restent prioritaires.

## Supabase

La production Vercel utilise le projet Mozart Coffee configuré dans next.config.js (URL et clé publique uniquement). Pour un autre projet, définir les deux variables NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_ANON_KEY. En local et en prévisualisation, sans variables, les données restent dans le navigateur. Les anciennes modifications locales ne sont pas synchronisées.

1. Créer un projet gratuit. Dans SQL Editor, exécuter une seule fois supabase/migrations/001_init.sql puis supabase/seed.sql sur un projet vierge.
2. Créer le propriétaire dans Authentication > Users, confirmer son adresse et désactiver les inscriptions publiques si inutiles. Remplacer UUID_UTILISATEUR par son UUID dans la requête suivante.

```sql
insert into public.admin_users(cafe_id,user_id)
values ('a970167b-13a5-4887-a32a-5b88612d6e4e','UUID_UTILISATEUR');
```

3. Copier .env.example en .env.local et renseigner URL et clé publique anon ou publishable. Ne jamais utiliser de clé secrète ou service_role. Relancer Next. Se connecter sur /admin par e-mail. Vérifier un ajout, une photo et les statistiques depuis deux appareils avant diffusion.
4. Les cartes, paramètres et photos du bucket menu sont publics. RLS réserve les écritures aux membres du café. Les visites contiennent uniquement date et café. Le compteur inclut les rechargements et peut être gonflé, prévoir une limitation de débit avant exploitation intensive. Les anciennes photos restent dans Storage après remplacement.
5. Chaque café possède son UUID, un slug unique, ses paramètres, catégories et produits. Ajouter les lignes correspondantes puis configurer NEXT_PUBLIC_CAFE_ID pour chaque déploiement. Cette version affiche un café par build. Adapter aussi les métadonnées et visuels pour une autre enseigne.

## Vercel et QR

Après autorisation, importer le dossier du projet depuis un dépôt privé dans Vercel, choisir Next.js et Node 24, configurer les variables ci-dessus et NEXT_PUBLIC_MENU_URL avec l’URL HTTPS stable du menu. Vérifier les conditions du forfait pour un usage commercial. Reconstruire après modification des variables publiques. Vérifier le domaine en navigation privée. Dans /admin, ouvrir QR code, contrôler la destination, générer et télécharger le PNG. Scanner sur téléphone en 4G avant impression. Une adresse localhost ou un aperçu protégé ne convient pas aux clients.

## Contrôles

`npm run lint`, `npm test`, `npm run build`. Les tests utilisent PostgreSQL embarqué PGlite avec schémas Auth et Storage simulés. Ils couvrent catalogue, QR, migration, accès anonyme et séparation des cafés. Ils ne remplacent pas un test de connexion et de téléversement en ligne.
