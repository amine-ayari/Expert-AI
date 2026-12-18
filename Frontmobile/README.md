# Frontmobile — application terrain de l'expert

Application Flutter (Android et iOS) : création du dossier, photos guidées, travail hors ligne.

## Organisation

```
lib/
  main.dart, app.dart        démarrage, thème, routeur
  core/                      config, routeur, thème (partagés)
  features/<fonction>/
    application/             état et logique (Riverpod)
    presentation/            écrans et widgets
    data/                    accès API et base locale (à venir)
```

## Commandes

```bash
flutter pub get
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:8080/api/v1
dart format lib test
flutter analyze
flutter test
```

Ouvrir ce dossier seul dans VS Code (extensions Dart et Flutter).
