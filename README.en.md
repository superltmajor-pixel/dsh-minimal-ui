# Minimal UI

[![npm](https://img.shields.io/npm/v/dsh-minimal-ui?color=2b7fff&label=npm)](https://www.npmjs.com/package/dsh-minimal-ui)

[中文](https://github.com/superltmajor-pixel/dsh-minimal-ui/blob/main/README.md) · **English**

A quieter, reading-focused interface for DeepSeek Harness: a tighter sidebar and typography, fewer persistent controls, and the session details you use most moved into the toolbar.

![Minimal UI demo](https://raw.githubusercontent.com/superltmajor-pixel/dsh-minimal-ui/main/docs/demo.gif)

## Philosophy: less is more

This plugin mostly subtracts, with one opt-out addition: task and prompt notifications (see 0.11.18). Three principles run through everything else:

1. **Fewer persistent things.** Anything expressible by hover, keyboard focus, or a single icon does not get permanent space.
2. **Appear only when needed.** Secondary buttons, hint text, and timestamps stay quiet by default and light up on hover or keyboard focus.
3. **Hierarchy serves reading.** De-emphasize metadata (time, state, counts) so the content is the only focus on the page.

Work can happen in the background, but what reaches the user should be the key, necessary information. So it adjusts elements the official interface already has — no new panels, no new entry points, no new workflows; the one exception is the task and prompt notification switch under Settings → Notifications.

## What's new in 0.11.18

- Added a Task and prompt notifications switch under Settings → Notifications; the choice is remembered. When the window is in the background, a system notification appears once every task in a session has finished, and clicking it returns to the window; another notification appears when the agent asks a question, waits for plan confirmation, or requests permission/authorization. Each pending card is announced once, and a session with a pending card does not also send a task-complete notice. Nothing is sent while the window is in the foreground, or when merely switching away from or unmounting a session. Notification permission is granted by the user: the first switch-on asks the system, and the switch is disabled with an explanation if permission is denied or unsupported.
- When you expand a workspace, a fine line branches from the folder to each session and ends at the last visible row. The line leaves room around activity rings and schedule icons and hides while a drop marker is visible.
- The right panel opens over the conversation without squeezing its width, the guide fills the available height, the conversation layout stays stable while it collapses, and the panel keeps its own fade-in and transition animations. The session "⋯" and "More" menus retain the host's native styling, positioning, and interaction.
- Fixed the gray fill of the composer "+" command menu and the `/permission` and `/model` pickers: they now use the theme's raised surface color (white in light mode, dark gray in dark mode) instead of the blue-gray overlay/scrim color, staying opaque with no backdrop blur and following theme switches immediately.

### What's new in 0.11.17 (history)

- Six edge-case fixes: closing one of several open sessions no longer resets another session's expanded "edited files" card; Escape, Enter, arrow keys and typing in other controls no longer count as typing intent that lets a later programmatic focus expand an empty composer (a real Tab into it still expands); deleting across inline nodes or across-node selections now gets the lift-and-fade ghost too; a settings panel dragged to the edge is pulled back inside after the window shrinks; the current view name beside the title now toggles the view menu directly; and the caption menu button's screen-reader name follows language changes.
- The composer stays natively instant, while newly typed and pasted text gently lifts into place over about 160ms: it settles from 1.5px below on an ease-out curve to its final spot in 20 steps, staying crisp and fully opaque throughout so nothing blinks; committed Chinese input triggers it after confirmation and a paste lifts once. Undo stays instant. When text is deleted (Backspace, Delete, selection, or deleting committed Chinese input), the removed characters lift and fade out from their old spot in about 160ms. Content, caret position and the undo stack are untouched. The breathing caret stays and holds steady while typing; reduced motion turns everything off.
- Removed the "Issues recorded" marker beside the "Completed" heading: failed rows still turn red and successfully retried rows are still marked "retry succeeded", but the turn heading no longer appends an issue notice.

### What's new in 0.11.16 (history)

- Removed the leftover guide-fold switch and all related code on the right-hand start page (registry probe, hidden-style injection, menu-row registration); the host's native tool list returns.
- The task progress row now expands and collapses on click; hovering no longer opens it (0.11.15). The task name is back to 13px regular weight, keeping only its blue colour and sweep (0.11.14).
- Removed the task row's arrow and close button and moved the timer to the right (0.11.13); the completion count now follows the task name directly, with a grey-blue soft glow and a 2.2s sweep for the current task (0.11.12); the current task name sweeps in theme blue while counts and elapsed time stay grey (0.11.11).
- Task progress joined the right side of "deep diving", opens a checklist on click, and collapses when the run ends (0.11.10); a single line above the composer shows a progress ring, count and current task (0.11.9).
- Newly typed text now uses a continuous ~180ms fade and the caret breathes (0.11.8; the typing fade was once removed and is now back as a lighter 160ms / 1.5px / 20-step opaque lift, the breathing caret stays); the main composer is a persistent single-line capsule that grows upward for multiple lines, and toolbar and right-sidebar icons share a line-icon style (0.11.7); space is reserved from actual composer and task-panel height while "deep diving" shows (0.11.6).

### What's new in 0.11.5 (history)

- The process of a turn is no longer an endless list of tool calls: consecutive reads, searches, commands and file edits fold into one row each, and opening it still shows the original records. When a failed command is retried successfully in the same turn, the failed row is marked "retried"; only unresolved errors are flagged.
- The transcript is re-set for reading: larger type and line height, clearer heading levels, tables aligned to the text column at both ends, code blocks longer than 20 lines folded by default, and an outline for long answers.
- The view tabs collapse to a single row and give the height back to the transcript; unpinned views still open through the native "more views" menu.
- Reasoning, running commands and file reads share the "deep diving" sweep while they are active, and it stops as soon as the step finishes or fails.
- Newly typed text rises and fades in; Chinese input animates only after a candidate is confirmed, a paste fades in once, and deleting or undoing stays instant. (The typing and paste fades were replaced in a later release by instant native typing and a delete fade-out.)
- Program-call rows such as computer actions share the same hover chevron as reasoning rows, and hover highlights in tables and the edited-files list now slide like the sidebars.
- The model, reasoning-effort and agent-team menu shares the current theme surface instead of a dark card in the light theme, and follows a theme switch while open.
- Fixed: the transcript jumping back to a finished turn while output was still running, the tool row flashing its original icon before the chevron, a misaligned table hover highlight, and a scattered edited-files list.

## What's new in 0.10.77

- Secondary pages now share the sidebars' hover feel: rows in menus, dropdown options, tab bars and the settings dialog's left navigation slide their highlight from the previous row instead of fading in from nothing. Matching is by semantic role, disabled rows stay out, and reduced-motion users get a plain static switch.
- In the light theme the host's tooltips, session and project hover cards, permission bubble and right-panel tool hints no longer keep a dark grey background; they use the current theme's overlay surface and follow a theme switch while open.
- The left sidebar and right toolbox are re-laid out: tighter spacing, restored group headings and hairline dividers, unified row heights and icon sizes; the right toolbox groups into "Workspace / Dev tools / Extensions" and the current project keeps a full-row highlight.
- Collapsing a finished turn no longer flashes, leaves a gap above the composer, or nudges the transcript (fixed across 0.10.68–0.10.72); collapsing an expanded reasoning or process block returns to the reading position you left.
- The three toolbar stat icons merge into one context ring that opens a detail card on click; permission controls share one shield icon set with a warning colour for full access.

## What's new in 0.10.65

- Question cards and plan-review panels were visible but unclickable (a 0.10.64 regression): that release made the takeover composer seat click-through to remove the gradient veil above the composer and restored clicks on the normal composer card only. The host renders those panels as siblings of the composer card inside the same seat, so they inherited `none` and only the keyboard could reach them. Every direct child of the seat is clickable again, while the seat's own transparent area still passes clicks through and the veil fix stays.
- A batch of title-bar and composer feel fixes: a missing native status segment after hot reload or on an older session; a stuck drag when the settings panel was released outside the window; folded native menu buttons still owning the first Tab stop; no visible caret when tabbing into an empty composer; the host's programmatic focus being mistaken for user input; the first title-bar status unit clearing the next unit's text when hidden by position.
- Detail work: composer size measurement is coalesced to at most one per frame while dragging; the observer releases the old composer after a session switch; the title-bar menu folds only the first two native buttons and keeps the rest visible; the permission bubble ellipsizes, narrow-column hints are no longer clipped, three-digit counts are no longer truncated, and one declaration browsers silently dropped is gone.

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

The current source targets the **DSH 0.3.0 Web UI** (0.3.0-rc.1 through 0.3.0-rc.4) and was developed on the Windows desktop client. Verification for 0.11.18 covers ten package-level self-checks, 33 node:test checks, nine plugin browser regressions, and isolated-browser audits: the workspace tree guide's light/dark colours, nesting and overflow, clearance around activity rings and schedule marks, collapse behaviour and yielding to drop markers, and 125% scaling; the light/dark fill, opacity, lack of backdrop blur and live theme switching of the composer "+" command menu and pickers; and the right panel's overlay plus the conversation layout and transitions while it collapses. The task and prompt notifications were verified with isolated-browser fixtures for background/foreground gating, finished-task, question, plan-review, and permission-card notifications, deduplication and precedence, the permission flow, preference persistence and cleanup on unmount; a real desktop system notification has not yet been observed. Earlier frame-by-frame measurements come from real desktop recordings. The Windows title-bar "App / Edit" entries are operating-system native menus that page styles cannot reach, so their final feel still needs desktop confirmation, and interface acceptance in a fresh profile is not complete. The plugin depends on some host-internal layout and CSS class names, so other DSH versions and platforms are unverified; the package declares `>=0.3.0-rc.1 <0.3.1-0`.

Because it changes layout, it may conflict with other plugins that modify the same areas. If you previously installed a local development build, disable it first so two copies do not adjust the same interface.

## Install

From npm (current version `dsh-minimal-ui@0.11.18`):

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

On the client, the plugin reads the current session state and task list the host provides, in order to show stats, tasks, and available actions. To handle editing of failed or interrupted messages it observes message nodes in the page, and on an edit click it reads the displayed text of the last user message and fills it into the host composer. It also reads the header status text to supplement tooltips. Task and prompt notifications only read whether a session is still running and whether the page shows a pending question, plan review, or permission card; they never read task or card content. The user must grant system notification permission before anything is sent.

A filled-back draft may be persisted by the host; clicking the theme toggle saves the theme preference through host settings. The notification preference is stored locally in a cookie and localStorage, not uploaded with session content. If initialization fails, the plugin writes an error summary to the browser console, which may include environment details. Normal startup and rendering emit no diagnostic logs.

A source review found no code that makes direct network requests or stores conversation data separately; runtime network traffic has not been verified. Data handling, network behaviour, and logging of the host and other plugins are up to them.

## Changelog

See [CHANGELOG.md](https://github.com/superltmajor-pixel/dsh-minimal-ui/blob/main/CHANGELOG.md); every release is also tagged on [GitHub Releases](https://github.com/superltmajor-pixel/dsh-minimal-ui/releases).

## License

This project is released under the [MIT License](LICENSE). The host software, system fonts, and other independent components it uses at runtime keep their own licenses; this repository does not distribute system fonts.

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
