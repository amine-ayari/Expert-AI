import 'package:aiautoexpert_mobile/app.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  Future<void> pumpApp(WidgetTester tester) async {
    await tester.pumpWidget(const ProviderScope(child: AiAutoExpertApp()));
    await tester.pumpAndSettle();
  }

  testWidgets('un expert non connecté arrive sur l\'écran de connexion', (tester) async {
    await pumpApp(tester);

    expect(find.text('Se connecter'), findsOneWidget);
    expect(find.text('Mes dossiers'), findsNothing);
  });

  testWidgets('après connexion, l\'expert voit ses dossiers puis peut se déconnecter', (tester) async {
    await pumpApp(tester);

    await tester.tap(find.text('Se connecter'));
    await tester.pumpAndSettle();
    expect(find.text('Mes dossiers'), findsOneWidget);
    expect(find.text('Aucun dossier'), findsOneWidget);

    await tester.tap(find.byTooltip('Se déconnecter'));
    await tester.pumpAndSettle();
    expect(find.text('Se connecter'), findsOneWidget);
  });

  testWidgets('le bouton nouveau dossier prévient que la fonction arrive', (tester) async {
    await pumpApp(tester);
    await tester.tap(find.text('Se connecter'));
    await tester.pumpAndSettle();

    await tester.tap(find.byType(FloatingActionButton));
    await tester.pump();

    expect(find.text('La création de dossier arrive bientôt.'), findsOneWidget);
  });
}
