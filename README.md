# AdTech Management System - Fullstack Exercise

Ce projet est un mini système de gestion et de diffusion de campagnes publicitaires vidéo.
Il a été réalisé dans le cadre d’un test technique avec une contrainte d’environ 24h.

## Architecture du Projet

Le projet utilise une structure **monorepo** afin de simplifier le développement et le lancement du projet.

* **`apps/backend`** : API REST développée avec Node.js, Express et Mongoose. Elle gère la logique métier, la diffusion des publicités et la génération des statistiques.

* **`apps/frontend`** : Interface d’administration construite avec Next.js 14 (App Router), TypeScript et Tailwind CSS.

* **Infrastructure** : L’ensemble du projet peut être lancé via Docker et Docker Compose pour faciliter l'installation et éviter les problèmes d’environnement.

## Stack Technique

* **Backend** : Node.js, Express, MongoDB (via Mongoose).
* **Frontend** : Next.js, TypeScript, Tailwind CSS.
* **DevOps** : Docker, Docker Compose.
* **Autres** : utilisation d’agrégations MongoDB pour les statistiques et d’opérations atomiques pour gérer la concurrence.

## Installation et Lancement

Le projet est entièrement dockerisé.
Pour lancer l’environnement complet, il suffit d’exécuter la commande suivante à la racine du projet :

```bash
docker-compose up --build
```

Une fois les conteneurs démarrés :

Frontend : http://localhost:3001
Backend API : http://localhost:3000
Base de données : MongoDB exposé sur le port 27017

## Réponses techniques

### 1. Architecture du système

L’architecture repose sur une séparation assez claire entre la lecture et l’écriture.

La partie lecture (dashboard, liste des campagnes) est rendue côté serveur avec les Server Components de Next.js.
Les parties plus interactives (création de campagne, formulaire) sont gérées côté client.

L’utilisation de Docker permet également de reproduire facilement l’environnement de développement.

### 2. Choix techniques

**MongoDB**

MongoDB a été choisi pour sa flexibilité au niveau du schéma.
Dans un système AdTech, les critères de ciblage peuvent évoluer assez souvent (pays, device, etc). Un modèle flexible permet d’éviter trop de migrations.

**TypeScript**

TypeScript est utilisé côté frontend pour sécuriser les échanges avec l’API et limiter certaines erreurs de typage.

**Opérations atomiques**

Pour la diffusion des publicités, j’utilise `findOneAndUpdate` avec des opérations d’incrémentation.
Cela permet de garantir que le budget ou les impressions ne sont pas dépassés même si plusieurs requêtes arrivent en même temps.

### 3. Gérer 1 million de requêtes par minute

Pour supporter ce type de charge, plusieurs améliorations seraient nécessaires.

**Cache de diffusion**

Les campagnes actives pourraient être stockées dans Redis afin d’éviter d’interroger MongoDB pour chaque impression.

**Load balancing**

Le backend pourrait être déployé en plusieurs instances derrière un load balancer (par exemple Nginx ou AWS ALB).

**Ingestion asynchrone**

Les impressions pourraient être envoyées dans une queue (Kafka ou RabbitMQ).
Un worker se chargerait ensuite de mettre à jour la base de données par batch, ce qui réduit fortement la charge sur la base.

### 4. Gestion du capping d’impressions

Le capping permet de limiter le nombre de fois qu’un utilisateur voit une publicité.

Une approche possible serait :

* utiliser un identifiant utilisateur (cookie ou device id)
* stocker un compteur dans Redis avec une clé du type `capping:user_id:campaign_id`
* vérifier ce compteur avant de diffuser la publicité

### 5. Scalabilité en production

Pour un déploiement à grande échelle, l’architecture pourrait évoluer vers :

**Kubernetes**

Utiliser Kubernetes pour orchestrer les conteneurs et permettre l’auto-scaling en fonction de la charge.

**Database sharding**

Partitionner MongoDB afin de répartir les données sur plusieurs noeuds.

**Monitoring**

Mettre en place des outils comme Prometheus et Grafana afin de surveiller la latence des endpoints et la charge du système.

## Bonus implémentés

* Dockerisation complète du projet
* Utilisation de TypeScript sur le frontend
* Utilisation du pipeline d’agrégation MongoDB pour les statistiques
* Interface simple et responsive avec Tailwind CSS

## Vidéo de présentation
https://www.loom.com/share/2b82d3a015b3492390f88d11830343ac
