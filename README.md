# SHOPMASTER AFRICA — prototype MVP

## Ce que contient cette première version
- Tableau de bord des ventes du jour, bénéfices bruts estimés, stock et dépenses
- Ajout et suppression de produits
- Enregistrement de ventes avec décrément automatique du stock
- Dépenses
- Crédits clients (enregistrement simple)
- Export JSON de sauvegarde
- PWA installable et cache hors ligne

## Lancer en local
Ouvrir `index.html` dans un navigateur pour un test simple. Pour tester correctement l'installation PWA et le service worker, servir le dossier via HTTPS ou un serveur local.

## Déploiement Web
1. Créer un dépôt GitHub et y déposer ces fichiers.
2. Importer le dépôt dans Vercel ou Netlify.
3. Déployer le site.
4. Ouvrir l'adresse HTTPS sur Android, puis choisir « Ajouter à l'écran d'accueil ».

## Limites importantes de cette démo
Les données sont stockées localement dans le navigateur (`localStorage`). Il n'y a pas encore de connexion utilisateur, de synchronisation entre appareils, de base de données cloud, de paiement d'abonnement ni de contrôle d'accès. Ne pas utiliser cette démo comme système comptable officiel ni y enregistrer des données sensibles. Exporter régulièrement les données.

## Prochaine étape de production
Ajouter Supabase Auth + PostgreSQL avec isolation stricte des données par commerce (tenant), règles Row Level Security, sauvegardes, journal d'audit, synchronisation multi-appareils et tests. Puis intégrer les paiements adaptés au marché congolais après validation du prestataire et des frais.
