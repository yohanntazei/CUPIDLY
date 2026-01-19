# 01_research – Recherche & cadrage du problème

Ce dossier regroupe l’ensemble du travail de **recherche** et de **cadrage du problème** mené dans la phase « Product Design » du projet.

L’objectif de cette phase est de comprendre le contexte des applications de rencontre, les usages réels des utilisateurs, leurs frustrations et leurs attentes, afin de formuler clairement le problème que notre produit cherche à résoudre et de définir des objectifs mesurables pour le MVP.

---

## Structure du dossier

Le dossier [`01_research`](../01_%20research/) contient les fichiers suivants :

- [`benchmark.md`](./benchmark.md)  
- [`interviews.md`](./interviews.md)  
- [`problem_statement.md`](./problem_statement.md) 
- [`objectives_contraints.md`](./objectives_contraints.md)
- le sous-dossier [`src/`](./src/) contenant les visuels utilisés dans la partie interviews.

> Chaque fichier joue un rôle complémentaire dans la compréhension du problème et la préparation des étapes suivantes (personas, user journey, wireframes, etc.).

---

## Détail des fichiers

### [`benchmark.md`](./benchmark.md)

Ce document présente un **benchmark** de plusieurs solutions existantes :
- **Tinder**
- **Hinge**
- **Twitter (X)**

Pour chaque application, nous décrivons :
- l’objectif principal,
- le fonctionnement général,
- les points positifs,
- les limites identifiées,
- ce que nous en retirons pour notre propre produit.


> De ces différents points découlent des constats nourrissant l’idée de combiner la **mise en relation** des applis de rencontre avec la **richesse de contenu** des réseaux sociaux.

---

### [`interviews.md`](./interviews.md)

Ce fichier rassemble les comptes rendus de plusieurs **interviews** réalisés auprès de personnes d’âges et de profils différents (hommes et femmes, motivations variées : relation sérieuse, coups d’un soir, curiosité, etc.) auquels les mêmes questions ont été posées :

  - 1) Est ce que tu utilises les sites de rencontre ? Si oui depuis quand utilise-tu les sites de rencontre ?
  - 2) Quelle est ta motivation à utiliser un site de rencontre ?
  - 3) Qu'est ce qui te pousse a swipper a droite / matcher avec un profil (honnêtement)?
  - 4) Quel site de rencontre te vient à l'esprit en premier
  - 5) Accepterais tu de payer pour un abonnement ou autre fonctionnalité payante?
  - 6) Qu'est ce qui te frustre sur les sites de rencontres ?
  - 7) Quelles fonctionnalités aimerais- tu sur un site de rencontres ?
  - 8) Quelle est ta phrase d'accroche pour aborder quelqu'un ? Ou ta méthode ?

On y trouve donc :
- les habitudes d’utilisation des sites de rencontre,
- les motivations principales (recherche de relation sérieuse, curiosité, etc.),
- les critères de swipe (physique, description, humour…),
- la perception des principales plateformes (Tinder, Meetic, Hinge, Fruitz…),
- la disposition à payer ou non pour des fonctionnalités premium,
- les **sources de frustration** (faux profils, catfish, personnes mal intentionnées, ghosting…),
- les **fonctionnalités souhaitées** (vérification d’identité, meilleure sécurité, vérification des profils, etc.),
- quelques exemples de phrases/méthodes d’accroche.

La seconde partie du document synthétise ces données sous forme de **graphiques** (voir le dossier [`src/`](./src/)).

> Ces éléments constituent la base factuelle de notre compréhension des besoins et frustrations des utilisateurs.

---

### [`problem_statement.md`](./problem_statement.md)

Ce document formule le **problème central** que notre application cherche à résoudre, en s’appuyant sur le benchmark et les interviews.

Les axes principaux sont :
- **Réduire la superficialité des rencontres**
- **Faciliter les conversations après le match**
- **Créer des connexions basées sur de vrais intérêts communs**

> Le fichier conclut sur l’idée d’une application qui combine les forces de Tinder (mise en relation) et de Twitter (expression par le contenu) pour favoriser des échanges plus naturels, moins superficiels et plus alignés avec les affinités réelles des utilisateurs.

---

### [`objectives_contraints.md`](./objectives_contraints.md)

Ce fichier précise les **objectifs**, les **potentiels problèmes rencontrés** issues des interviews, les **contraintes** du projet ainsi que les **critères de réussite** du MVP.

On y trouve :

- **Objectifs du projet** notamment : 
  - Diminuer le poids du critère purement physique dans les matchs.  
  - Mettre le contenu et l’expression personnelle au cœur des interactions.  

- **Problèmes rencontrés issues des interviews** notamment :  
  - Le swipe basé uniquement sur le physique est vécu comme trop superficiel.  
  - Les faux profils et les personnes mal intentionnées sont une frustration majeure.  

- **Contraintes**  notamment :
  - Projet à réaliser dans un temps limité.   
  - Certaines fonctionnalités importantes (vérification d’identité avancée, modération poussée…) sont identifiées mais reportées au-delà du MVP.

- **Critères de réussite du MVP** notamment : 
  - Le concept est compris rapidement.  
  - Le contenu partagé facilite le démarrage et la qualité des conversations.

---

### Dossier [`src/`](./src/)

Le dossier [`src/`](./src/) contient les **visuels (fichiers .png)** utilisés dans [`interviews.md`](./interviews.md). Il s’agit principalement de graphiques et schémas issus des réponses aux interviews :

- [`utilisation_site_rencontre.png`](./src/utilisation_site_rencontre.png) – taux d’utilisation des sites de rencontre.  
- [`motivation_principale.png`](./src/motivation_principale.png) – motivations principales pour utiliser ces services.  
- [`critere_swipe.png`](./src/critere_swipe.png) – critères mis en avant lors du swipe/match.  
- [`application.png`](./src/application.png) – principales applications citées.  
- [`pret_a_payer.png`](./src/pret_a_payer.png) – disposition à payer ou non des fonctionnalités premium.  
- [`source_de_frustration.png`](./src/source_de_frustration.png) – principales sources de frustration.  
- [`fonctionalite_souhaitee.png`](./src/fonctionalite_souhaitee.png) – fonctionnalités souhaitées par les utilisateurs.  
- [`methode_approche.png`](./src/methode_approche.png) – méthodes d’approche/phrases utilisées.

Ces visuels complètent les analyses textuelles et permettent de **visualiser rapidement** les tendances dégagées lors de la phase de recherche.

---

## Lien avec les autres dossiers de [`docs/`](../)

Les éléments réunis dans [`01_research`](../01_%20research/) servent de base à toutes les étapes suivantes du **product design** :
- la création des **personas** ([`02_personas`](../02_%20personas/)),
- la définition du **user journey** ([`03_user_journey`](../03_%20user%20_%20journey/)),
- le **UX Design** (wireframes, maquettes, prototype),
- puis la définition du **MVP**.

> Ce dossier doit être lu comme la **fondation factuelle** du projet : il justifie les choix de conception réalisés par la suite.
