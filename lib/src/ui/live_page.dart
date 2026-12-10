// SPDX-License-Identifier: GPL-3.0-only

part of 'presets_page.dart';

/// The Live section, for playing: large buttons that pick a preset, and the
/// preset on the pedal with its blocks to turn on or off. Nothing else here
/// changes a preset. The filter is the Presets section's own.
class LivePage extends StatelessWidget {
  const LivePage({
    super.key,
    required this.workspace,
    required this.canUsePedal,
    required this.busy,
    required this.onRead,
    required this.onEdit,
  });

  final PresetWorkspace workspace;
  final bool canUsePedal;
  final bool busy;
  final VoidCallback onRead;

  /// Opens the preset on the pedal in the Presets section.
  final VoidCallback onEdit;

  /// The widest a preset button gets, for each step of − / +.
  static const List<double> sizes = <double>[120, 150, 190, 240, 300];

  /// As in the editor: arrows and Page Up/Down follow the filter, F2 goes
  /// to any preset.
  Map<ShortcutActivator, VoidCallback> _keys(
    BuildContext context,
    PresetBackup draft,
    List<int> shown,
  ) {
    void move(int by) => _move(workspace, shown, by);
    return <ShortcutActivator, VoidCallback>{
      const SingleActivator(LogicalKeyboardKey.arrowLeft): () => move(-1),
      const SingleActivator(LogicalKeyboardKey.arrowUp): () => move(-1),
      const SingleActivator(LogicalKeyboardKey.arrowRight): () => move(1),
      const SingleActivator(LogicalKeyboardKey.arrowDown): () => move(1),
      const SingleActivator(LogicalKeyboardKey.pageUp): () => move(-10),
      const SingleActivator(LogicalKeyboardKey.pageDown): () => move(10),
      const SingleActivator(LogicalKeyboardKey.home): () => move(-presetCount),
      const SingleActivator(LogicalKeyboardKey.end): () => move(presetCount),
      const SingleActivator(LogicalKeyboardKey.f2): () async {
        final int? id = await _askSlot(context, draft.usableCount);
        if (id != null) {
          workspace.select(id);
        }
      },
    };
  }

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: Listenable.merge(<Listenable>[workspace, workspace.details]),
      builder: (BuildContext context, _) {
        final PresetBackup? draft = workspace.draft;
        if (draft == null) {
          return EmptyState(
            icon: Icons.music_note,
            title: 'Play your presets',
            message: canUsePedal
                ? 'Read the presets from the pedal to switch between them '
                      'here with large buttons.'
                : 'Connect the pedal and read its presets to switch between '
                      'them here with large buttons.',
            action: FilledButton.icon(
              onPressed: !busy && canUsePedal ? onRead : null,
              icon: const Icon(Icons.download_for_offline_outlined),
              label: const Text('Read presets from the pedal'),
            ),
          );
        }
        final List<int> shown = _shownSlots(workspace, draft);
        final TextStyle? quiet = Theme.of(context).textTheme.bodyLarge
            ?.copyWith(color: Theme.of(context).colorScheme.onSurfaceVariant);
        return CallbackShortcuts(
          bindings: _keys(context, draft, shown),
          child: Focus(
            autofocus: true,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: <Widget>[
                _LiveFilterBar(
                  workspace: workspace,
                  draft: draft,
                  shown: shown,
                ),
                const Divider(height: 1),
                Expanded(
                  child: LayoutBuilder(
                    builder: (BuildContext context, BoxConstraints box) => Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: <Widget>[
                        // Stays put while the buttons scroll. On a short
                        // window or with a long description it scrolls
                        // by itself, leaving room for the buttons.
                        ConstrainedBox(
                          constraints: BoxConstraints(
                            maxHeight: box.maxHeight * 0.6,
                          ),
                          child: SingleChildScrollView(
                            padding: const EdgeInsets.all(16),
                            child: _OnPedal(
                              workspace: workspace,
                              draft: draft,
                              enabled: !busy && !draft.oldLayout,
                              onEdit: onEdit,
                            ),
                          ),
                        ),
                        const Divider(height: 1),
                        Expanded(
                          child: shown.isEmpty
                              ? Padding(
                                  padding: const EdgeInsets.all(16),
                                  child: Text(
                                    'No preset matches the filter.',
                                    style: quiet,
                                  ),
                                )
                              : GridView.builder(
                                  padding: const EdgeInsets.fromLTRB(
                                    16,
                                    16,
                                    16,
                                    24,
                                  ),
                                  gridDelegate:
                                      SliverGridDelegateWithMaxCrossAxisExtent(
                                        maxCrossAxisExtent:
                                            sizes[workspace.liveSize],
                                        mainAxisSpacing: 12,
                                        crossAxisSpacing: 12,
                                      ),
                                  itemCount: shown.length,
                                  itemBuilder: (BuildContext context, int i) =>
                                      _PresetButton(
                                        workspace: workspace,
                                        draft: draft,
                                        id: shown[i],
                                      ),
                                ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

/// The preset's name, or its AMP model until it has one.
String _presetName(PresetWorkspace w, PresetBackup d, int id) {
  final String name = w.details.metas[id].name;
  return name.isEmpty ? w.modelLabel('AMP', d.model(id, 1)) : name;
}

/// The filter as chips to remove one by one, how many presets it lets
/// through, and the size of the buttons.
class _LiveFilterBar extends StatelessWidget {
  const _LiveFilterBar({
    required this.workspace,
    required this.draft,
    required this.shown,
  });
  final PresetWorkspace workspace;
  final PresetBackup draft;
  final List<int> shown;

  @override
  Widget build(BuildContext context) {
    final ThemeData theme = Theme.of(context);
    final PresetDetails details = workspace.details;
    final int size = workspace.liveSize;
    final TextStyle? chipText = theme.textTheme.titleMedium;
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 8, 8, 8),
      child: Row(
        children: <Widget>[
          Expanded(
            child: Wrap(
              spacing: 8,
              runSpacing: 8,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: <Widget>[
                for (final MetaCategory c in MetaCategory.values)
                  for (final String l in details.filter[c]!)
                    InputChip(
                      label: Text(l),
                      labelStyle: chipText,
                      onDeleted: () => details.setFilter(c, l, false),
                      deleteButtonTooltipMessage: 'Remove $l',
                    ),
                if (details.minRating > 0)
                  InputChip(
                    label: Text('${details.minRating}+ stars'),
                    labelStyle: chipText,
                    onDeleted: () => details.setMinRating(0),
                    deleteButtonTooltipMessage: 'Remove the rating',
                  ),
                Text(
                  details.filtering
                      ? '${shown.length} of ${draft.usableCount} presets'
                      : '${draft.usableCount} presets',
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: theme.colorScheme.onSurfaceVariant,
                  ),
                ),
              ],
            ),
          ),
          if (details.filtering)
            IconButton(
              tooltip: 'Clear the filter',
              onPressed: details.clearFilter,
              icon: const Icon(Icons.filter_list_off),
            ),
          FilterButton(details: details, count: draft.usableCount),
          IconButton(
            tooltip: 'Smaller buttons',
            onPressed: size > 0 ? () => workspace.setLiveSize(size - 1) : null,
            icon: const Icon(Icons.remove),
          ),
          IconButton(
            tooltip: 'Larger buttons',
            onPressed: size < LivePage.sizes.length - 1
                ? () => workspace.setLiveSize(size + 1)
                : null,
            icon: const Icon(Icons.add),
          ),
        ],
      ),
    );
  }
}

/// The preset on the pedal: its name, rating, whole description and chain.
/// A tap on a block turns it on or off and does nothing else.
class _OnPedal extends StatelessWidget {
  const _OnPedal({
    required this.workspace,
    required this.draft,
    required this.enabled,
    required this.onEdit,
  });
  final PresetWorkspace workspace;
  final PresetBackup draft;
  final bool enabled;
  final VoidCallback onEdit;

  void _toggle(int id, int block) {
    final bool on = !draft.isOn(id, block);
    draft.setOn(id, block, on);
    workspace.edited();
    workspace.live?.toggle(block, on);
  }

  @override
  Widget build(BuildContext context) {
    final ThemeData theme = Theme.of(context);
    final Color muted = theme.colorScheme.onSurfaceVariant;
    final int id = workspace.selected;
    final PresetMeta meta = workspace.details.metas[id];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        Row(
          children: <Widget>[
            Text(
              slotName(id),
              style: theme.textTheme.titleMedium?.copyWith(
                color: muted,
                fontFeatures: const <FontFeature>[FontFeature.tabularFigures()],
              ),
            ),
            const SizedBox(width: 12),
            Flexible(
              child: Text(
                _presetName(workspace, draft, id),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: theme.textTheme.headlineSmall,
              ),
            ),
            if (meta.rating > 0) ...<Widget>[
              const SizedBox(width: 12),
              Semantics(
                label: '${meta.rating} of 5 stars',
                child: ExcludeSemantics(
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: <Widget>[
                      Icon(
                        Icons.star,
                        size: 20,
                        color: theme.colorScheme.primary,
                      ),
                      Text(
                        ' ${meta.rating}',
                        style: theme.textTheme.titleMedium,
                      ),
                    ],
                  ),
                ),
              ),
            ],
            const Spacer(),
            TextButton.icon(
              onPressed: onEdit,
              icon: const Icon(Icons.edit_outlined),
              label: const Text('Edit'),
            ),
          ],
        ),
        if (meta.description.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text(
              meta.description,
              style: theme.textTheme.bodyLarge?.copyWith(color: muted),
            ),
          ),
        const SizedBox(height: 12),
        LayoutBuilder(
          builder: (BuildContext context, BoxConstraints box) {
            final List<int> chips = _chipOrder(draft, id);
            // As the editor's chain row: chips share the width, then scroll.
            final double width =
                ((box.maxWidth - 8 * chips.length) / chips.length).clamp(
                  72,
                  132,
                );
            return SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: <Widget>[
                  for (final int b in chips)
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: b == PresetWorkspace.eqBlock
                          // The EQ is not played live, so it is not switched
                          // here either.
                          ? _ChainChip(
                              name: 'EQ',
                              model: draft.eqAtHead(id) ? 'Head' : 'Tail',
                              on: draft.eqOn(id),
                              selected: false,
                              onTap: null,
                              theme: theme,
                              width: width,
                            )
                          : _ChainChip(
                              name: b < blockNames.length
                                  ? blockNames[b]
                                  : 'Block $b',
                              model: b < blockNames.length
                                  ? workspace.modelLabel(
                                      blockNames[b],
                                      draft.model(id, b),
                                    )
                                  : '',
                              on: b < blockNames.length && draft.isOn(id, b),
                              selected: false,
                              onTap: enabled && b < blockNames.length
                                  ? () => _toggle(id, b)
                                  : null,
                              theme: theme,
                              width: width,
                            ),
                    ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }
}

/// A large square that puts its preset on the pedal and does nothing else.
class _PresetButton extends StatelessWidget {
  const _PresetButton({
    required this.workspace,
    required this.draft,
    required this.id,
  });
  final PresetWorkspace workspace;
  final PresetBackup draft;
  final int id;

  @override
  Widget build(BuildContext context) {
    final ThemeData theme = Theme.of(context);
    final ColorScheme c = theme.colorScheme;
    final bool selected = id == workspace.selected;
    final PresetMeta meta = workspace.details.metas[id];
    final String labels = <String>[
      for (final MetaCategory m in MetaCategory.values) ...meta.labels[m]!,
    ].join(' · ');
    return LayoutBuilder(
      builder: (BuildContext context, BoxConstraints box) {
        // The text grows with the button, so − / + trade size for count.
        final double s = box.maxWidth;
        return Semantics(
          selected: selected,
          child: Material(
            color: selected ? c.secondaryContainer : c.surfaceContainerHigh,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: selected
                  ? BorderSide(color: c.primary, width: 3)
                  : BorderSide.none,
            ),
            clipBehavior: Clip.antiAlias,
            child: InkWell(
              onTap: () => workspace.select(id),
              child: Padding(
                padding: EdgeInsets.all(s * 0.08),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: <Widget>[
                    Expanded(
                      child: Text(
                        _presetName(workspace, draft, id),
                        maxLines: 3,
                        overflow: TextOverflow.ellipsis,
                        style: theme.textTheme.titleLarge?.copyWith(
                          fontSize: s * 0.13,
                          height: 1.15,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                    Text(
                      meta.rating > 0
                          ? '${slotName(id)}  ★ ${meta.rating}'
                          : slotName(id),
                      semanticsLabel: meta.rating > 0
                          ? '${slotName(id)}, ${meta.rating} of 5 stars'
                          : null,
                      maxLines: 1,
                      style: theme.textTheme.labelLarge?.copyWith(
                        fontSize: s * 0.08,
                        fontFeatures: const <FontFeature>[
                          FontFeature.tabularFigures(),
                        ],
                      ),
                    ),
                    if (labels.isNotEmpty)
                      Text(
                        labels,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: theme.textTheme.bodySmall?.copyWith(
                          fontSize: s * 0.065,
                          color: c.onSurfaceVariant,
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}
