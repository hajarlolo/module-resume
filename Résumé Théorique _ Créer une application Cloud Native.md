## Sommaire des Parties 1 et 2
1. **Introduire le Cloud Native**
    *   Définir le cloud
    *   Définir l’approche cloud native
2. **Créer des APIs REST simples en Node JS et Express JS**
    *   Introduire Express et Node js
    *   Créer des APIs REST
    *   Authentifier une API REST avec JWT

---

# PARTIE 1 : Introduire le Cloud Native

## Chapitre 1 : Définir le Cloud

### 1. Concept du cloud et ses avantages
Le terme « cloud » désigne les serveurs accessibles sur Internet, ainsi que les logiciels et bases de données qui fonctionnent sur ces serveurs, hébergés dans des datacenters mondiaux.

**Avantages principaux :**
*   **Accessibilité :** Accès aux fichiers depuis n'importe quel appareil (ex: Instagram, Gmail).
*   **Réduction des coûts :** Pas besoin de gérer des serveurs physiques en interne.
*   **Maintenance :** Gérée par le fournisseur de cloud.

**Caractéristiques essentielles du Cloud Computing :**
*   Libre-service à la demande.
*   Service mesurable.
*   Mutualisation des ressources.
*   Élasticité rapide.

### 2. Différence entre cloud privé, public et hybride
| Type de Cloud | Description |
| :--- | :--- |
| **Public** | Infrastructure appartenant à un fournisseur tiers (AWS, Azure, Google Cloud). |
| **Privé** | Environnement spécifique à un utilisateur ou groupe, souvent derrière un pare-feu. |
| **Hybride** | Combinaison de clouds publics et privés connectés via LAN, WAN ou VPN. |

### 3. Services du cloud (IaaS, PaaS, SaaS)
*   **IaaS (Infrastructure as a Service) :** Fournit virtualisation, stockage, réseaux et serveurs. L'utilisateur gère l'OS et les applications. *Ex: AWS EC2, Azure VM.*
*   **PaaS (Platform as a Service) :** Fournit l'infrastructure + l'OS et l'environnement d'exécution. L'utilisateur gère uniquement ses applications. *Ex: Azure App Service, Google App Engine.*
*   **SaaS (Software as a Service) :** Fournit une application complète accessible via navigateur. Le fournisseur gère tout. *Ex: Office 365, Zoom.*

---

## Chapitre 2 : Définir l’approche Cloud Native

### 1. Définition
L'approche **Cloud Native** décrit une méthode de développement où les applications sont conçues dès le départ pour exploiter pleinement les atouts du Cloud Computing (résilience, évolutivité).

### 2. Les 4 Piliers
*   **Microservices :** Décomposition en éléments simples et indépendants.
*   **Conteneurs :** Package isolant le code et ses dépendances (ex: Docker).
*   **DevOps :** Collaboration étroite entre les équipes de développement (Dev) et d'exploitation (Ops).
*   **Continuous Delivery (CI/CD) :** Automatisation des processus de déploiement.

### 3. Avantages et Exemples
*   **Flexibilité :** Les modifications n'impactent pas l'ensemble du logiciel.
*   **Scalabilité :** Mise à l'échelle individuelle des services.
*   **Exemples d'entreprises :** Netflix (600+ services), Uber (1000+ services), WeChat (3000+ services).

---

# PARTIE 2 : Créer des APIs REST simples en Node JS et Express JS

## Chapitre 1 : Introduire Express et Node JS

### 1. Concept des APIs REST
Une API est une interface permettant à deux systèmes d'interagir automatiquement. **REST** est un style architectural utilisant les méthodes HTTP.

**Méthodes HTTP principales :**
*   **GET :** Demande de données (visible dans l'URL, mis en cache).
*   **POST :** Envoi de données pour traitement (plus sûr, pas de limite de taille).
*   **PUT :** Mise à jour d'une ressource.
*   **DELETE :** Suppression d'une ressource.

### 2. Écosystème Node.js
Node.js est un environnement d'exécution JavaScript côté serveur, basé sur le moteur V8 de Google.
*   **Architecture :** Single Threaded Event Loop (E/S non bloquantes).
*   **Caractéristiques :** Rapide, évolutif, multiplateforme.
*   **NPM :** Gestionnaire de paquets avec plus d'un million de modules.

### 3. Configuration de l'environnement
*   **Installation :** Téléchargement du MSI sur nodejs.org.
*   **Vérification :** `node -v` et `npm -v`.
*   **Commandes NPM :** `npm init` (créer package.json), `npm install express` (installer le framework).

### 4. Les Modules en Node.js
*   **Export :** `module.exports = maFonction;`
*   **Import :** `const monModule = require('./monFichier');`
*   **ES6 Import/Export :** `import` et `export` (nécessite souvent Babel pour Express).

---

## Chapitre 2 : Créer des APIs REST

### 1. Opérations CRUD sur un fichier JSON
L'objectif est d'exposer des données (ex: `equipes.json`) via des routes :
*   `GET /equipes` : Afficher toutes les équipes.
*   `GET /equipes/:id` : Afficher une équipe spécifique.
*   `POST /equipes` : Créer une équipe.
*   `PUT /equipes/:id` : Modifier une équipe.
*   `DELETE /equipes/:id` : Supprimer une équipe.

### 2. Étapes de développement
1.  **Ressources :** Fichiers JSON ou bases de données (MongoDB, MySQL).
2.  **Routes :** Chemins HTTP définissant les actions sur les ressources.
