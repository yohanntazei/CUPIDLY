# 05_mockups – Maquettes hautes fidélités

Ce dossier regroupe les **différents écrans** servant de mockups.

Il s’inscrit dans la phase « Product Design », plus précisément dans la partie « UX Design ». Il comporte les **différentes maquettes des pages de l'application** qui seront ensuite intégrées dans le prototype fonctionnel.

---

## Structure du dossier

Le dossier [`05_mockups`](../05_%20mockups/) contient les fichiers images suivants :

- [`01_acceuil.png`](./01_acceuil.png)
- [`02_creation-profil.png`](./02_creation-profil.png)
- [`03_verif-id.png`](./03_verif-id.png)
- [`04_fil.png`](./04_fil.png)
- [`05_profil.png`](./05_profil.png)
- [`06_discussion.png`](./06_discussion.png)

## Détails des fichiers

### [`acceuil`](./01_acceuil.png)

L'image montre le mockup de la page d'accueil contenant des **informations claires** relatives à l'application et **son usage**, son logo ainsi que des boutons pour **s'inscrire et/ou se connecter**. La typographie et la direction artistique (DA) générale sont introduites : couleurs principales, style des boutons, arrondis, ombres et hiérarchie des titres.

### [`creation-profil`](./02_creation-profil.png)

L'image montre le mockup de la page de création de profil (lors de l'inscription de l'utilisateur). L'utilisateur peut ajouter une **photo de profil**, entrer un **nom d'utilisateur**, sélectionner son **sexe**, écrire une courte **biographie**, choisir ses **centres d'intérêts** et poster sa **première publication**. L'écran reprend la typographie et le design général de l'application afin de donner une continuité visuelle entre l'onboarding et le reste du produit.

### [`verif-id`](./03_verif-id.png)

Le mockup de la **page de vérification d'identité** est pensé pour être très visuel afin que l'expérience de l'utilisateur soit la plus simple et rapide possible. La mise en page met en avant :
- une visualisation directe de **la fonctionnalité et son utilité**,
- une zone pour **sélectionner le type de document d'identité**,
- une zone pour **glisser-déposer rapidement le fichier**,
- un message indiquant que **les données sensibles sont protégées**,
- deux boutons permettant soit de **soumettre la vérification**, soit de la **reporter**.

La DA de l'application est conservée, avec des couleurs contrastées sur les appels à l'action.

### [`fil`](./04_fil.png)

Le mockup de la page du **fil d'actualité** présente **différents posts d'autres utilisateurs** et des **boutons d'interactions rapides** : Aimer, Commenter et le bouton **"Matchez"** permettant de commencer une conversation avec l'auteur du post. La structure du post met en avant l'auteur, le contenu et les tags principales en bas, de manière cohérente.

### [`profil`](./05_profil.png)

Le mockup de la page de **profil de l'utilisateur** permet à celui-ci de **visualiser les détails de son profil, ses publications et les statistiques associées** (nombre de likes, matchs, etc.). L’organisation en sections (informations personnelles, bio, centres d’intérêts, contenus publiés) facilite la compréhension du profil et renforce le sentiment de contrôle de l’utilisateur sur ses données.

### [`discussion`](./06_discussion.png)

Le mockup de la page de **discussion entre deux utilisateurs** conserve la DA globale de l'application et met l’accent sur la lisibilité des messages :
- Visualisation rapide du **correspondant** (photo, nom, statut).
- Mise en avant du **contexte de départ** (post à l’origine du match ou du message).
- Affichage clair des **messages échangés** avec alternance de bulles.
- Zone persistante d’**écriture du message** avec un bouton "Envoyer" bien identifié.

---

## Choix de design

Les décisions de design des mockups s’inscrivent dans la logique générale du projet :

- **Focalisation sur un flux principal** : chaque écran correspond à une étape clé du parcours utilisateur (onboarding, création de profil, vérification, consultation du fil, gestion du profil, discussion). Cela reflète la contrainte de proposer un MVP centré sur un **flux essentiel** plutôt que sur de nombreuses fonctionnalités secondaires.
- **Contenus courts et actions immédiates** : les interfaces sont conçues pour encourager la publication et l’interaction autour de contenus (posts, bio concise), conformément à l’objectif de la plateforme.
- **Hiérarchie visuelle claire** : titres, sous-titres, textes et boutons sont hiérarchisés grâce à la taille, au poids de la police et aux couleurs. Les appels à l’action principaux (s’inscrire, publier, matcher, envoyer) utilisent une couleur d’accent reconnaissable.
- **Cohérence de la DA** : palette limitée, composants réutilisables (cartes, boutons, champs de formulaire). Cela facilite à la fois le **développement de l’interface web** pendant la phase MVP et la compréhension de l’application lors des tests.
- **Guidage explicite** : textes d’aide, micro-copy et placements des boutons visent à réduire les zones d’ambiguïté lors des tests utilisateurs (par exemple : texte rassurant sur la vérification d’identité, labels explicites sur les champs de profil).

Ces choix facilitent la transition entre la phase de **Product Design** et la phase **MVP Development**, où ces écrans serviront de référence directe pour le développement front-end.

---

## Décisions d’accessibilité

Les mockups intègrent plusieurs principes d’accessibilité afin de rendre l’application utilisable par un maximum de personnes :

- **Contraste suffisant** : les couleurs de texte et de fond sont choisies pour assurer une bonne lisibilité (fond clair / texte sombre, boutons avec forte différence de contraste). Les surfaces cliquables importantes (CTA) se démarquent nettement du reste de l’interface.
- **Taille de police lisible** : les textes essentiels (titres, boutons, champs de formulaire) utilisent une taille de police suffisante pour être lisibles.
- **Boutons tactiles et cliquables** : les boutons principaux (s’inscrire, envoyer, matcher, publier) possèdent une hauteur et une largeur suffisantes pour être cliqués facilement, réduisant les erreurs et efforts pour l’utilisateur.
- **Utilisation de pictogrammes + texte** : lorsque des icônes sont utilisées (like, commentaire, message), elles sont accompagnées d’un label ou d’un contexte explicite pour éviter l’ambiguïté pour les personnes peu familières des conventions sociales des plateformes.
- **Structuration des contenus** : l’information est organisée par blocs logiques (sections de formulaire, carte de post, zone de messages) permettant d’être facilement parcourue visuellement et plus tard convertis simplement dans un autre language.


Ces décisions d’accessibilité devront être respectées lors du passage au prototype interactif dans [`06_prototype`](../06_%20prototype/) puis au développement du MVP dans le dossier [`mvp/`](../../mvp/).

## Lien avec les autres dossiers de [`docs/`](../)

Ce dossier permet **la conception du premier prototype** dans [`06_prototype`](../06_%20prototype/). Les écrans définis ici reprennent :
- les besoins identifiés dans [`01_research`](../01_%20research/),
- les attentes des personas de [`02_personas`](../02_%20personas/),
- le parcours principal décrit dans [`03_user_journey`](../03_%20user%20_%20journey/),
- et serviront de base aux tests utilisateurs et aux arbitrages de priorisation dans [`07_feedback`](../07_%20feedback/) et [`08_prioritization`](../08_%20prioritization/).
