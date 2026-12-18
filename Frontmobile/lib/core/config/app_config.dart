/// Configuration lue au lancement : `flutter run --dart-define=API_BASE_URL=...`.
/// Aucune valeur secrète ici : l'application mobile est publique par nature.
abstract final class AppConfig {
  static const apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:8080/api/v1', // l'hôte vu depuis l'émulateur Android
  );

  static const keycloakIssuer = String.fromEnvironment(
    'KEYCLOAK_ISSUER',
    defaultValue: 'http://10.0.2.2:8180/realms/aiautoexpert',
  );

  static const keycloakClientId = String.fromEnvironment('KEYCLOAK_CLIENT_ID', defaultValue: 'mobile');
}
