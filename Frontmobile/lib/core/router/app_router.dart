import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/auth/application/auth_controller.dart';
import '../../features/auth/presentation/login_screen.dart';
import '../../features/claims/presentation/claims_screen.dart';

abstract final class AppRoutes {
  static const login = '/login';
  static const claims = '/claims';
}

/// Le routeur est créé une seule fois ; il se réévalue quand l'état de connexion change,
/// sans perdre la navigation en cours.
final routerProvider = Provider<GoRouter>((ref) {
  final authChanges = ValueNotifier<bool>(ref.read(authControllerProvider));
  ref.listen<bool>(authControllerProvider, (_, signedIn) => authChanges.value = signedIn);

  final router = GoRouter(
    initialLocation: AppRoutes.claims,
    refreshListenable: authChanges,
    redirect: (context, state) {
      final signedIn = ref.read(authControllerProvider);
      final onLogin = state.matchedLocation == AppRoutes.login;
      if (!signedIn) return onLogin ? null : AppRoutes.login;
      if (onLogin) return AppRoutes.claims;
      return null;
    },
    routes: [
      GoRoute(path: AppRoutes.login, builder: (context, state) => const LoginScreen()),
      GoRoute(path: AppRoutes.claims, builder: (context, state) => const ClaimsScreen()),
    ],
  );

  ref.onDispose(() {
    router.dispose();
    authChanges.dispose();
  });
  return router;
});
