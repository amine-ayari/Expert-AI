import 'package:flutter_riverpod/flutter_riverpod.dart';

/// État de connexion de l'expert.
///
/// Version provisoire : la connexion Keycloak (OpenID Connect + PKCE) et
/// l'enregistrement de l'appareil arrivent avec les tickets P1-05 et P5-02.
class AuthController extends Notifier<bool> {
  @override
  bool build() => false;

  void signIn() => state = true;

  void signOut() => state = false;
}

final authControllerProvider = NotifierProvider<AuthController, bool>(AuthController.new);
