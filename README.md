# Expert-AI — AI AutoExpert

Plateforme SaaS d'expertise automobile : l'IA remplit le dossier à partir des documents, des photos et des mails ; l'expert vérifie et approuve.

## Projets

| Dossier | Contenu | Outil |
|---|---|---|
| `BackExpert/` | API Spring Boot (monolithe modulaire) | Java 17+, Maven |
| `FrontAngular/` | Application web et poste de bureau | Angular, VS Code |
| `Frontmobile/` | Application terrain de l'expert | Flutter, VS Code |
| `ai-service/` | Service IA (à venir) | Python, FastAPI |
| `docs/` | Backlog et documentation | — |

## Branches

`feature/<ticket>` → PR vers `dev` → `test` (recette) → `main` (production).

## Démarrer le backend

```bash
cd BackExpert
./mvnw spring-boot:run
```

Le suivi du travail est dans [docs/BACKLOG.md](docs/BACKLOG.md).
