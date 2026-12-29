# Minimal UI

[![npm](https://img.shields.io/npm/v/dsh-minimal-ui?color=2b7fff&label=npm)](https://www.npmjs.com/package/dsh-minimal-ui)

[中文](https://github.com/superltmajor-pixel/dsh-minimal-ui/blob/main/README.md) · **English**

A quieter, reading-focused interface for DeepSeek Harness: a tighter sidebar and typography, fewer persistent controls, and the session details you use most moved into the toolbar.

![Minimal UI demo](https://raw.githubusercontent.com/superltmajor-pixel/dsh-minimal-ui/main/docs/demo.gif)

## Philosophy: less is more

This plugin mostly subtracts, with one opt-out addition: task and prompt notifications (see Features below). Three principles run through everything else:

1. **Fewer persistent things.** Anything expressible by hover, keyboard focus, or a single icon does not get permanent space.
2. **Appear only when needed.** Secondary buttons, hint text, and timestamps stay quiet by default and light up on hover or keyboard focus.
3. **Hierarchy serves reading.** De-emphasize metadata (time, state, counts) so the content is the only focus on the page.

Work can happen in the background, but what reaches the user should be the key, necessary information. So it adjusts elements the official interface already has — no new panels, no new entry points, no new workflows; the one exception is the task and prompt notification switch under Settings → Notifications.

## Features

**Reading-first typography**

- Chinese text uses Noto Sans SC instead of Microsoft YaHei; Latin text keeps Segoe UI. Body 15px, code 13px.
- Chinese italics render as upright Kai: Chinese has no true italic, and a synthetic slant distorts the glyphs.
- Tabular figures in tables, first column shrinks to content width; inline code loses the grey pill and keeps only the monospace face.

**A quieter conversation area**

- The content column is fixed to the widest value the host allows, so collapsing the sidebars no longer leaves a large empty band.
- Removes the page-level second scrollbar; scrollbars stay transparent until hovered.
- The content's top edge fades out at the title bar instead of being cut hard; only a very light shadow sits below the title bar.
- Smaller radius and padding on user bubbles; the empty-state hint appears on hover or focus.
- The turn navigator stays tucked outside the right edge and slides out when the pointer approaches.

**A tighter composer**

- The send button loses its blue disc: transparent background, a brand-colored ring on hover.
- The composer sits higher and flatter; the model name keeps only its icon and the permission control becomes an icon.
- The main composer is a persistent single-line capsule: clicking and losing focus no longer fold it, and it grows upward for multiple lines. Attach + and send stay at the two ends, with permissions, context and model below; the trajectory and stats views use the same capsule.
- The + menu closes on a second click; menu backgrounds are forced opaque so the UI never shows through.

**The toolbar carries the information**

- Three icons in the composer toolbar show generation speed, cache hit rate, and context usage; click for details, and they change color near the limit.
- The four status items in the session header collapse into muted text; agent teams and presets keep only icons, and counts are trimmed to two digits.

**Sidebar and start page**

- Removes the full-width "new session" row at the top of the sidebar (the brand row is itself the entry point).
- The search box, timestamps, and section headers appear on hover; a theme toggle joins the footer, aligned with the account row.
- The start page hides the large compass and unifies tool icons as line art; third-party tool cards keep the host's native order (no "more tools" folding since 0.10.64).

**Task progress and foldable panels**

- Task progress sits on one line to the right of "deep diving": a progress ring, completion count and current task name; click the line to open the full checklist.
- "Edited N files" folds into a title row by default, expanded by the arrow at its right.
- The last user message after a failure or interruption can be filled back into the composer for editing, without deleting the original or sending it.

**Draggable settings dialog**

- Hold the title strip or the button row at the top of the settings dialog to move the whole window; it stays where you drop it and always remains inside the viewport. Disabled on the full-screen narrow layout.

**Task and prompt notifications**

- Settings → Notifications → Task and prompt notifications can be switched on or off; it is on by default and remembers the choice. A notification is sent only while the window is in the background and the system has granted permission. It announces finished tasks, agent questions, pending plan reviews, and permission/authorization requests; clicking it returns to the window. Each pending question, review, or permission card is announced once, and a session with a pending card does not also send a task-complete notice.

## Differences from the official interface

The plugin never modifies official source; everything is injected styles and mounted components. By area:

| Area | Official default | Minimal UI |
| --- | --- | --- |
| Typography | Microsoft YaHei + Segoe UI, body 14px | Noto Sans SC + Segoe UI, body 15px |
| Content column | 64% of the conversation area, capped at 920px | The widest value the host allows (column width − 176px, min 640px) |
| Scrollbars | Always visible | Transparent until hover or focus; no second page-level bar |
| Content top edge | Hard cut below the title bar | 12px fade + a very light shadow |
| Composer | Blue disc send button, larger bottom gap | Transparent arrow + brand ring on hover; higher and flatter |
| Toolbar stats | Three always-on text readouts: speed, cache, context | Three icon buttons with details on click |
| Header status | Four status items with text and counts | Icons + muted text, original wording kept as hover tooltips |
| Sidebar | Full-width new-session button, time and search always on | Brand row only; auxiliary info on hover |
| Start page | Centered compass + colorful illustration icons | No compass, line icons, third-party cards in native order |
| Tasks / changes | Separate task panel, file list expanded | One-line progress beside "deep diving", click for the checklist; file list folds into a title row |
| Settings dialog | Fixed and centered, cannot be moved | Draggable |

## Compatibility

Supports DSH `>=0.4.0-rc.1 <0.4.1-0`, including **0.4.0-rc.2**. For DSH 0.3.0-rc.5, install `dsh-minimal-ui@0.11.18`. The plugin uses internal layout and CSS selectors from the Windows desktop build. Tests cover notification timing, draft protection and theme switching. Native notifications and other platforms still need manual verification.

Because it changes layout, it may conflict with other plugins that modify the same areas. If you previously installed a local development build, disable it first so two copies do not adjust the same interface.

## Install

From npm:

```sh
dsh plugin --profile web add dsh-minimal-ui
```

Or straight from the GitHub source:

```sh
dsh plugin --profile web add github:superltmajor-pixel/dsh-minimal-ui
```

Replace `web` with the name of the profile you want. Both routes modify the selected profile. The package ships plain JavaScript; no build step is needed.

Enable or disable Minimal UI in that profile's plugin manager. Theme changes, drafts, or the current layout state are not reverted when you disable it. To remove it from the command line:

```sh
dsh plugin --profile web remove dsh-minimal-ui
```

## Development and checks

With Node.js installed in the source directory, run `npm test`. The checks cover package configuration, loader wiring, metrics computation, menu fallbacks, theme toggling, and task-panel behaviour; they run against a simulated host and do not replace verification in the real interface or a clean install.

## Data and permissions

On the client, the plugin reads the current session state and task list the host provides, in order to show stats, tasks, and available actions. To handle editing of failed or interrupted messages it offers an edit action through the host's `conversation.chat.user-actions` slot, reads the last user message's text from host session state and fills it into the composer; the action is disabled while a draft or attachments exist so unsent content is never overwritten. It also reads the header status text to supplement tooltips. Task and prompt notifications only read the running state and pending-interaction type from the session-status snapshot; they never read task or card content. The user must grant system notification permission before anything is sent.

A filled-back draft may be persisted by the host; clicking the theme toggle saves the theme preference through host settings. The notification preference is stored locally in a cookie and localStorage, not uploaded with session content. If initialization fails, the plugin writes an error summary to the browser console, which may include environment details. Normal startup and rendering emit no diagnostic logs.

A source review found no code that makes direct network requests or stores conversation data separately; runtime network traffic has not been verified. Data handling, network behaviour, and logging of the host and other plugins are up to them.

## Changelog

See [CHANGELOG.md](https://github.com/superltmajor-pixel/dsh-minimal-ui/blob/main/CHANGELOG.md); every release is also tagged on [GitHub Releases](https://github.com/superltmajor-pixel/dsh-minimal-ui/releases).

## License

Starting with 0.11.19, this package is licensed under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE), which keeps MIT-style usage and commercial permissions but excludes Anthropic, PBC, its affiliates, and Claude products/services from using the Work (source-available, not OSI-approved). Versions already released under MIT remain MIT. The host software, system fonts, and other independent components it uses at runtime keep their own licenses; this repository does not distribute system fonts.

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
