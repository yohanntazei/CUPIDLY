# Cupidly

**Cupidly** est une application sociale de rencontre permettant aux utilisateurs de publier et d'interagir avec du contenu pour créer des intéractions approfondies et réelles.

---

## Sommaire

- [Aperçu du projet](#aperçu-du-projet)
- [Installation](#installation)
- [Exécution et déploiement](#exécution-et-déploiement)
- [Choix techniques](#choix-techniques)
- [Prototype](#prototype)
- [Structure du dépôt](#structure-du-dépôt)
- [Licence](#licence)

---

## Aperçu du projet

Cupidly est une plateforme sociale de rencontres conçue pour offrir des interactions sincères.
<br> L'objectif est d'explorer comment un produit bien conçu peut répondre à un problème utilisateur clair dans un cadre défini.

Ce projet suit un processus de conception produit :

1. **Analyse des besoins** — Recherche utilisateur et cadrage du problème
2. **Conception UX** — Personas, parcours utilisateur, wireframes et mockups
3. **Prototype et tests** — Prototype cliquable et retours utilisateurs
4. **MVP** — Implémentation du flux utilisateur principal

---

## Installation

### Cloner le dépôt

```bash
git clone git@github.com:EpitechBachelorPromo2028/B-TBM-100-PAR-1-1-yowl-19.git
cd git@github.com:EpitechBachelorPromo2028/B-TBM-100-PAR-1-1-yowl-19.git
```

---

## Exécution et déploiement


```bash
cd cupidly/mvp
docker compose up --build

# Le serveur se lance par défaut sur http://localhost:5173
```

---


## Choix techniques

| Composant | Technologie | Justification |
|-----------|-------------|---------------|
| **Frontend** | React/Vite | Framework moderne, expérience utilisateur optimisée |
| **Conteneurisation** | Docker | Environnement reproductible, déploiement simplifié |
| **Orchestration** | Docker Compose | Gestion simplifiée |

---

## Prototype

**Lien vers le prototype** : 
<br> https://www.figma.com/design/ib9cwP8p199Ex2dez1Um1c/Cupidly-Prototype?node-id=0-1&t=sUo5hO8N1dRTU6gd-1

Le prototype interactif présente l'expérience utilisateur prévue avant le développement.

---

## Structure du dépôt

```
cupidly/
├── docs/                               # Product Design
│   ├── 01_research/                    # Recherche et cadrage du problème
│   │   ├── interviews.md               # Interviews utilisateurs
│   │   ├── benchmark.md                # Analyse des solutions similaires
│   │   ├── objectives_constraints.md   # Objectifs et contraintes
│   │   └── problem_statement.md        # Définition du problème
│   │
│   ├── 02_personas/                    # Personas utilisateurs
│   │   └── persona_*.md                # Profils utilisateurs détaillés
│   │
│   ├── 03_user_journey/                # Parcours utilisateur
│   │   └── user_journey.md             # Scénario d'utilisation principal
│   │
│   ├── 04_wireframes/                  # Wireframes
│   │
│   ├── 05_mockups/                     # Mockups
│   │
│   ├── 06_prototype/                   # Prototype intéractif
│   │
│   ├── 07_feedback/                    # Retours utilisateurs
│   │   ├── test_protocol.md            # Protocole de test
│   │   └── feedback_summary.md         # Compte-rendu des retours
│   │
│   ├── 08_prioritization/              # Priorisation
│   │   ├── prioritization_matrix.md    # Matrice de priorisation (MoSCoW)
│   │   └── mvp_definition.md           # Définition du MVP
│   │
│   └── 09_pitch/                       # Pitch produit
│       └── pitch_deck.pdf              # Présentation finale
│
└── mvp/                                # Code source du MVP
    ├── frontend/                       # Application web frontend
    ├── docker-compose.yml              # Configuration Docker
    └── README.md                       # Documentation technique du MVP
```

Chaque dossier dans [`/docs/`](./cupidly/docs/) contient un fichier `README.md` expliquant son contenu.

---

## Licence

Ce projet est réalisé dans le cadre du Projet "YOWL".
<br>
Par Ethan Vuillard, Khaled Arayed, Zied Ben Rhouma et Yohann Falana.
<br>
@Cupidly - 2026.

Tag :