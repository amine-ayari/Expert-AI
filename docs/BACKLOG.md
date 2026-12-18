# AI AutoExpert — Backlog

**Objectif produit :** passer d'environ **1 journée** de saisie par rapport d'expertise à **1 à 2 heures**, l'expert ne faisant plus que vérifier et approuver.
**Équipe :** Amine  **Dépôt :** https://github.com/amine-ayari/Expert-AI, travail sur `dev`.
**Architecture de référence :** document « AI AutoExpert – Architecture technique » (privé, hors dépôt).

Légende de taille : **S** = moins d'une journée · **M** = 2 à 4 jours · **L** = 1 à 2 semaines · **XL** = plus de 2 semaines (à découper).
Chaque ticket est terminé quand ses critères sont vérifiés, que les tests passent en CI et que la PR est fusionnée dans `dev`.

---

## Ordre des phases

| Phase | Contenu | Ce qu'on peut montrer à la fin |
|---|---|---|
| 0 | Poste de travail, dépôt, CI, automatisation | Un push lance les tests tout seul |
| 1 | Socle backend, connexion, bureaux, dossiers, fichiers | Créer un dossier et y déposer des documents |
| D | Données d'entraînement (en parallèle dès la phase 1) | Un jeu anonymisé et un jeu de test figé |
| 2 | IA : lecture des documents | Carte grise, constat, ordre de mission lus automatiquement |
| 3 | Estimation, devis, facture, honoraires | Devis contrôlé, facture rapprochée, honoraires calculés |
| 4 | Rapport final et signature | Rapport PDF généré, validé, transmis |
| 5 | Application mobile terrain | Photos et dossier depuis le téléphone, hors ligne |
| 6 | IA : dommages sur photos | Pièces touchées proposées à partir des photos |
| 7 | Mails entrants | Les pièces jointes arrivent seules dans le bon dossier |
| 8 | Gestion complète (remplacer ESA4) | Délais, facturation, statistiques, administration |
| 9 | Mise en production | Bureau pilote en production, sécurisé |

**Mesure de succès suivie à chaque phase :** temps moyen pour produire un rapport, taux de champs remplis par l'IA, taux de champs corrigés par l'expert.

---

## Phase 0 — Poste de travail, dépôt et automatisation

- [ ] **P0-01 Installer les outils (S).** Docker Desktop, Node 22 LTS (Node 18 actuel trop ancien pour Angular), GitHub CLI `gh`, Java 21 (ou garder 17), Flutter déjà présent.
  *Fini quand :* `docker`, `node -v` (22.x), `gh auth status`, `flutter doctor` répondent sans erreur.
- [x] **P0-02 Structurer le dépôt en monorepo (S).** Un seul dépôt `Expert-AI` avec `BackExpert/`, `FrontAngular/`, `Frontmobile/`, `ai-service/`, `infra/`, `docs/`. Chaque dossier reste un projet indépendant ouvert dans VS Code.
  *Fini quand :* le dépôt local est relié à GitHub et poussé sur `dev`.
- [ ] **P0-03 Règles de branches (S).** `feature/<ticket>` → PR vers `dev` → `test` (recette) → `main` (production). `main` et `test` protégées : PR obligatoire, CI verte obligatoire.
  *Fini quand :* un push direct sur `main` est refusé.
- [ ] **P0-04 Conventions (S).** Messages de commit (`feat:`, `fix:`…), modèle de PR, `.editorconfig`, `.gitignore` par projet, `README` de démarrage, fichier de règles du projet pour l'agent de code.
- [x] **P0-05 Renommer le package backend (S).** `com.example.backexpert` → package définitif (proposition : `tn.aiautoexpert`), `groupId` et nom d'application.
- [ ] **P0-06 Environnement local Docker Compose (M).** PostgreSQL 18, Keycloak, SeaweedFS, Mailpit (faux serveur mail) dans `infra/docker-compose.yml`, avec données fictives.
  *Fini quand :* `docker compose up` démarre tout et le backend s'y connecte.
