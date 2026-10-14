# @almostuseful/obsidian-ui-core

Shared Almost Useful chrome for Obsidian plugins: settings cards, segmented toggles, a confirmation modal, notices, and vault-scoped device storage.

**First consumer:** Almost Useful File Sync. Ink and Project Browser still ship their own copies until a later migration.

## Rules

- Every class this package owns starts with `au_`. Plugin-only chrome (for example a file-explorer footer) should use a plugin prefix such as `au_file_sync_`.
- Pass `App` (and `Plugin` only when a Setting tab or command needs it). Do not import a plugin `main` module.
- Use Obsidian CSS variables. Do not hard-code theme colours.
- Modal titles use `setTitle`, not an `h2` in `contentEl`.
- Consumers **bundle** this package into `main.js`. `obsidian` stays external. React stays off the default export so settings screens do not pull Tippy.

## Defaults vs React

```ts
import { ConfirmationModal, TwoWayToggleSetting } from "@almostuseful/obsidian-ui-core";
```

```ts
import { SearchInput } from "@almostuseful/obsidian-ui-core/react";
```

The default entry is DOM + `Setting` helpers. The `/react` entry is optional (`react` / `react-dom` peers).

## Device storage

Call `bindDeviceStorageApp(app)` once in `Plugin.onload` before any reads. Prefix is an argument, not a baked plugin id.

## Licence

MIT. This package restates Dale-authored UI under MIT. It does not copy Ink’s CC BY-NC-ND licence file.
