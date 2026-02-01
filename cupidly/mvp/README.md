# Cupidly - MVP Technical Details

## Vue d'ensemble

Cupidly est un prototype MVP d'application de rencontre axée sur la connexion des personnes à travers leurs idées et leurs passions, plutôt que leur apparence. Ce document détaille l'architecture technique, les détails d'implémentation et les spécifications de déploiement.

## Architecture

### Stack Frontend
- **React** - Framework UI fluide
- **Vite** - Outil de build et serveur de développement
- **Framer Motion** - Bibliothèque d'animation pour transitions fluides
- **CSS** - Stylisation

### Structure de l'Application
```
src/
├── App.jsx          # Application principale avec logique de routing
├── index.css        # Styles globaux et variables CSS
└── main.jsx         # Point d'entrée React
```

## Fonctionnalités Principales

### 1. Écran d'accueil
- **Objectif** : Page d'accueil avec introduction à l'application
- **Composants** : Section hero, points forts des fonctionnalités, boutons CTA
- **Animations** : Effets de fondu et de glissement avec Framer Motion

### 2. Création de Profil
- **Objectif** : Création profil utilisateur
- **Champs** : Nom d'utilisateur, bio, sélection d'intérêts, création du premier post

### 3. Écran Fil
- **Objectif** : Fil de contenu interactif
- **Fonctionnalités** : Affichage des posts, fonctionnalité de match, initiation de chat
- **Interactions** : Boutons like, match et chat par post
- **Animations** : Transitions et animations

### 4. Écran Profil
- **Objectif** : Gestion du profil utilisateur et affichage des publications
- **Fonctionnalités** : 
  - Affichage des informations utilisateur
  - Affichage des centres d'intérêt avec tags
  - Statistiques (publications, connexions)
  - Historique des publications personnelles
- **États** : Mode consultation et mode édition
- **Validation** : Sauvegarde automatique des modifications

### 5. Écran Messages
- **Objectif** : Messages
- **Fonctionnalités** :
  - Liste des conversations
  - Envoi de messages textes et images
  - Affichage du post original qui a initié la conversation
- **Gestion des médias** : Upload d'images avec preview
- **Navigation** : Retour à la liste des conversations
- **Animations** : Transitions entre liste de conversations et conversation active

## Implémentation Technique

### Composants
- **Composants Fonctionnels** : Utilisation des fonctionnalités React
- **Hooks** : useState, useEffect pour la gestion d'état
- **Rendu Conditionnel** : Navigation basée sur les pages

### Styles
- **Variables CSS** : Thématisation cohérente
- **Flexbox/Grid** : Mises en page responsives
- **Format télephone** : Design app

### Animations
- **Framer Motion** : Animations 
- **Variants** : Motifs d'animation réutilisables
- **Transitions** : Changements d'écran fluides

## Limitations du MVP

### Périmètre Actuel
- **Pas de Backend** : Prototype frontend uniquement
- **Pas d'Authentification** : Système utilisateur simulé
- **Pas de Persistance des données** : État en mémoire uniquement
- **Pas de Temps Réel** : Démonstration de contenu statique

---

**Version** : 1.0.0
**Dernière Mise à Jour** : Février 2026  
**Statut** : Prototype MVP