- [ ] **P0-07 CI GitHub Actions (M).** *Backend fait ; Angular, mobile et IA à ajouter avec leurs projets.* Un workflow par projet, lancé seulement si ses fichiers changent : compilation, tests, analyse de code (Checkstyle/SpotBugs pour Java, ESLint pour Angular, `flutter analyze` pour mobile, Ruff/pytest pour l'IA).
- [ ] **P0-08 Sécurité automatique (S).** Dependabot (mises à jour des dépendances), CodeQL (failles dans le code), Gitleaks (secrets poussés par erreur), Trivy (images Docker).
- [ ] **P0-09 Correction automatique (M).** Agent de correction dans GitHub Actions : quand la CI échoue ou qu'une alerte de sécurité apparaît, l'agent analyse, corrige sur une branche `autofix/...` et ouvre une PR vers `dev`. La CI repasse sur la PR. Amine fusionne. Fusion automatique seulement pour les mises à jour mineures de dépendances avec CI verte.
  *Prérequis :* clé API de l'agent dans les secrets GitHub (coût à surveiller).
  *Fini quand :* une erreur volontaire de test produit une PR de correction.
- [ ] **P0-10 Revue de code automatique (S).** L'agent relit chaque PR et commente (bugs, sécurité, règles du projet).

## Phase 1 — Socle backend, connexion, bureaux, dossiers, fichiers

- [x] **P1-01 Dépendances backend (S).** Spring Web, Validation, Security + OAuth2 Resource Server, Flyway, PostgreSQL, Spring Modulith, springdoc-openapi, Testcontainers, client S3 (AWS SDK v2, compatible SeaweedFS).
- [x] **P1-02 Structure modulaire (M).** Modules `identity`, `offices`, `claims`, `vehicles`, `documents`, `audit` en architecture hexagonale (domain, application, infrastructure, api). Test Spring Modulith qui échoue si un module viole les règles.
- [ ] **P1-03 Base `platform` (M).** Tables `offices`, `users`, `office_memberships`, `tenant_databases`, `subscriptions`, référentiels. Migrations Flyway dans `db/migration/platform`.
- [ ] **P1-04 Une base par bureau (L).** Création d'un bureau = rôle PostgreSQL + base + migrations Flyway + ligne dans `tenant_databases`. `AbstractRoutingDataSource` qui choisit la base du bureau vérifié. Migrations appliquées à toutes les bases avec rapport d'échec.
  *Fini quand :* un test Testcontainers prouve que le bureau A ne peut ni lire ni se connecter à la base du bureau B, et qu'une requête sans bureau est refusée.
- [ ] **P1-05 Keycloak et rôles (M).** Realm, clients `web` et `mobile` (PKCE), rôles SECRETARY / EXPERT / MANAGER / ADMIN, double authentification pour les responsables. Backend en Resource Server JWT.
- [ ] **P1-06 Bureau actif (S).** En-tête `X-Office-Id` revérifié contre `office_memberships` à chaque requête.
- [ ] **P1-07 Dossier (claims) (L).** Création, lecture, liste paginée par curseur, modification avec `If-Match` (verrouillage optimiste), `Idempotency-Key` sur les POST, numérotation par bureau, parties (assuré, adverse, garage).
- [ ] **P1-08 Machine à états du dossier (M).** Module `workflows` : transitions autorisées, rôle, condition, motif, `claim_status_history`, route `POST /claims/{id}/transitions`.
- [ ] **P1-09 Véhicules (M).** Véhicule par bureau, `claim_vehicles` (assuré, adverse), recherche par immatriculation, référentiel marques / modèles.
- [ ] **P1-10 Documents et fichiers (L).** URL signée d'envoi vers SeaweedFS, confirmation, contrôle du type réel, SHA-256, antivirus ClamAV, versions, URL signée de lecture courte, bucket par bureau.
- [ ] **P1-11 Audit (M).** Journal en insertion seule, chaînage par empreinte, événements des autres modules.
- [ ] **P1-12 Erreurs et contrat d'API (S).** Format RFC 9457, OpenAPI publié, génération du client TypeScript pour Angular.
- [ ] **P1-13 Front Angular : socle (L).** Projet Angular dans `FrontAngular/`, connexion Keycloak, choix du bureau, mise en page, garde de routes par rôle, client API généré. *Fait : projet Angular 22 en PWA, architecture par fonctionnalité, choix du bureau, mise en page, gardes de routes par rôle, CI. Reste : connexion Keycloak (avec P1-05), client API généré (avec P1-12).*
- [ ] **P1-14 Front Angular : dossiers (L).** Liste, fiche dossier, création, véhicules, dépôt de documents par glisser-déposer, historique des statuts.

## Phase D — Données d'entraînement (en parallèle, sur le poste d'Amine)

Les données restent sur la machine d'Amine. Les scripts tournent sur place ; on ne partage qu'un petit échantillon anonymisé.

- [ ] **D-01 Cadre légal (S).** Autorisation écrite de la gérante pour l'usage des anciens dossiers, déclaration INPDP, règle de conservation des données d'entraînement.
- [ ] **D-02 Inventaire (M).** Script qui compte, par dossier : photos, carte grise, constat, ordre de mission, devis, facture, rapport final, et la qualité (format, résolution, lisibilité).
  *Fini quand :* un tableau dit combien de dossiers sont complets.
- [ ] **D-03 Anonymisation (L).** Floutage des plaques et des visages, masquage des noms, CIN, téléphones, numéros de contrat. Contrôle manuel d'un échantillon.
- [ ] **D-04 Extraction des étiquettes depuis les rapports (L).** Depuis chaque rapport final : véhicule, pièces remplacées ou réparées, main-d'œuvre, montants, honoraires. Ces valeurs servent de « bonne réponse » pour entraîner et évaluer.
- [ ] **D-05 Jeu de test figé (S).** 10 à 15 % des dossiers mis de côté, jamais utilisés pour l'entraînement.
- [ ] **D-06 Annotation des photos (XL, plus tard).** Pour la phase 6 : outil d'annotation (Label Studio, gratuit) pour encadrer pièces et dommages sur un sous-ensemble.

## Phase 2 — IA : lecture des documents

- [ ] **P2-01 Service IA (M).** Projet `ai-service/` en Python FastAPI, Docker, endpoint de santé, schémas de sortie JSON versionnés.
- [ ] **P2-02 Communication backend ↔ IA (M).** RabbitMQ, outbox transactionnelle, files `ai.jobs.*`, `ai.results`, `ai.failures`, idempotence, reprises, dead-letter.
- [ ] **P2-03 Classification des documents (M).** Carte grise, constat, ordre de mission, devis, facture, photo, autre.
- [ ] **P2-04 Lecture de la carte grise (L).** Arabe et français : immatriculation, VIN, marque, modèle, date de mise en circulation, puissance fiscale, propriétaire.
- [ ] **P2-05 Lecture de l'ordre de mission et du constat (L).** Assureur, référence de sinistre, date de mission, date et lieu de l'accident, parties, point de choc déclaré.
- [ ] **P2-06 Propositions dans l'écran (L).** Chaque champ proposé affiche sa source (document, zone), son score de confiance, et se valide, se corrige ou se rejette. Les décisions vont dans `ai_prediction_reviews`.
- [ ] **P2-07 Évaluation (M).** Script qui mesure, par champ, le taux de lecture correcte sur le jeu de test. Résultat enregistré dans `ai_model_versions`.
  *Objectif à valider :* au moins 90 % de champs corrects sur la carte grise.
- [ ] **P2-08 Sécurité IA (S).** Le texte des documents n'est jamais une instruction, sorties validées contre le schéma JSON.
- [ ] **P2-09 Choix de l'hébergement GPU (S).** Tests sur offres gratuites, puis choix d'un serveur pour la production.

## Phase 3 — Estimation, devis, facture et honoraires

- [ ] **P3-01 Estimation (L).** Lignes pièces, main-d'œuvre, peinture, vétusté, remises, TVA, totaux calculés par le backend en `numeric(14,3)`, versions.
- [ ] **P3-02 Lecture du devis et de la facture (L).** Extraction des lignes (référence, désignation, quantité, prix, heures).
- [ ] **P3-03 Contrôle devis / point de choc (L).** Signale les pièces du devis éloignées de la zone de choc, à partir d'une table « zone → pièces voisines » par type de véhicule.
- [ ] **P3-04 Rapprochement facture / devis (M).** Ligne par ligne : pièce facturée non prévue, prix différent, pièce prévue non facturée.
- [ ] **P3-05 Règles et honoraires (M).** Table de règles versionnée (convention FTUSA, seuils, barèmes par compagnie) et calcul automatique des honoraires. Valeurs validées par la gérante.
- [ ] **P3-06 Écran d'estimation Angular (L).** Tableau éditable, écarts surlignés, explication de chaque alerte.

## Phase 4 — Rapport final et signature

- [ ] **P4-01 Modèles de rapport (M).** Modèle par bureau et par compagnie, conforme aux annexes de la convention FTUSA.
- [ ] **P4-02 Génération PDF (L).** Rapport rempli à partir du dossier, version figée, empreinte SHA-256, photo du point de choc avec immatriculation.
- [ ] **P4-03 Rédaction assistée (M).** Texte des observations proposé par l'IA, toujours modifiable.
- [ ] **P4-04 Validation et signature (M).** Validation interne en V1 ; prestataire de signature certifiée à choisir.
- [ ] **P4-05 Transmission (M).** Portail, mail ou papier avec décharge scannée, `report_transmissions`.
- [ ] **P4-06 Mesure du gain de temps (S).** Temps entre création du dossier et rapport validé, comparé à la journée actuelle.

## Phase 5 — Application mobile terrain

- [ ] **P5-01 Socle Flutter (M).** Projet dans `Frontmobile/`, architecture par fonctionnalité, Riverpod, connexion Keycloak PKCE, client API généré. *Fait : projet, architecture, Riverpod, go_router, thème, CI. Reste : Keycloak PKCE (avec P1-05), client API (avec P1-12).*
- [ ] **P5-02 Enregistrement de l'appareil (M).** Paire de clés dans le Keystore / Secure Enclave, approbation par le responsable, révocation.
- [ ] **P5-03 Base locale chiffrée (M).** Drift + SQLCipher, brouillons enregistrés à chaque champ.
- [ ] **P5-04 Protocole photo guidé (L).** Plaque, carte grise, constat, vues générales, point de choc, détails ; compression sans perte des détails utiles.
- [ ] **P5-05 Synchronisation (XL).** `sync_outbox` avec `client_operation_id`, `upload_queue` avec reprise, conflits, curseur de réception, ancien format accepté par le serveur.
- [ ] **P5-06 Copie de secours et délais hors ligne (M).** Copie chiffrée côté serveur, rappel après 7 jours sans réseau, rappel des délais FTUSA sur le téléphone.
- [ ] **P5-07 Propositions IA sur le téléphone (M).** L'expert valide ou corrige les champs lus par l'IA.

## Phase 6 — IA : dommages sur photos

- [ ] **P6-01 Premier modèle « pièces touchées » (L).** Classification multi-étiquettes entraînée avec les pièces des rapports (D-04), sans annotation manuelle.
- [ ] **P6-02 Détecteur de dommages (XL).** RT-DETR (licence Apache 2.0) entraîné sur les photos annotées (D-06).
- [ ] **P6-03 Suggestions de pièces voisines (M).** À partir des dommages détectés et de la base de connaissances (pgvector).
- [ ] **P6-04 Évaluation par type de dommage (M).** Jeu de test figé, seuil minimal avant mise en service.

## Phase 7 — Mails entrants

- [ ] **P7-01 Connexion des boîtes mail (M).** IMAP, Microsoft Graph, Gmail API ; identifiants chiffrés, révocables.
- [ ] **P7-02 Service d'ingestion (L).** Lecture des mails, contrôle des pièces jointes, quarantaine, dépôt dans SeaweedFS.
- [ ] **P7-03 Rattachement automatique (M).** Par immatriculation, référence de sinistre ou expéditeur ; sinon file « à trier ».
- [ ] **P7-04 Écran « À traiter » (M).** Mails non rattachés, délais proches, conflits, tâches.

## Phase 8 — Gestion complète (remplacer ESA4)

- [ ] **P8-01 Délais de la convention (M).** Échéances calculées, alertes avant chaque échéance, tâche « dossier bloqué ».
- [ ] **P8-02 Notifications (M).** Notifications dans l'app, push mobile, mails sortants.
- [ ] **P8-03 Facturation et encaissements (L).** Factures d'honoraires, paiements, statuts séparés du dossier.
- [ ] **P8-04 Compagnies d'assurance (M).** Configuration par bureau : pièces exigées, modèle de rapport, mode de transmission, tarifs.
- [ ] **P8-05 Statistiques (M).** Délais, honoraires, volumes par compagnie, temps gagné grâce à l'IA.
- [ ] **P8-06 Administration plateforme (L).** Bureaux, abonnements, référentiels, suivi des migrations par base.
- [ ] **P8-07 Reprise des anciens dossiers (L).** Import des dossiers existants dans la base du bureau.
- [ ] **P8-08 Comparaison avec ESA4 (S).** Liste des fonctions d'ESA4 utilisées par la gérante, cochées une à une.

## Phase 9 — Mise en production

- [ ] **P9-01 Hébergeur tunisien (S).** Choix, contrat, localisation des données.
- [ ] **P9-02 Déploiement (L).** Docker Compose de production, Traefik + TLS, 2 instances backend, secrets dans un coffre.
- [ ] **P9-03 Sauvegardes (M).** PostgreSQL quotidien + WAL continu, `pg_dump` par base, SeaweedFS versionné, copie hors site, test de restauration mensuel.
- [ ] **P9-04 Observabilité (M).** Prometheus, Grafana, Loki, alertes.
- [ ] **P9-05 Performance (M).** Test de charge, `pg_stat_statements`, index manquants, PgBouncer.
- [ ] **P9-06 Sécurité (L).** Revue OWASP, test d'intrusion externe, revue des droits, procédure d'incident.
- [ ] **P9-07 Conformité (M).** INPDP, durée de conservation de 10 ans, purge et anonymisation, mentions légales, conditions d'utilisation.
- [ ] **P9-08 Bureau pilote (L).** Installation chez la gérante, formation, retours, corrections.

---

## Décisions encore ouvertes

| Sujet | À décider avant |
|---|---|
| Accepter les suggestions du document (une base par bureau, SeaweedFS) | P1-03 |
| Nom définitif du package Java | P0-05 |
| Hébergement GPU | P2-09 |
| Prestataire de signature certifiée | P4-04 |
| Hébergeur tunisien | P9-01 |
| Prix et formule d'abonnement | P8-06 |
