// SPDX-License-Identifier: GPL-3.0-only

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pocket_amp_tools/src/presets/mefcs.dart';
import 'package:pocket_amp_tools/src/presets/preset_backup.dart';
import 'package:pocket_amp_tools/src/presets/preset_meta.dart';
import 'package:pocket_amp_tools/src/ui/presets_page.dart';

import 'support/fake_pedal.dart';

Future<PresetWorkspace> _open(
  WidgetTester tester, {
  Size size = const Size(1000, 800),
  bool loaded = true,
  List<String>? calls,
}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final Uint8List a = demoBank();
  final PresetWorkspace w = PresetWorkspace();
  if (loaded) {
    w.load(
      PresetBackup(
        identity: 'Pocket AMP_105',
        created: DateTime.utc(2026),
        presets: Uint8List.sublistView(a, 0, eqTableAddress),
        eq: Uint8List.sublistView(a, eqTableAddress),
      ),
      'test',
    );
  }
  w.details.metas[3]
    ..name = 'Blues lead'
    ..description = 'Warm drive for the solos in the second set'
    ..rating = 4
    ..labels[MetaCategory.genres]!.add('Blues')
    ..labels[MetaCategory.tags]!.add('Solo');
  w.details.metas[7]
    ..name = 'Slow blues'
    ..labels[MetaCategory.genres]!.add('Blues');
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: LivePage(
          workspace: w,
          canUsePedal: true,
          busy: false,
          onRead: () => calls?.add('read'),
          onEdit: () => calls?.add('edit'),
        ),
      ),
    ),
  );
  await tester.pump();
  return w;
}

void main() {
  testWidgets('a button puts its preset on the pedal and changes nothing', (
    WidgetTester tester,
  ) async {
    final PresetWorkspace w = await _open(tester);
    final Uint8List before = Uint8List.fromList(w.draft!.presets);

    await tester.tap(find.text('Blues lead').last);
    await tester.pump();

    expect(w.selected, 3);
    expect(w.draft!.presets, before);
    expect(find.text('Warm drive for the solos in the second set'), findsOne);
  });

  testWidgets('a tap on a block only turns it on or off', (
    WidgetTester tester,
  ) async {
    final PresetWorkspace w = await _open(tester);
    final int amp = blockNames.indexOf('AMP');
    final bool was = w.draft!.isOn(0, amp);

    await tester.tap(find.text('AMP').first);
    await tester.pump();
    expect(w.draft!.isOn(0, amp), !was);
    expect(w.changed, isEmpty, reason: 'no pedal read, nothing to compare');
    expect(w.unsaved, contains(0));

    await tester.tap(find.text('AMP').first);
    await tester.pump();
    expect(w.draft!.isOn(0, amp), was);
  });

  testWidgets('shares the filter, shown as chips that remove one value', (
    WidgetTester tester,
  ) async {
    final PresetWorkspace w = await _open(tester);
    w.details.setFilter(MetaCategory.genres, 'Blues', true);
    w.details.setMinRating(3);
    await tester.pump();

    expect(find.text('1 of 80 presets'), findsOne);
    expect(find.text('3+ stars'), findsOne);

    await tester.tap(find.byTooltip('Remove the rating'));
    await tester.pump();
    expect(w.details.minRating, 0);
    expect(find.text('2 of 80 presets'), findsOne);
    expect(find.text('Slow blues'), findsOne);

    await tester.tap(find.byTooltip('Remove Blues'));
    await tester.pump();
    expect(w.details.filtering, isFalse);
    expect(find.text('80 presets'), findsOne);
  });

  testWidgets('arrows follow the filter', (WidgetTester tester) async {
    final PresetWorkspace w = await _open(tester);
    w.details.setFilter(MetaCategory.genres, 'Blues', true);
    await tester.pump();

    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    expect(w.selected, 3);
    await tester.sendKeyEvent(LogicalKeyboardKey.arrowRight);
    expect(w.selected, 7);
  });

  testWidgets('Edit hands the preset to the Presets section', (
    WidgetTester tester,
  ) async {
    final List<String> calls = <String>[];
    await _open(tester, calls: calls);
    await tester.tap(find.text('Edit'));
    expect(calls, <String>['edit']);
  });

  testWidgets('− / + step through every size without overflow', (
    WidgetTester tester,
  ) async {
    for (final Size size in <Size>[
      const Size(360, 740),
      const Size(1440, 900),
    ]) {
      final PresetWorkspace w = await _open(tester, size: size);
      while (w.liveSize > 0) {
        await tester.tap(find.byTooltip('Smaller buttons'));
        await tester.pump();
        expect(tester.takeException(), isNull);
      }
      for (int s = 1; s < LivePage.sizes.length; s++) {
        await tester.tap(find.byTooltip('Larger buttons'));
        await tester.pump();
        expect(w.liveSize, s);
        expect(tester.takeException(), isNull);
      }
      expect(
        tester.widget<IconButton>(
          find.widgetWithIcon(IconButton, Icons.add),
        ).onPressed,
        isNull,
      );
    }
  });

  testWidgets('the preset on the pedal stays while the buttons scroll', (
    WidgetTester tester,
  ) async {
    final PresetWorkspace w = await _open(tester);
    w.select(3);
    await tester.pump();
    final Finder description = find.text(
      'Warm drive for the solos in the second set',
    );
    final Offset before = tester.getTopLeft(description);

    await tester.drag(find.byType(GridView), const Offset(0, -600));
    await tester.pumpAndSettle();

    expect(find.text('Slow blues'), findsNothing, reason: 'scrolled away');
    expect(tester.getTopLeft(description), before);
  });

  testWidgets('a long description leaves room for the buttons', (
    WidgetTester tester,
  ) async {
    final PresetWorkspace w = await _open(tester, size: const Size(740, 360));
    w.details.metas[0].description = 'A very long description. ' * 40;
    w.select(0);
    await tester.pump();

    expect(tester.takeException(), isNull);
    expect(tester.getSize(find.byType(GridView)).height, greaterThan(80));
  });

  testWidgets('asks for the presets before there are any', (
    WidgetTester tester,
  ) async {
    final List<String> calls = <String>[];
    await _open(tester, loaded: false, calls: calls);
    await tester.tap(find.text('Read presets from the pedal'));
    expect(calls, <String>['read']);
  });
}
