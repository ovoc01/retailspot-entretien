# Decisions Techniques - AdTech Platform

Ce document résume les principaux choix techniques que j’ai fait pendant la réalisation du test, ainsi que quelques arbitrages pris en cours de route.

## Choix de la Stack

- **Monorepo** : J’ai choisi une structure en monorepo pour simplifier le développement du frontend et du backend en parallèle. Cela facilite aussi le lancement avec Docker et la gestion globale du projet.
  
- **Node.js / Express** : Choix fait surtout pour la rapidité de mise en place. L’écosystème est très riche et permet de construire une API rapidement sans trop de configuration.

- **MongoDB** : Les campagnes publicitaires peuvent avoir des critères de ciblage assez variables (pays, devices, etc). MongoDB permet de garder une certaine flexibilité sur le schéma sans devoir faire des migrations complexes à chaque évolution.

- **Next.js (TypeScript) + Tailwind** : Utilisation du App Router de Next.js pour profiter des Server Components côté lecture de données. TypeScript permet aussi de limiter certaines erreurs côté interface. Tailwind a été utilisé pour aller vite sur le styling sans trop perdre de temps.

## Arbitrages et Choix Techniques

1. **Opérations atomiques (`findOneAndUpdate`)**

Dans un système AdTech, le problème principal reste la concurrence. Plusieurs requêtes peuvent essayer d’afficher une publicité en même temps.

Pour éviter les race conditions (par exemple deux requêtes qui consomment le même budget restant), j’ai choisi d’utiliser une opération atomique MongoDB avec `findOneAndUpdate` qui permet de décrémenter le budget et incrémenter les impressions en une seule opération.

2. **Server Components vs Client Components**

J’ai séparé certaines parties volontairement.

La liste des campagnes est rendue côté serveur pour avoir une lecture rapide des données et profiter du rendu serveur.  
Le formulaire de création, lui, est en Client Component car il nécessite de l’interactivité et de la validation côté navigateur.

3. **Mongoose Virtuals**

MongoDB utilise `_id` par défaut, mais côté frontend il est plus propre d’avoir un champ `id`.

J’ai donc utilisé `toJSON: { virtuals: true }` avec un virtual pour exposer `id` dans les réponses de l’API. Cela rend la structure de réponse un peu plus propre et plus proche des standards REST.

## Erreurs rencontrées et solutions

- **Problème de ciblage par pays**

Au départ la requête cherchait une égalité stricte sur le tableau des pays, ce qui ne fonctionnait pas correctement.  
La solution a été d’utiliser l’opérateur `$in` de MongoDB pour vérifier si le pays de l’utilisateur fait partie du tableau de ciblage.

- **Conflit de ports avec Docker**

Le frontend et le backend utilisaient tous les deux le port 3000 par défaut, ce qui posait un conflit dans le `docker-compose`.

J’ai simplement décidé de passer le frontend sur le port 3001 dans les scripts npm afin que les deux services puissent tourner en même temps sans problème.
