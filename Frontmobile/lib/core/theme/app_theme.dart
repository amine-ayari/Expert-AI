import 'package:flutter/material.dart';

abstract final class AppTheme {
  static const _seed = Color(0xFF1F5FAD);

  static ThemeData get light => _build(Brightness.light);
  static ThemeData get dark => _build(Brightness.dark);

  static ThemeData _build(Brightness brightness) {
    final scheme = ColorScheme.fromSeed(seedColor: _seed, brightness: brightness);
    return ThemeData(
      colorScheme: scheme,
      useMaterial3: true,
      // Cibles tactiles d'au moins 48 dp : l'expert travaille souvent avec des gants ou en extérieur.
      materialTapTargetSize: MaterialTapTargetSize.padded,
      filledButtonTheme: FilledButtonThemeData(style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(52))),
    );
  }
}
