window.__ModuleLoader__.load({
  id: 'dsh-minimal-ui',
  factory(require) {
const pluginVersion = '0.11.18';
    // Keep initialization failures visible without logging ordinary renders or activations.
    const bootMark = (tag, extra) => {
      try {
        if (!tag.startsWith('apply:throw ')) return;
        console.error('[minimal-ui ' + pluginVersion + '] ' + tag + (extra === void 0 ? '' : ' -> ' + String(extra)));
      } catch (error) {}
    };
    const describeError = (error) => {
      try {
        const lines = String(error && error.stack ? error.stack : error).split(String.fromCharCode(10));
        const frame = lines.find((line) => line.indexOf('dsh-minimal-ui') >= 0 || line.indexOf('client.js') >= 0) || lines[0];
        return String((error && error.name) || 'Error') + ': ' + String((error && error.message) || '') + ' @ ' + String(frame).trim();
      } catch (nested) {
        return 'unreadable-error';
      }
    };
    // cordis throws 'cannot get property "x" without inject' on an undeclared service
    // read; reflect.get is the documented non-throwing lookup (undefined when absent).
    const peekService = (ctx, name) => {
      try {
        return typeof ctx.reflect?.get === 'function' ? ctx.reflect.get(name) : void 0;
      } catch (error) {
        return void 0;
      }
    };
    bootMark('factory:enter');
    try { globalThis.__minimalUiMark = bootMark; } catch (error) {}
    const React = require('react');
    bootMark('factory:react', typeof React);
    // The permission picker uses the same SVG in its trigger and its portalled menu.
    // Match a distinct native path so custom presets and unrelated menu icons stay intact.
    const permissionIcons = [
      { // Read only
        nativePath: 'M5.08545 8.13775L7.18455',
        artwork: '<path stroke-width="1.45" d="M6 9.4q4-5.5 8 0-4 5.5-8 0Z"/><circle cx="10" cy="9.4" r="1.15" fill="black" stroke="none"/>',
      },
      { // Workspace write
        nativePath: 'M6.4209 1.68067C7.43922', currentPath: 'M14 6.68994V4L9.40444',
        artwork: '<path stroke-width="1.35" d="m7.1 12.3.55-2.35 4-4 1.8 1.8-4 4Z"/>',
      },
      { // Full access
        nativePath: 'M8 4.39209V9.89209', currentPath: 'M8 4.5V10', warning: true,
        artwork: '<path d="M10 6.1v3.7m0 2.8v.05"/>',
      },
      { // Auto review
        nativePath: 'M5.75 10.15L8 4.95L10.25',
        artwork: '<path d="m6.95 9.6 2.05 2 4.1-4.25"/>',
      },
    ];
    const permissionIconHost = ':is(._86kJGG_triggerIcon, button[role="menuitem"] > :is(._itemIcon_70kcw_233, [class$="_itemIcon"]))';
    const iconMask = (artwork) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${artwork}</svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    };
    const shield = '<path d="M9.1 1.95a2.4 2.4 0 0 1 1.8 0l5.15 2.1c.73.3 1.15.9 1.15 1.7v3.1c0 4.15-2.8 7.35-6.43 9.12a1.8 1.8 0 0 1-1.54 0C5.6 16.2 2.8 13 2.8 8.85v-3.1c0-.8.42-1.4 1.15-1.7Z"/>';
    const permissionIconRules = permissionIcons.map(({ nativePath, currentPath, artwork, warning }) => {
      const paths = [nativePath, currentPath].filter(Boolean).map(d => `> svg > path[d^="${d}"]`);
      const selector = `${permissionIconHost}:has(${paths.join(', ')})`;
      return { selector, mask: iconMask(shield + artwork), warning };
    });
    const headerMask = paths => iconMask(`<g stroke-width="1.667">${paths}</g>`);
    const presetMask = headerMask('<path d="M8.8 5.8 5 12.6m6.2-6.8 3.8 6.8M6 14.5h8"/><circle cx="10" cy="4" r="2"/><circle cx="4" cy="14.5" r="2"/><circle cx="16" cy="14.5" r="2"/>');
    const listMask = iconMask('<g stroke-width="1.5"><path d="m2 5 1.5 1.5L6 3.5M9 5h9M9 10h9M9 15h6M2.5 10h2M2.5 15h2"/></g>');
    const moreMask = iconMask('<g fill="black" stroke="none"><circle cx="4" cy="10" r="1.5"/><circle cx="10" cy="10" r="1.5"/><circle cx="16" cy="10" r="1.5"/></g>');
    const panelMask = iconMask('<g stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="3"/><path d="M12.5 3v14"/></g>');
    const panelLeftMask = iconMask('<g stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="3"/><path d="M7.5 3v14"/></g>');
    const splitMask = headerMask('<rect x="2.2" y="2.8" width="15.6" height="14.4" rx="2.8"/><path d="M10 2.8v14.4"/>');
    const fullscreenMask = headerMask('<path d="M3 7.2V4.4A1.4 1.4 0 0 1 4.4 3H7.2M12.8 3h2.8A1.4 1.4 0 0 1 17 4.4v2.8M17 12.8v2.8a1.4 1.4 0 0 1-1.4 1.4h-2.8M7.2 17H4.4A1.4 1.4 0 0 1 3 15.6v-2.8"/>');
    const exitFullscreenMask = headerMask('<path d="M7.2 3v2.8A1.4 1.4 0 0 1 5.8 7.2H3M12.8 3v2.8A1.4 1.4 0 0 0 14.2 7.2H17M17 12.8h-2.8A1.4 1.4 0 0 0 12.8 14.2V17M3 12.8h2.8A1.4 1.4 0 0 1 7.2 14.2V17"/>');
    const titleControls = ':is(.an3WzG_headerUtilities button:is([data-context-menu-trigger],[data-session-panel-toggle]), [data-conversation-header-corner] button[data-sidebar-right-expand], [data-dockkit-strip-chrome] button:is([data-dockkit-split-button],[data-sidebar-right-mode],[data-sidebar-right-toggle]))';
    const teamMask = iconMask('<circle cx="7.4" cy="6.45" r="3.2"/><path d="M1.8 16.65v-.75c0-2.35 2.5-4.05 5.6-4.05s5.6 1.7 5.6 4.05v.75M13.35 3.6a3.1 3.1 0 0 1 0 5.85m1.95 2.75c1.95.6 2.95 2 2.95 3.7v.75"/>');
    const jobsMask = iconMask('<path d="m9.05 2.7-6.6 3.25a.85.85 0 0 0 0 1.55l6.6 3.25a2.2 2.2 0 0 0 1.9 0l6.6-3.25a.85.85 0 0 0 0-1.55l-6.6-3.25a2.2 2.2 0 0 0-1.9 0ZM2 10.55l7.05 3.5a2.2 2.2 0 0 0 1.9 0l7.05-3.5M2 14l7.05 3.5a2.2 2.2 0 0 0 1.9 0L18 14"/>');
    const headerButton = '.an3WzG_headerActions button:has(> :is([data-subagent-count], [data-job-count]))';
    const actionButton = `:is(.GRgSLq_modes ._86kJGG_trigger, .minimalui-stat, ${headerButton})`;
    const knownPermissionIcon = `:is(${permissionIconRules.map(({ selector }) => selector).join(', ')})`;
    const foldableTools = '.GRgSLq_tools > :not([hidden], .GRgSLq_add, :has(.GRgSLq_add))';
    const activeComposerSeat = ':is([data-phase="active"], .an3WzG_embeddedBody[data-content-phase="active"]) [data-composer-seat]:not([data-ann-expanded-composer]):has(.an3WzG_composerStack .GRgSLq_root)';
    const composerStack = '.an3WzG_composerStack';
    const composerVisualHeight = '--minimalui-composer-visual-height';
    const mainScroll = '.an3WzG_root[data-phase="active"] .an3WzG_body[data-content-phase="active"] [data-conversation-scroll]:not(.an3WzG_embeddedBody *)';
    const normalSeat = '[data-composer-seat]:not([data-ann-expanded-composer], [data-ann-minimized-composer])';
    // The composer stack is the only stable landmark: the slot chain wraps it in an
    // unnamed element, so match the seat by what it contains, never by a wrapper name.
    const stackSeat = `${normalSeat}:has(${composerStack} .GRgSLq_root)`;
    const mainComposerSeat = `${mainScroll} > ${stackSeat}`;
    const capsule = `${mainComposerSeat} ${composerStack} .GRgSLq_card[data-composer-card]:has(> [data-input-scroll]):has(> .GRgSLq_row)`;
    // Scoped to the verified host modules. Unknown markup is left alone.
    const wideNav = '.wtg9ga_root:not(.wtg9ga_collapsed)';
    const toolPanel = '.acoR2W_panel[data-sidebar-right-panel="push"]';
    const dockCell = ':is([data-dockkit-host="dock"], [data-dockkit-empty])';
    // The native context menu is a body portal. Its opener keeps aria-controls
    // through dismissal, even after aria-expanded resets on selection.
    const moreTrigger = 'button[data-context-menu-trigger][aria-controls]';
    const headerMore = `body:has(.an3WzG_headerUtilities ${moreTrigger}) > [data-context-menu][data-menu-material]`;
    const navMore = `body:has(.wtg9ga_root ${moreTrigger}) > [data-context-menu][data-menu-material]`;
    const moreCard = `:is(${headerMore}, ${navMore}, .wtg9ga_moreMenu[data-menu-material], .p2k40q_moreMenu[data-menu-material])`;
    const workspaceGroup = `${wideNav} .GAkraW_groupSection`;
    const sessionSlot = '.wnFoaW_sessionRow > .wnFoaW_slot';
    const navRow = ':is(.wtg9ga_panelEntry, .wtg9ga_moreAnchor .wtg9ga_panelRow, .wnFoaW_projectRow, .wnFoaW_sessionRow:not(.wnFoaW_dropBefore, .wnFoaW_dropAfter))';
    // Secondary surfaces: menus, pickers, tabs and the settings dialog's own nav.
    const glideList = ':is([role="menu"], [role="listbox"], [role="tablist"], [role="dialog"] nav)';
    const readingRow = ':is([data-changed-files] .HOHHba_list .HOHHba_row:enabled, [data-conversation-scroll] .xMeOpW_body > :is(._markdown_13jw0_5,[class$="_markdown"],[class*="_markdown "]):not([data-markdown-variant="compact"]) [class*="tableScroll"] tbody > tr)';
    const glideRow = ':is([role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="tab"], [role="dialog"] nav button)';
    const guide = '.p2k40q_guide[data-sidebar-right-guide]';
    const guideRow = ':is(.p2k40q_entry, .-\\34 GESq_entry)';
    const workspaceCell = '.p2k40q_entryCell:has([data-sidebar-right-guide-entry="files"], [data-sidebar-right-guide-entry="forge-panel"])';
    const devCell = '.p2k40q_entryCell:has([data-sidebar-right-guide-entry="terminal"], [data-sidebar-right-guide-entry="browser"])';
    const otherCell = `.p2k40q_entryCell:not(${workspaceCell}, ${devCell})`;
    const utilities = '.an3WzG_headerUtilities :is(.an3WzG_headerMenuButton, button[data-context-menu-trigger], .dsh-task-trigger)';
    const css = `
/* Typography: keep the crisp Segoe UI for Latin, swap the heavy Microsoft YaHei for
   the locally installed Noto Sans SC, and lift the body/code size a notch. The host
   derives every line-height from these two size variables, so nothing else to touch. */
:root {
  --dsh-font-family-text: "Segoe UI", "Noto Sans SC", "Microsoft YaHei", sans-serif;
  --dsh-font-family-code: "Cascadia Code", "Cascadia Mono", Consolas, "Noto Sans SC", monospace;
  --dsh-content-font-size: 15px;
  /* Code size drives both code blocks (this value) and inline code (12px + delta):
     13px here means 13px blocks and 14px inline chips, which is what sits well next
     to 15px prose. At the old 12px the inline chips read like footnotes. */
  --dsh-code-font-size: 13px;
  /* Tables sat 2px below the body and read small next to 15px prose. */
  --dsw-font-markdown-table: 14px / calc(22px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family);
  --dsw-font-markdown-table-font-size: 14px;
  --dsw-font-markdown-table-head: 500 14px / calc(22px + var(--dsh-content-font-delta-secondary, 0px)) var(--dsw-font-family);
  --dsw-font-markdown-table-head-font-size: 14px;
  /* Chinese has no true italic: emphasis falls back to KaiTi and stays upright, while
     Latin keeps the real Segoe UI italic. Traditional Chinese typographic emphasis. */
  --dsw-font-markdown-base-italic-font-family: "Segoe UI", "KaiTi", "Noto Sans SC", serif;
  --dsw-font-markdown-base-strong-italic-font-family: "Segoe UI", "KaiTi", "Noto Sans SC", serif;
  --dsw-font-markdown-small-italic-font-family: "Segoe UI", "KaiTi", "Noto Sans SC", serif;
}
/* Do not slant a CJK face that has no italic; KaiTi above already reads as emphasis. */
em, i { font-synthesis: none; }
table, th, td { font-variant-numeric: tabular-nums; }
/* Inline code: the grey pill around every identifier turns a Chinese sentence into a
   row of stickers, and in tables those pills fight the cell borders. Keep the mono face
   and a quiet tint, drop the box. */
:not(pre) > code:not(.xMeOpW_body code) {
  background: none !important;
  border: 0 !important;
  border-radius: 0 !important;
  padding: 0 !important;
  color: var(--dsw-alias-label-secondary) !important;
}
/* Composer menus share the translucent MenuSurface material: the stock fill token
   (--dsw-menu-surface-fill) is only ~64-70% opaque and the panel adds a backdrop blur,
   so transcript text behind it shows through. The candidate list and the slash-command
   pickers (/permission, /model — PopupSelectView, mounted inside this overlay) both sit
   inside [data-composer-overlay], so force an opaque fill there. Use the raised-surface
   alias: --dsw-alias-bg-overlay is the blue-grey scrim (rgb(233,236,242) in light), not a
   menu background. */
[data-composer-overlay],
.j99sVW_card {
  --dsw-menu-surface-fill: var(--dsw-alias-bg-layer-2);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-menu-backdrop-filter: none;
}
/* All model panes share a portal. Set the material token on the portal itself. */
:root :is([data-model-menu], ._9r0rkG_menu) {
  --dsw-menu-surface-fill: var(--dsw-alias-bg-layer-2);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-menu-backdrop-filter: none;
  background-color: var(--dsw-menu-surface-fill);
  color: var(--dsw-alias-label-primary);
  border-radius: 12px;
}
:root [data-model-menu] :is(._9r0rkG_cellValue, ._64OBAq_state):not([data-error]):not(:disabled *) {
  color: var(--dsw-alias-label-secondary);
}
[data-composer-overlay] [data-trigger-menu] {
  background: var(--dsw-specific-menu) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  opacity: 1;
}
/* Both primitives can portal to body. Resolve the colors on the actual surface
   so an open tooltip follows theme switches without touching menu or toast colors. */
:root :is([role="tooltip"]:is(._bubble_gm1ra_1, [data-side]), ._card_l6gf9_9, .KGxpjW_card),
.GRgSLq_modes ._86kJGG_triggerLabel,
${guide} :is(.p2k40q_entryDescription, .-\\34 GESq_description) {
  --dsw-alias-tooltip-bg: var(--dsw-alias-bg-layer-2);
  --dsw-alias-tooltip-label: var(--dsw-alias-label-primary);
  --dsw-alias-tooltip-key-bg: var(--dsw-alias-interactive-bg-hover);
  --dsw-alias-hovercard-bg: var(--dsw-alias-bg-layer-2);
  --dsw-alias-hovercard-label-primary: var(--dsw-alias-label-primary);
  --dsw-alias-hovercard-label-secondary: var(--dsw-alias-label-secondary);
  --dsw-alias-hovercard-label-tertiary: var(--dsw-alias-label-secondary);
  background: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay));
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel);
}
:root :is(._card_l6gf9_9, .KGxpjW_card) { box-shadow: var(--dsw-elevation-prominent, var(--dsw-elevation-panel)); }
:root :is(._card_l6gf9_9, .KGxpjW_card) .wnFoaW_hoverTitle { font-weight: 500; }
:root :is([role="tooltip"]:is(._bubble_gm1ra_1, [data-side]), ._card_l6gf9_9, .KGxpjW_card) :not(pre) > code { color: inherit !important; }
/* Composer action: neutral feedback on hover, a separate keyboard focus indicator. */
[data-composer-card] .GRgSLq_primary {
  background: transparent;
  color: var(--dsw-alias-label-primary);
  transition: background-color 120ms ease;
}
@media (hover: hover) {
  [data-composer-card] .GRgSLq_primary:hover:not(:disabled) {
    background-color: color-mix(in srgb, currentColor 11%, transparent);
  }
}
[data-composer-card] .GRgSLq_primary:active:not(:disabled) {
  background-color: color-mix(in srgb, currentColor 18%, transparent);
}
[data-composer-card] .GRgSLq_primary:focus-visible {
  outline: 1.5px solid currentColor;
  outline-offset: 2px;
}
[data-composer-card] .GRgSLq_primary:disabled { color: var(--dsw-alias-label-tertiary); }
@media (prefers-reduced-motion: reduce) {
  [data-composer-card] .GRgSLq_primary { transition: none; }
}
/* Right panel guide: the oversized compass says nothing the title does not. */
.p2k40q_hero { display: none; }
/* Right panel guide cards: the shipped artwork mixes a yellow folder, a coloured chart, a blue
   prompt and blue globe with grey line glyphs, so the list reads as four styles. Hide each
   artwork and paint one stroke family through a mask: the ink follows currentColor, so light
   and dark themes need no second rule. */
:is([data-sidebar-right-guide-entry="files"],
    [data-sidebar-right-guide-entry="forge-panel"],
    [data-sidebar-right-guide-entry="dsh-context"],
    [data-sidebar-right-guide-entry="terminal"],
    [data-sidebar-right-guide-entry="browser"],
    [data-sidebar-right-guide-entry="session-inspector-log"]) > .p2k40q_entryIcon > * {
  display: none !important;
}
:is([data-sidebar-right-guide-entry="files"],
    [data-sidebar-right-guide-entry="forge-panel"],
    [data-sidebar-right-guide-entry="dsh-context"],
    [data-sidebar-right-guide-entry="terminal"],
    [data-sidebar-right-guide-entry="browser"],
    [data-sidebar-right-guide-entry="session-inspector-log"]) > .p2k40q_entryIcon::after {
  content: "";
  width: 22px;
  height: 22px;
  background-color: currentColor;
  -webkit-mask-image: var(--minimalui-guide-glyph);
  mask-image: var(--minimalui-guide-glyph);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
}
[data-sidebar-right-guide-entry="files"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 8.4A1.9 1.9 0 0 1 5.4 6.5h3.3c.5 0 1 .2 1.3.6l1.2 1.2h7.4a1.9 1.9 0 0 1 1.9 1.9v7.4a1.9 1.9 0 0 1-1.9 1.9H5.4a1.9 1.9 0 0 1-1.9-1.9z'/%3E%3C/svg%3E");
}
[data-sidebar-right-guide-entry="forge-panel"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='6.5' cy='6.5' r='2.4'/%3E%3Ccircle cx='17.5' cy='17.5' r='2.4'/%3E%3Cpath d='M6.5 8.9v2.4a3.4 3.4 0 0 0 3.4 3.4h4.2'/%3E%3Cpath d='M17.5 15.1V8.9'/%3E%3C/svg%3E");
}
[data-sidebar-right-guide-entry="dsh-context"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3.8 20.2 8 12 12.2 3.8 8z'/%3E%3Cpath d='m3.8 12 8.2 4.2 8.2-4.2'/%3E%3Cpath d='m3.8 16 8.2 4.2 8.2-4.2'/%3E%3C/svg%3E");
}
[data-sidebar-right-guide-entry="terminal"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m4.5 7.5 4.5 4.5-4.5 4.5'/%3E%3Cpath d='M12 16.5h7.5'/%3E%3C/svg%3E");
}
/* The terminal card is its own component (TerminalGuide in ui-sidebar-terminal, class -4GESq_icon)
   rather than the shipped guide row, so it needs the same treatment under its own class name. */
[data-sidebar-right-guide-entry="terminal"] > [class~="-4GESq_icon"] > * {
  display: none !important;
}
[data-sidebar-right-guide-entry="terminal"] > [class~="-4GESq_icon"]::after {
  content: "";
  width: 22px;
  height: 22px;
  background-color: currentColor;
  -webkit-mask-image: var(--minimalui-guide-glyph);
  mask-image: var(--minimalui-guide-glyph);
  -webkit-mask-size: 22px 22px;
  mask-size: 22px 22px;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
}
[data-sidebar-right-guide-entry="browser"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='8.2'/%3E%3Cpath d='M3.8 12h16.4'/%3E%3Cpath d='M12 3.8c2.2 2.3 3.4 5.1 3.4 8.2s-1.2 5.9-3.4 8.2c-2.2-2.3-3.4-5.1-3.4-8.2S9.8 6.1 12 3.8z'/%3E%3C/svg%3E");
}
[data-sidebar-right-guide-entry="session-inspector-log"] {
  --minimalui-guide-glyph: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23000' stroke-width='2.15' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3.5 12h3.8l2.4-5.6 4 11.2 2.4-5.6h4.4'/%3E%3C/svg%3E");
}
/* Sidebar: the brand row is itself the New Session button, so the full-width New Session card right
   under it calls the same action twice and reads as a second header. Hide only the wide variant (the
   one that renders a label span); the collapsed rail keeps its icon button. */
.wtg9ga_newSession:has(.wtg9ga_newSessionLabel) { display: none; }
/* Navigation rhythm. Leave the rail and the workspace search's own layout intact. */
${wideNav} .wtg9ga_brandIdentity { scale: .94; transform-origin: left center; }
${wideNav} .wtg9ga_panelList { margin: 0 0 10px; gap: 0; }
${wideNav} .wtg9ga_scrollArea { grid-template-rows: 8px max-content 10px max-content; }
${wideNav} .wtg9ga_scrollArea:has(.wtg9ga_panelList)::before,
${wideNav} .wtg9ga_scrollArea:has(.wtg9ga_panelList)::after,
${wideNav} .wtg9ga_footArea:not(:empty)::before {
  content: ''; margin-inline: 8px; height: 1px; background: var(--dsw-alias-border-l1); pointer-events: none;
}
${wideNav} .wtg9ga_footArea:not(:empty)::before { margin-block: 8px; flex: none; }
${wideNav} .wtg9ga_panelEntry, ${wideNav} .wtg9ga_panelRow,
${wideNav} :is(.wnFoaW_projectRow, .wnFoaW_sessionRow) { border-radius: 8px; transition: background-color 120ms ease; }
${wideNav} .wtg9ga_panelRow { min-height: 36px; gap: 10px; font-size: 14px; font-weight: 400; }
${wideNav} .wtg9ga_panelUnpin { top: 4px; }
${wideNav} .wtg9ga_panelGlyph, ${wideNav} .wtg9ga_panelGlyph > svg { width: 18px; height: 18px; }
${wideNav} .wtg9ga_panelGlyph { color: var(--dsw-alias-label-secondary); }
${wideNav} .wtg9ga_panelRow:is(:hover, :focus-visible, [aria-current]) .wtg9ga_panelGlyph { color: var(--dsw-alias-label-primary); }
.GAkraW_root:not(.GAkraW_rail) { --workspace-toolbar-height: 32px; }
.GAkraW_root:not(.GAkraW_rail) .GAkraW_sectionLabel {
  color: var(--dsw-alias-label-tertiary); font-size: 12px; font-weight: 500; left: 0;
}
${wideNav} .wnFoaW_projectRow, ${workspaceGroup} > span > .wnFoaW_sessionRow {
  --mui-folder-start: calc(var(--dsh-workspace-indent, 0px) + var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + 4px);
  padding-inline-start: var(--mui-folder-start);
}
${wideNav} .wnFoaW_projectRow { height: 36px; gap: 6px; }
${wideNav} .wnFoaW_projectRow:not(:hover, .wnFoaW_menuOpen):has(> .wnFoaW_folderActive) {
  background-color: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 62%, transparent);
}
${wideNav} .wnFoaW_projectRow > .wnFoaW_folder { display: inline-flex; width: 18px; }
${wideNav} .wnFoaW_projectRow > .wnFoaW_folder svg { width: 18px; height: 18px; }
${wideNav} .wnFoaW_projectRow > .wnFoaW_chevron {
  display: inline-flex; position: absolute;
  left: calc(var(--mui-folder-start) - 15px);
  width: 9px; opacity: 0; transition: opacity 120ms ease; pointer-events: none;
}
${wideNav} .wnFoaW_projectRow { position: relative; }
/* Keep the selected row, open menus and native drag markers independent of hover. */
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  ${wideNav} .wtg9ga_scrollArea { isolation: isolate; }
  ${wideNav} .wtg9ga_scrollArea ${navRow} { position: relative; }
  ${wideNav} .wtg9ga_scrollArea ${navRow}:not(.wtg9ga_panelEntryActive, .wnFoaW_selected, .wnFoaW_menuOpen, [aria-expanded=true].wtg9ga_panelRow, :has(:focus-visible)):hover {
    background-color: transparent;
  }
  ${wideNav} .wtg9ga_scrollArea ${navRow}::before {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: var(--dsw-alias-interactive-bg-hover); border-radius: inherit;
    opacity: 0; transition: opacity 120ms ease;
  }
  ${wideNav} .wtg9ga_scrollArea ${navRow}:hover::before { opacity: 1; }
  /* Same paint for menus, pickers, tabs and the settings nav. The row keeps its own
     radius and text; only the hover fill moves, so nothing shifts or reflows. */
  ${glideRow} { position: relative; isolation: isolate; }
  ${glideList} ${glideRow}::before {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    border-radius: inherit; background: var(--dsw-alias-interactive-bg-hover);
    opacity: 0; transition: opacity 120ms ease;
  }
  ${glideList} ${glideRow}:is(:hover, :focus-visible)::before { opacity: 1; }
  ${glideList} ${glideRow}:hover:not(:disabled, [aria-disabled="true"]) { background-color: transparent; }
  ${glideList} ${glideRow}:disabled::before, ${glideList} ${glideRow}[aria-disabled="true"]::before { opacity: 0; }
}
${wideNav} .wnFoaW_projectRow:is(:hover, :focus-within) > .wnFoaW_chevron { opacity: 1; }
${wideNav} .wnFoaW_projectRow .wnFoaW_arrow { width: 9px; height: 9px; }
/* Center the 16px status cell under the 18px folder. Each row owns its elbow
   and only continues the trunk to an adjacent session, never to Show more. */
${workspaceGroup} > span > ${sessionSlot} {
  position: relative; height: 100%; margin-inline: 1px;
  --mui-tree-ink: color-mix(in srgb, var(--dsw-alias-label-tertiary) 28%, transparent);
  --mui-tree-radius: 6px;
}
${workspaceGroup} > span > ${sessionSlot}::before,
${workspaceGroup} > span:has(+ span > .wnFoaW_sessionRow) > ${sessionSlot}::after {
  content: ''; position: absolute; pointer-events: none; left: 50%;
  border-left: 1px solid var(--mui-tree-ink);
}
${workspaceGroup} > span > ${sessionSlot}::before {
  top: -2px; bottom: 50%; width: 8px;
  border-bottom: 1px solid var(--mui-tree-ink); border-bottom-left-radius: var(--mui-tree-radius);
}
${workspaceGroup} > span > ${sessionSlot}::after {
  top: calc(50% - var(--mui-tree-radius)); bottom: 0;
}
/* Empty slot wrappers stay mounted for unscheduled sessions. Only real
   leading content (status, clock, etc.) needs a break around its center. */
${workspaceGroup} > span > ${sessionSlot}:has(> :not([data-slot]), [data-slot] > :not([data-slot-item]), [data-slot-item] > *) {
  &::before { bottom: calc(50% + 11px); width: 0; border-bottom: none; border-radius: 0; }
  &::after { top: calc(50% + 11px); }
}
${workspaceGroup}:is(.GAkraW_workspaceDropBefore, .GAkraW_workspaceDropAfter, :has(> span > :is(.wnFoaW_dropBefore, .wnFoaW_dropAfter))) > span > ${sessionSlot} {
  &::before, &::after { content: none; }
}
/* The push panel opens as an overlay: the center column keeps the width it had
   while the rightbar was closed and runs beneath the panel's column. The panel
   itself stays interactive while the rest of that column lets clicks through. */
.mP3x-q_frame:not([data-rightbar-fullscreen]) > .mP3x-q_centerCol {
  grid-column: 2 / -1;
}
.mP3x-q_frame:not([data-rightbar-fullscreen]) > [data-rightbar-col] {
  background: transparent; pointer-events: none;
}
.mP3x-q_frame:not([data-rightbar-fullscreen]):has(> [data-rightbar-col] ${toolPanel}[data-sidebar-right-open]) > [data-rightbar-col] ${toolPanel} {
  pointer-events: auto;
}
${toolPanel} .qBtc6G_tabLayout:not([data-dockkit-split]) > [data-dockkit-host="dock"]:has(${guide}) {
  align-self: stretch;
}
/* Guide rows retain their original buttons, shortcuts, shell chooser and More menu. */
${guide} { justify-content: flex-start; gap: 0; padding: 16px 12px; isolation: isolate; container-type: inline-size;
  reading-flow: flex-visual; overflow: auto; min-height: 0; height: 100%; scrollbar-width: thin; }
${guide}::after { display: none; }
${guide} > :is(.p2k40q_entryCell, .p2k40q_moreAnchor) { width: 100%; max-width: 440px; flex: none; }
${guide} > ${workspaceCell} { order: 1; }
${guide} > ${devCell} { order: 2; }
${guide} > ${otherCell} { order: 3; }
${guide} > :is(:nth-child(1 of ${workspaceCell}), :nth-child(1 of ${devCell}), :nth-child(1 of ${otherCell}))::before {
  display: block; margin: 0 12px 4px; font: 500 12px/20px var(--dsh-font-family-text); color: var(--dsw-alias-label-tertiary);
}
${guide} > :nth-child(1 of ${workspaceCell})::before { content: var(--mui-workspace-label); }
${guide} > :nth-child(1 of ${devCell})::before { content: var(--mui-dev-label); }
${guide}:has([data-sidebar-right-guide-entry="files"], [data-sidebar-right-guide-entry="forge-panel"]) > :nth-child(1 of ${devCell}),
${guide}:has([data-sidebar-right-guide-entry]:is([data-sidebar-right-guide-entry="files"], [data-sidebar-right-guide-entry="forge-panel"], [data-sidebar-right-guide-entry="terminal"], [data-sidebar-right-guide-entry="browser"])) > :nth-child(1 of ${otherCell}) { margin-top: 20px; }
${guide} > :nth-child(1 of ${otherCell})::before { content: var(--mui-extra-label); }
${guide} > .p2k40q_moreAnchor { order: 4; margin-top: 12px; padding-top: 12px; position: relative; }
${guide} > .p2k40q_moreAnchor::before { content: ''; position: absolute; inset: 0 4px auto; height: 1px; background: var(--dsw-alias-border-l1); }
${guide} .p2k40q_moreAnchor .p2k40q_entry::after {
  content: ''; width: 6px; height: 6px; border: solid var(--dsw-alias-label-tertiary); border-width: 1.5px 1.5px 0 0;
  rotate: 45deg; margin-right: 4px; transition: rotate 120ms ease;
}
${guide} .p2k40q_moreAnchor .p2k40q_entry[aria-expanded=true]::after { rotate: 135deg; }
${guide} ${guideRow} {
  width: 100%; min-height: 42px; gap: 12px; padding: 0 12px; position: relative; overflow: visible;
  border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-primary);
}
${guide} .-\\34 GESq_main { border-radius: inherit; background: transparent; }
${guide} ${guideRow} > :is(.p2k40q_entryIcon, .-\\34 GESq_icon),
${guide} ${guideRow} > :is(.p2k40q_entryIcon, .-\\34 GESq_icon) > svg,
${guide} ${guideRow} > :is(.p2k40q_entryIcon, .-\\34 GESq_icon)::after {
  width: 18px; height: 18px; mask-size: contain; color: var(--dsw-alias-label-secondary);
}
${guide} .p2k40q_moreAnchor .p2k40q_entryIcon svg { stroke: currentColor; }
${guide} :is(.p2k40q_entryText, .-\\34 GESq_text) { gap: 0; }
${guide} :is(.p2k40q_entryTitle, .-\\34 GESq_title) { font: 400 14px/20px var(--dsh-font-family-text); }
${guide} :is(.p2k40q_entry[aria-keyshortcuts] > :last-child:not(.p2k40q_entryText), .-\\34 GESq_shortcut),
${guide} :is(.p2k40q_entry[aria-keyshortcuts] > :last-child:not(.p2k40q_entryText), .-\\34 GESq_shortcut) * {
  color: var(--dsw-alias-label-tertiary); font-size: 12px; font-variant-numeric: tabular-nums;
}
@container (width < 235px) {
  ${guide} :is(.p2k40q_entry[aria-keyshortcuts] > :last-child:not(.p2k40q_entryText), .-\\34 GESq_shortcut) { display: none; }
}
${guide} ${guideRow}::before {
  content: ''; position: absolute; inset: 0; pointer-events: none; z-index: -1; border-radius: inherit;
  background: var(--dsw-alias-interactive-bg-hover); opacity: 0; transition: opacity 120ms ease;
}
${guide} ${guideRow}:is(:hover, :focus-visible, [aria-expanded=true], :has(:focus-visible, [aria-expanded=true]))::before { opacity: 1; }
${guide} ${guideRow}:is(:hover, :focus-within) :is(.p2k40q_entryIcon, .-\\34 GESq_icon) { color: var(--dsw-alias-label-primary); }
${guide} :is(.p2k40q_entry, .-\\34 GESq_main):focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }
/* Keep descriptions available to keyboard and touch without resizing desktop rows. */
@media (hover: hover) and (pointer: fine) {
  ${guide} .-\\34 GESq_titleRow { position: relative; }
  ${guide} .-\\34 GESq_text { position: static; }
  ${guide} :is(.p2k40q_entryDescription, .-\\34 GESq_description) {
    position: absolute; z-index: 3; top: calc(100% - 2px); left: 12px; right: 12px; width: fit-content;
    max-width: calc(100% - 24px); padding: 5px 9px; white-space: normal; overflow-wrap: anywhere;
    font: 400 12px/18px var(--dsh-font-family-text); pointer-events: none; opacity: 0;
    border-radius: 8px;
  }
  ${guide} ${guideRow}:is(:hover, :focus-visible, :has(.-\\34 GESq_main:focus-visible)):not(:has([aria-expanded=true])) :is(.p2k40q_entryDescription, .-\\34 GESq_description) {
    opacity: 1; transition: opacity 100ms ease 420ms;
  }
  ${guide} [data-mui-hint-above] :is(.p2k40q_entryDescription, .-\\34 GESq_description) {
    top: auto; bottom: calc(100% - 2px);
  }
}
@media (hover: none) { ${guide} ${guideRow} { padding-block: 6px; } }
.an3WzG_header .an3WzG_headerUtilities { gap: 4px; }
${utilities} { width: 28px; height: 28px; padding: 0; border-radius: 8px; color: var(--dsw-alias-label-secondary); transition: background-color 120ms ease, color 120ms ease; }
${utilities}:is(:hover, :focus-visible, [aria-expanded=true], [data-state=open]) { background-color: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
${utilities} :is(svg, .task-trigger-mark) { width: 18px; height: 18px; transition: scale 90ms ease; }
@media (prefers-reduced-motion: no-preference) {
  ${utilities}:active :is(svg, .task-trigger-mark), ${wideNav} .wtg9ga_panelRow:active .wtg9ga_panelGlyph,
  ${guide} ${guideRow}:active > :is(.p2k40q_entryIcon, .-\\34 GESq_icon) { scale: .92; }
  ${guide} ${guideRow} > :is(.p2k40q_entryIcon, .-\\34 GESq_icon), ${wideNav} .wtg9ga_panelGlyph { transition: scale 90ms ease, color 120ms ease; }
  [data-sidebar-right-open] .acoR2W_tabBody[data-sidebar-right-occurrence]:not(:has(${guide})) {
    animation: mui-tool-enter 150ms var(--mui-ease-out);
  }
  /* Reuse DockKit's transform and visibility lifecycle, including @starting-style.
     Leave no transformed ancestor around fixed tool overlays after settling. */
  ${toolPanel} :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]) {
    --dsh-sidebar-width: 8px; opacity: 0;
    transition: transform 160ms var(--mui-card-ease), opacity 160ms var(--mui-card-ease), visibility 0s linear 160ms;
  }
  ${toolPanel}[data-sidebar-right-open] :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]) {
    opacity: 1; transition: transform 160ms var(--mui-card-ease), opacity 160ms var(--mui-card-ease);
  }
  @starting-style {
    ${toolPanel}[data-sidebar-right-opening] :is([data-dockkit-host="dock"], [data-dockkit-empty], [data-dockkit-divider]) { opacity: 0; }
  }
}
@keyframes mui-tool-enter { from { opacity: .25; } }
@media (prefers-reduced-motion: reduce) {
  ${utilities}, ${utilities} svg, ${guide} ${guideRow}::before, ${guide} ${guideRow}::after,
  ${guide} .p2k40q_moreAnchor .p2k40q_entry::after { transition: none; }
  ${guide} ${guideRow} :is(.p2k40q_entryDescription, .-\\34 GESq_description) { transition: none !important; }
  ${wideNav} .wtg9ga_panelGlyph,
  ${wideNav} :is(.wtg9ga_panelEntry, .wtg9ga_panelRow, .wnFoaW_projectRow, .wnFoaW_sessionRow, .wnFoaW_chevron) { transition: none; }
}
/* More tools grows with its rows and then runs past the column's bottom edge. Cap it against the
   viewport and let the wheel scroll the rows; the panel keeps its width, every row stays reachable,
   and the thin themed thumb replaces the floating overlay scrollbar. */
.p2k40q_moreMenu {
  max-height: min(62vh, 420px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-border-l2) transparent;
}
.p2k40q_moreMenu::-webkit-scrollbar { width: 8px; }
.p2k40q_moreMenu::-webkit-scrollbar-thumb { background: var(--dsw-alias-border-l2); border-radius: 999px; }
.p2k40q_moreMenu::-webkit-scrollbar-track { background: transparent; }
/* Right header utilities: the open-in-app folder button duplicates the sidebar files entry,
   which stays available; hide only that Menu so the remaining actions keep their spacing. */
.an3WzG_headerUtilities .mOxcpG_menuAnchor:has([data-open-target="directory"]) { display: none; }
/* Markdown tables sit in a wrapper the host gives no margin, so a table collapses against the
  16px paragraph margin above it. Give the block real space above and below (compact tool output
  keeps its own tighter rule, which wins by specificity). Matched by substring because the
  wrapper class carries a per-build hash. */
[class*="tableScroll"] { margin: 20px 0; }
/* A one-character "#" column inherited the host 100px min-width in older builds, so the number
  drifted far from the cell that follows; the padding also leaves rows cramped. Let the first
  column shrink to its content and loosen the rows so they read as separate records. The
  wrapper class is matched by substring: its build hash changed in 0.2.2-rc.2. */
[class*="tableScroll"] :is(th, td) { padding-top: 14px; padding-bottom: 14px; }
[class*="tableScroll"] :is(th, td):first-child { min-width: 0; padding-right: 12px; }
/* Conversation column scrollbar: the host keeps a stable gutter and paints the track even on a
  page with nothing to scroll (the new-session hero centers its content in an auto-scroller), so a
  dead-looking bar floats at the window edge. Keep the gutter and the wheel behaviour, but paint
  the thumb only while the column is hovered or focused. */
.an3WzG_scrollBody::-webkit-scrollbar { width: 8px; height: 8px; }
.an3WzG_scrollBody::-webkit-scrollbar-track { background: transparent; }
.an3WzG_scrollBody::-webkit-scrollbar-thumb { background: transparent; border-radius: 999px; transition: background-color 140ms ease; }
.an3WzG_scrollBody:hover::-webkit-scrollbar-thumb,
.an3WzG_scrollBody:focus-within::-webkit-scrollbar-thumb { background: var(--dsw-alias-scrollbar-bg-l2); }
.an3WzG_scrollBody::-webkit-scrollbar-thumb:hover { background: var(--dsw-alias-scrollbar-hover-l2); }

/* Keep the host gutter and resize handles aligned. Only cap the automatic width. */
.an3WzG_body:not(.an3WzG_embeddedBody) {
  --dsh-chat-content-width-resolved: var(--dsh-chat-user-width, clamp(640px, calc(var(--dsh-conversation-column-width, 996px) - 176px), 820px)) !important;
  --dsh-chat-content-width: var(--dsh-chat-content-width-resolved) !important;
}

/* The empty new-session page must not scroll at all: a page with nothing below it should not
  drift under the wheel. Only the hero phase is pinned; a session with real content keeps its
  own scroll. */
.an3WzG_root[data-phase="hero"] .an3WzG_scrollBody,
.an3WzG_embeddedBody[data-content-phase="hero"] .an3WzG_scrollBody { overflow-y: hidden; }

/* A second, page-level scrollbar: the transcript scroller chains its wheel to the document, so once
  a session is scrolled to the bottom the whole window keeps going and lifts the app off the bottom
  edge. Pin the document (it has no scrollable content of its own — every view scrolls inside) and
  keep the column scroller from handing its overflow to any ancestor. */
html, body { overflow: hidden; overscroll-behavior: none; }
.an3WzG_scrollBody { overscroll-behavior-y: contain; }
/* Transcript top edge: rows scroll under the session header and get sliced on a hard line at the
   pane top. Fade that first band so content dissolves into the header instead, the way the rows
   leave the viewport. The hero page keeps its own centred composition, so it is left alone. */
.an3WzG_root:not([data-phase="hero"]) .an3WzG_scrollBody,
.an3WzG_embeddedBody:not([data-content-phase="hero"]) .an3WzG_scrollBody {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 12px);
  mask-image: linear-gradient(to bottom, transparent 0, #000 12px);
}
/* A hairline shadow under the header gives the seam depth once the fade is in place; it is drawn
   on the header itself so it never covers a first row. */
.an3WzG_header { box-shadow: 0 3px 8px -7px rgba(0, 0, 0, 0.35); }

/* Composer model seat: the host prints the whole provider/model name plus the effort level next to
  a 16px glyph, which makes the quietest control in the composer the longest text. Show the glyph
  only — the host already publishes display tokens for the icon and the effort caption, and the
  trigger keeps its title attribute, so the full name still shows on hover. */
:root {
  --dsh-composer-model-icon-display: block;
  --dsh-composer-model-text-display: none;
}
._9r0rkG_triggerLabel { display: none; }
._9r0rkG_trigger { max-width: none; gap: 2px; padding: 0 4px; }
/* User bubble: 20px radius with 16px side padding reads heavier than the reply text it answers. */
[data-conversation-scroll] [data-message-bubble] { border-radius: var(--dsw-radius-lg); padding: 8px 12px; }
@media (hover: hover) and (pointer: fine) {
  [data-actions-reveal] ._1KfHza_actions {
    opacity: 0 !important;
    pointer-events: none;
    transition: opacity 120ms ease;
  }
  [data-actions-reveal]:hover ._1KfHza_actions,
  [data-actions-reveal]:focus-within ._1KfHza_actions,
  [data-actions-reveal] ._1KfHza_actions:has([aria-expanded=true]),
  [data-chat-flow-kind]:hover ._1KfHza_actions,
  [data-chat-flow-kind]:focus-within ._1KfHza_actions,
  *:hover + [data-turn-tail] ._1KfHza_actions {
    opacity: 1 !important;
    pointer-events: auto;
  }
  /* User bubbles carry the same action row without the reveal attribute. */
  .LOmM4q_userRow ._1KfHza_actions {
    opacity: 0;
    pointer-events: none;
    transition: opacity 120ms ease;
  }
  .LOmM4q_userRow:hover ._1KfHza_actions,
  .LOmM4q_userRow:focus-within ._1KfHza_actions {
    opacity: 1;
    pointer-events: auto;
  }
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_headerActions:not(.GAkraW_headerActionsHidden),
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_search:not(.GAkraW_searchExpanded) {
    opacity: 0;
    pointer-events: none;
  }
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_sectionHeader:hover .GAkraW_headerActions:not(.GAkraW_headerActionsHidden),
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_sectionHeader:focus-within .GAkraW_headerActions:not(.GAkraW_headerActionsHidden),
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_headerActions:has([aria-expanded="true"]),
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_sectionHeader:hover .GAkraW_search,
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_sectionHeader:focus-within .GAkraW_search {
    opacity: 1;
    pointer-events: auto;
  }
  /* The row's hover card already states the time, so the inline label is redundant. */
  .wnFoaW_sessionRow .wnFoaW_time {
    display: none;
  }
  /* Session rows rest with the title only: trailing badges fade in with the row
     actions. A pinned row keeps its pin marker visible. */
  .wnFoaW_sessionRow .wnFoaW_rowResting > :not(.wnFoaW_pinIndicator) {
    opacity: 0;
    transition: opacity 120ms ease;
  }
  .wnFoaW_sessionRow:hover .wnFoaW_rowResting > *,
  .wnFoaW_sessionRow:focus-within .wnFoaW_rowResting > * {
    opacity: 1;
  }
  /* The host swaps its resting cell out on hover; keep it so those badges stay readable. */
  .wnFoaW_sessionRow:hover .wnFoaW_rowResting,
  .wnFoaW_sessionRow:focus-within .wnFoaW_rowResting {
    display: inline-flex;
  }
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_headerActions:not(.GAkraW_headerActionsHidden),
  .GAkraW_root:not(.GAkraW_rail) .GAkraW_search:not(.GAkraW_searchExpanded) {
    transition: opacity 120ms ease;
  }
}
.GRgSLq_root:has(.minimalui-stats) [data-composer-stat],
.GRgSLq_root:has(.minimalui-stats) [data-composer-dock] .A6Bq1a_root { display: none; }
/* Flatten only the verified dock while the replacement is mounted. Other entries survive. */
.GRgSLq_root:has(.minimalui-stats) > [data-composer-dock] { display: contents; }
.minimalui-stats { display: inline-flex; align-items: center; gap: 2px; flex: none;
  max-height: 28px; overflow: hidden; }
.minimalui-stat { display: grid; place-items: center; width: 28px; height: 28px; padding: 0;
  background: transparent; border: 0; cursor: pointer; }
.minimalui-stat svg { width: 18px; height: 18px; }
.minimalui-popup { position: fixed; inset: auto; margin: 0; z-index: 1200; box-sizing: border-box;
  max-width: calc(100vw - 24px); max-height: calc(100dvh - 24px); overflow: auto;
  background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary);
  border: 1px solid var(--dsw-alias-border-l1); border-radius: var(--dsw-radius-md); padding: 8px 10px;
  font-family: inherit; font-size: 12px; line-height: 20px; font-weight: 400; text-align: left; }
/* The pinned card copies the host's own context meter instead of inventing a table: the
   same 264px menu surface, the same headline figures, a 4px stacked bar and three tinted
   legend rows. Speed and cache are one footer line, because a dialog that lists every
   counter reads as a debug panel, not as a reading surface. */
.minimalui-popup[role="dialog"] { width: 264px; padding: 12px; border: 0;
  background: var(--dsw-specific-menu); border-radius: var(--dsw-radius-lg);
  box-shadow: var(--dsw-elevation-prominent); backdrop-filter: var(--dsw-menu-backdrop-filter);
  color: var(--dsw-alias-label-secondary); }
.minimalui-popup:focus { outline: none; }
.minimalui-meter-head { display: flex; align-items: center; gap: 6px; }
.minimalui-meter-headline { color: var(--dsw-alias-label-tertiary); }
.minimalui-meter-percent { color: var(--dsw-alias-label-primary); font-weight: 500; }
.minimalui-meter-figures { margin-left: auto; color: var(--dsw-alias-label-primary);
  font-weight: 500; font-variant-numeric: tabular-nums; }
.minimalui-meter-bar { display: flex; gap: 1px; height: 4px; margin: 10px 0 12px;
  border-radius: 999px; background: var(--dsw-alias-interactive-bg-hover); overflow: hidden; }
.minimalui-meter-seg { flex: none; min-width: 2px; height: 100%; border-radius: 1px;
  background: var(--meter-tint, var(--dsw-alias-label-tertiary)); }
.minimalui-meter-rows { margin: 0; }
.minimalui-meter-row { display: flex; align-items: center; justify-content: space-between;
  gap: 12px; padding: 2px 0; }
.minimalui-meter-row dt { display: flex; align-items: center;
  color: var(--dsw-alias-label-secondary); }
.minimalui-meter-row dd { margin: 0; color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums; }
.minimalui-meter-swatch { display: inline-block; width: 8px; height: 8px; margin-right: 6px;
  border-radius: 2px; background: var(--meter-tint); }
.minimalui-meter-foot { margin-top: 8px; padding-top: 6px; border-top: 1px solid var(--dsw-alias-border-l1);
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 12px;
  color: var(--dsw-alias-label-secondary); line-height: 18px; }
.minimalui-meter-foot b { font-weight: 500; color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums; }
.minimalui-meter-seg[data-tint="system"], .minimalui-meter-swatch[data-tint="system"] {
  --meter-tint: var(--dsw-alias-chart-system); }
.minimalui-meter-seg[data-tint="tools"], .minimalui-meter-swatch[data-tint="tools"] {
  --meter-tint: var(--dsw-alias-chart-tools); }
.minimalui-meter-seg[data-tint="messages"], .minimalui-meter-swatch[data-tint="messages"] {
  --meter-tint: var(--dsw-alias-chart-messages); }
/* Host row measurement already collapses the model label when controls need room. */
.GRgSLq_root:has(.minimalui-stats) .GRgSLq_tools { gap: 8px; }
@container (width <= 560px) {
  .GRgSLq_root:has(.minimalui-stats) .GRgSLq_tools { gap: 4px; }
}
.GRgSLq_root:has(.minimalui-stats) .GRgSLq_modes { min-width: 0; }
/* Give the three stats up before the row starts competing for width: the host already calls
   a row narrower than 560px compact (its own gap step) and drops the model label there, so
   the icons would be the widest thing left in a bar that is short on room. */
@container (width <= 560px) {
  /* Intentional: the narrow bar shows no stats at all. The host pills stay hidden by the
     :has() rule above even though this only hides the replacement — :has() cannot see
     display:none — so this is not a fallback to the host stats. */
  .minimalui-stats { display: none; }
}
/* Lift the composer off the window edge (host ships 4px) and trim its vertical bulk. */
.GRgSLq_root { padding-bottom: 24px; }
.GRgSLq_card { padding-top: 6px; gap: 8px; }
.GRgSLq_input { min-height: 32px; }
.GRgSLq_row { padding-top: 0; padding-bottom: 4px; }
/* The empty-state hint is hidden by default and appears only when the pointer enters the
   composer. The host autofocuses the editor on every page, so a :focus-within reveal would
   make the box look pre-filled the moment it opens; hover is the only trigger now. */
.GRgSLq_root [data-composer-placeholder] { opacity: 0; transition: opacity 140ms ease; }
.GRgSLq_root .GRgSLq_input p:last-child::after { opacity: 0; transition: opacity 140ms ease; }
.GRgSLq_card:hover [data-composer-placeholder],
.GRgSLq_card[data-minimalui-engaged] [data-composer-placeholder],
.GRgSLq_card[data-minimalui-engaged] .GRgSLq_input p:last-child::after,
.GRgSLq_card:hover .GRgSLq_input p:last-child::after { opacity: .7; }
/* The host autofocuses the composer, so an empty box shows a blinking caret before the
   pointer ever arrives. installCaretQuiet marks each editor with data-minimalui-typed as
   soon as it holds text; until then the caret stays invisible and returns on hover. This
   applies to every composer (new session and existing conversations alike). The same
   colour is driven by the registered --mui-caret-fade: while focused it breathes, and
   input events restart it so the caret stays solid while typing. */
[data-composer-input]:not([data-minimalui-typed]) { caret-color: transparent !important; }
.GRgSLq_card:hover [data-composer-input],
.GRgSLq_card[data-minimalui-engaged] [data-composer-input],
[data-composer-input][data-minimalui-typed] {
  caret-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) calc(var(--mui-caret-fade, 1) * 100%), transparent) !important;
}
@property --mui-caret-fade { syntax: "<number>"; inherits: true; initial-value: 1; }
@keyframes mui-caret-breathe { 0%, 100% { --mui-caret-fade: 1; } 50% { --mui-caret-fade: .36; } }
/* The main chat reserves only the folded bar: the seat keeps that footprint, and the
   composer floats above the transcript instead of joining its flow. The seat is a flex
   child with margin-top:auto, so a fixed min-height is exactly the floor it needs, and a
   taller takeover panel (question, plan) still grows it. 72px = 40px toolbar + 8px card
   padding + 24px bottom inset, the same bar the fold leaves behind. */
${mainComposerSeat} { min-height: 72px !important; }
${mainComposerSeat} ${composerStack} {
  position: absolute; inset: auto 0 0;
  /* Leave room for the toolbar, bottom inset and floating return button in short panes. */
  --dsh-composer-text-max-height: min(336px, max(40px, calc(var(--dsh-conversation-viewport-height, 100dvh) - 144px)));
}
/* While the running row is mounted, let the host measure the whole stack, including
   the task panel. Its chat list already supplies 16px below the last row. Keep the
   footprint when following pauses so scrolling up does not collapse the scroll range. */
${mainScroll}:has([data-chat-running]) > ${stackSeat} ${composerStack} {
  position: relative;
  inset: auto;
}
${mainScroll}:has(> ${normalSeat} ${composerStack}) .V4vHZW_toBottomSlot {
  bottom: calc(var(${composerVisualHeight}, var(--dsh-composer-height, 152px)) + 16px);
}
.GRgSLq_card[data-minimalui-collapsed] { padding-top: 8px; gap: 0; }
/* Constant toolbar floor in BOTH states: the expanded row is ~38px (34px send
   button + 4px pad), so a collapsed-only 40px floor made the row jump +2px at
   the first fold frame. Same floor everywhere = no instant height change. */
.GRgSLq_card .GRgSLq_row { min-height: 40px; }
.GRgSLq_card[data-minimalui-collapsed] .GRgSLq_scroll { opacity: 0; pointer-events: none; }
/* A frozen seat keeps its pre-fold height while the card shrinks; bottom-align the
   card so the fold reads as its top edge coming down onto the toolbar. */
[data-composer-seat]:has(.GRgSLq_root) { justify-content: flex-end; }
/* Keep the fade on the visible stack. The seat can stay tall to anchor the transcript. */
${activeComposerSeat} { background: none; pointer-events: none; }
${activeComposerSeat} .an3WzG_composerStack {
  background: linear-gradient(180deg, transparent 0px, var(--dsw-alias-bg-base) 36px);
  pointer-events: auto;
}
/* The seat also carries business takeovers (the ask-user question card, the plan
   review) as siblings of the stack, and the host hides the stack rather than
   unmounting it. A blanket 'pointer-events: none' therefore left those panels
   visible but unclickable. The seat's own transparent area still passes clicks
   through to the transcript; only what is mounted inside stays live. */
${activeComposerSeat} > * { pointer-events: auto; }
/* Attach and model stay available in the folded bar, along with the stop button. The stats are
   named explicitly as well: they arrive through a slot, so their wrapper is not guaranteed to
   be a direct child of the tool row. */
.GRgSLq_card[data-minimalui-collapsed] ${foldableTools},
.GRgSLq_card[data-minimalui-collapsed] .minimalui-stats {
  opacity: 0;
  display: none;
}
.GRgSLq_card[data-minimalui-collapsed] .GRgSLq_standardControls > *:not(:last-child) { display: none; }
.GRgSLq_card[data-minimalui-collapsed] .GRgSLq_activity { display: none; }
.GRgSLq_card[data-minimalui-collapsed] .GRgSLq_primary:not(:has(svg rect)) { display: none; }
/* Use matching, theme-aware glyphs in the permission button and menu. */
${permissionIconRules.map(({ selector, mask, warning }) => `${selector} { --minimalui-permission-glyph: ${mask};${warning ? ' color: var(--dsw-alias-state-warn-primary);' : ''} }`).join('\n')}
${knownPermissionIcon} > svg { display: none; }
${knownPermissionIcon}::after {
  content: "";
  display: block;
  flex: none;
  width: 18px;
  height: 18px;
  background-color: currentColor;
  mask: var(--minimalui-permission-glyph) center / contain no-repeat;
}
@media (forced-colors: active) {
  ${knownPermissionIcon}::after {
    forced-color-adjust: none;
    background-color: ButtonText;
  }
}
/* Permission control: icon only; its label surfaces on hover/focus without reflow. */
.GRgSLq_modes ._86kJGG_trigger { position: relative; }
.GRgSLq_modes ._86kJGG_triggerLabel {
  position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
  max-width: 240px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 2px 8px;
  border-radius: var(--dsw-radius-sm); visibility: hidden; opacity: 0;
  pointer-events: none; transition: opacity 120ms ease, visibility 0s linear 120ms;
}
.GRgSLq_modes ._86kJGG_trigger:hover ._86kJGG_triggerLabel,
.GRgSLq_modes ._86kJGG_trigger:focus-visible ._86kJGG_triggerLabel {
  /* The host's 460px container query hides this label; the hover bubble is the only
     way to read it there, so it wins even on equal specificity. */
  display: block !important;
  visibility: visible; opacity: 1; transition: opacity 120ms ease;
}
/* The row stays in its original React tree. Anchor the two edge actions to
   its top, so additional lines grow above them and never move the toolbar. */
${mainComposerSeat}:has([data-input-scroll]) ${composerStack} { position:relative; inset:auto; }
${mainComposerSeat} .GRgSLq_root:has([data-input-scroll]) { padding-bottom:12px; }
${capsule} {
  --bar:36px; --end-space:48px;
  margin-bottom:var(--bar); padding:8px 0; gap:0; border-radius:24px;
  transition:none;
  &:has(.GRgSLq_primary:not([aria-busy])):has(.GRgSLq_primary[aria-busy]) { --end-space:84px; }
  &:has([data-composer-input]:focus) { --dsw-elevation-stroke-color:var(--dsw-alias-border-l4); }
  & > [data-input-scroll] {
    display:block !important; margin:0 var(--end-space) 0 48px; transition:none !important;
  }
  & .GRgSLq_input { min-height:32px; padding:4px 0; }
  & .GRgSLq_placeholder { inset:4px 0 auto; }
  & [data-composer-placeholder] { opacity:0; }
  &:hover:not(:has(> .GRgSLq_row:hover)) [data-composer-placeholder] { opacity:.78; }
  & [data-composer-input]:focus:not([data-composer-chip-selected]) { caret-color:color-mix(in srgb, var(--dsw-alias-state-business-primary) calc(var(--mui-caret-fade, 1) * 100%), transparent) !important; }
  & > .GRgSLq_row {
    position:absolute; inset:100% 0 auto; height:var(--bar); min-height:0;
    box-sizing:border-box; flex-wrap:nowrap; padding:4px 6px; gap:6px;
  }
  & .GRgSLq_tools:not([hidden]) { flex:1; gap:4px; }
  & .minimalui-stats { display:inline-flex; }
  & .GRgSLq_standardControls > :has(.minimalui-stats) { flex:none; display:flex; align-items:center; }
  & .GRgSLq_standardControls > :has(._9r0rkG_trigger) { min-width:0; }
  & .GRgSLq_trailing { flex:0 1 auto; max-width:55%; gap:4px; }
  & .GRgSLq_trailingActive { flex:1; max-width:none; }
  & .GRgSLq_standardControls { gap:4px; }
  & :is(.GRgSLq_tools,.GRgSLq_trailing) > :is(.GRgSLq_add,.GRgSLq_primary,:has(> .GRgSLq_add),:has(> .GRgSLq_primary)) {
    position:absolute; bottom:calc(100% + 8px); width:32px; height:32px; display:grid; place-items:center;
  }
  & .GRgSLq_tools > :is(.GRgSLq_add,:has(> .GRgSLq_add)) { left:8px; }
  & .GRgSLq_trailing > :is(.GRgSLq_primary,:has(> .GRgSLq_primary)) { right:8px; }
  & .GRgSLq_trailing > :is(.GRgSLq_primary,:has(> .GRgSLq_primary)):has(~ .GRgSLq_primary, ~ * > .GRgSLq_primary) { right:44px; }
  & :is(._86kJGG_trigger,._9r0rkG_trigger) {
    background:transparent; color:var(--dsw-alias-label-secondary); font-size:12px; font-weight:400;
    gap:4px; padding:0 6px; max-width:100%; border-radius:8px;
  }
  & .GRgSLq_add { background:transparent; }
  & :is(.GRgSLq_add,._86kJGG_trigger,._9r0rkG_trigger):is(:hover,:focus-visible,[aria-expanded=true]):not(:disabled) {
    background:var(--dsw-alias-interactive-bg-hover);
  }
  & ._86kJGG_triggerLabel {
    display:block !important; position:static; transform:none; opacity:1; visibility:visible; padding:0;
    background:none; color:inherit; box-shadow:none; transition:none;
  }
  & ._9r0rkG_triggerLabel { display:block; }
  & ._86kJGG_trigger > ._86kJGG_chevron,
  & ._9r0rkG_trigger > ._9r0rkG_chevron { display:none; }
  /* Use the model name alone when there is space for it. */
  & ._9r0rkG_trigger:has(._9r0rkG_triggerLabel:not(:empty)) ._9r0rkG_triggerIcon { display:none; }
  & ._86kJGG_triggerIcon { display:inline-flex; align-items:center; justify-content:center; }
  & ${knownPermissionIcon}::after {
    width:16px; height:16px;
    mask-image:${iconMask('<path d="M10 2 17 5v4c0 4.2-3 7.2-7 9-4-1.8-7-4.8-7-9V5Z"/>')};
  }
  & .minimalui-stat { border-radius:8px; }
  & .minimalui-stat svg { width:15px; height:15px; }
  & .minimalui-stat circle { stroke-width:1.75; }
  & :is(._86kJGG_trigger,._9r0rkG_trigger,.minimalui-stat):enabled:not([data-warning]):is(:hover,:focus-visible,[aria-expanded=true]) {
    color:var(--dsw-alias-label-primary); background-color:var(--dsw-alias-interactive-bg-hover);
  }
  & ._9r0rkG_trigger:focus-visible { outline:1.5px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary)); outline-offset:-2px; }
  @media (prefers-reduced-motion: no-preference) {
    & ._9r0rkG_trigger { transition:color 120ms ease,background-color 120ms ease; }
  }
  @container (width < 340px) {
    & ._9r0rkG_triggerLabel { display:none; }
    & ._9r0rkG_trigger:has(._9r0rkG_triggerLabel:not(:empty)) ._9r0rkG_triggerIcon { display:block; }
  }
  @container (width < 230px) {
    & ._86kJGG_triggerLabel { display:none !important; }
    & ${knownPermissionIcon}::after { mask-image:var(--minimalui-permission-glyph); }
  }
}
@media (prefers-reduced-motion: no-preference) {
  @supports (caret-animation: manual) {
    ${capsule} [data-composer-input]:focus:not([data-composer-chip-selected]) {
      caret-animation: manual;
      caret-shape: bar;
      animation: mui-caret-breathe 1.4s ease-in-out infinite;
    }
  }
}
/* Hide the host panel only while this composer has a mounted replacement. */
[data-composer-seat]:has([data-minimalui-todo-owner]) [data-testid="todo-panel"]:not(.minimalui-todo-root) { display: none !important; }
/* Keep the host dock width and align the ring with the transcript. */
.DXuOLW_root.minimalui-todo-root { background:transparent; box-shadow:none; backdrop-filter:none;
  border-radius:0; color:var(--dsw-alias-label-secondary); font-size:13px; line-height:20px; }
.minimalui-todo-row { display:flex; align-items:center; padding:2px; }
.minimalui-todo-toggle { display:flex; align-items:center; flex:1; min-width:0; gap:8px; height:28px;
  font:inherit; color:inherit; text-align:start; background:none; border:0; padding:0; cursor:pointer; }
.minimalui-todo-toggle:hover { color:var(--dsw-alias-label-primary); }
.minimalui-todo-toggle:focus-visible { outline:1.5px solid var(--dsw-alias-state-business-primary); border-radius:4px; }
.minimalui-todo-toggle svg { flex:none; }
.minimalui-todo-ring { color:var(--dsw-alias-state-business-primary); }
.minimalui-todo-count { font-variant-numeric:tabular-nums; font-size:12px; }
.minimalui-todo-name { flex:1; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.minimalui-todo-list { list-style:none; margin:0; padding:2px 2px 6px; max-height:min(30vh,180px); overflow:auto; }
.minimalui-todo-list li { display:grid; grid-template-columns:16px minmax(0,1fr); gap:8px; padding:3px 0; overflow-wrap:anywhere; }
.minimalui-todo-list [data-status=completed] { color:var(--dsw-alias-label-tertiary); }
.minimalui-todo-list [data-status=in_progress] { color:var(--dsw-alias-label-primary); }
.minimalui-todo-list svg { margin-top:2px; }
.minimalui-todo-list [data-status=in_progress] svg { color:var(--dsw-alias-state-business-primary); }
@media (prefers-reduced-motion:no-preference) {
  .minimalui-todo-root[data-finished] { animation:mui-todo-fade 240ms ease 1.6s forwards; }
  @keyframes mui-todo-fade { to { opacity:0; } }
}
/* Keep the native animated tail. The host remains the sole source of elapsed time. */
[data-chat-running]:has(> .minimalui-todo-inline) {
  display:grid; grid-template-columns:max-content minmax(0,1fr);
  align-items:center; column-gap:8px; container-type:inline-size; align-self:stretch;
}
[data-chat-running]:has(> .minimalui-todo-inline) > [class*="_runningContent"] {
  grid-area:1/1; white-space:nowrap; overflow:hidden;
}
.minimalui-todo-inline { display:contents; color:var(--dsw-alias-label-secondary); font-size:13px; line-height:20px; }
.minimalui-todo-inline .minimalui-todo-row { grid-area:1/2; min-width:0; padding:4px 0 0; }
[data-chat-running]:has(> .minimalui-todo-inline) > [class*="_runningContent"] > [class*="_runningText"] { display:none; }
.minimalui-todo-inline .minimalui-todo-count, .minimalui-todo-time {
  color:var(--dsw-alias-label-secondary); font-size:12px; font-variant-numeric:tabular-nums; white-space:nowrap;
}
.minimalui-todo-inline .minimalui-todo-count { margin-inline-end:auto; flex:none; }
.minimalui-todo-inline .minimalui-todo-name { flex:0 1 auto; font-size:13px; font-weight:400; }
.minimalui-todo-inline .minimalui-todo-name[data-active] {
  color:color-mix(in srgb,var(--dsw-alias-label-deep-diving,var(--dsw-alias-state-business-primary)) 76%,var(--dsw-alias-label-secondary));
}
@media (prefers-reduced-motion:no-preference) and (forced-colors:none) {
  .minimalui-todo-inline .minimalui-todo-name[data-active] > span {
    background:linear-gradient(105deg,transparent 28%,color-mix(in srgb,currentColor 72%,var(--dsw-alias-label-primary)) 50%,transparent 72%) 100% 0 / 200% 100% no-repeat;
    background-color:currentColor; background-clip:text; -webkit-text-fill-color:transparent;
    animation:mui-task-light 2.2s ease-in-out infinite;
  }
  @keyframes mui-task-light { from {background-position:150% 0} 70%,to {background-position:-50% 0} }
}
.minimalui-todo-inline .minimalui-todo-list { grid-column:1/-1; margin:0; padding-top:6px; }
@container (width < 245px) {
  .minimalui-todo-inline .minimalui-todo-name { display:none; }
}
/* Edited-files card: header only by default, its own chevron reveals the rows. */
[data-changed-files] { position: relative; border: 0; background: transparent; border-radius: 0; margin-top: 0; }
[data-changed-files][data-minimal-ui-fold] { display: flex; flex-flow: row wrap; align-items: center; }
[data-changed-files][data-minimal-ui-fold] > .HOHHba_list { flex: 0 0 100%; min-width: 0; box-sizing: border-box; }
[data-changed-files] .HOHHba_tile, [data-changed-files] .HOHHba_previewHint { display: none; }
[data-changed-files] .HOHHba_header { background: transparent; min-height: 28px; height: auto; padding: 3px 0; border-radius: 4px; width: fit-content; max-width: 100%; color: var(--dsw-alias-label-secondary); }
[data-changed-files][data-minimal-ui-fold] .HOHHba_header { max-width: calc(100% - 28px); }
[data-changed-files] .HOHHba_titles { flex-flow: row wrap; gap: 0 10px; align-items: center; justify-content: flex-start; }
[data-changed-files] .HOHHba_title { font-family: inherit; font-size: 13px; font-weight: 400; line-height: 22px; }
[data-changed-files]:has(> :is(.HOHHba_header,.minimalui-changes-toggle):is(:hover,:focus-visible)) > :is(.HOHHba_header,.minimalui-changes-toggle) { background: transparent; color: var(--dsw-alias-label-primary); }
[data-changed-files] .HOHHba_header:is(:hover,:focus-visible) .HOHHba_previewHint { display: none; }
[data-changed-files] .HOHHba_stat { font-size: 12px; }
[data-changed-files] .HOHHba_header:is(:hover,:focus-visible) .HOHHba_statCounts { display: inline-flex; }
[data-changed-files] .HOHHba_row { padding: 5px 8px 5px 18px; border-radius: 6px; font-size: 12px; }
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) {
  ${readingRow} { position:relative; isolation:isolate; }
  ${readingRow}:hover { background-color:transparent; }
  /* A generated child of tr can create a phantom column. Anchor the paint inside the first cell. */
  ${readingRow}:not(tr)::before, tr${readingRow} > td:first-child::before {
    content:''; position:absolute; inset:0; z-index:-1; pointer-events:none;
    border-radius:6px; background:var(--dsw-alias-interactive-bg-hover);
    opacity:0; transition:opacity 120ms ease;
  }
  ${readingRow}:not(tr):hover::before, tr${readingRow}:hover > td:first-child::before { opacity:1; }
}
[data-changed-files] .HOHHba_path { color: var(--dsw-alias-label-secondary); font-size: 13px; }
[data-changed-files] .HOHHba_added { color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 78%, var(--dsw-alias-label-primary)); }
[data-changed-files] .HOHHba_deleted { color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 78%, var(--dsw-alias-label-primary)); }
[data-changed-files][data-minimal-ui-fold] > .HOHHba_toggle,
[data-changed-files][data-minimal-ui-fold="closed"] > .HOHHba_list { display: none; }
.minimalui-changes-toggle { flex: 0 0 28px; width: 28px; height: 28px;
  display: grid; place-items: center; padding: 0; border: 0; border-radius: var(--dsw-radius-sm);
  background: transparent; color: var(--dsw-alias-label-tertiary); cursor: pointer; opacity: .7; }
.minimalui-changes-toggle:hover,
.minimalui-changes-toggle:focus-visible { opacity: 1; background: var(--changes-hover, var(--dsw-alias-interactive-bg-hover)); }
.minimalui-changes-toggle:focus-visible { outline: 1.5px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary)); outline-offset: -2px; }
.minimalui-changes-toggle svg { width: 14px; height: 14px; transition: transform 150ms ease; }
[data-changed-files][data-minimal-ui-fold="open"] .minimalui-changes-toggle svg { transform: rotate(180deg); }
/* Turn rail: parked just off the right edge until the pointer comes looking for it. */
.SNx2jG_frame {
  opacity: 0; transform: translateY(-50%) translateX(10px);
  transition: opacity 160ms ease, transform 160ms ease;
}
/* A wider invisible grab strip summons the rail without pixel-hunting.
   ::before paints under the marks, so the marks keep their own hit area. It reaches only
   14px left of the rail: the transcript column can be widened by the user, and a wider
   strip would eat text selection there. */
.SNx2jG_frame::before {
  content: ""; position: absolute; inset: -10px -10px -10px -14px;
}
.SNx2jG_frame:hover,
.SNx2jG_frame:focus-within {
  opacity: 1; transform: translateY(-50%);
}
/* The preset is a label. Keep its native description and compact breakpoint. */
.an3WzG_headerActions { gap: 4px; margin-left: 12px; }
.an3WzG_headerActions .dscfja_label:has(> .dscfja_icon) {
  --minimalui-header-icon: ${presetMask};
  width: 32px; height: 32px; padding: 0; justify-content: center; gap: 0; font-size: 0;
  color: var(--dsw-alias-label-secondary); background: transparent;
}
.an3WzG_header [data-conversation-header-corner] { margin-left:2px; }
.an3WzG_header .an3WzG_headerUtilities { gap:2px; }
${titleControls} {
  box-sizing:border-box; min-width:32px; height:32px; padding:0; border-radius:8px;
  color:var(--dsw-alias-label-secondary); align-items:center; justify-content:center;
}
${titleControls}:not([data-running]) { width:32px; }
${titleControls}:not(:disabled,[aria-disabled=true]):is(:hover,:focus-visible,[aria-expanded=true]) {
  color:var(--dsw-alias-label-primary); background-color:var(--dsw-alias-interactive-bg-hover);
}
@media (prefers-reduced-motion:no-preference) {
  ${titleControls} { transition:background-color 120ms ease,color 120ms ease; }
}
${titleControls}[data-session-panel-toggle] .bHt3XG_glyph:not([data-collapsed]) > * { padding-inline:6px; }
${titleControls}[data-session-panel-toggle] .bHt3XG_glyph svg { --mui-glyph:${listMask}; }
${titleControls}[data-context-menu-trigger] svg { --mui-glyph:${moreMask}; }
${titleControls}[data-sidebar-right-expand] svg { --mui-glyph:${panelMask}; transform:none; scale:1; }
${titleControls}[data-dockkit-split-button] svg { --mui-glyph:${splitMask}; }
${titleControls}[data-sidebar-right-mode="fullscreen"] svg { --mui-glyph:${fullscreenMask}; }
${titleControls}[data-sidebar-right-mode="push"] svg { --mui-glyph:${exitFullscreenMask}; }
${titleControls}[data-sidebar-right-toggle] svg { --mui-glyph:${panelLeftMask}; transform:none; scale:1; }
[data-dockkit-strip-chrome] { gap:2px; }
${titleControls}:is([data-context-menu-trigger],[data-sidebar-right-expand]) svg,
${titleControls}[data-session-panel-toggle] .bHt3XG_glyph svg,
${titleControls}[data-dockkit-split-button] svg,
${titleControls}[data-sidebar-right-mode] svg,
${titleControls}[data-sidebar-right-toggle] svg {
  width:20px; height:20px; background-color:currentColor; mask:var(--mui-glyph) center/contain no-repeat;
  & > * { visibility:hidden; }
}
${headerButton} {
  box-sizing: border-box; min-width: 28px; height: 28px; justify-content: center;
  gap: 4px; padding: 0 5px; font-variant-numeric: tabular-nums;
}
${headerButton} > .rezYhW_activitySlot { --minimalui-header-icon: ${teamMask}; }
${headerButton} > .Ag-ohG_activitySlot { --minimalui-header-icon: ${jobsMask}; }
${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot) {
  position: relative; flex: none; width: 18px; height: 18px;
}
.an3WzG_headerActions .dscfja_label > .dscfja_icon,
${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot) > * { display: none; }
.an3WzG_headerActions .dscfja_label:has(> .dscfja_icon)::before,
${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot)::before {
  content: ''; display: block; flex: none; width: 18px; height: 18px;
  background-color: currentColor; mask: var(--minimalui-header-icon) center / contain no-repeat;
}
/* The host uses the count's display value to decide whether hovering opens the menu.
   Keep the localized string in place and let the compact rule hide it as usual. */
${headerButton} > [data-minimalui-count] { font-size: 0; line-height: 0; }
${headerButton} > [data-minimalui-count]::before {
  content: attr(data-minimalui-count); font-size: 12px; font-weight: 500; line-height: 16px;
}
${headerButton}:has(> [data-minimalui-count="0"]) { gap: 0; }
${headerButton} > [data-minimalui-count="0"]::before { content: none; }
/* The host only mounts its compact glyph class when work is running. */
${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot):has(> :is(.Ag-ohG_compactIcon, .rezYhW_compactIcon))::after {
  content: ''; position: absolute; right: -1px; top: -1px; width: 5px; height: 5px;
  background-color: var(--dsw-alias-state-business-primary); border-radius: 50%;
  box-shadow: 0 0 0 1.5px var(--dsw-alias-bg-base);
}
@keyframes minimalui-activity { 50% { opacity: .55; } }
${actionButton} {
  border-radius: var(--dsw-radius-sm); background: transparent;
  transition: color 120ms ease, background-color 120ms ease;
}
${actionButton}:enabled { color: var(--dsw-alias-label-secondary); }
${actionButton}:enabled:is(:hover, :focus-visible, [aria-expanded="true"], :has(> ._86kJGG_chevronOpen)) {
  color: var(--dsw-alias-label-primary); background-color: var(--dsw-alias-interactive-bg-hover);
}
${actionButton}:focus-visible {
  outline: 1.5px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px; box-shadow: none;
}
${actionButton}.minimalui-stat[data-warning]:enabled { color: var(--dsw-alias-state-warn-primary); }
.GRgSLq_modes ._86kJGG_trigger:disabled ._86kJGG_triggerIcon { color: inherit; }
@media (prefers-reduced-motion: no-preference) {
  ${headerButton} > .Ag-ohG_activitySlot:has(> .Ag-ohG_compactIcon)::after {
    animation: minimalui-activity 2.2s ease-in-out infinite;
  }
  ${actionButton} > :is(svg, ._86kJGG_triggerIcon, .rezYhW_activitySlot, .Ag-ohG_activitySlot) {
    transition: scale 110ms ease;
  }
  ${actionButton}:enabled:active > :is(svg, ._86kJGG_triggerIcon, .rezYhW_activitySlot, .Ag-ohG_activitySlot) { scale: .91; }
}
@media (prefers-reduced-motion: reduce) {
  ${actionButton} { transition: none; }
}
@media (forced-colors: active) {
  .an3WzG_headerActions .dscfja_label::before,
  ${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot)::before {
    forced-color-adjust: none; background-color: ButtonText;
  }
  ${headerButton} > :is(.rezYhW_activitySlot, .Ag-ohG_activitySlot)::after {
    forced-color-adjust: none; background-color: Highlight; outline: 1px solid Canvas;
  }
}
.an3WzG_tabs { margin-top: 6px; }
/* Session header row is intentionally left at the host default. The host's static
   overflow menu (aria-label 更多操作) only contains fixed session items
   (复制会话为 Markdown / 下载 Session 日志 / 反馈); it does NOT absorb the other header
   cell buttons (agent team, agent preset, jobs, open-in-app, forge, bottom panel,
   context diagnostics). So hiding those cells via CSS makes their actions unreachable,
   with no overflow fallback. Their hashed class names change between releases, which is
   why this note names them by role instead. Do not re-add a blanket display:none block
   here. See 20-Projects/电脑维护.md 2026-11-08. */
/* Sidebar foot: one round icon button for the host palette. The glyph is the
   affordance, not the state: a sun means "go light", a moon means "go dark", so the
   icon names what the click will do next. */
.minimalui-theme-toggle {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color .12s ease, color .12s ease;
}
/* The foot stacks the action row above the account row. Seated: this button leaves the
   flow, the action row collapses to zero height, and the icon rides the account row's
   right end, clear of the account label. The top offset is measured at runtime. */
.minimalui-theme-toggle-overlay {
  position: absolute;
  right: 8px;
  top: 11px;
  z-index: 2;
}
/* Fallback when the account row is not measurable (rail state, print, no layout):
   stay in the action row instead of floating over something else. */
.minimalui-theme-toggle-inline { margin-left: auto; }
.minimalui-theme-toggle:hover {
  background: var(--dsw-alias-interactive-bg-hover-solid);
  color: var(--dsw-alias-label-primary);
}
.minimalui-theme-toggle:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 1.5px var(--dsw-alias-brand-primary);
}
.minimalui-theme-toggle svg { width: 16px; height: 16px; display: block; }
@media (prefers-reduced-motion: reduce) {
  .GRgSLq_modes :is(._86kJGG_chevron, ._86kJGG_triggerLabel) { transition: none; }
  [data-actions-reveal] ._1KfHza_actions,
  [data-composer-stat] { transition: none; }
  .minimalui-changes-toggle svg { transition: none; }
  .SNx2jG_frame { transition: none; }
}
/* Settings dialog drag: the shipped panel is a fixed, flex-centred box with no move
   handler, so the plugin adds a window-style move. The top strip (title + header row)
   is the grab handle; position lives in custom properties so React never owns the
   value and a re-render cannot reset it. Narrow full-screen mode has nowhere to drag
   to, so the listener skips it. */
[data-shortcut-modal="settings"] {
  transform: translate3d(var(--minimalui-settings-x, 0px), var(--minimalui-settings-y, 0px), 0);
}
[data-shortcut-modal="settings"].minimalui-settings-dragging {
  transition: none !important;
  will-change: transform;
}
[data-shortcut-modal="settings"] > [class*="_navTitle"],
[data-shortcut-modal="settings"] > [class*="_header"] {
  cursor: grab;
}
[data-shortcut-modal="settings"].minimalui-settings-dragging > [class*="_navTitle"],
[data-shortcut-modal="settings"].minimalui-settings-dragging > [class*="_header"] {
  cursor: grabbing;
}
[data-shortcut-modal="settings"] > [class*="_header"] button { cursor: pointer; }
/* Motion and surfaces. Match the Session panel's short horizontal entrance. */
:root {
  --mui-card-ease: cubic-bezier(.4, 0, .2, 1);
  --mui-ease-out: cubic-bezier(.16, 1, .3, 1);
  --mui-ease-in: cubic-bezier(.4, 0, 1, 1);
  --mui-dur-pop: 150ms;
  --mui-dur-panel: 220ms;
  --mui-dur-collapse: 200ms;
}
:root :is(._1KfHza_actions,.BfLV8a_actions) { gap:4px; }
:root :is(._1KfHza_actions,.BfLV8a_actions) button { border-radius:8px; }
:root :is(._1KfHza_actions,.BfLV8a_actions) button:is(:enabled:hover,:focus-visible,[aria-expanded=true]) {
  color:var(--dsw-alias-label-primary); background:var(--dsw-alias-interactive-bg-hover);
}
@media (prefers-reduced-motion:no-preference) {
  :root :is(._1KfHza_actions,.BfLV8a_actions) button { transition:color 120ms ease, background-color 120ms ease; }
}
@media (prefers-reduced-motion: reduce) {
  :root { --mui-dur-panel: 0ms; }
  ${wideNav} .GAkraW_root:not(.GAkraW_rail) :is(.GAkraW_headerActions, .GAkraW_search, .wnFoaW_arrow) { transition: none; }
}
/* Sidebars: the host animates the left frame's grid columns and the right
   (dsh-better-sidebar) panels through these shared duration/ease variables. Rescoping
   them keeps both sidebars on one 220ms curve; the drag path still forces
   transition:none upstream, so resizing stays instant. */
[data-animating] {
  --ds-transition-duration-slow: var(--mui-dur-panel);
  --ds-ease-in-out: var(--mui-ease-out);
}
[data-dsh-better-sidebar], .acoR2W_panel[data-sidebar-right-session] {
  --ds-transition-duration-slow: var(--mui-dur-panel);
  --ds-transition-duration: 180ms;
  --ds-ease-in-out: var(--mui-ease-out);
}
/* The fold is a CSS grid accordion on the scroll port: grid-template-rows
   1fr <-> 0fr interpolates in both directions (unlike auto <-> 0 keyword sizes),
   so closing is as smooth as opening. The accordion layout is only used while
   the draft is empty; once the user types, the port returns to its native block
   layout so a multiline draft keeps its own scrollbar. The composer seat also
   keeps a frozen outer height (set from JS) so the transcript above never moves. */
[data-composer-card].GRgSLq_card:not(:has(.GRgSLq_input[data-minimalui-typed])) .GRgSLq_scroll {
  display: grid;
  grid-template-rows: 1fr;
}
[data-composer-card].GRgSLq_card:not(:has(.GRgSLq_input[data-minimalui-typed])) .GRgSLq_scroll > * {
  min-height: 0;
  overflow: hidden;
}
[data-composer-card].GRgSLq_card[data-minimalui-collapsed]:not(:has(.GRgSLq_input[data-minimalui-typed])) .GRgSLq_scroll {
  grid-template-rows: 0fr;
}
@media (prefers-reduced-motion: no-preference) {
  [data-composer-card].GRgSLq_card {
    transition:
      padding-top 190ms cubic-bezier(.25,.7,.3,1),
      gap 190ms cubic-bezier(.25,.7,.3,1);
  }
  [data-composer-card].GRgSLq_card:not(:has(.GRgSLq_input[data-minimalui-typed])) .GRgSLq_scroll {
    transition:
      grid-template-rows 190ms cubic-bezier(.25,.7,.3,1),
      opacity 140ms ease;
  }
  .GRgSLq_card ${foldableTools} {
    transition: opacity 120ms ease-out, display 120ms allow-discrete;
  }
  @starting-style {
    .GRgSLq_card:not([data-minimalui-collapsed]) ${foldableTools} { opacity: 0; }
  }
  [data-composer-card][data-minimalui-measuring],
  [data-composer-card][data-minimalui-measuring] .GRgSLq_scroll,
  [data-composer-card][data-minimalui-measuring] ${foldableTools} {
    transition: none;
  }
}
`;
    // Question answers are user-style bubbles too, but use QuestionReply's own row/actions
    // (BfLV8a_*) under question-reply, not MessageIconActions under user/steering.
    // Keep these selectors explicitly user-scoped: assistant turn-tail behaviour is untouched.
    const USER_META_CSS = `
@media (hover: hover) {
  :root :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="question-reply"])
    :is(.LOmM4q_userRow, .BfLV8a_row) > :is(._1KfHza_actions, .BfLV8a_actions) {
    opacity: 0 !important;
    pointer-events: none !important;
    transition: opacity 120ms ease;
  }
  :root :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="question-reply"])
    :is(.LOmM4q_userRow, .BfLV8a_row):is(:hover, :focus-within, :has(> :is(._1KfHza_actions,.BfLV8a_actions) [aria-expanded=true])) > :is(._1KfHza_actions, .BfLV8a_actions) {
    opacity: 1 !important;
    pointer-events: auto !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  :root :is([data-chat-flow-kind="user"], [data-chat-flow-kind="steering"], [data-chat-flow-kind="question-reply"])
    :is(.LOmM4q_userRow, .BfLV8a_row) > :is(._1KfHza_actions, .BfLV8a_actions) {
    transition: none !important;
  }
}
`;
    function installUserMetaReveal() {
      // Migrate the previous inline implementation, including markers left by hot reload.
      // CSS now handles new/virtualized rows and focus state without observers or timers.
      for (const action of document.querySelectorAll('[data-mui-meta="1"]')) {
        for (const property of ['opacity', 'pointer-events', 'transition']) action.style.removeProperty(property);
        action.removeAttribute('data-mui-meta');
      }
      const style = document.createElement('style');
      style.dataset.minimaluiUserMeta = '';
      style.textContent = USER_META_CSS;
      document.head.appendChild(style);
      return () => style.remove();
    }
    const statsNamespace = 'local-minimal-ui-stats';
    const dictionaries = {
      // Host locale ids are exactly "zh" and "en"; a "zh-CN" key would fall back to English.
      zh: {
        guideWorkspace: '工作区', guideDevelopment: '开发工具', guideOther: '扩展工具',
        speed: '生成速度', cache: '缓存命中', context: '上下文', noData: '暂无数据',
        group: '会话状态', rate: 'Token/秒', decode: '生成 Token',
        // The footer of the context card is set in English on purpose: two short Latin
        // labels keep the 264px card calm next to the Chinese legend above them. TPS is
        // tokens per second, so the figure needs no unit of its own.
        speedShort: 'TPS', cacheShort: 'KVCache', rateShort: 'tok/s',
        decodeTime: '生成耗时', llmTime: '模型耗时', toolTime: '工具耗时',
        ttft: '平均首 Token 等待', turns: '对话轮数', steps: '模型调用次数',
        input: '输入 Token', output: '输出 Token', read: '缓存读取', write: '缓存写入',
        uncached: '未缓存输入', used: '已用 / 窗口', system: '系统提示', tools: '工具定义',
        messages: '消息', estimated: '上下文用量为估算值。',
        cacheNote: '命中率 = 缓存读取 ÷ 输入总量。', seconds: '秒',
        todoTitle: '任务', todoDone: '已完成', todoActive: '进行中', todoPending: '待处理',
        todoStatusCompleted: '已完成',
        todoStatusInProgress: '进行中', todoStatusPending: '待处理',
        editLabel: '编辑这条输入',
        foldOpen: '展开文件列表', foldClose: '收起文件列表',
        themeToLight: '切换到亮色', themeToDark: '切换到暗色',
        notifyTitle: '任务与交互通知',
        notifyDescription: '窗口在后台时，任务结束、Agent 提问或请求权限时发送系统通知。',
        notifyDoneTitle: '任务已完成',
        notifyDoneBody: 'DeepSeek Harness 的任务已结束，点击返回查看。',
        notifyQuestionTitle: 'Agent 有问题要问你',
        notifyQuestionBody: '点击返回查看并回答。',
        notifyPlanTitle: 'Agent 等你确认计划',
        notifyPlanBody: '点击返回查看并确认。',
        notifyApprovalTitle: 'Agent 需要你的授权',
        notifyApprovalBody: '点击返回查看并处理。',
        notifyDenied: '系统未允许通知，请在系统设置中允许 DeepSeek Harness 发送通知。',
        notifyUnsupported: '当前环境不支持系统通知。',
      },
      en: {
        guideWorkspace: 'Workspace', guideDevelopment: 'Development', guideOther: 'Extensions',
        speed: 'Generation speed', cache: 'Cache hit rate', context: 'Context', noData: 'No data yet',
        group: 'Session status', rate: 'tokens/s', decode: 'Generated tokens',
        speedShort: 'TPS', cacheShort: 'KVCache', rateShort: 'tok/s',
        decodeTime: 'Generation time', llmTime: 'Model time', toolTime: 'Tool time',
        ttft: 'Average time to first token', turns: 'Turns', steps: 'Model calls',
        input: 'Input tokens', output: 'Output tokens', read: 'Cache read', write: 'Cache write',
        uncached: 'Uncached input', used: 'Used / window', system: 'System prompt', tools: 'Tool definitions',
        messages: 'Messages', estimated: 'Context usage is estimated.',
        cacheNote: 'Hit rate = cache reads / total input.', seconds: 's',
        todoTitle: 'Tasks', todoDone: 'done', todoActive: 'active', todoPending: 'pending',
        todoStatusCompleted: 'Completed',
        todoStatusInProgress: 'In progress', todoStatusPending: 'Pending',
        editLabel: 'Edit this message',
        foldOpen: 'Show changed files', foldClose: 'Hide changed files',
        themeToLight: 'Switch to light', themeToDark: 'Switch to dark',
        notifyTitle: 'Task and prompt notifications',
        notifyDescription: 'Send a system notification when a task finishes or the agent asks a question or requests permission while the window is in the background.',
        notifyDoneTitle: 'Task complete',
        notifyDoneBody: 'The DeepSeek Harness task has finished. Click to return.',
        notifyQuestionTitle: 'The agent has a question',
        notifyQuestionBody: 'Click to return and answer.',
        notifyPlanTitle: 'The agent is waiting for your plan review',
        notifyPlanBody: 'Click to return and review.',
        notifyApprovalTitle: 'The agent needs your approval',
        notifyApprovalBody: 'Click to return and review.',
        notifyDenied: 'Notifications are blocked. Allow DeepSeek Harness notifications in your system settings.',
        notifyUnsupported: 'System notifications are not supported in this environment.',
      },
    };
    // Same disjoint billing buckets and projected context estimate as the native pills.
    function metricReadings(stats, usage, pressure) {
      const valid = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
      const speed = valid(stats?.decodeTokens) && valid(stats?.decodeMs) && stats.decodeMs > 0
        ? stats.decodeTokens * 1000 / stats.decodeMs : null;
      const buckets = usage && [usage.uncachedInputTokens, usage.cacheReadTokens, usage.cacheWriteTokens];
      const input = buckets && buckets.every(valid) ? buckets.reduce((a, b) => a + b, 0) : null;
      let cache = null;
      if (input > 0) {
        const ratio = Math.min(1, usage.cacheReadTokens / input);
        cache = '100%';
        if (ratio < 1) {
          cache = '<100%';
          for (let digits = 0; digits <= 6; digits++) {
            const text = (ratio * 100).toFixed(digits);
            if (Number(text) < 100) { cache = text + '%'; break; }
          }
        }
      }
      const used = pressure?.projectedTokens ?? pressure?.pressureTokens;
      const windowSize = pressure?.contextWindow;
      const context = valid(used) && valid(windowSize) && windowSize > 0
        ? Math.min(100, used / windowSize * 100) : null;
      return { speed, cache, input, used, windowSize, context };
    }
    function StatIcon({ percent }) {
      const h = React.createElement;
      const ring = { cx: 9, cy: 9, r: 6.75 };
      // At high usage two round caps would close the last 6% of the track early.
      const arc = Math.min(percent ?? 0, 100);
      return h('svg', { viewBox: '0 0 18 18', fill: 'none', stroke: 'currentColor', 'aria-hidden': true },
        h('circle', { ...ring, strokeWidth: 1.7, opacity: .46 }),
        h('circle', { ...ring, pathLength: 100, strokeWidth: 2.5, strokeLinecap: percent >= 85 ? 'butt' : 'round',
          opacity: percent > 0 ? 1 : 0, strokeDasharray: `${arc} 100`, transform: 'rotate(-90 9 9)' }));
    }
    function StatsToolbar({ useProjection, t, sessionId }) {
      const h = React.createElement;
      const stats = useProjection('sessionStats');
      const usage = useProjection('tokenUsage');
      const pressure = useProjection('contextPressure');
      const breakdown = useProjection('contextBreakdown');
      const values = metricReadings(stats, usage, pressure);
      // One button carries all three readings: the ring is the only glyph, and speed and
      // cache live in its card. The card opens on click only — a hover preview carrying all
      // three readings was one long line nobody read.
      const [open, setOpen] = React.useState(false);
      const [position, setPosition] = React.useState({ visibility: 'hidden' });
      const root = React.useRef(null);
      const panel = React.useRef(null);
      const button = React.useRef(null);
      const popupId = React.useId();
      const active = open;
      const pinned = open;
      const number = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0
        ? new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(v) : null;
      const kinds = ['speed', 'cache', 'context'];
      const readings = {
        speed: values.speed === null ? t('noData') : `${values.speed.toFixed(1)} ${t('rateShort')}`,
        cache: values.cache ?? t('noData'),
        context: values.context === null ? t('noData') : `${Math.round(values.context)}%`,
      };
      // Nothing is shown on hover, so this string only feeds the accessible name.
      const summary = kinds.map((kind) => `${t(kind)} ${readings[kind]}`).join(' · ');
      const figures = values.context === null
        ? null : `~${number(values.used)} / ${number(values.windowSize)}`;
      // Shares drive both the stacked bar and the legend, so a missing breakdown leaves one
      // neutral segment at the used share instead of an empty track.
      const shares = breakdown ? [
        ['system', breakdown.systemTokens, t('system')],
        ['tools', breakdown.toolsTokens, t('tools')],
        ['messages', breakdown.messageTokens, t('messages')],
      ] : [];
      const total = shares.reduce((sum, [, value]) => sum + (typeof value === 'number' ? value : 0), 0);
      const segments = values.context === null ? []
        : total > 0 ? shares.map(([tint, value]) => ({ tint, width: values.context * value / total }))
          : [{ tint: null, width: values.context }];
      const dismiss = React.useCallback((restore = false) => {
        if (restore && open) button.current?.focus({ preventScroll: true });
        setOpen(false);
      }, [open]);
      React.useEffect(() => {
        setOpen(false);
      }, [sessionId]);
      React.useEffect(() => {
        if (!active) return;
        const outside = (event) => { if (!root.current?.contains(event.target)) dismiss(); };
        const escape = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            // Consume it like every other Escape handler in this file: a document-level
            // shortcut must not also fire when the stats popover closes.
            event.stopPropagation();
            dismiss(pinned);
          }
        };
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('keydown', escape);
        return () => {
          document.removeEventListener('pointerdown', outside, true);
          document.removeEventListener('keydown', escape);
        };
      }, [active, pinned, dismiss]);
      React.useLayoutEffect(() => {
        if (!active || !panel.current) return;
        const node = panel.current;
        // An owned HTML popover escapes composer overflow without reparenting any DOM.
        if (typeof node.showPopover === 'function') node.showPopover();
        else node.style.display = 'block';
        const place = () => {
          const anchor = button.current?.getBoundingClientRect();
          if (!anchor) return;
          const box = node.getBoundingClientRect();
          const left = Math.max(12, Math.min(anchor.right - box.width, window.innerWidth - box.width - 12));
          const top = Math.max(12, anchor.top - box.height - 8);
          setPosition((previous) => previous.left === left && previous.top === top
            ? previous : { left, top, visibility: 'visible' });
        };
        place();
        const observer = new ResizeObserver(place);
        observer.observe(node);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        if (pinned) node.focus({ preventScroll: true });
        return () => {
          observer.disconnect();
          window.removeEventListener('resize', place);
          window.removeEventListener('scroll', place, true);
          if (typeof node.hidePopover === 'function' && node.matches(':popover-open')) node.hidePopover();
        };
      }, [active, pinned]);
      // The pinned dialog is the native context card: figures, stacked bar, three legend rows,
      // and one footer line for the two readings that have no share of the window.
      const card = h('div', null,
        figures ? h('div', { className: 'minimalui-meter-head' },
          h('span', { className: 'minimalui-meter-headline' }, t('context')),
          h('span', { className: 'minimalui-meter-percent' }, readings.context),
          h('span', { className: 'minimalui-meter-figures' }, figures)) : null,
        segments.length ? h('div', { className: 'minimalui-meter-bar', 'aria-hidden': true },
          segments.filter((segment) => segment.width > 0).map((segment) => h('span', {
            key: segment.tint ?? 'total', className: 'minimalui-meter-seg',
            'data-tint': segment.tint ?? undefined, style: { width: `${segment.width}%` },
          }))) : null,
        shares.length ? h('dl', { className: 'minimalui-meter-rows' }, shares.map(([tint, value, label]) =>
          h('div', { key: tint, className: 'minimalui-meter-row' },
            h('dt', null,
              h('span', { className: 'minimalui-meter-swatch', 'data-tint': tint, 'aria-hidden': true }),
              label),
            h('dd', null, typeof value === 'number' ? `~${number(value)}` : t('noData'))))) : null,
        h('div', { className: 'minimalui-meter-foot' },
          h('span', null, `${t('speedShort')} `,
            h('b', null, values.speed === null ? t('noData') : values.speed.toFixed(1))),
          h('span', null, `${t('cacheShort')} `, h('b', null, readings.cache))));
      return h('span', { ref: root, className: 'minimalui-stats', role: 'group', 'aria-label': t('group') },
        h('button', {
          ref: button, type: 'button', className: 'minimalui-stat',
          'data-warning': values.context >= 85 ? '' : undefined,
          'aria-label': summary, 'aria-haspopup': 'dialog', 'aria-expanded': open,
          'aria-controls': open ? popupId : undefined,
          onClick: () => setOpen((previous) => !previous),
        }, h(StatIcon, { percent: values.context })),
        open ? h('div', {
          ref: panel, id: popupId, className: 'minimalui-popup',
          popover: 'manual', style: position, role: 'dialog',
          tabIndex: -1, 'aria-label': t('group'),
        }, card) : null);
    }
    function TodoPanel({ useProjection, t }) {
      const h = React.createElement;
      const todos = useProjection('todos') ?? [];
      const anchor = React.useRef(null);
      const [target, setTarget] = React.useState(undefined);
      const hasTasks = todos.length > 0;
      React.useLayoutEffect(() => {
        const scope = anchor.current?.closest('[data-conversation-session]');
        if (!scope) { setTarget(undefined); return; }
        const locate = () => {
          const line = Array.from(scope.querySelectorAll('[data-chat-running]:not([data-holding],[aria-hidden=true])'))
            .find(node => node.closest('[data-conversation-session]') === scope);
          setTarget(line ?? null);
        };
        locate();
        const observer = new MutationObserver(changes => {
          if (changes.some(change => change.type === 'attributes' || [...change.addedNodes, ...change.removedNodes].some(node =>
            node.nodeType === 1 && (node.matches('[data-chat-running]') || node.querySelector('[data-chat-running]'))))) locate();
        });
        observer.observe(scope, { subtree:true, childList:true, attributeFilter:['data-holding'] });
        return () => observer.disconnect();
      }, [hasTasks]);
      if (todos.length === 0) return null;
      const panel = h(TodoProgress, { key: JSON.stringify(todos.map(item => item.content)), todos, t, target });
      return h(React.Fragment, null, h('span', { ref:anchor, hidden:true, 'data-minimalui-todo-owner':'' }),
        target ? require('react-dom').createPortal(panel, target) : target === null ? null : panel);
    }
    function TodoElapsed({ target }) {
      const [elapsed, setElapsed] = React.useState('');
      React.useLayoutEffect(() => {
        const content = target.querySelector(':scope > [class*="_runningContent"]');
        if (!content) return;
        const update = () => {
          const text = content.querySelector('[class*="_runningText"]')?.textContent ?? '';
          setElapsed(text.match(/\d[^·…]*?(?=\s*(?:[·….]+\s*)?$)/u)?.[0].trim() ?? '');
        };
        update();
        const observer = new MutationObserver(update);
        observer.observe(content, {childList:true, characterData:true, subtree:true});
        return () => observer.disconnect();
      }, [target]);
      return elapsed ? React.createElement('span', {className:'minimalui-todo-time'}, elapsed) : null;
    }
    function TodoProgress({ todos, t, target }) {
      const h = React.createElement;
      const inline = !!target;
      const [expanded, setExpanded] = React.useState(false);
      const collapsed = !expanded;
      const done = todos.filter(item => item.status === 'completed').length;
      const finished = done === todos.length;
      const [expired, setExpired] = React.useState(finished);
      React.useEffect(() => {
        if (!finished) { setExpired(false); return; }
        if (inline || expired || !collapsed) return;
        const timer = setTimeout(() => setExpired(true), 1850);
        return () => clearTimeout(timer);
      }, [finished, expired, collapsed, inline]);
      if (!inline && finished && expired) return null;
      const current = todos.find(item => item.status === 'in_progress') ?? todos.find(item => item.status !== 'completed');
      const name = finished ? t('todoStatusCompleted') : !inline && !collapsed ? t('todoTitle') : current.content;
      const count = `${done}/${todos.length}`;
      const statusLabel = (status) => status === 'completed' ? t('todoStatusCompleted')
        : status === 'in_progress' ? t('todoStatusInProgress') : t('todoStatusPending');
      const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6,
        strokeLinecap: 'round', strokeLinejoin: 'round' };
      return h('section', {
        className: inline ? 'minimalui-todo-root minimalui-todo-inline' : 'DXuOLW_root minimalui-todo-root', 'data-testid': 'todo-panel',
        'data-minimalui-todo-owner': '', 'aria-label': t('todoTitle'), 'data-finished': !inline && finished && collapsed || undefined,
      },
        h('div', { className: 'minimalui-todo-row' },
          h('button', {
            type: 'button', className: 'minimalui-todo-toggle', 'aria-expanded': !collapsed,
            'aria-label': `${t('todoTitle')} ${count} ${t('todoStatusCompleted')}${current ? ' · ' + current.content : ''}`,
            onClick: () => setExpanded(value => !value),
          },
            !inline && h('svg', { viewBox:'0 0 16 16', width:16, height:16, 'aria-hidden':true, ...stroke },
              h('circle', { cx:8, cy:8, r:6, opacity:.28 }),
              done > 0 && h('circle', { className:'minimalui-todo-ring', cx:8, cy:8, r:6, pathLength:100,
                strokeDasharray:`${100 * done / todos.length} 100`, transform:'rotate(-90 8 8)' })),
            h('span', { className:'minimalui-todo-name', 'data-active':current?.status === 'in_progress' || undefined }, h('span', null, name)),
            !inline && h('span', { 'aria-hidden':true }, '·'),
            h('span', { className:'minimalui-todo-count' }, count),
            inline && h(TodoElapsed, { target }))),
        !collapsed && h('ul', { className: 'minimalui-todo-list' }, todos.map((item, index) => h('li', {
          key: index, 'data-status': item.status,
        },
          h('svg', { viewBox:'0 0 16 16', width:16, height:16, role:'img', 'aria-label':statusLabel(item.status), ...stroke },
            item.status === 'completed' ? h('path', { d:'M3 8l3.2 3.2L13 4.8' })
              : h('circle', { cx:8, cy:8, r:4, fill:item.status === 'in_progress' ? 'currentColor' : 'none' })),
          h('span', null, item.content)))));
    }
    // The host has no slot inside a user message's action row, so the affordance is
    // injected beside the copy button of the last message, and only when that turn
    // ended without a reply or stopped early. The shipped class supplies the styling.
    function EditAffordance({ useChat, inputActions, t }) {
      const h = React.createElement;
      const chat = useChat((state) => state);
      const turns = chat?.timeline?.turns;
      const list = turns && typeof turns.values === 'function' ? [...turns.values()] : [];
      const seq = (turn) => turn?.end?.seq ?? turn?.start?.seq ?? -1;
      const last = list.length === 0 ? null : list.reduce((a, b) => (seq(b) >= seq(a) ? b : a));
      const reason = last?.end?.data?.reason?.kind;
      // A Turn without an end and still open is generating; a stopped or failed Turn keeps its end.
      const live = list.some((turn) => turn && turn.status === 'open' && !turn.end);
      const offer = !live && (reason === 'aborted' || reason === 'interrupted'
        || reason === 'error');
      const latest = React.useRef({ offer, inputActions, t });
      latest.current = { offer, inputActions, t };
      const anchor = React.useRef(null);
      const resync = React.useRef(null);
      // Read the current session's native results without putting command lines in markup.
      React.useLayoutEffect(() => {
        const scope = anchor.current?.closest('[data-conversation-session]');
        if (!scope || !chat?.nodes?.get) return;
        const snapshots = installReadProcess.snapshots ??= new WeakMap();
        snapshots.set(scope, chat.nodes);
        installReadProcess.refresh?.(scope);
        return () => { if (snapshots.get(scope) === chat.nodes) snapshots.delete(scope); };
      }, [chat?.nodes]);
      React.useEffect(() => {
        let pending = 0;
        let mounted = null;
        // Scope every DOM query to this instance's own conversation so a second
        // mounted session cannot supply the row, the draft target, or the focus.
        const scope = () => anchor.current?.closest('[data-conversation-session]') ?? null;
        const text = (row) => [...row.children]
          .filter((node) => !node.classList.contains('_1KfHza_actions'))
          .map((node) => node.innerText).join('').trim();
        function remove() {
          if (!mounted) return;
          mounted.button.remove();
          mounted = null;
        }
        function build(row) {
          const label = latest.current.t('editLabel');
          const button = document.createElement('button');
          button.type = 'button';
          button.className = '_1KfHza_action minimalui-edit';
          button.dataset.minimalUiEdit = '';
          button.title = label;
          button.setAttribute('aria-label', label);
          button.innerHTML = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none"'
            + ' stroke="currentColor" stroke-width="1.6" stroke-linecap="round"'
            + ' stroke-linejoin="round" aria-hidden="true">'
            + '<path d="M11.1 2.9l2 2-7.3 7.3-2.7.7.7-2.7 7.3-7.3z"/></svg>';
          button.addEventListener('click', () => {
            const value = text(row);
            if (!value) return;
            latest.current.inputActions?.setDraft?.(value);
            requestAnimationFrame(() => scope()?.querySelector('.GRgSLq_input')?.focus());
          });
          return button;
        }
        // A prompt with nothing but later user/steering rows after it has no reply yet.
        function unreplied(row) {
          const item = row.closest('[data-chat-flow-kind]');
          if (!item?.parentElement) return false;
          for (let node = item.nextElementSibling; node; node = node.nextElementSibling) {
            const kind = node.getAttribute('data-chat-flow-kind');
            if (kind !== null && kind !== 'user' && kind !== 'steering') return false;
          }
          return true;
        }
        function sync() {
          pending = 0;
          const root = scope();
          if (!root) { remove(); return; }
          const rows = root.querySelectorAll('.LOmM4q_userRow');
          const row = rows.length === 0 ? null : rows[rows.length - 1];
          const actions = row?.querySelector(':scope > ._1KfHza_actions');
          if (!actions || !(latest.current.offer || unreplied(row))) { remove(); return; }
          if (mounted && mounted.row === row && mounted.button.isConnected) return;
          remove();
          const button = build(row);
          actions.append(button);
          mounted = { row, button };
        }
        function schedule() {
          if (!pending) pending = requestAnimationFrame(sync);
        }
        const observer = new MutationObserver((records) => {
          if (records.some((record) => [...record.addedNodes, ...record.removedNodes]
            .some((node) => node.nodeType === 1))) schedule();
        });
        observer.observe(document.body, { childList: true, subtree: true });
        resync.current = sync;
        sync();
        return () => {
          observer.disconnect();
          if (pending) cancelAnimationFrame(pending);
          resync.current = null;
          remove();
        };
      }, []);
      // The observer only watches markup; offer and language changes re-run it here.
      React.useEffect(() => { resync.current?.(); }, [offer, t]);
      // An invisible anchor places this instance inside its own conversation subtree
      // so DOM queries can be scoped without a session prop.
      return h('span', { ref: anchor, hidden: true, 'data-minimalui-edit-anchor': '' });
    }
    // The shipped edited-files card only folds beyond four rows. This starts as the
    // header alone and reuses the host's own expand state so every row can be reached.
    function ChangesFold({ t }) {
      const anchor = React.useRef(null);
      const latest = React.useRef({ t });
      latest.current = { t };
      const resync = React.useRef(null);
      React.useEffect(() => {
        const root = anchor.current?.closest('[data-conversation-session]');
        if (!root) return undefined;
        let pending = 0;
        function label(open) { return latest.current.t(open ? 'foldClose' : 'foldOpen'); }
        function build(card) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'minimalui-changes-toggle';
          button.dataset.minimalUiFold = '';
          button.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor"'
            + ' stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"'
            + ' aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';
          button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            apply(card, card.dataset.minimalUiFold !== 'open');
          });
          return button;
        }
        function apply(card, open) {
          card.dataset.minimalUiFold = open ? 'open' : 'closed';
          const button = card.querySelector(':scope > .minimalui-changes-toggle');
          if (button) {
            const text = label(open);
            button.setAttribute('aria-expanded', String(open));
            button.setAttribute('aria-label', text);
            button.title = text;
          }
          // Rows past the fold only exist after the host's own toggle opens.
          const toggle = card.querySelector(':scope > .HOHHba_toggle');
          if (toggle && (toggle.getAttribute('aria-expanded') === 'true') !== open) toggle.click();
        }
        function sync() {
          pending = 0;
          for (const card of root.querySelectorAll('[data-changed-files]')) {
            // A single-file card has no rows to fold.
            const list = card.querySelector(':scope > .HOHHba_list');
            const control = card.querySelector(':scope > .minimalui-changes-toggle');
            if (!list) {
              control?.remove();
              delete card.dataset.minimalUiFold;
              continue;
            }
            if (!control) list.before(build(card));
            apply(card, card.dataset.minimalUiFold === 'open');
          }
        }
        function schedule() {
          if (!pending) pending = requestAnimationFrame(sync);
        }
        const observer = new MutationObserver((records) => {
          if (records.some((record) => [...record.addedNodes, ...record.removedNodes]
            .some((node) => node.nodeType === 1))) schedule();
        });
        observer.observe(root, { childList: true, subtree: true });
        resync.current = sync;
        sync();
        return () => {
          observer.disconnect();
          if (pending) cancelAnimationFrame(pending);
          resync.current = null;
          for (const button of root.querySelectorAll('.minimalui-changes-toggle')) {
            button.parentElement?.removeAttribute('data-minimal-ui-fold');
            button.remove();
          }
        };
      }, []);
      React.useEffect(() => { resync.current?.(); }, [t]);
      return React.createElement('span', {
        ref: anchor,
        hidden: true,
        'data-minimal-ui-changes-anchor': '',
      });
    }
    // Preserve the host's localized text, accessible names, tooltips and menu triggers.
    // Measure neither words nor digits: a translated count can occur anywhere in the label.
    function installHeaderCounts(doc) {
      const preset = '.an3WzG_headerActions .dscfja_label';
      const selector = `${preset}, .an3WzG_headerActions button > :is([data-job-count], [data-subagent-count])`;
      const titles = new WeakMap();
      const attr = 'data-minimalui-count';
      const sync = (node) => {
        if (node.matches(preset)) {
          const previous = titles.get(node);
          const original = previous?.shown === node.title ? previous.original : node.getAttribute('title');
          const name = node.textContent.trim();
          const shown = name && original && !original.includes(name) ? `${name} · ${original}` : original || name;
          titles.set(node, { original, shown });
          if (node.title !== shown) node.title = shown;
          return;
        }
        const count = node.textContent.match(/\p{Nd}+/u)?.[0];
        if (count) node.setAttribute(attr, count);
        else node.removeAttribute(attr);
      };
      const scan = (root) => {
        if (root.matches?.(selector)) sync(root);
        root.querySelectorAll(selector).forEach(sync);
      };
      const observer = new MutationObserver((records) => {
        for (const record of records) {
          const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
          if (target?.matches(selector)) sync(target);
          for (const node of record.addedNodes) if (node.nodeType === 1) scan(node);
        }
      });
      scan(doc);
      observer.observe(doc.body, { subtree: true, childList: true, characterData: true, attributeFilter: ['title'] });
      return () => {
        observer.disconnect();
        doc.querySelectorAll(preset).forEach(node => {
          const saved = titles.get(node);
          if (!saved || node.title !== saved.shown) return;
          if (saved.original === null) node.removeAttribute('title');
          else node.title = saved.original;
        });
        doc.querySelectorAll(`[${attr}]`).forEach(node => node.removeAttribute(attr));
      };
    }
    // True once the dock cell installed the controller-backed listener; the shell-level
    // watchdog below only arms its Escape fallback while this is still false.
    let commandMenuToggleInstalled = false;
    // A controller-less instance is a legitimate fallback (the dock cell can mount without a
    // controller). Track it separately so the watchdog does not stack a second one.
    let commandMenuFallbackInstalled = false;
    // Capture on the document: the dock cell renders in the composer stack, a SIBLING
    // of .GRgSLq_root, so a root-scoped listener never installs. Capture runs before the
    // host's card mousedown focuses/retracks the editor, which is what reopens the menu.
    function installCommandMenuToggle(doc, controller, scope) {
      let closingButton = null;
      const findButton = (event) => {
        const button = event.target?.closest?.('.GRgSLq_add[aria-haspopup="listbox"]');
        if (!button || button.disabled) return null;
        // A document-level listener would otherwise let this session's open menu swallow a
        // click on another visible session's add button. Ignore buttons outside our subtree.
        const mine = scope?.() ?? null;
        if (mine && button.closest('[data-conversation-session]') !== mine) return null;
        return button;
      };
      const isOpen = () => Boolean(controller?.menu?.getSnapshot?.().open);
      const consume = (event) => {
        event.preventDefault();
        event.stopImmediatePropagation();
      };
      const onPointerDown = (event) => {
        if (!controller && commandMenuToggleInstalled) return;
        closingButton = null;
        if (event.button !== 0 || event.defaultPrevented) return;
        const button = findButton(event);
        if (!button) return;
        if (controller) {
          if (!isOpen()) return;
          closingButton = button;
          consume(event);
          controller.dismiss();
          return;
        }
        // Without the host controller, fall back to the editor's own Escape route.
        const editor = button.closest('[data-composer-card]')?.querySelector('[contenteditable="true"]');
        const menu = button.closest('[data-composer-card]')?.querySelector('[data-trigger-menu]');
        if (!editor || !menu) return;
        closingButton = button;
        consume(event);
        editor.dispatchEvent(new KeyboardEvent('keydown', {
          key: 'Escape', code: 'Escape', bubbles: true, cancelable: true,
        }));
      };
      const onMouseDown = (event) => {
        if (closingButton && findButton(event) === closingButton) consume(event);
      };
      const onClick = (event) => {
        if (event.button !== 0) return;
        const button = findButton(event);
        const closing = button && button === closingButton;
        closingButton = null;
        if (!button || event.defaultPrevented) return;
        if (closing) {
          consume(event);
        } else if (isOpen()) {
          // Keyboard activation has no preceding pointerdown.
          consume(event);
          controller.dismiss();
        }
      };
      const isFallback = controller === null || controller === undefined;
      if (isFallback) commandMenuFallbackInstalled = true;
      doc.addEventListener('pointerdown', onPointerDown, true);
      doc.addEventListener('mousedown', onMouseDown, true);
      doc.addEventListener('click', onClick, true);
      return () => {
        if (isFallback) commandMenuFallbackInstalled = false;
        doc.removeEventListener('pointerdown', onPointerDown, true);
        doc.removeEventListener('mousedown', onMouseDown, true);
        doc.removeEventListener('click', onClick, true);
      };
    }
    // Renders nothing: it only owns the document listener for the open menu's button.
    function CommandMenuToggle({ controller }) {
      const h = React.createElement;
      const anchor = React.useRef(null);
      React.useEffect(() => {
        const scope = () => anchor.current?.closest('[data-conversation-session]') ?? null;
        const dispose = installCommandMenuToggle(document, controller ?? null, scope);
        commandMenuToggleInstalled = controller !== null && controller !== undefined;
        return () => {
          commandMenuToggleInstalled = false;
          dispose();
        };
      }, [controller]);
      return h('span', { ref: anchor, hidden: true, 'data-minimalui-menu-anchor': '' });
    }
    // The host owns the theme: ctx.theme holds the preference and every change emits
    // theme/change. Mirror the RESOLVED scheme (so "system" follows the OS and the icon
    // still matches what the user sees) and write back an explicit preference.
    let resolvedScheme = 'light';
    const schemeWatchers = new Set();
    function useResolvedScheme() {
      const [scheme, setScheme] = React.useState(resolvedScheme);
      React.useEffect(() => {
        const watcher = (next) => setScheme(next);
        schemeWatchers.add(watcher);
        watcher(resolvedScheme);
        return () => { schemeWatchers.delete(watcher); };
      }, []);
      return scheme;
    }
    // The host ships the exact light/dark glyphs the Appearance row uses in its
    // primitives bundle. Borrow them so the sidebar button is pixel-identical to the
    // settings surface instead of a lookalike; the hand-drawn pair stays as fallback
    // for a host that stops exporting that module.
    // Resolved lazily: a require or element build at module scope runs while the client
    // boot is still wiring the module table, and anything slow there keeps this entry in
    // 'loading', which the boot supervisor treats as a failed start.
    let hostIcons = false;
    let hostIconAttempts = 0;
    function ensureHostIcons() {
      if (hostIcons !== false) return hostIcons;
      // Module resolution depends on boot order, so a throw means "not ready yet" rather
      // than "absent": retry a few times instead of pinning the fallback for the session.
      if (hostIconAttempts >= 3) return null;
      hostIconAttempts += 1;
      try {
        let mod;
        try { mod = require('@deepseek-ai/dsh-client-ui-primitives/client'); } catch { /* pre-0.3 */ }
        mod ??= require('@deepseek-ai/dsh-client-ui-primitives');
        if (mod) hostIcons = mod;
      } catch (error) {
        // keep false so the next call tries again
      }
      return hostIcons === false ? null : hostIcons;
    }
    const themeIconProps = {
      viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
    };
    let drawnGlyphsCache = null;
    function drawnGlyphs() {
      if (drawnGlyphsCache !== null) return drawnGlyphsCache;
      drawnGlyphsCache = {
        sun: React.createElement('svg', themeIconProps, [
          React.createElement('circle', { key: 'disc', cx: 12, cy: 12, r: 4 }),
          React.createElement('path', {
            key: 'rays',
            d: 'M12 2.4v2.2M12 19.4v2.2M4.5 4.5 6 6M18 18l1.5 1.5M2.4 12h2.2M19.4 12h2.2M4.5 19.5 6 18M18 6l1.5-1.5',
          }),
        ]),
        moon: React.createElement('svg', themeIconProps, [
          React.createElement('path', { key: 'crescent', d: 'M20.4 14.3A8.6 8.6 0 1 1 9.7 3.6a6.9 6.9 0 0 0 10.7 10.7Z' }),
        ]),
      };
      return drawnGlyphsCache;
    }
    let cachedSun = null;
    let cachedMoon = null;
    function themeGlyphs() {
      if (cachedSun !== null && cachedMoon !== null) return { sun: cachedSun, moon: cachedMoon };
      const icons = ensureHostIcons();
      const pick = (name, fallback) => {
        const Icon = icons ? icons[name] : null;
        return typeof Icon === 'function' ? React.createElement(Icon, { size: 16 }) : fallback;
      };
      const drawn = drawnGlyphs();
      const sun = pick('IconLightOutlineMedium', drawn.sun);
      const moon = pick('IconDarkOutlineMedium', drawn.moon);
      // Only a real host-icon result is worth freezing: a boot-time miss must not pin the
      // drawn fallback for the rest of the session.
      if (icons) {
        cachedSun = sun;
        cachedMoon = moon;
      }
      return { sun, moon };
    }
    // The sidebar foot stacks the action row (this cell) above the account row, and the
    // slot renderer may wrap the cell, so the seat walks up to the first ancestor whose
    // next sibling actually holds the account trigger. The offset is then measured
    // against the button's own offset parent, which is the box `top` resolves in.
    const boxOf = (element) => {
      if (!element || typeof element.getBoundingClientRect !== 'function') return null;
      const rect = element.getBoundingClientRect();
      return rect && rect.width > 0 ? rect : null;
    };
    function findAccountRow(button) {
      let node = button;
      for (let depth = 0; node && depth < 8; depth += 1) {
        const row = node.parentElement;
        if (!row) return null;
        const sibling = row.nextElementSibling;
        if (sibling && typeof sibling.querySelectorAll === 'function') {
          const candidates = sibling.querySelectorAll('button, [role="button"]');
          for (let index = 0; index < candidates.length; index += 1) {
            const rect = boxOf(candidates[index]);
            if (rect && rect.height > 30 && rect.width > 60) {
              return { row, trigger: rect, triggerEl: candidates[index] };
            }
          }
        }
        const firstEl = sibling ? sibling.firstElementChild : null;
        const first = boxOf(firstEl);
        // The rail state renders a 36px account glyph, not a labelled row: keep the
        // inline fallback rather than parking the button over a collapsed row.
        if (first && first.height > 30 && first.width > 60) {
          return { row, trigger: first, triggerEl: firstEl };
        }
        node = row;
      }
      return null;
    }
    function seatOffset(trigger, baseTop, height) {
      const buttonHeight = height || 28;
      return Math.round(trigger.top + trigger.height / 2 - baseTop - buttonHeight / 2);
    }
    function useAccountRowSeat(buttonRef) {
      const [seated, setSeated] = React.useState(false);
      // A boot-time miss is recoverable: the rail can start collapsed (36px icons), where the
      // account row has no measurable box yet, so retry when the sidebar next changes size
      // instead of leaving the icon in its degraded inline position for the whole session.
      const [attempt, setAttempt] = React.useState(0);
      React.useEffect(() => {
        const button = buttonRef.current;
        if (!button || typeof window === 'undefined') return;
        const initial = findAccountRow(button);
        if (!initial) {
          if (attempt >= 4 || typeof ResizeObserver !== 'function') return;
          const target = button.closest('aside, [data-sidebar]') ?? document.body;
          const observer = new ResizeObserver(() => {
            if (!findAccountRow(button)) return;
            observer.disconnect();
            setAttempt((value) => value + 1);
          });
          observer.observe(target);
          return () => observer.disconnect();
        }
        const row = initial.row;
        const previousPosition = row.style.position;
        const frames = [];
        let triggerEl = null;
        const unseat = () => {
          row.style.position = previousPosition;
          button.style.position = '';
          button.style.top = '';
          button.style.right = '';
          setSeated(false);
        };
        const place = () => {
          // Take the button out of flow first: the action row only collapses to 0 high
          // once the icon is absolute, and the account row moves up by that amount, so
          // measuring before this step is always one button-height off.
          row.style.position = 'relative';
          button.style.position = 'absolute';
          const match = findAccountRow(button);
          const parent = button.offsetParent;
          const base = parent ? boxOf(parent) : null;
          if (!match || !base) {
            unseat();
            return;
          }
          button.style.top = `${seatOffset(match.trigger, base.top, button.offsetHeight)}px`;
          // The trigger fills the row until the connection/update indicators appear at
          // its right end; keep the icon just inside the trigger while it is alone and
          // shift it left of those indicators when they are mounted.
          const trailing = Math.round(base.right - match.trigger.right);
          button.style.right = `${trailing > 4 ? trailing + 6 : 8}px`;
          triggerEl = match.triggerEl || null;
          setSeated(true);
        };
        place();
        // The collapse itself changes the account row position, so settle over a couple
        // of frames before trusting the measurement.
        if (typeof requestAnimationFrame === 'function') {
          frames.push(requestAnimationFrame(() => {
            place();
            if (typeof requestAnimationFrame === 'function') frames.push(requestAnimationFrame(place));
          }));
        }
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null;
        if (observer) {
          observer.observe(row);
          if (row.nextElementSibling) observer.observe(row.nextElementSibling);
          if (row.parentElement) observer.observe(row.parentElement);
          if (triggerEl) observer.observe(triggerEl);
        }
        // The connection / "new version" indicators mount inside the settings row after
        // the first measurement, and mounting them shrinks the flex trigger without
        // changing any observed box, so a pure resize watch never re-seats the icon and
        // it stays at its stale right edge, under the freshly appeared chip. Watch the
        // foot subtree so appearances / removals re-run place(), and re-read the trigger
        // element for the width watch each time.
        const mutation = typeof MutationObserver === 'function' && row.parentElement
          ? new MutationObserver(() => {
            if (triggerEl && observer) observer.observe(triggerEl);
            place();
          })
          : null;
        if (mutation) mutation.observe(row.parentElement, { childList: true, subtree: true });
        window.addEventListener('resize', place);
        return () => {
          for (const frame of frames) {
            if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame);
          }
          if (observer) observer.disconnect();
          if (mutation) mutation.disconnect();
          window.removeEventListener('resize', place);
          row.style.position = previousPosition;
          button.style.position = '';
          button.style.top = '';
          button.style.right = '';
        };
      }, [buttonRef, attempt]);
      return seated;
    }
    // One glyph only: sun while dark (click goes light), moon while light (click goes dark).
    function ThemeToggle({ t, setTheme }) {
      try { globalThis.__minimalUiMark?.('render:ThemeToggle'); } catch (error) {}
      const dark = useResolvedScheme() === 'dark';
      const label = typeof t === 'function' ? t(dark ? 'themeToLight' : 'themeToDark') : '';
      const ref = React.useRef(null);
      const seated = useAccountRowSeat(ref);
      return React.createElement('button', {
        type: 'button',
        ref,
        className: seated
          ? 'minimalui-theme-toggle minimalui-theme-toggle-overlay'
          : 'minimalui-theme-toggle minimalui-theme-toggle-inline',
        'aria-label': label || undefined,
        title: label || undefined,
        onClick: () => setTheme(dark ? 'light' : 'dark'),
      }, dark ? themeGlyphs().sun : themeGlyphs().moon);
    }
    // The desktop shell has no built-in "task finished" notice. This opt-out setting is
    // stored in a host-wide cookie so it survives the desktop's changing localhost port;
    // localStorage is only a fallback. A notification is sent when a mounted session's
    // running marker disappears while the window is hidden or unfocused. The host keeps
    // that marker with data-holding after a turn ends (until the actions row replaces it),
    // so a holding marker is already finished and must never notify again.
    const NOTIFY_COOKIE = 'minimal_ui_task_notify';
    function readNotifyPreference(doc) {
      try {
        const match = String(doc?.cookie || '').match(/(?:^|;\s*)minimal_ui_task_notify=(1|0)(?:;|$)/);
        if (match) return match[1] === '1';
      } catch (error) {}
      try {
        const stored = doc?.defaultView?.localStorage?.getItem(NOTIFY_COOKIE);
        if (stored === '1') return true;
        if (stored === '0') return false;
      } catch (error) {}
      return true;
    }
    function writeNotifyPreference(doc, enabled) {
      const value = enabled ? '1' : '0';
      try { doc.cookie = NOTIFY_COOKIE + '=' + value + '; Max-Age=31536000; Path=/; SameSite=Lax'; } catch (error) {}
      try { doc.defaultView?.localStorage?.setItem(NOTIFY_COOKIE, value); } catch (error) {}
    }
    function notifyText(doc, key) {
      const lang = String(doc?.documentElement?.lang || doc?.defaultView?.navigator?.language || '').toLowerCase();
      return dictionaries[lang.startsWith('en') ? 'en' : 'zh'][key];
    }
    function notificationPermission(win) {
      try {
        const N = win && win.Notification;
        return typeof N === 'function' && typeof N.permission === 'string' ? N.permission : 'unsupported';
      } catch (error) {
        return 'unsupported';
      }
    }
    const NOTIFY_KINDS = {
      done: ['notifyDoneTitle', 'notifyDoneBody', 'minimal-ui-task-complete'],
      question: ['notifyQuestionTitle', 'notifyQuestionBody', 'minimal-ui-agent-question'],
      plan: ['notifyPlanTitle', 'notifyPlanBody', 'minimal-ui-agent-plan'],
      approval: ['notifyApprovalTitle', 'notifyApprovalBody', 'minimal-ui-agent-approval'],
    };
    function sendTaskNotification(doc, kind) {
      try {
        if (!readNotifyPreference(doc)) return false;
        const win = doc.defaultView;
        const N = win && win.Notification;
        if (typeof N !== 'function' || N.permission !== 'granted') return false;
        const text = NOTIFY_KINDS[kind] || NOTIFY_KINDS.done;
        const notice = new N(notifyText(doc, text[0]), {
          body: notifyText(doc, text[1]),
          tag: text[2],
        });
        if (notice && typeof notice === 'object') {
          notice.onclick = () => {
            try { win.focus(); } catch (error) {}
            try { notice.close(); } catch (error) {}
          };
        }
        return true;
      } catch (error) {
        return false;
      }
    }
    function installTaskNotifications(doc) {
      const win = doc && doc.defaultView;
      if (!win || !doc.documentElement) return () => {};
      const active = new Map();
      const seenCards = new Set();
      const CARD_SELECTOR = '[data-question-key],[data-plan-review-key],[data-approval-key]';
      let primed = false;
      const isRunning = (node) => node?.nodeType === 1 && node.hasAttribute('data-chat-running')
        && !node.hasAttribute('data-holding') && node.getAttribute('aria-hidden') !== 'true';
      const cardKind = (node) => {
        if (node.hasAttribute('data-question-key')) return ['question', node.getAttribute('data-question-key')];
        if (node.hasAttribute('data-plan-review-key')) return ['plan', node.getAttribute('data-plan-review-key')];
        if (node.hasAttribute('data-approval-key')) return ['approval', node.getAttribute('data-approval-key')];
        return null;
      };
      const hasPendingCard = (scope) => {
        try { return scope.querySelector(CARD_SELECTOR) !== null; } catch (error) { return false; }
      };
      const scan = () => {
        const next = new Map();
        for (const node of doc.querySelectorAll('[data-chat-running]')) {
          if (!isRunning(node)) continue;
          const scope = node.closest('[data-conversation-session]') || doc.body;
          next.set(scope, (next.get(scope) || 0) + 1);
        }
        for (const node of doc.querySelectorAll(CARD_SELECTOR)) {
          const info = cardKind(node);
          if (!info) continue;
          const token = info[1] ? info[0] + ':' + info[1] : node;
          if (seenCards.has(token)) continue;
          seenCards.add(token);
          if (primed && (doc.visibilityState !== 'visible' || !doc.hasFocus())) sendTaskNotification(doc, info[0]);
        }
        for (const [scope, count] of active) {
          if (count > 0 && !next.has(scope) && scope.isConnected) {
            if (hasPendingCard(scope)) continue;
            if (doc.visibilityState !== 'visible' || !doc.hasFocus()) sendTaskNotification(doc, 'done');
          }
        }
        active.clear();
        for (const [scope, count] of next) active.set(scope, count);
        primed = true;
      };
      const touchesNotice = (node) => node?.nodeType === 1
        && (node.matches?.('[data-chat-running]') || !!node.querySelector?.('[data-chat-running]')
          || node.matches?.(CARD_SELECTOR) || !!node.querySelector?.(CARD_SELECTOR));
      const observer = new win.MutationObserver((records) => {
        for (const record of records) {
          if (record.type === 'attributes') {
            if (record.attributeName === 'data-chat-running' || record.attributeName === 'data-question-key'
              || record.attributeName === 'data-plan-review-key' || record.attributeName === 'data-approval-key'
              || record.target?.matches?.('[data-chat-running]') || record.target?.matches?.(CARD_SELECTOR)) {
              scan();
              return;
            }
          } else if (record.type === 'childList') {
            for (const node of record.addedNodes) if (touchesNotice(node)) { scan(); return; }
            for (const node of record.removedNodes) if (touchesNotice(node)) { scan(); return; }
          }
        }
      });
      observer.observe(doc.documentElement, {
        childList: true, subtree: true, attributes: true,
        attributeFilter: ['data-chat-running', 'data-holding', 'aria-hidden',
          'data-question-key', 'data-plan-review-key', 'data-approval-key'],
      });
      scan();
      return () => observer.disconnect();
    }
    function TaskNotifySetting({ t }) {
      const win = typeof window !== 'undefined' ? window : null;
      const [enabled, setEnabled] = React.useState(() => readNotifyPreference(document));
      const [permission, setPermission] = React.useState(() => notificationPermission(win));
      React.useEffect(() => {
        if (!win) return undefined;
        const refresh = () => setPermission(notificationPermission(win));
        win.addEventListener('focus', refresh);
        return () => win.removeEventListener('focus', refresh);
      }, [win]);
      const checked = permission === 'granted' && enabled;
      const disabled = permission === 'denied' || permission === 'unsupported';
      const change = (next) => {
        if (next && permission === 'default') {
          try {
            const result = win.Notification.requestPermission();
            Promise.resolve(result).then((value) => {
              setPermission(value);
              if (value === 'granted') {
                writeNotifyPreference(document, true);
                setEnabled(true);
              }
            }).catch(() => setPermission(notificationPermission(win)));
          } catch (error) {
            setPermission(notificationPermission(win));
          }
          return;
        }
        if (next && permission !== 'granted') return;
        writeNotifyPreference(document, next);
        setEnabled(next);
      };
      const hint = permission === 'denied' ? t('notifyDenied')
        : permission === 'unsupported' ? t('notifyUnsupported') : null;
      const HostSwitch = ensureHostIcons()?.Switch;
      const usableHostSwitch = HostSwitch && (typeof HostSwitch === 'function' || HostSwitch.$$typeof) ? HostSwitch : null;
      const control = usableHostSwitch
        ? React.createElement(usableHostSwitch, { checked, disabled, label: t('notifyTitle'), onChange: change })
        : React.createElement('button', {
            type: 'button', role: 'switch', 'aria-checked': checked, 'aria-label': t('notifyTitle'),
            disabled, className: 'minimalui-notify-switch' + (checked ? ' is-on' : ''),
            onClick: () => change(!checked),
          }, React.createElement('span', { className: 'minimalui-notify-thumb', 'aria-hidden': 'true' }));
      return React.createElement('div', { className: 'minimalui-notify-row', 'data-minimal-ui-notify': '' },
        React.createElement('div', { className: 'minimalui-notify-text' },
          React.createElement('div', { className: 'minimalui-notify-title' }, t('notifyTitle')),
          React.createElement('div', { className: 'minimalui-notify-desc' }, t('notifyDescription')),
          hint ? React.createElement('div', { className: 'minimalui-notify-hint', role: 'alert' }, hint) : null,
        ),
        control,
      );
    }
    // The shipped settings dialog is a fixed, flex-centred panel, so it cannot be moved.
    // This adds a window-style drag: grab the top strip (title + header row) and the panel
    // follows the pointer, clamped inside the viewport so the title bar stays reachable.
    // Everything lives in the plugin; no host source is touched. The panel is selected by
    // its stable data attribute rather than the CSS-module hash, so a DSH upgrade that
    // renames the module prefix leaves this working; only the top-strip suffix names
    // (`_navTitle`/`_header`) are relied on, and they survive the prefix swap.
    function installSettingsDrag(doc) {
      const SELECTOR = '[data-shortcut-modal="settings"]';
      const INTERACTIVE = 'button, a, input, textarea, select, [role="button"], [contenteditable="true"]';
      const TOP_STRIP = 56; // the 54px header row plus a little slack
      const MARGIN = 8;
      const win = doc.defaultView ?? window;
      let drag = null;
      const stored = (panel, key) => {
        const value = Number.parseFloat(panel.dataset[key] ?? '0');
        return Number.isFinite(value) ? value : 0;
      };
      const fullScreen = (panel) => {
        const rect = panel.getBoundingClientRect();
        return rect.width >= win.innerWidth - 2 && rect.height >= win.innerHeight - 2;
      };
      const place = (panel, x, y) => {
        panel.dataset.minimalUiDragX = String(x);
        panel.dataset.minimalUiDragY = String(y);
        panel.style.setProperty('--minimalui-settings-x', x + 'px');
        panel.style.setProperty('--minimalui-settings-y', y + 'px');
      };
      // Keep a dragged panel reachable after the window or the panel changes size.
      // The host's flex centring may also move its untransformed origin, so measure
      // the rendered box and adjust the stored offset relative to where it is now.
      const refit = (panel) => {
        if (!panel?.isConnected) return;
        if (panel.dataset.minimalUiDragX === undefined && panel.dataset.minimalUiDragY === undefined) return;
        const rect = panel.getBoundingClientRect();
        if (fullScreen(panel)) { place(panel, 0, 0); return; }
        const baseX = stored(panel, 'minimalUiDragX');
        const baseY = stored(panel, 'minimalUiDragY');
        let x = baseX, y = baseY;
        const dxLeft = MARGIN - rect.left;
        const dxRight = win.innerWidth - MARGIN - rect.right;
        const fitsX = rect.width <= win.innerWidth - 2 * MARGIN;
        if (dxLeft > 0) x += dxLeft;
        else if (dxRight < 0 && fitsX) x += dxRight;
        const dyTop = MARGIN - rect.top;
        const dyBottom = win.innerHeight - MARGIN - rect.bottom;
        const fitsY = rect.height <= win.innerHeight - 2 * MARGIN;
        if (dyTop > 0) y += dyTop;
        else if (dyBottom < 0 && fitsY) y += dyBottom;
        x = Math.round(x);
        y = Math.round(y);
        if (x !== baseX || y !== baseY) place(panel, x, y);
      };
      const onResize = () => {
        if (drag) return;
        doc.querySelectorAll(SELECTOR).forEach(refit);
      };
      let sizeObserver = null;
      if (typeof win.ResizeObserver === 'function') {
        sizeObserver = new win.ResizeObserver((entries) => {
          if (drag) return;
          for (const entry of entries) refit(entry.target);
        });
      }
      const onDown = (event) => {
        if (event.button !== 0 || event.defaultPrevented) return;
        const panel = event.target?.closest?.(SELECTOR);
        if (!panel || fullScreen(panel)) return;
        // Never start a drag from a control: the close button and header actions keep
        // their own clicks, and the nav/content below the strip stay untouched.
        if (event.target.closest?.(INTERACTIVE)) return;
        const rect = panel.getBoundingClientRect();
        if (event.clientY - rect.top > TOP_STRIP) return;
        const baseX = stored(panel, 'minimalUiDragX');
        const baseY = stored(panel, 'minimalUiDragY');
        sizeObserver?.observe(panel);
        drag = {
          panel, id: event.pointerId,
          startX: event.clientX, startY: event.clientY, baseX, baseY,
          // Untranslated geometry, so clamping stays correct on a second drag.
          left: rect.left - baseX, top: rect.top - baseY,
          width: rect.width, height: rect.height,
          moved: false,
        };
        panel.classList.add('minimalui-settings-dragging');
        // Capture the pointer: a release outside the window never reaches the document,
        // and the panel would keep following the cursor after the button came up.
        try { panel.setPointerCapture(event.pointerId); } catch (error) {}
        event.preventDefault();
      };
      const onMove = (event) => {
        if (!drag || event.pointerId !== drag.id) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
        drag.moved = true;
        const minX = MARGIN - drag.left;
        const maxX = Math.max(minX, win.innerWidth - MARGIN - drag.width - drag.left);
        const minY = MARGIN - drag.top;
        const maxY = Math.max(minY, win.innerHeight - MARGIN - drag.height - drag.top);
        const x = Math.round(Math.min(maxX, Math.max(minX, drag.baseX + dx)));
        const y = Math.round(Math.min(maxY, Math.max(minY, drag.baseY + dy)));
        place(drag.panel, x, y);
      };
      const stop = (event) => {
        if (!drag || (event && event.pointerId !== drag.id)) return;
        const panel = drag.panel;
        const id = drag.id;
        drag = null;
        panel.classList.remove('minimalui-settings-dragging');
        try { panel.releasePointerCapture(id); } catch (error) {}
        refit(panel);
      };
      doc.addEventListener('pointerdown', onDown, true);
      doc.addEventListener('pointermove', onMove, true);
      doc.addEventListener('pointerup', stop, true);
      doc.addEventListener('pointercancel', stop, true);
      doc.addEventListener('lostpointercapture', stop, true);
      win.addEventListener('resize', onResize);
      return () => {
        stop();
        win.removeEventListener('resize', onResize);
        sizeObserver?.disconnect();
        doc.removeEventListener('pointerdown', onDown, true);
        doc.removeEventListener('pointermove', onMove, true);
        doc.removeEventListener('pointerup', stop, true);
        doc.removeEventListener('pointercancel', stop, true);
        doc.removeEventListener('lostpointercapture', stop, true);
      };
    }
    // A fold or unfold changes the composer's own height inside the transcript's scroll
    // box. Where the transcript sits on the floor of a scrollable column, the shrink makes
    // the browser clamp scrollTop by the same amount and the whole conversation slides
    // down; unfolding pushes it back up again. The fold delta cannot be predicted from the
    // marker, so the seat holds its exact current height and a ResizeObserver repairs
    // whatever a clamp still swallowed — after layout, before paint, so nothing flashes.
    const FOLD_WINDOW_MS = 400;
    const FOLD_SETTLE_MS = 260;
    // How much scroll position a shrink swallowed. Only a positive result means the view
    // was dragged; the half pixel keeps sub-pixel rounding out of the repair.
    function foldScrollLoss(recordedTop, currentTop) {
      const lost = recordedTop - currentTop;
      return lost > 0.5 ? lost : 0;
    }
    // Hide the caret in an empty composer without touching focus: the host autofocuses the
    // editor on every page, and a blurred box cannot be typed into. CSS alone can only see
    // "hovered", not "has text", so track emptiness here and let the stylesheet read the
    // marker. Runs for every composer, in new sessions and existing conversations alike.
    function installCaretQuiet(doc) {
      const EDITOR = '[data-composer-input]';
      const CARD = '.GRgSLq_card';
      const isCapsule = card => card?.matches?.(capsule);
      // Editors the user has deliberately engaged (clicked the bar or focused by keyboard).
      // The host autofocuses the editor on mount; without this, an empty box could never
      // stay folded, so autofocus is ignored and the first real gesture turns it on.
      const engaged = new WeakSet();
      // Which modality drove the latest interaction. Focus that follows a mouse click is
      // the host's autofocus and must not unfold the bar; focus from a key press (Tab) is
      // the user, so it counts.
      let lastInputWasKeyboard = false;
      let keyboardIntentTimer = 0;
      const clearKeyboardIntent = () => {
        lastInputWasKeyboard = false;
        if (keyboardIntentTimer) {
          clearTimeout(keyboardIntentTimer);
          keyboardIntentTimer = 0;
        }
      };
      const markKeyboardIntent = () => {
        lastInputWasKeyboard = true;
        if (keyboardIntentTimer) clearTimeout(keyboardIntentTimer);
        // Only the focus caused while this keydown is being handled counts. A later
        // programmatic autofocus must not inherit a stale key from an earlier action.
        keyboardIntentTimer = setTimeout(() => {
          keyboardIntentTimer = 0;
          lastInputWasKeyboard = false;
        }, 0);
      };
      // A deliberate click on a control inside the composer makes the host focus the
      // editor on mousedown; that focus is intentional, so it must not be blurred away
      // (which would break the + menu) and must not unfold the bar either.
      let lastPointerWasControl = false;
      let lastPointerWithinComposer = false;
      // The composer folds into a slim strip without moving the chat above. Three pieces
      // cooperate: the scroll port folds through a CSS grid 1fr -> 0fr accordion (symmetric
      // in both directions), the composer seat holds its current outer height across the
      // change so the scroll content height stays constant, and a same-frame repair puts
      // back any scroll position a clamp still swallowed.
      const activeSeatOf = (card) => {
        const seat = card.closest('[data-composer-seat]');
        const content = card.closest('[data-conversation-content]');
        return seat && content && content.getAttribute('data-content-phase') === 'active' ? seat : null;
      };
      // Height of this seat with the fold marker in the requested state. Measuring the
      // other state costs one synchronous layout pass with every transition disabled, so
      // no paint happens in between and the first expand after page load cannot push the
      // transcript either.
      const measureSeat = (card, seat, collapsed) => {
        if (card.hasAttribute('data-minimalui-collapsed') === collapsed) {
          return seat.getBoundingClientRect().height;
        }
        card.setAttribute('data-minimalui-measuring', '');
        card.toggleAttribute('data-minimalui-collapsed', collapsed);
        const height = seat.getBoundingClientRect().height;
        card.toggleAttribute('data-minimalui-collapsed', !collapsed);
        // Commit the restored layout before enabling transitions again.
        seat.getBoundingClientRect();
        card.removeAttribute('data-minimalui-measuring');
        return height;
      };
      // One fold window per scroll port: the scroll position recorded when the fold began,
      // and the moment the repair stops. A deliberate scroll closes the window early so the
      // user's own movement is never undone.
      const foldWindows = new WeakMap();
      const settleTimers = new WeakMap();
      const clearSettle = (seat) => {
        const timer = settleTimers.get(seat);
        if (timer) {
          clearTimeout(timer);
          settleTimers.delete(seat);
        }
      };
      // Release the reservation once the fold has settled. Clearing it is the only reliable
      // test of whether the transcript can absorb the shrink: if scrollTop gets clamped, the
      // band was doing real work, so it is restored in the same frame.
      const settleSeat = (card, seat) => {
        settleTimers.delete(seat);
        // A detached seat can never shrink again: stop observing it so the observer does not
        // keep an old composer alive across session switches.
        if (!seat.isConnected) {
          if (seatObserver) seatObserver.unobserve(seat);
          observedSeats.delete(seat);
          return;
        }
        if (!seat.style.minHeight) return;
        const scroller = card.closest('[data-conversation-scroll]');
        if (!scroller) return;
        const held = seat.style.minHeight;
        const top = scroller.scrollTop;
        seat.style.minHeight = '';
        if (!foldScrollLoss(top, scroller.scrollTop)) return;
        seat.style.minHeight = held;
        scroller.scrollTop = top;
      };
      // Whatever the hold missed (a nested shrink, an interrupted transition, a fold the
      // marker did not describe) shows up as a smaller scrollTop in the same frame; hand the
      // lost height back and put the transcript where it was. ResizeObserver callbacks run
      // after layout and before paint, so the repair never shows.
      // Seats currently passed to seatObserver. Pruned whenever a seat detaches so an old
      // composer subtree is never held alive across a session switch.
      const observedSeats = new Set();
      const seatObserver = typeof ResizeObserver === 'function'
        ? new ResizeObserver((entries) => {
          for (const entry of entries) {
            const seat = entry.target;
            if (!seat.isConnected) {
              seatObserver.unobserve(seat);
              observedSeats.delete(seat);
              continue;
            }
            const card = seat.querySelector(CARD);
            if (!card || seat.matches(mainComposerSeat)) continue;
            const scroller = card.closest('[data-conversation-scroll]');
            const span = scroller ? foldWindows.get(scroller) : null;
            if (!span || Date.now() > span.until) continue;
            const lost = foldScrollLoss(span.top, scroller.scrollTop);
            if (!lost) continue;
            seat.style.minHeight = (seat.getBoundingClientRect().height + lost) + 'px';
            scroller.scrollTop = span.top;
          }
        })
        : null;
      // Hold the seat at the height it has right now: exact by construction, so the fold
      // cannot change the scroll content height in the first place. A transcript that is
      // short or scrolled up still reclaims the space, because the settle pass releases the
      // reservation whenever the shrink clamps nothing.
      const holdSeat = (card, seat, freeze) => {
        clearSettle(seat);
        if (seatObserver) {
          // Every fold is a cheap moment to drop seats that detached since the last one.
          for (const known of observedSeats) {
            if (!known.isConnected) {
              seatObserver.unobserve(known);
              observedSeats.delete(known);
            }
          }
          seatObserver.observe(seat);
          observedSeats.add(seat);
        }
        if (freeze) seat.style.minHeight = seat.getBoundingClientRect().height + 'px';
        const scroller = card.closest('[data-conversation-scroll]');
        if (scroller) foldWindows.set(scroller, { top: scroller.scrollTop, until: Date.now() + FOLD_WINDOW_MS });
        settleTimers.set(seat, setTimeout(() => settleSeat(card, seat), FOLD_SETTLE_MS));
      };
      // Keep the floating return button above the visible card without changing the host's
      // composer-height measurement for transcript layout.
      const overlayStacks = new Map();
      const forgetStack = (stack, scroller) => {
        stackObserver.unobserve(stack);
        overlayStacks.delete(stack);
        scroller.style.removeProperty(composerVisualHeight);
      };
      const stackObserver = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => {
        for (const { target: stack } of entries) {
          const scroller = overlayStacks.get(stack);
          if (!scroller) continue;
          if (!scroller.contains(stack) || !scroller.isConnected) {
            forgetStack(stack, scroller);
            continue;
          }
          const height = stack.offsetHeight;
          if (height) scroller.style.setProperty(composerVisualHeight, `${height}px`);
          else scroller.style.removeProperty(composerVisualHeight);
        }
      }) : null;
      const observeStack = (card) => {
        if (!stackObserver) return;
        const stack = card.closest(composerStack);
        if (!stack || overlayStacks.has(stack)) return;
        const scroller = stack.closest('[data-conversation-scroll]');
        const content = scroller?.closest('[data-conversation-content]');
        if (!content?.matches('.an3WzG_body:not(.an3WzG_embeddedBody)')) return;
        for (const [previous, owner] of overlayStacks) {
          if (owner === scroller || !previous.isConnected) forgetStack(previous, owner);
        }
        overlayStacks.set(stack, scroller);
        stackObserver.observe(stack);
      };
      const sync = (editor) => {
        if (!editor) return;
        const hasText = (editor.textContent ?? '').trim().length > 0;
        if (hasText) editor.setAttribute('data-minimalui-typed', '');
        else editor.removeAttribute('data-minimalui-typed');
        const card = editor.closest?.(CARD);
        if (!card) return;
        observeStack(card);
        if (isCapsule(card)) {
          card.removeAttribute('data-minimalui-collapsed');
          card.removeAttribute('data-minimalui-engaged');
          return;
        }
        // Written before the early return below so a card that keeps its fold state still
        // gets the marker recomputed: the caret stays hidden until the user really engages.
        card.toggleAttribute('data-minimalui-engaged', engaged.has(editor));
        const wantCollapsed = !(hasText || engaged.has(editor));
        const isCollapsed = card.hasAttribute('data-minimalui-collapsed');
        if (wantCollapsed === isCollapsed) return;
        const seat = activeSeatOf(card);
        if (!card.__muiFoldSeen) {
          // First observation (page load / freshly mounted composer): settle into the
          // resting state and hold the seat so the transcript never jumps. Drop any stale
          // frozen height from a previous card first.
          card.__muiFoldSeen = true;
          if (seat) seat.style.minHeight = '';
        }
        // Hold BEFORE the marker flips: the fold only changes the composer's own height, so
        // pinning it first means the scroll content height never changes at all.
        if (seat && !seat.matches(mainComposerSeat)) holdSeat(card, seat, wantCollapsed);
        if (wantCollapsed) card.setAttribute('data-minimalui-collapsed', '');
        else card.removeAttribute('data-minimalui-collapsed');
      };
      const onInput = (event) => {
        const editor = event.target?.closest?.(EDITOR);
        if (editor) sync(editor);
      };
      const onFocusIn = (event) => {
        const editor = event.target?.closest?.(EDITOR);
        if (!editor || isCapsule(editor.closest(CARD))) return;
        if (!engaged.has(editor) && (editor.textContent ?? '').trim().length === 0 && !lastInputWasKeyboard) {
          if (lastPointerWasControl && lastPointerWithinComposer) {
            // Control click (e.g. the + menu): keep the host's focus, stay folded.
            lastPointerWasControl = false;
            return;
          }
          // Programmatic mount autofocus: drop it so the folded bar shows no focus ring.
          try { editor.blur(); } catch (error) {}
          return;
        }
        engaged.add(editor);
        // Consume the flag: one keystroke may only justify the focus it caused, not the
        // programmatic focus the host performs a moment later.
        clearKeyboardIntent();
        sync(editor);
      };
      const POPOVER = '.minimalui-popup, [role="dialog"], [role="menu"], [role="listbox"], .minimalui-stats, [data-composer-dock], [data-composer-stat]';
      const keepOpen = (editor, node) => {
        const card = editor.closest?.(CARD);
        return !!node && ((card && card.contains(node)) || !!node.closest?.(POPOVER));
      };
      // Deferred focus checks outlive the listener when the plugin unmounts mid-flight.
      const focusTimers = new Set();
      const onFocusOut = (event) => {
        const editor = event.target?.closest?.(EDITOR);
        if (!editor || isCapsule(editor.closest(CARD))) return;
        // Defer: a pointerdown that re-focuses this editor must not flash it closed.
        const timer = setTimeout(() => {
          focusTimers.delete(timer);
          if (doc.activeElement === editor) return;
          // Clicking a button/slot inside the bar (attach, mode, model, stats, send) or
          // opening one of our popovers moves focus out of the editor — that is not a
          // reason to fold the bar back; only an empty editor losing focus to somewhere
          // outside the composer is.
          if (keepOpen(editor, doc.activeElement) || keepOpen(editor, event.relatedTarget)) {
            engaged.add(editor);
            return;
          }
          engaged.delete(editor);
          sync(editor);
        }, 0);
        focusTimers.add(timer);
      };
      const INTERACTIVE = 'button, a, select, input, textarea, [role="button"], [contenteditable="true"]';
      const onPointerDown = (event) => {
        clearKeyboardIntent();
        const target = event.target;
        if (!target?.closest) return;
        // Classify the gesture for the focusin handler: a control click inside the
        // composer is the host focusing the editor on purpose, not mount autofocus.
        lastPointerWasControl = !!target.closest(INTERACTIVE);
        lastPointerWithinComposer = !!(target.closest(CARD) || target.closest('.minimalui-stats, [data-composer-dock], [data-composer-stat]'));
        // Popovers, stats, and every real control keep the current state: opening a
        // stat popover while writing must not fold the box back.
        if (target.closest(POPOVER) || target.closest(INTERACTIVE) || target.closest('.minimalui-stats')) return;
        const card = target.closest(CARD);
        if (card) {
          if (isCapsule(card)) return;
          const editor = card.querySelector(EDITOR);
          if (!editor) return;
          if (card.hasAttribute('data-minimalui-collapsed')) {
            // A click on the folded bar's empty space: unfold and start writing.
            engaged.add(editor);
            sync(editor);
            try { editor.focus({ preventScroll: true }); } catch (error) {}
            return;
          }
          // Expanded: clicking the blank area (not the editor/controls) folds it back.
          if ((editor.textContent ?? '').trim().length === 0) {
            engaged.delete(editor);
            sync(editor);
            try { editor.blur(); } catch (error) {}
          }
          return;
        }
        // A click outside every composer: fold any expanded-but-empty bar that belongs to
        // an active conversation. Scope by the same active-phase check as activeSeatOf so a
        // hero/start-page composer or another pane's editor is left alone.
        doc.querySelectorAll(CARD).forEach((c) => {
          if (!activeSeatOf(c) || isCapsule(c)) return;
          if (c.hasAttribute('data-minimalui-collapsed')) return;
          const ed = c.querySelector(EDITOR);
          if (ed && (ed.textContent ?? '').trim().length === 0) {
            engaged.delete(ed);
            sync(ed);
          }
        });
      };
      const onKeyDown = (event) => {
        // Only a key that plausibly means "about to type here" counts as intent, and only
        // while that keydown is being handled. Modifier chords, Escape, Enter, arrows and
        // other navigation keys must not make a later programmatic focus look intentional.
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const key = event.key;
        // Tab is a navigation gesture: if the browser moves focus into the composer as
        // the default action, onFocusIn sees this transient flag and engages it.
        if (key === 'Tab') { markKeyboardIntent(); return; }
        if (typeof key !== 'string' || key.length !== 1) return;
        // Typing inside another control (search box, another composer, a button) is not
        // intent for this composer.
        const target = event.composedPath?.()[0] ?? event.target;
        if (target?.closest?.(INTERACTIVE)) return;
        markKeyboardIntent();
      };
      // A window resize invalidates the frozen seat height (text wrapping and column
      // width changed), so re-evaluate it: pin again where the transcript sits on the
      // floor, release it where the fold cannot move anything.
      const applyResize = () => {
        doc.querySelectorAll('[data-composer-seat]').forEach((seat) => {
          if (seat.matches(mainComposerSeat)) return;
          const card = seat.querySelector('.GRgSLq_card');
          if (!card) {
            clearSettle(seat);
            seat.style.minHeight = '';
            return;
          }
          if (!card.hasAttribute('data-minimalui-collapsed')) {
            clearSettle(seat);
            seat.style.minHeight = '';
            return;
          }
          // The held pixel height is stale after a resize: measure the expanded height
          // again for the new column width, then let the settle pass decide whether it is
          // still needed.
          seat.style.minHeight = measureSeat(card, seat, false) + 'px';
          holdSeat(card, seat, false);
        });
      };
      // A drag-resize fires continuously; coalesce to one measurement pass per frame.
      let resizeFrame = 0;
      const onResize = () => {
        if (resizeFrame) return;
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = 0;
          applyResize();
        });
      };
      // Scrolling on purpose during a fold window cancels the repair: the user's own
      // movement is never undone.
      const onFoldScroll = (event) => {
        const scroller = event.target?.closest?.('[data-conversation-scroll]');
        if (scroller) foldWindows.delete(scroller);
      };
      const view = doc.defaultView;
      if (view) view.addEventListener('resize', onResize);
      const observer = new MutationObserver((records) => {
        for (const record of records) {
          const target = record.target;
          // A start-page editor can survive the transition to an active chat.
          if (record.type === 'attributes') {
            if (target.matches('.an3WzG_root, .an3WzG_body, [data-composer-seat]')) {
              target.querySelectorAll(EDITOR).forEach(sync);
            }
            continue;
          }
          const owner = target?.nodeType === 1 ? target.closest?.(EDITOR) : target?.parentElement?.closest?.(EDITOR);
          if (owner) { sync(owner); continue; }
          for (const added of record.addedNodes ?? []) {
            if (added.nodeType !== 1) continue;
            if (added.matches?.(EDITOR)) sync(added);
            added.querySelectorAll?.(EDITOR).forEach(sync);
          }
        }
      });
      observer.observe(doc.body, { childList: true, subtree: true, attributes:true,
        attributeFilter:['data-phase','data-content-phase','data-ann-expanded-composer','data-ann-minimized-composer'] });
      doc.addEventListener('input', onInput, true);
      doc.addEventListener('focusin', onFocusIn, true);
      doc.addEventListener('focusout', onFocusOut, true);
      doc.addEventListener('pointerdown', onPointerDown, true);
      doc.addEventListener('keydown', onKeyDown, true);
      doc.addEventListener('wheel', onFoldScroll, { capture: true, passive: true });
      doc.addEventListener('touchmove', onFoldScroll, { capture: true, passive: true });
      doc.querySelectorAll(EDITOR).forEach(sync);
      return () => {
        observer.disconnect();
        if (seatObserver) seatObserver.disconnect();
        for (const [stack, scroller] of overlayStacks) forgetStack(stack, scroller);
        stackObserver?.disconnect();
        doc.querySelectorAll('[data-composer-seat]').forEach((seat) => {
          clearSettle(seat);
          seat.style.minHeight = '';
        });
        if (resizeFrame) {
          cancelAnimationFrame(resizeFrame);
          resizeFrame = 0;
        }
        clearKeyboardIntent();
        focusTimers.forEach((timer) => clearTimeout(timer));
        focusTimers.clear();
        // Leave the host markup as it was found: the markers are ours, not the host's.
        doc.querySelectorAll('[data-minimalui-collapsed], [data-minimalui-typed], [data-minimalui-engaged]').forEach((node) => {
          node.removeAttribute('data-minimalui-collapsed');
          node.removeAttribute('data-minimalui-typed');
          node.removeAttribute('data-minimalui-engaged');
        });
        if (view) view.removeEventListener('resize', onResize);
        doc.removeEventListener('input', onInput, true);
        doc.removeEventListener('focusin', onFocusIn, true);
        doc.removeEventListener('focusout', onFocusOut, true);
        doc.removeEventListener('pointerdown', onPointerDown, true);
        doc.removeEventListener('keydown', onKeyDown, true);
        doc.removeEventListener('wheel', onFoldScroll, { capture: true });
        doc.removeEventListener('touchmove', onFoldScroll, { capture: true });
      };
    }
    // Animate only the hover paint. No row is moved, cloned or taken out of tab order.
    function installSidebarMotion(doc) {
      const reduce = (doc.defaultView ?? globalThis).matchMedia('(prefers-reduced-motion: reduce)');
      const active = new Set();
      const play = (node, frames, duration, options = {}) => {
        if (reduce.matches || !node.animate) return;
        const animation = node.animate(frames, { duration, easing: 'cubic-bezier(.2,.7,.25,1)', ...options });
        active.add(animation);
        animation.onfinish = animation.oncancel = () => active.delete(animation);
        return animation;
      };
      const stop = () => {
        for (const animation of active) animation.cancel();
        active.clear();
      };
      const last = new WeakMap();
      const placeHint = event => {
        const row = event.target.closest?.(guideRow);
        const list = row?.closest(guide);
        if (!list || row.contains(event.relatedTarget)) return;
        const hint = row.querySelector('.p2k40q_entryDescription, [class~="-4GESq_description"]');
        if (!hint) return;
        const bounds = list.getBoundingClientRect(), rect = row.getBoundingClientRect();
        const below = bounds.bottom - rect.bottom;
        row.toggleAttribute('data-mui-hint-above', below < hint.offsetHeight + 4 && rect.top - bounds.top > below);
      };
      const over = event => {
        if (event.pointerType === 'touch') return;
        placeHint(event);
        if (reduce.matches || event.buttons) return;
        const row = event.target.closest?.(`${guideRow}, ${navRow}, ${glideRow}, ${readingRow}`);
        const table = row?.localName === 'tr';
        const list = table ? row.parentElement : row?.closest(`${guide}, ${wideNav} .wtg9ga_scrollArea, ${glideList}, [data-changed-files] .HOHHba_list`);
        if (!list || row.contains(event.relatedTarget)) return;
        const previous = last.get(list);
        if (previous?.row === row) return;
        const next = { row, time: event.timeStamp };
        last.set(list, next);
        if (!previous || !list.contains(previous.row)) return;
        // On a fast sweep start from the current painted position, not the last row's center.
        const running = previous.animation?.playState === 'running';
        const progress = running ? previous.animation.effect.getComputedTiming().progress ?? 1 : 1;
        if (running) previous.animation.cancel();
        if (!previous.row.contains(event.relatedTarget) && event.timeStamp - previous.time > 350) return;
        const from = previous.row.getBoundingClientRect(), to = row.getBoundingClientRect();
        const distance = from.top - to.top;
        if (table && !row.cells.length) return;
        if (!distance || Math.abs(distance) > (table ? Math.max(96,from.height,to.height) : 96)) return;
        const delta = distance + (running ? previous.delta * (1 - progress) : 0);
        next.delta = delta;
        const start = { translate: `0 ${delta}px`, opacity: .55 };
        if (table && to.height) {
          start.scale = `1 ${from.height/to.height}`;
          start.translate = `0 ${delta+(from.height-to.height)/2}px`;
        }
        next.animation = play(table ? row.cells[0] : row, [start, { translate: '0 0', ...(table ? {scale:'1 1'} : {}), opacity: 1 }], 160, { pseudoElement: '::before' });
      };
      // React removes collapsed sessions immediately. Animate the group's occupied space
      // only for a deliberate toggle, never when history streams in or a drag reorders it.
      const toggle = event => {
        if (reduce.matches || event.target.closest?.('button, input, [role="menuitem"]')) return;
        const row = event.target.closest?.('.wnFoaW_projectRow[aria-expanded]');
        const group = row?.closest('.GAkraW_groupSection');
        if (!group || !group.closest(wideNav)) return;
        const was = row.getAttribute('aria-expanded');
        const height = group.getBoundingClientRect().height;
        const frame = requestAnimationFrame(() => {
          pending.delete(frame);
          if (!row.isConnected || row.getAttribute('aria-expanded') === was || reduce.matches) return;
          for (const anim of active) if (anim.effect.target === group) anim.cancel();
          const next = group.getBoundingClientRect().height;
          if (Math.abs(next - height) < 1) return;
          const opening = was === 'false';
          play(group, [{ height: `${height}px`, overflow: 'clip' }, { height: `${next}px`, overflow: 'clip' }], opening ? 180 : 160);
          if (opening) for (const child of group.children) {
            if (!child.contains(row) && child.getBoundingClientRect().height) play(child, [{opacity: 0}, {opacity: 1}], 180);
          }
        });
        pending.add(frame);
      };
      const pending = new Set();
      doc.addEventListener('pointerover', over, true);
      doc.addEventListener('focusin', placeHint, true);
      doc.addEventListener('click', toggle, true);
      reduce.addEventListener('change', stop);
      return () => {
        doc.removeEventListener('pointerover', over, true);
        doc.removeEventListener('focusin', placeHint, true);
        doc.querySelectorAll('[data-mui-hint-above]').forEach(node => node.removeAttribute('data-mui-hint-above'));
        doc.removeEventListener('click', toggle, true);
        reduce.removeEventListener('change', stop);
        for (const id of pending) cancelAnimationFrame(id);
        stop();
      };
    }
    const ANCHOR_REASONING = '[data-variant="think"] [data-disclosure-row][data-expandable][role="button"][aria-expanded]';
    const ANCHOR_DISCLOSURE = `button[aria-expanded]:not(:disabled):is([data-turn-process], [data-step-process] [data-process-activity][aria-controls]), ${ANCHOR_REASONING}`;
    const ANCHOR_SCROLL_PORT = '[data-conversation-scroll]';
    const ANCHOR_TURN_SPACER = '[data-chat-turn-spacer]';
    const ANCHOR_FOLDING = '[data-chat-motion="collapse"], [data-input-fold]';
    const ANCHOR_FOLD_TIMEOUT_MS = 500;
    const ANCHOR_SCROLL_KEYS = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
    function spacerUnderContent(restoredTop, clientHeight, contentHeight, spacerHeight) {
      if (restoredTop === 0) return 0;
      const wanted = restoredTop + clientHeight - contentHeight;
      return Math.max(0, Math.min(spacerHeight, wanted));
    }
    function installTranscriptAnchor(doc) {
      const openedAt = new WeakMap();
      const pending = new Map();
      const cancel = (scroller) => {
        const entry = pending.get(scroller);
        if (!entry) return;
        cancelAnimationFrame(entry.frame);
        entry.observer?.disconnect();
        pending.delete(scroller);
      };
      const spacerHeight = (spacer) => Number.parseFloat(spacer?.style.height) || 0;
      const restore = (scroller, saved) => {
        const { clientHeight, scrollHeight } = scroller;
        const spacer = scroller.querySelector(ANCHOR_TURN_SPACER);
        const height = spacerHeight(spacer);
        const contentHeight = scrollHeight - height;
        // A position on the floor of the real content is the tail of the transcript, and
        // there the spacer is nothing but blank room under the last line: it shows up as a
        // gap between the text and the composer, and no amount of scrolling removes it
        // because it *is* the bottom. Restoring it faithfully is what left that gap behind,
        // so the tail drops it and lands flush instead.
        const bareFloor = Math.max(0, contentHeight - clientHeight);
        const tail = saved.top >= bareFloor - 0.5;
        // Above the tail the spacer is the room that lets the original position exist at
        // all, so it is clamped to what the position needs but never grown.
        const floor = tail ? bareFloor : Math.max(0, contentHeight + Math.min(height, saved.padding) - clientHeight);
        const top = Math.min(saved.top, floor);
        if (spacer) {
          const next = tail ? 0 : spacerUnderContent(top, clientHeight, contentHeight, height);
          if (height - next > 0.5) spacer.style.height = next <= 0 ? '' : `${Math.ceil(next)}px`;
        }
        if (Math.abs(scroller.scrollTop - top) > 0.5) scroller.scrollTop = top;
        return spacer;
      };
      const sessionOf = (scroller) => scroller.closest('[data-conversation-session]')?.getAttribute('data-conversation-session');
      const onDisclosure = (toggle) => {
        const scroller = toggle?.closest(ANCHOR_SCROLL_PORT);
        if (!scroller) return;
        const session = sessionOf(scroller);
        const previous = pending.get(scroller);
        cancel(scroller);
        const expanded = toggle.getAttribute('aria-expanded');
        if (expanded === 'false') {
          // Capture before the host's handler, then let opening and scroll follow run.
          if (previous?.toggle === toggle && previous.session === session) {
            openedAt.set(toggle, previous.saved);
          } else {
            const top = scroller.scrollTop;
            const height = spacerHeight(scroller.querySelector(ANCHOR_TURN_SPACER));
            const padding = spacerUnderContent(top, scroller.clientHeight, scroller.scrollHeight - height, height);
            openedAt.set(toggle, { scroller, session, top, padding });
          }
          return;
        }
        const opened = openedAt.get(toggle);
        openedAt.delete(toggle);
        if (expanded !== 'true' || opened?.scroller !== scroller || opened.session !== session) return;
        const entry = { toggle, session, saved: opened, frame: 0 };
        let started;
        let idle = false;
        let sawMotion = false;
        const afterFold = (now) => {
          started ??= now;
          if (!toggle.isConnected || !scroller.isConnected || !scroller.clientHeight
            || sessionOf(scroller) !== session || now - started >= ANCHOR_FOLD_TIMEOUT_MS) {
            pending.delete(scroller);
            return;
          }
          // Native fold motion owns scroll and spacer until it clears its marker. Let one
          // extra frame pass after that so its final scroll write has also landed.
          const folding = scroller.querySelector(ANCHOR_FOLDING) !== null;
          if (folding) sawMotion = true;
          const settled = toggle.getAttribute('aria-expanded') === 'false' && !folding;
          if (settled && (idle || !sawMotion)) {
            const spacer = restore(scroller, entry.saved);
            if (sawMotion || !spacer || typeof MutationObserver !== 'function') {
              pending.delete(scroller);
              return;
            }
            // An instant fold can still trigger ChatViewport.keepAboveClosing in the
            // host's ResizeObserver after this rAF. Catch that spacer write before paint.
            // Disconnect before restoring so our own style change cannot trigger a loop.
            entry.observer = new MutationObserver(() => {
              if (pending.get(scroller) !== entry || !spacerHeight(spacer)) return;
              cancel(scroller);
              if (toggle.isConnected && scroller.isConnected && scroller.clientHeight
                && sessionOf(scroller) === session && toggle.getAttribute('aria-expanded') === 'false'
                && scroller.querySelector(ANCHOR_TURN_SPACER) === spacer && !scroller.querySelector(ANCHOR_FOLDING)) {
                restore(scroller, entry.saved);
              }
            });
            entry.observer.observe(spacer, { attributes: true, attributeFilter: ['style'] });
            entry.frame = requestAnimationFrame(() => cancel(scroller));
            return;
          }
          idle = settled;
          entry.frame = requestAnimationFrame(afterFold);
        };
        pending.set(scroller, entry);
        entry.frame = requestAnimationFrame(afterFold);
      };
      const onClick = (event) => {
        if (event.target instanceof Element) onDisclosure(event.target.closest(ANCHOR_DISCLOSURE));
      };
      const onUserMove = (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (event.type === 'pointerdown' && target.closest(ANCHOR_DISCLOSURE)) return;
        const scroller = target.closest(ANCHOR_SCROLL_PORT);
        if (scroller) cancel(scroller);
      };
      const onKeyDown = (event) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        if (event.key === 'Enter' || event.key === ' ') {
          if (target.matches(ANCHOR_REASONING)) {
            onDisclosure(target);
            return;
          }
          if (target.closest(ANCHOR_DISCLOSURE)) return;
        }
        if (ANCHOR_SCROLL_KEYS.has(event.key)) onUserMove(event);
      };
      doc.addEventListener('click', onClick, true);
      doc.addEventListener('pointerdown', onUserMove, true);
      doc.addEventListener('wheel', onUserMove, { capture: true, passive: true });
      doc.addEventListener('touchmove', onUserMove, { capture: true, passive: true });
      doc.addEventListener('keydown', onKeyDown, true);
      return () => {
        for (const scroller of pending.keys()) cancel(scroller);
        doc.removeEventListener('click', onClick, true);
        doc.removeEventListener('pointerdown', onUserMove, true);
        doc.removeEventListener('wheel', onUserMove, { capture: true });
        doc.removeEventListener('touchmove', onUserMove, { capture: true });
        doc.removeEventListener('keydown', onKeyDown, true);
      };
    }
    function MinimalUI() {
      try { globalThis.__minimalUiMark?.('render:MinimalUI'); } catch (error) {}
      // Document-level capture listeners, installed once and disposed with the cell.
      React.useEffect(() => installSettingsDrag(document), []);
      // Keep the composer caret quiet while the box is empty (see installCaretQuiet).
      React.useEffect(() => installCaretQuiet(document), []);
      // Watchdog: if the dock cell never mounts, still close the menu with the editor's
      // Escape route instead of silently doing nothing. The fallback no-ops as soon as
      // the controller-backed listener is installed.
      React.useEffect(() => {
        let fallback = null;
        const timer = setTimeout(() => {
          if (!commandMenuToggleInstalled && !commandMenuFallbackInstalled) {
            fallback = installCommandMenuToggle(document, null);
          }
        }, 800);
        return () => {
          clearTimeout(timer);
          fallback?.();
        };
      }, []);
      // React owns the style tag: disabling the plugin unmounts and removes it.
      return React.createElement('style', {
        'data-dsh-minimal-ui': pluginVersion,
      }, css);
    }
    // Typing stays native: no per-character paint, highlight or layout work. A short-lived
    // ghost only lifts the text the user just removed, then dissolves on its own.
    function installInputMotion(doc) {
      const win = doc.defaultView;
      if (!win) return;
      const reduce = win.matchMedia('(prefers-reduced-motion: reduce)');
      const style = doc.createElement('style');
      style.dataset.muiInputMotion = '';
      // Newly typed characters settle into place through CSS Custom Highlight API: the
      // glyph stays fully opaque and only rises a little, so nothing blinks. The editor
      // DOM, selection and caret stay untouched, and typing itself remains native.
      const typeSteps = 20, typeSettle = 160, typeRise = 1.5;
      const typeRegistry = win.CSS?.highlights;
      const typeHighlight = win.Highlight;
      const typingEnabled = Boolean(typeRegistry && typeHighlight);
      let typeCss = '';
      if (typingEnabled) {
        for (let i = 0; i < typeSteps; i++) {
          const t = i / (typeSteps - 1);
          const rest = (1 - t) ** 3;
          typeCss += `\n        [data-composer-input]::highlight(mui-type-${i}) { color: transparent; text-shadow: 0 ${(typeRise * rest).toFixed(2)}px 0 var(--dsw-alias-label-primary, CanvasText); }\n        [data-composer-input]::highlight(mui-paste-${i}) { color: transparent; text-shadow: 0 ${(typeRise * rest).toFixed(2)}px 0 var(--dsw-alias-label-primary, CanvasText); }`;
        }
      }
      style.textContent = `
        .minimalui-delete-ghost {
          position: fixed; z-index: 9999; display: block; box-sizing: border-box;
          margin: 0; padding: 0; border: 0; pointer-events: none; white-space: pre;
          transform-origin: 50% 55%;
          animation: mui-delete-dissolve 160ms cubic-bezier(.2,.7,.3,1) forwards;
          will-change: transform, opacity;
        }
        @keyframes mui-delete-dissolve {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          60% { opacity: .62; transform: translateY(-.18em) scale(.97); }
          100% { opacity: 0; transform: translateY(-.36em) scale(.93); }
        }
        @media (prefers-reduced-motion: reduce) {
          .minimalui-delete-ghost { animation: none; opacity: 0; }
        }
      ` + typeCss;
      doc.head.appendChild(style);
      const ghosts = new Set();
      const dropGhost = entry => {
        if (!ghosts.delete(entry)) return;
        win.clearTimeout(entry.timer);
        entry.node.remove();
      };
      const clearGhosts = () => { for (const entry of [...ghosts]) dropGhost(entry); };
      let pending = null, keyPending = null, composing = null;
      const clearKey = () => {
        if (keyPending?.frame) win.cancelAnimationFrame(keyPending.frame);
        keyPending = null;
      };
      const wakeCaret = editor => {
        if (reduce.matches) return;
        for (const animation of editor.getAnimations?.() ?? []) {
          if (animation.animationName === 'mui-caret-breathe') animation.currentTime = 0;
        }
      };
      const editorOf = event => event.target?.closest?.('[data-composer-input][contenteditable=true]') ?? null;
      const selectionRange = editor => {
        const selection = win.getSelection();
        if (!selection?.rangeCount || !editor.contains(selection.anchorNode)) return null;
        return selection.getRangeAt(0).cloneRange();
      };
      const segmenter = typeof win.Intl?.Segmenter === 'function'
        ? new win.Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
      const graphemes = text => segmenter ? Array.from(segmenter.segment(text), part => part.segment) : Array.from(text);
      const styleKeys = ['font-family','font-size','font-weight','font-style','font-stretch','font-variant','font-feature-settings','letter-spacing','word-spacing','color'];
      const readStyle = el => {
        const cs = win.getComputedStyle(el);
        return styleKeys.map(key => [key, cs.getPropertyValue(key)]);
      };
      const visibleRect = rect => rect.width > 0 && rect.height > 0;
      const rectKey = rect => [rect.left, rect.top, rect.width, rect.height]
        .map(value => Math.round(value * 10)).join(',');
      // Split one text-node slice into one piece per rendered line fragment. A selection
      // that wraps, or spans several inline nodes, must keep each piece over its own box.
      const piecesOfText = (node, start, end) => {
        if (!node.parentElement || end <= start) return [];
        const local = doc.createRange();
        local.setStart(node, start);
        local.setEnd(node, end);
        const rects = [...local.getClientRects()].filter(visibleRect);
        if (!rects.length) return [];
        const text = node.data.slice(start, end);
        if (!text) return [];
        const style = readStyle(node.parentElement);
        if (rects.length === 1) return [{ text, rect: rects[0], style }];
        const pieces = [];
        let offset = start;
        for (const part of graphemes(text)) {
          const range = doc.createRange();
          range.setStart(node, offset);
          range.setEnd(node, offset + part.length);
          offset += part.length;
          const rect = [...range.getClientRects()].filter(visibleRect)[0];
          if (!rect) continue;
          const last = pieces[pieces.length - 1];
          if (last && rectKey(last.rect) === rectKey(rect)) last.text += part;
          else pieces.push({ text: part, rect, style });
        }
        return pieces;
      };
      const selectionPieces = (editor, range) => {
        const walker = doc.createTreeWalker(editor, 4);
        const pieces = [];
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
          if (!range.intersectsNode(node)) continue;
          const start = node === range.startContainer ? range.startOffset : 0;
          const end = node === range.endContainer ? range.endOffset : node.data.length;
          if (end > start) pieces.push(...piecesOfText(node, start, end));
        }
        return pieces;
      };
      const blockOf = (editor, node) => {
        let el = node.nodeType === 3 ? node.parentElement : node;
        while (el && el !== editor) {
          const display = win.getComputedStyle(el).display;
          if (display && display !== 'inline' && display !== 'contents') return el;
          el = el.parentElement;
        }
        return editor;
      };
      const adjacentText = (editor, node, direction) => {
        const walker = doc.createTreeWalker(editor, 4);
        walker.currentNode = node;
        let next = direction > 0 ? walker.nextNode() : walker.previousNode();
        while (next && !next.data) next = direction > 0 ? walker.nextNode() : walker.previousNode();
        if (!next || blockOf(editor, next) !== blockOf(editor, node)) return null;
        const between = doc.createRange();
        if (direction > 0) { between.setStart(node, node.length); between.setEnd(next, 0); }
        else { between.setStart(next, next.length); between.setEnd(node, 0); }
        if (between.cloneContents().querySelector?.('br')) return null;
        return next;
      };
      // Runs in the capture phase, before the host editor mutates the DOM. Only the
      // removed text and its box are kept; nothing is cloned or moved in the editor.
      const capture = (editor, inputType) => {
        if (reduce.matches || !editor.isConnected || doc.activeElement !== editor) return null;
        const range = selectionRange(editor);
        if (!range) return null;
        if (!range.collapsed) {
          const pieces = selectionPieces(editor, range);
          return pieces.length ? { editor, inputType, pieces } : null;
        }
        const node = range.startContainer, offset = range.startOffset;
        if (node.nodeType !== 3) return null;
        let target = node, start, end;
        if (inputType === 'deleteContentBackward') {
          if (offset < 1) {
            const prev = adjacentText(editor, node, -1);
            if (!prev) return null;
            const part = graphemes(prev.data).at(-1);
            if (!part || /[\r\n]/.test(part)) return null;
            target = prev;
            start = prev.data.length - part.length;
            end = prev.data.length;
          } else {
            const part = graphemes(node.data.slice(0, offset)).at(-1);
            if (!part || /[\r\n]/.test(part)) return null;
            start = offset - part.length;
            end = offset;
          }
        } else {
          if (offset >= node.data.length) {
            const next = adjacentText(editor, node, 1);
            if (!next) return null;
            const part = graphemes(next.data)[0];
            if (!part || /[\r\n]/.test(part)) return null;
            target = next;
            start = 0;
            end = part.length;
          } else {
            const part = graphemes(node.data.slice(offset))[0];
            if (!part || /[\r\n]/.test(part)) return null;
            start = offset;
            end = offset + part.length;
          }
        }
        const pieces = piecesOfText(target, start, end);
        return pieces.length ? { editor, inputType, pieces } : null;
      };
      const showGhost = snap => {
        for (const piece of snap.pieces) {
          const { rect, text } = piece;
          if (!text || rect.width <= 0 || rect.height <= 0) continue;
          const ghost = doc.createElement('span');
          ghost.className = 'minimalui-delete-ghost';
          ghost.setAttribute('aria-hidden', 'true');
          ghost.textContent = text;
          for (const [key, value] of piece.style) ghost.style.setProperty(key, value);
          ghost.style.left = `${rect.left}px`;
          ghost.style.top = `${rect.top}px`;
          ghost.style.width = `${rect.width}px`;
          ghost.style.height = `${rect.height}px`;
          ghost.style.lineHeight = `${rect.height}px`;
          const entry = { node: ghost, timer: 0 };
          entry.timer = win.setTimeout(() => dropGhost(entry), 400);
          ghost.addEventListener('animationend', () => dropGhost(entry), { once: true });
          ghosts.add(entry);
          doc.body.appendChild(ghost);
        }
      };
      const typeLive = new Set();
      let typeFrame = 0, typeComposing = null, typePasteStart = null, typePendingPaste = 0, typeRevision = 0;
      const resetTypePaste = () => {
        if (typePendingPaste) win.cancelAnimationFrame(typePendingPaste);
        typePendingPaste = 0; typePasteStart = null;
      };
      const dropType = entry => {
        const group = typeRegistry.get(entry.key);
        group?.delete(entry.range);
        if (group?.size === 0) typeRegistry.delete(entry.key);
        typeLive.delete(entry);
      };
      const clearType = () => {
        typeRevision++;
        if (typeFrame) win.cancelAnimationFrame(typeFrame);
        typeFrame = 0; resetTypePaste();
        for (const entry of [...typeLive]) dropType(entry);
      };
      const paintType = now => {
        typeFrame = 0;
        for (const entry of [...typeLive]) {
          const progress = Math.max(0, now - entry.start) / typeSettle;
          if (progress >= 1 || entry.range.collapsed || !entry.editor.isConnected) { dropType(entry); continue; }
          const step = Math.min(typeSteps - 1, Math.floor(progress * typeSteps));
          const key = entry.prefix + step;
          if (entry.key === key) continue;
          const old = typeRegistry.get(entry.key);
          old?.delete(entry.range);
          if (old?.size === 0) typeRegistry.delete(entry.key);
          entry.key = key;
          if (!typeRegistry.has(key)) typeRegistry.set(key, new typeHighlight());
          typeRegistry.get(key).add(entry.range);
        }
        if (typeLive.size) typeFrame = win.requestAnimationFrame(paintType);
      };
      const caretRange = editor => {
        const selection = win.getSelection();
        if (!selection?.isCollapsed || !selection.rangeCount || !editor.contains(selection.anchorNode)) return null;
        return selection.getRangeAt(0).cloneRange();
      };
      const showType = (editor, text, paste = false) => {
        if (!typingEnabled || reduce.matches || typeComposing || doc.activeElement !== editor) return;
        const range = caretRange(editor);
        if (!range) return;
        const node = range.endContainer, end = range.endOffset;
        if (paste && typePasteStart?.editor === editor) {
          const walker = doc.createTreeWalker(editor, win.NodeFilter.SHOW_TEXT);
          let offset = typePasteStart.offset, first = walker.nextNode();
          while (first && offset >= first.length) { offset -= first.length; first = walker.nextNode(); }
          if (!first) return;
          range.setStart(first, offset);
        } else {
          if (!text || node.nodeType !== 3 || end < text.length || node.data.slice(end - text.length, end) !== text) return;
          range.setStart(node, end - text.length);
        }
        if (range.collapsed) return;
        typeLive.add({ editor, range, prefix: paste ? 'mui-paste-' : 'mui-type-', start: win.performance.now(), key: '' });
        if (typeFrame) win.cancelAnimationFrame(typeFrame);
        paintType(win.performance.now());
      };
      const typeIntercepted = new WeakMap();
      const afterTypeInput = event => { if (event.defaultPrevented) typeIntercepted.get(event)?.(); };
      const onTypeEvent = event => {
        if (!typingEnabled) return;
        const editor = editorOf(event);
        if (!editor) return;
        if (event.type === 'input' || event.type === 'beforeinput' || event.type === 'compositionend') wakeCaret(editor);
        if (event.type === 'focusout') { typeComposing = null; clearType(); return; }
        if (event.type === 'compositionstart') { typeComposing = editor; clearType(); return; }
        if (event.type === 'compositionend') {
          typeComposing = null;
          const ticket = ++typeRevision;
          win.queueMicrotask(() => { if (ticket === typeRevision) showType(editor, event.data); });
          return;
        }
        if (event.isComposing || typeComposing || reduce.matches) return;
        const paste = event.inputType === 'insertFromPaste';
        if (event.type === 'paste' || (event.type === 'beforeinput' && paste)) {
          resetTypePaste();
          const selection = win.getSelection();
          if (!selection?.rangeCount) return;
          const prefix = selection.getRangeAt(0).cloneRange();
          if (!editor.contains(prefix.startContainer)) return;
          prefix.collapse(true); prefix.setStart(editor, 0);
          typePasteStart = { editor, offset: prefix.toString().length };
          typePendingPaste = win.requestAnimationFrame(() => {
            if (event.defaultPrevented) showType(editor, null, true);
            resetTypePaste();
          });
          return;
        }
        if (event.type === 'beforeinput') {
          resetTypePaste();
          if (event.inputType === 'insertText' && event.data) {
            const ticket = ++typeRevision, before = caretRange(editor);
            const node = before?.startContainer, offset = before?.startOffset;
            typeIntercepted.set(event, () => win.queueMicrotask(() => {
              if (ticket !== typeRevision || !event.defaultPrevented) return;
              const after = caretRange(editor);
              if (after && (node !== after.startContainer || offset !== after.startOffset)) showType(editor, event.data);
            }));
          }
          return;
        }
        typeRevision++;
        if (paste || event.inputType === 'insertText') showType(editor, event.data, paste);
        else clearType();
        resetTypePaste();
      };
      const typeEvents = ['focusout', 'compositionstart', 'compositionend', 'paste', 'beforeinput', 'input'];
      if (typingEnabled) {
        typeEvents.forEach(type => doc.addEventListener(type, onTypeEvent, type !== 'compositionend'));
        doc.addEventListener('beforeinput', afterTypeInput);
      }
      const onBeforeInput = event => {
        const editor = editorOf(event);
        if (!editor) return;
        wakeCaret(editor);
        clearKey();
        pending = null;
        if (event.isComposing || composing) return;
        if (event.inputType === 'deleteContentBackward' || event.inputType === 'deleteContentForward') {
          pending = capture(editor, event.inputType);
        }
      };
      const onInput = event => {
        const editor = editorOf(event);
        if (!editor) return;
        wakeCaret(editor);
        clearKey();
        const snap = pending;
        pending = null;
        if (!snap || snap.editor !== editor || snap.inputType !== event.inputType) return;
        if (event.isComposing || reduce.matches || !editor.isConnected) return;
        showGhost(snap);
      };
      // Lexical removes text from its own keydown handler, so no input event reaches us.
      // Snapshot on keydown, then look once the handler has settled whether text changed.
      const onKeyDown = event => {
        const editor = editorOf(event);
        if (!editor) return;
        wakeCaret(editor);
        if (event.key !== 'Backspace' && event.key !== 'Delete') return;
        if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing || composing) { clearKey(); return; }
        const inputType = event.key === 'Backspace' ? 'deleteContentBackward' : 'deleteContentForward';
        const snap = capture(editor, inputType);
        clearKey();
        if (!snap) return;
        const entry = { snap, before: editor.textContent, frame: 0 };
        keyPending = entry;
        const changed = () => editor.isConnected && editor.textContent !== entry.before;
        const settle = () => {
          if (keyPending !== entry) return;
          if (changed()) {
            keyPending = null;
            if (!reduce.matches) showGhost(snap);
            return;
          }
          if (entry.frame) return;
          entry.frame = win.requestAnimationFrame(() => {
            entry.frame = 0;
            if (keyPending !== entry || !changed()) return;
            keyPending = null;
            if (!reduce.matches) showGhost(snap);
          });
        };
        win.queueMicrotask(settle);
      };
      const onCompositionStart = event => {
        const editor = editorOf(event);
        if (!editor) return;
        composing = editor; pending = null; clearKey(); clearGhosts(); clearType();
      };
      const onCompositionEnd = event => {
        const editor = editorOf(event);
        if (!editor) return;
        composing = null; pending = null; wakeCaret(editor);
      };
      const onFocusOut = event => {
        if (!editorOf(event)) return;
        composing = null; pending = null; clearKey(); clearGhosts();
      };
      const onReduceChange = () => { pending = null; clearKey(); if (reduce.matches) { clearGhosts(); clearType(); } };
      const onWindowBlur = () => { pending = null; clearKey(); clearGhosts(); clearType(); };
      doc.addEventListener('keydown', onKeyDown, true);
      doc.addEventListener('beforeinput', onBeforeInput, true);
      doc.addEventListener('input', onInput);
      doc.addEventListener('compositionstart', onCompositionStart);
      doc.addEventListener('compositionend', onCompositionEnd);
      doc.addEventListener('focusout', onFocusOut);
      win.addEventListener('blur', onWindowBlur);
      reduce.addEventListener('change', onReduceChange);
      return () => {
        doc.removeEventListener('keydown', onKeyDown, true);
        doc.removeEventListener('beforeinput', onBeforeInput, true);
        doc.removeEventListener('input', onInput);
        doc.removeEventListener('compositionstart', onCompositionStart);
        doc.removeEventListener('compositionend', onCompositionEnd);
        doc.removeEventListener('focusout', onFocusOut);
        win.removeEventListener('blur', onWindowBlur);
        reduce.removeEventListener('change', onReduceChange);
        if (typingEnabled) {
          typeEvents.forEach(type => doc.removeEventListener(type, onTypeEvent, type !== 'compositionend'));
          doc.removeEventListener('beforeinput', afterTypeInput);
        }
        pending = null; composing = null; clearKey(); clearGhosts(); clearType(); style.remove();
      };
    }
    function installReadBody(doc) {
          const win = doc.defaultView ?? globalThis;
          // Match both generations of MarkdownText, including streaming blocks without a selection source.
          const md = '.xMeOpW_body > :is(._markdown_13jw0_5, [class$="_markdown"], [class*="_markdown "]):not([data-markdown-variant="compact"])';
          const prose = `[data-conversation-scroll] ${md}`;
          const style = doc.createElement('style');
          style.dataset.muiReading = '';
          style.textContent = `
    ${prose} { --dsl-markdown-paragraph-gap:16px; font-size:calc(var(--dsh-content-font-size,15px) + 1px); line-height:1.75; min-width:0; text-wrap:pretty; }
    ${prose} :is(h1,h2,h3,h4,h5,h6) { line-height:1.45; font-weight:600; margin:28px 0 10px; scroll-margin-block-start:38px; text-wrap:balance; }
    ${prose} h1 { font-size:1.375em; }
    ${prose} h2 { font-size:1.1875em; }
    ${prose} :is(h3,h4,h5,h6) { font-size:1em; margin-top:20px; }
    ${prose} :is(h1,h2,h3,h4,h5,h6) + :is(p,ul,ol) { margin-top:0; }
    ${prose} > :first-child { margin-top:0; }
    ${prose} > :last-child { margin-bottom:0; }
    ${prose} :is(strong,b) { font-weight:600; }
    ${prose} :is(p,ol,ul) { margin-block:16px; }
    ${prose} li + li { margin-top:6px; }
    ${prose} :is(ul,ol) { padding-inline-start:1.42em; }
    ${prose} li > :is(ul,ol,p) { margin-block:5px; }
    ${prose} li::marker { color:var(--dsw-alias-label-tertiary); font-size:.9em; }
    ${prose} ul > li::marker { font-size:.78em; }
    ${prose} hr { height:1px; margin:24px 0; background:var(--dsw-alias-border-l1); }
    ${prose} blockquote { border-inline-start:2px solid var(--dsw-alias-border-l4); margin:14px 0; padding-inline-start:14px; color:var(--dsw-alias-label-secondary); background:transparent; }
    ${prose} a { color:var(--dsw-alias-link); text-decoration:none; }
    ${prose} a:is(:hover,:focus-visible) { text-decoration:underline; text-underline-offset:3px; }
    ${prose} [class*="tableScroll"] { margin-block:16px; max-width:100%; width:100%; margin-inline:0; padding-inline:0; overflow-x:auto; overscroll-behavior-x:contain; scrollbar-width:thin; }
    ${prose} [class*="tableScroll"] table { border:0; border-collapse:collapse; min-width:100%; }
    ${prose} [class*="tableScroll"] :is(th,td) { border:0; border-bottom:1px solid var(--dsw-alias-border-l2); padding:11px 14px; font-size:15px; line-height:1.6; font-variant-numeric:tabular-nums; vertical-align:top; }
    ${prose} [class*="tableScroll"] :is(th,td):first-child { padding-inline-start:0; }
    ${prose} [class*="tableScroll"] :is(th,td):last-child { padding-inline-end:0; }
    ${prose} [class*="tableScroll"] th { background:color-mix(in srgb,var(--dsw-alias-label-primary) 1.5%,transparent); font-weight:600; }
    ${prose} tbody tr:hover { background:var(--dsw-alias-interactive-bg-hover); }
    ${prose} code:not(pre code,.md-code-block code) { font-size:.89em; background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent); border:0; border-radius:5px; padding:.12em .35em; overflow-wrap:anywhere; box-decoration-break:clone; }
    ${prose} .md-code-block { --dsl-code-block-background:transparent; text-wrap:wrap; border:0; box-shadow:none; border-radius:12px; margin-block:18px; background:var(--dsw-alias-bg-layer-1); background:color-mix(in srgb,var(--dsw-alias-label-primary) 5%,var(--dsw-alias-bg-base)); }
    ${prose} .md-code-block pre { font-size:14px; line-height:1.65; tab-size:4; }
    ${prose} .md-code-block > [data-code-block-content] { display:block; min-width:0; }
    ${prose} .md-code-block > :has(> [data-code-block-banner]), ${prose} [data-code-block-banner], ${prose} [data-code-block-content] { background:inherit; border:0; box-shadow:none; }
    ${prose} [data-code-block-banner] { min-height:36px; padding-inline:14px; }
    ${prose} [data-code-block-banner] > :first-child { color:var(--dsw-alias-label-secondary); font-size:12px; font-weight:500; }
    ${prose} [data-code-block-content][data-mui-code-fold] { max-height: min(360px, 50vh); overflow-y:clip; mask-image:linear-gradient(black calc(100% - 32px), transparent); }
    ${prose} [data-code-block-content][data-mui-code-fold] pre { max-height:none; }
    [data-conversation-scroll] :is([data-chat-flow-kind="user"],[data-chat-flow-kind="steering"]) [data-message-bubble] { border-radius:16px; padding:9px 14px; line-height:1.6; overflow-wrap:anywhere; }
    [data-mui-read] { color:var(--dsw-alias-label-secondary); font:500 12px/18px var(--dsh-font-family-text,system-ui); user-select:none; }
    [data-mui-read] button,button[data-mui-read] { box-sizing:border-box; padding:4px 8px; margin:0; border:0; border-radius:6px; font:inherit; color:inherit; cursor:pointer; background:transparent; }
    [data-mui-read] button:hover,button[data-mui-read]:hover { color:var(--dsw-alias-label-primary); background:var(--dsw-alias-interactive-bg-hover); }
    [data-mui-read] button:focus-visible,button[data-mui-read]:focus-visible,[data-mui-read] summary:focus-visible { outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary)); outline-offset:-2px; }
    button[data-mui-read]::after { content:attr(aria-label); font:500 12px/18px var(--dsh-font-family-text,system-ui); }
    button[data-mui-read="copy"] { display:block; position:sticky; inset-inline-start:0; margin-inline-start:auto; margin-bottom:2px; white-space:nowrap; }
    button[data-mui-read="fold"] { display:block; margin:0 auto; min-height:32px; }
    [data-mui-read="toc"] { margin:0 0 -6px; align-self:flex-start; max-width:100%; }
    [data-mui-read="toc"] summary { width:fit-content; cursor:pointer; padding:3px 2px; }
    [data-mui-read="toc"] > div { margin-top:6px; padding-left:8px; border-inline-start:1px solid var(--dsw-alias-border-l3); max-height: min(300px,40vh); overflow:auto; }
    [data-mui-read="toc"] button { display:block; width:100%; text-align:start; padding-inline-start:var(--mui-indent); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    @media (hover:hover) and (pointer:fine) {
      ${prose} [class*="tableScroll"]:not(:hover,:focus-within) button[data-mui-read="copy"]:not([data-feedback]),
      ${prose} .md-code-block:not(:hover,:focus-within) [data-code-block-banner] button:not([aria-pressed]) { opacity:0; }
    }
    @media print { [data-mui-read] { display:none !important; } ${prose} [data-code-block-content][data-mui-code-fold] { max-height:none; mask:none; } }
    .minimalui-notify-row { display:flex; align-items:center; justify-content:space-between; gap:24px; padding:16px 0; border-bottom:0.5px solid var(--dsw-alias-border-l2); }
    .minimalui-notify-text { min-width:0; }
    .minimalui-notify-title { color:var(--dsw-alias-label-primary); font-size:14px; line-height:20px; }
    .minimalui-notify-desc { margin-top:4px; color:var(--dsw-alias-label-secondary); font-size:12px; line-height:18px; }
    .minimalui-notify-hint { margin-top:4px; color:var(--dsw-alias-state-error-primary,var(--dsw-alias-label-secondary)); font-size:12px; line-height:18px; }
    .minimalui-notify-switch { position:relative; flex:none; box-sizing:border-box; width:36px; height:20px; padding:0; border:1px solid var(--dsw-alias-border-l3,var(--dsw-alias-border-l2)); border-radius:10px; background:var(--dsw-alias-interactive-bg-hover); cursor:pointer; transition:background 140ms ease,border-color 140ms ease; }
    .minimalui-notify-switch.is-on { background:var(--dsw-alias-state-business-primary,#4d6bfe); border-color:transparent; }
    .minimalui-notify-switch:disabled { opacity:.45; cursor:not-allowed; }
    .minimalui-notify-switch:focus-visible { outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary)); outline-offset:2px; }
    .minimalui-notify-thumb { position:absolute; top:2px; left:2px; width:14px; height:14px; border-radius:50%; background:#fff; box-shadow:0 1px 2px rgba(0,0,0,.2); transition:transform 140ms ease; }
    .minimalui-notify-switch.is-on .minimalui-notify-thumb { transform:translateX(16px); }
    @media (prefers-reduced-motion:reduce) { .minimalui-notify-switch,.minimalui-notify-thumb { transition:none; } }
    `;
  doc.head.appendChild(style);
          const zh = () => /^zh/i.test(doc.documentElement.lang || win.navigator.language);
          const text = (cn, en) => zh() ? cn : en;
          const records = new Map();
          const dirty = new Set();
          let frame = 0;
          function control(tag, kind) {
            const el = doc.createElement(tag);
            el.dataset.muiRead = kind;
            el.setAttribute('data-text-interaction-exclude','');
            if (tag === 'button') el.type = 'button';
            return el;
          }
          function remove(key) {
            const record = records.get(key);
            if (!record) return;
            records.delete(key);
            win.clearTimeout(record.timer);
            record.el.remove();
            key.removeAttribute('data-mui-code-fold');
          }
          function addCopy(wrap, root) {
            const table = wrap.querySelector(':scope > table');
            if (!table || records.has(wrap)) return;
            const el = control('button','copy');
            const reset = () => { el.removeAttribute('data-feedback'); el.setAttribute('aria-label',text('复制表格','Copy table')); };
            const record = {el,root};
            records.set(wrap,record);
            reset();
            el.addEventListener('click',async () => {
              const current = wrap.querySelector(':scope > table');
              if (!current) return;
              const value = Array.from(current.rows,row => Array.from(row.cells,cell => cell.innerText.replace(/[\t\r\n]+/g,' ').trim()).join('\t')).join('\n');
              let ok = false;
              try { await win.navigator.clipboard.writeText(value); ok = true; } catch {}
              if (!el.isConnected) return;
              el.dataset.feedback = '';
              el.setAttribute('aria-label',ok ? text('已复制','Copied') : text('复制失败，请手动复制','Copy failed, select cells manually'));
              win.clearTimeout(record.timer);
              record.timer = win.setTimeout(reset,1700);
            });
            wrap.insertBefore(el,table);
          }
          function addFold(content, root) {
            const pre = content.querySelector('pre');
            const count = pre ? pre.textContent.replace(/\n$/, '').split('\n').length : 0;
            if (count <= 20) { remove(content); return; }
            let record = records.get(content);
            if (!record) {
              const el = control('button','fold');
              record = {el,root,open:false};
              records.set(content,record);
              content.after(el);
              el.onclick = () => {
                record.open = !record.open;
                addFold(content,root);
                if (!record.open && el.getBoundingClientRect().top < root.closest('[data-conversation-scroll]').getBoundingClientRect().top) el.scrollIntoView({block:'nearest'});
              };
            }
            content.toggleAttribute('data-mui-code-fold',!record.open);
            record.el.setAttribute('aria-expanded',String(record.open));
            record.el.setAttribute('aria-label',record.open ? text('收起代码','Collapse code') : text(`展开全部 ${count} 行`,`Show all ${count} lines`));
          }
          function addToc(root) {
            const headings = [...root.querySelectorAll(':scope > :is(h1,h2,h3)')].filter(h => h.textContent.trim());
            if (headings.length < 4 || root.textContent.length < 600) { remove(root); return; }
            const prior = records.get(root);
            if (prior && prior.headings.length === headings.length && headings.every((h,i) => h === prior.headings[i] && prior.labels[i] === h.textContent)) return;
            const el = control('details','toc');
            el.open = prior?.el.open ?? false;
            remove(root);
            const summary = doc.createElement('summary');
            summary.textContent = text(`本条目录 · ${headings.length} 节`,`Contents · ${headings.length} sections`);
            const list = doc.createElement('div');
            const level = Math.min(...headings.map(h => +h.tagName[1]));
            headings.forEach(heading => {
              const button = doc.createElement('button');
              button.type = 'button';
              button.style.setProperty('--mui-indent',`${8+(+heading.tagName[1]-level)*12}px`);
              button.textContent = heading.textContent;
              button.onclick = () => {
                el.open = false;
                summary.focus({preventScroll:true});
                heading.scrollIntoView({block:'start',behavior:win.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
              };
              list.append(button);
            });
            el.append(summary,list);
            records.set(root,{el,root,headings,labels:headings.map(h=>h.textContent)});
            root.before(el);
          }
          function flush() {
            frame = 0;
            for (const [key,{el,root}] of records) if (!el.isConnected || !key.isConnected || !root.matches(prose) || root.closest('[data-streaming]')) remove(key);
            for (const root of dirty) {
              if (!root.isConnected || !root.matches(prose) || root.closest('[data-streaming]')) continue;
              addToc(root);
              root.querySelectorAll('[class*="tableScroll"]').forEach(w => addCopy(w,root));
              root.querySelectorAll('.md-code-block > [data-code-block-content]').forEach(c => addFold(c,root));
            }
            dirty.clear();
          }
          const collect = node => {
            if (node.matches(md)) dirty.add(node);
            node.querySelectorAll(md).forEach(root => dirty.add(root));
          };
          const observer = new win.MutationObserver(changes => {
            let removed = false;
            for (const change of changes) {
              const target = change.target.nodeType === 1 ? change.target : change.target.parentElement;
              if (!target || target.closest('[data-mui-read]')) continue;
              if (change.type === 'attributes') { collect(target); continue; }
              const owner = target.closest(md);
              if (owner && !owner.closest('[data-streaming]')) dirty.add(owner);
              for (const node of change.addedNodes) if (node.nodeType === 1 && !node.hasAttribute('data-mui-read') && !owner) collect(node);
              if (records.size && change.removedNodes.length && !removed) removed = [...change.removedNodes].some(node => node.nodeType === 1);
            }
            if (!frame && (dirty.size || removed)) frame = win.requestAnimationFrame(flush);
          });
          collect(doc.body);
          flush();
          observer.observe(doc.body,{childList:true,subtree:true,characterData:true,attributeFilter:['data-streaming']});
          return () => {
            observer.disconnect();
            if (frame) win.cancelAnimationFrame(frame);
            dirty.clear();
            for (const key of records.keys()) remove(key);
            style.remove();
          };
        }

    function installReadProcess(doc) {
      const content = '[data-step-process-content]';
      const item = '[data-chat-flow-kind]';
      const summary = '[data-mui-process-summary]';
      // Only the outer program header participates. Expanded subcalls keep their own icons.
      const programLead = `${content} > ${item} [data-program-call] > * > [data-disclosure-header] > [data-disclosure-row]`;
      const hidden = 'data-mui-process-fold';
      const danger = '[data-state="error"], [data-state="failed"], [data-state="stopped"], [data-error="true"], [role="alert"]';
      const busy = '[data-state="running"], [data-state="preparing"], [data-shimmer="true"], [aria-busy="true"]';
      const style = doc.createElement('style');
      style.dataset.muiReadProcess = '';
      style.textContent = `
        /* Reserve only the lost tail. New output fills it before the column grows. */
        [data-chat-following-tail] [data-mui-process-hold] { min-height:var(--mui-process-floor); }
        [data-step-process] [data-step-process-content] {
          --dsh-chat-flow-gap: 2px; position: relative; min-width: 0;
          background-image: linear-gradient(var(--dsw-alias-border-l2), var(--dsw-alias-border-l2));
          background-size: 1px calc(100% - 18px); background-position: 8px 9px; background-repeat: no-repeat;
        }
        [data-step-process] [data-process-activity], [data-chat-flow-kind="turn-process"] button[data-turn-process] {
          font-size: 13px; line-height: 22px; color: var(--dsw-alias-label-secondary);
        }
        [data-chat-flow-kind="turn-process"] button[data-turn-process] {
          border-bottom: none; padding-bottom: 0; min-height: 28px; height: auto; font-variant-numeric: tabular-nums;
        }
        ${content} > ${item} [data-disclosure-row], ${content} > ${item} ${summary} {
          min-height: 26px; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary);
        }
        ${content} > ${item} :is([data-tool], [data-variant="think"], .iFrn8G_root) [data-disclosure-row] > :first-child {
          width: 16px; min-width: 16px; flex: none;
        }
        /* The host crossfades two children. Keep the idle artwork out of the
           transition and fade only the leading slot, including on reversal. */
        ${programLead} > :first-child { width:16px; min-width:16px; flex:none; }
        ${programLead} > :first-child > [class*="_iconIdle"]:has(+ [class*="_chevronHover"]) { opacity:0; transition:none; }
        ${programLead} > :first-child > [class*="_iconIdle"] + [class*="_chevronHover"] { opacity:1; transition:none; }
        ${programLead}:not(:hover,:focus-visible,:has(:focus-visible),[aria-expanded=true],:has([aria-expanded=true])) > :first-child,
        ${programLead}:not([aria-expanded]):not(:has(> button[aria-expanded])) > :first-child { opacity:0; }
        @media (prefers-reduced-motion:no-preference) {
          ${programLead} > :first-child { transition:opacity 100ms ease; }
        }
        ${content} > ${item} :is([data-tool],[data-variant="think"],.iFrn8G_root)
          [data-disclosure-row] > :first-child > [class*="_iconIdle"]:has(+ [class*="_chevronHover"]) {
          opacity:0; transition:none;
        }
        ${content} > ${item} :is([data-tool],[data-variant="think"],.iFrn8G_root)
          [data-disclosure-row] > :first-child > [class*="_iconIdle"] + [class*="_chevronHover"] {
          opacity:1; transition:none;
        }
        ${content} > ${item} :is([data-tool],[data-variant="think"],.iFrn8G_root)
          [data-disclosure-row]:not(:hover,:focus-visible,:has(:focus-visible),[aria-expanded=true],:has([aria-expanded=true])) > :first-child:has(> [class*="_chevronHover"]),
        ${content} > ${item} :is([data-tool][data-state="ok"], [data-variant="think"][data-state="ok"], .iFrn8G_root)
          [data-disclosure-row]:not(:hover,:focus-visible,:has(:focus-visible),[aria-expanded=true],:has([aria-expanded=true])) > :first-child {
          opacity:0;
        }
        @media (prefers-reduced-motion:no-preference) {
          ${content} > ${item} :is([data-tool],[data-variant="think"],.iFrn8G_root) [data-disclosure-row] > :first-child { transition:opacity 100ms ease; }
        }
        @media (prefers-reduced-motion:no-preference) {
          ${content} [data-disclosure-row] { transition:color 140ms ease; }
          ${content} :is([data-state="running"],[data-state="preparing"]) [data-mui-process-action]:not([aria-expanded=true],:hover,:focus-within)::after {
            background:linear-gradient(105deg,var(--dsw-alias-label-secondary) 25%,var(--dsw-alias-label-shimmer,var(--dsw-alias-label-primary)) 45% 55%,var(--dsw-alias-label-secondary) 75%) 100% 0 / 200% 100% no-repeat;
            /* Keep the glyphs painted when the sweep moves beyond either edge. */
            background-color:var(--dsw-alias-label-secondary);
            background-clip:text; color:transparent;
            animation:mui-process-sweep 1.5s steps(48,end) .3s infinite both;
          }
        }
        @keyframes mui-process-sweep { from {background-position:150% 0} 66.6667%,to {background-position:-50% 0} }
        ${content} > ${item} :is([data-state="error"], [data-state="failed"]) [data-disclosure-row] {
          color: var(--dsw-alias-state-error-primary, var(--dsw-alias-label-primary));
        }
        ${content} > ${item} [data-mui-retried] [data-disclosure-row]:not(:hover,:focus-within,[aria-expanded=true]) {
          color: var(--dsw-alias-label-secondary);
        }
        ${content} [data-mui-retried] [data-disclosure-row]::after {
          content: attr(data-mui-retry-label); font-size:12px; margin-inline-start:8px; white-space:nowrap;
        }
        ${content} > ${item} [data-tool]:is([data-state="running"],[data-state="preparing"]) [data-disclosure-row] {
          font-weight:500;
        }
        ${content} [data-mui-process-action]:not([aria-expanded=true], :hover, :focus-within) > :nth-child(2) { font-size: 0; width: 0; flex: none; overflow: hidden; position: absolute; }
        ${content} [data-mui-process-action]:not([aria-expanded=true], :hover, :focus-within)::after {
          content: attr(data-mui-process-action); font-size: 13px; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        ${content} > ${item}[${hidden}="more"], ${content} > ${item}[${hidden}="first"] > :not(${summary}) { display: none !important; }
        ${content} > ${item} ${summary} {
          display: flex; align-items: center; gap: 8px; padding: 0; border: 0; background: transparent;
          font-family: inherit; cursor: pointer; text-align: start; max-width: 100%; border-radius: var(--dsw-radius-sm);
        }
        ${content} ${summary}::before {
          content: ''; width: 5px; height: 5px; flex: none; margin: 0 5px; border: solid currentColor;
          border-width: 1.5px 1.5px 0 0; transform: rotate(45deg); transition: transform 120ms ease, opacity 100ms ease;
        }
        ${content} ${summary}[aria-expanded=true]::before { transform: rotate(135deg); }
        ${content} ${summary}:not(:hover,:focus-visible,[aria-expanded=true])::before,
        ${content} > ${item} [data-tool]:is([data-state="error"],[data-state="failed"])
          [data-disclosure-row]:not(:hover,:focus-visible,:has(:focus-visible),[aria-expanded=true],:has([aria-expanded=true])) > :first-child {
          opacity: 0;
        }
        ${content} > ${item} ${summary}:is(:hover,:focus-visible) { color: var(--dsw-alias-label-primary); }
        ${content} ${summary}:focus-visible { outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
        @media (prefers-reduced-motion: reduce) { ${content} ${summary}::before { transition: none; } }
      `;
  doc.head.appendChild(style);
      const zh = () => /^(zh|$)/i.test(doc.documentElement.lang);
      const categories = new Map([
        ['pwsh','command'], ['bash','command'], ['ops_bash','command'],
        ['edit','change'], ['write','change'], ['apply_patch','change'],
        ['ops_inspect_local_file', 'read'], ['read', 'read'], ['read_image', 'read'],
        ['ops_grep', 'search'], ['ops_glob', 'search'], ['grep', 'search'], ['glob', 'search'],
        ['web_search', 'web'], ['web_fetch', 'web'], ['compress', 'internal'], ['acp_status', 'internal']
      ]);
      const label = (type, n) => zh()
        ? ({read:`读取文件 ${n} 次`, search:`搜索文件 ${n} 次`, web:`查阅网页 ${n} 次`, command:`执行了 ${n} 条命令`, change:`修改文件 ${n} 次`, internal:`内部记录 · ${n} 条`})[type]
        : ({read:`${n} file reads`, search:`${n} file searches`, web:`${n} web lookups`, command:`Ran ${n} commands`, change:`${n} file edits`, internal:`Internal records · ${n}`})[type];
      const opened = new WeakMap();
      const names = new Map([
        ['read', ['读取文件', 'Read file']], ['grep', ['搜索内容', 'Search text']],
        ['glob', ['查找文件', 'Find files']], ['pwsh', ['执行命令', 'Run command']],
        ['ops_inspect_local_file', ['读取文件', 'Read file']], ['ops_grep', ['搜索内容', 'Search text']],
        ['ops_glob', ['查找文件', 'Find files']], ['ops_bash', ['执行命令', 'Run command']],
        ['ops_discover_tools', ['查找工具', 'Find tools']], ['web_search', ['搜索网页', 'Search web']],
        ['web_fetch', ['阅读网页', 'Read webpage']], ['read_image', ['查看图片', 'View image']]
      ]);
      // Only replace the collapsed visual label. Native text, file links and details stay intact.
      const simplify = row => {
        const tool = row.querySelector('[data-tool]');
        const mode = tool?.dataset.tool;
        const action = names.get(mode)?.[zh() ? 0 : 1];
        const header = tool?.querySelector('[data-disclosure-row]');
        if (!header) return;
        const text = header.querySelector('span.hKdVjq_summary');
        const raw = text?.textContent.trim();
        if (!action || !['ok', 'running', 'preparing'].includes(tool.dataset.state) || !raw || !(raw === mode || raw.startsWith(mode + ' · '))) {
          header.removeAttribute('data-mui-process-action');
          return;
        }
        const description = raw.slice(mode.length).replace(/^\s*·\s*/, '');
        const title = (mode === 'ops_bash' || mode === 'pwsh') && description ? description : action + (description ? ` · ${description}` : '');
        if (header.dataset.muiProcessAction !== title) header.dataset.muiProcessAction = title;
      };
      const classify = row => {
        if (!row.matches(item) || row.matches('[hidden], [data-chat-motion]') || row.querySelector(`${danger}, ${busy}, [data-state="warning"], [data-state="pending"], [role="dialog"]`)) return;
        const tools = row.querySelectorAll('[data-tool]');
        if (!tools.length) return row.querySelector('.iFrn8G_root') && 'internal';
        const tool = tools[0];
        if (tools.length !== 1 || tool.dataset.state !== 'ok' || row.dataset.chatFlowKind !== 'tool-call') return;
        return categories.get(tool.dataset.tool);
      };
      const holds = new Map();
      const active = col => col.hasAttribute('data-chat-motion') || col.querySelector('[data-chat-running]');
      const release = col => {
        col.removeAttribute('data-mui-process-hold');
        col.style.removeProperty('--mui-process-floor');
        holds.delete(col);
      };
      const reserve = box => {
        const col = box.closest('[data-step-process]')?.parentElement;
        if (!col?.matches('[data-chat-flow]') || holds.has(col) || !active(col)) return;
        const tail = col.closest('[data-chat-following-tail]');
        const sc = tail?.closest('[data-conversation-scroll]');
        if (!sc?.clientHeight || sc.scrollTop <= 0 || !box.getClientRects().length) return;
        const gap = sc.scrollHeight - sc.clientHeight - sc.scrollTop;
        if (gap > 2 || tail.querySelector('[data-input-fold], [data-chat-motion="collapse"]')) return;
        const height = col.offsetHeight - Math.max(0, gap);
        if (height <= 0) return;
        holds.set(col,{tail,sc,height});
        col.style.setProperty('--mui-process-floor',height+'px');
        col.setAttribute('data-mui-process-hold','');
      };
      const update = (box,automatic=false) => {
        const rows = Array.from(box.children);
        rows.forEach(simplify);
        const types = rows.map(classify);
        for (let i = 0; i < rows.length;) {
          const type = types[i];
          let end = i + 1;
          while (type && types[end] === type) end++;
          const count = end - i;
          const grouped = type && (count > 1 || type === 'internal');
          const first = rows[i];
          if (automatic && grouped && !opened.get(first) && rows.slice(i,end).some(r=>!r.hasAttribute(hidden))) reserve(box);
          let button = first.querySelector(`:scope > ${summary}`);
          if (grouped && !button) {
            button = doc.createElement('button');
            button.type = 'button';
            button.dataset.muiProcessSummary = type;
            first.prepend(button);
          }
          if (grouped && opened.get(first) === undefined && rows.slice(i, end).some(r =>
            r.contains(doc.activeElement) && doc.activeElement !== button || r.querySelector('[data-disclosure-row][aria-expanded=true], [data-disclosure-row] [aria-expanded=true]'))) opened.set(first, true);
          const open = opened.get(first) === true;
          if (grouped) {
            const text = label(type, count);
            if (button.textContent !== text) button.textContent = text;
            button.setAttribute('aria-expanded', String(open));
          }
          for (let j = i; j < end; j++) {
            const row = rows[j];
            if (j !== i || !grouped) row.querySelector(`:scope > ${summary}`)?.remove();
            if (!grouped || open) row.removeAttribute(hidden);
            else row.setAttribute(hidden, j === i ? 'first' : 'more');
          }
          i = end;
        }
      };
      const commandResult = (nodes,tool) => {
        const key=tool.closest('[data-chat-node-key]')?.dataset.chatNodeKey;
        if (!nodes || !key || categories.get(tool.dataset.tool)!=='command') return;
        const root=nodes.get(key)?.data?.root;
        if (root?.kind!=='tool-result' || root.call?.name!==tool.dataset.tool || !root.callId || root.parentCallId) return;
        let args;
        try { args=JSON.parse(root.call.argsRaw); } catch { return; }
        if (!args || typeof args.command!=='string' || !args.command.trim() || args.run_in_background || args.background) return;
        // A description is display-only. Keep the exact command, directory and all execution options.
        const id=JSON.stringify([root.call.name,Object.keys(args).filter(k=>k!=='description').sort().map(k=>[k,args[k]])]);
        return {root,id};
      };
      const refreshTurn = group => {
        const key = group.getAttribute('data-chat-turn');
        if (key === null || !group.parentElement) return;
        const selector = `[data-chat-turn="${CSS.escape(key)}"]`;
        const groups=group.parentElement.querySelectorAll(`:scope > [data-step-process]${selector}`);
        const nodes=installReadProcess.snapshots?.get(group.closest('[data-conversation-session]'));
        const successes=new Map();
        const tools=Array.from(groups,g=>[...g.querySelectorAll('[data-tool]')]).flat();
        for (const tool of tools.reverse()) {
          const state=tool.dataset.state;
          const result=commandResult(nodes,tool);
          let retried=false;
          if (result) {
            const {root,id}=result;
            const later=successes.get(id);
            if (state==='ok' && root.isError===false && !root.error && Number.isFinite(root.callTime)) successes.set(id,root);
            else if (state==='error'||state==='failed') {
              retried=!!later && root.isError===true && later.callId!==root.callId && Number.isFinite(root.time) && later.callTime>root.time;
            }
          }
          tool.toggleAttribute('data-mui-retried',retried);
          const row=tool.querySelector('[data-disclosure-row]');
          if (retried && row) row.dataset.muiRetryLabel=zh()?'重试成功':'Retry succeeded';
          else row?.removeAttribute('data-mui-retry-label');
        }
      };
      const refreshGroups = groups => {
        const seen = new Map();
        for (const group of groups) {
          const parent=group.parentElement, key=group.dataset.chatTurn;
          if (!parent || key===undefined) continue;
          if (!seen.has(parent)) seen.set(parent,new Set());
          if (seen.get(parent).has(key)) continue;
          seen.get(parent).add(key);
          refreshTurn(group);
        }
      };
      installReadProcess.refresh = scope => refreshGroups(scope.querySelectorAll('[data-step-process]:has([data-state="error"],[data-state="failed"],[data-mui-retried])'));
      const sync = (boxes,automatic=false) => {
        const turns = new Set();
        for (const box of boxes) {
          if (!box.isConnected) continue;
          update(box,automatic);
          const group = box.closest('[data-step-process]');
          if (group) turns.add(group);
        }
        refreshGroups(turns);
      };
      const toggle = event => {
        const button = event.target.closest?.(summary);
        const box = button?.closest(content);
        if (!box) return;
        const row = button.parentElement;
        opened.set(row, !opened.get(row));
        update(box);
      };
      const observer = new MutationObserver(records => {
        const boxes = new Set();
        for (const record of records) {
          if (record.target.closest?.(summary)) continue;
          if (record.type==='childList' && record.target.matches?.('[data-chat-flow]')) {
            // A new group is handled by sync below. Revisit only the affected turns
            // when an old group disappears or its summary mounts after the rows.
            const keys=new Set();
            for (const n of record.removedNodes) if (n.matches?.('[data-step-process][data-chat-turn]')) keys.add(n.dataset.chatTurn);
            for (const n of record.addedNodes) if (n.matches?.('[data-chat-flow-kind="turn-process"][data-chat-turn]')) keys.add(n.dataset.chatTurn);
            for (const key of keys) {
              const sibling=record.target.querySelector(`:scope > [data-chat-turn="${CSS.escape(key)}"]`);
              if (sibling) refreshTurn(sibling);
            }
          }
          const box = record.target.closest?.(content);
          if (box) { boxes.add(box); continue; }
          for (const el of record.addedNodes) {
            if (el.nodeType !== 1) continue;
            if (el.matches(content)) boxes.add(el);
            el.querySelectorAll(content).forEach(node => boxes.add(node));
          }
        }
        if (boxes.size) sync(boxes,true);
        for (const [col,{tail,sc,height}] of holds) {
          if (!col.isConnected || !tail.hasAttribute('data-chat-following-tail') || !active(col) ||
              col.offsetHeight > height + 1 || sc.scrollHeight - sc.clientHeight - sc.scrollTop > 2) release(col);
        }
      });
      sync(doc.querySelectorAll(content));
      observer.observe(doc.body, { childList: true, subtree: true, attributeFilter: ['data-state', 'data-tool', 'data-chat-motion', 'data-chat-following-tail', 'data-error', 'aria-busy', 'hidden'] });
      doc.addEventListener('click', toggle, true);
      return () => {
        observer.disconnect();
        doc.removeEventListener('click', toggle, true);
        delete installReadProcess.refresh;
        for (const col of holds.keys()) release(col);
        doc.querySelectorAll(summary).forEach(node => node.remove());
        doc.querySelectorAll(`[${hidden}]`).forEach(node => node.removeAttribute(hidden));
        doc.querySelectorAll('[data-mui-process-action]').forEach(node => node.removeAttribute('data-mui-process-action'));
        doc.querySelectorAll('[data-mui-retried]').forEach(node=>node.removeAttribute('data-mui-retried'));
        doc.querySelectorAll('[data-mui-retry-label]').forEach(node=>node.removeAttribute('data-mui-retry-label'));
        style.remove();
      };
    }

    function installReadTabs(doc) {
      const headerSelector = 'header.an3WzG_header';
      const rowSelector = '.an3WzG_tabs';
      const moreSelector = '.an3WzG_viewsMore';
      const tabSelector = '[data-conversation-tabs] [role="tab"]';
      const win = doc.defaultView ?? globalThis;
      const style = doc.createElement('style');
      style.dataset.muiReadTabs = '';
      // The native header computes its pinned-tab limit from row.clientWidth.
      // Keep that grid cell measurable, even while the flyout is closed.
      style.textContent = `
        header.an3WzG_header[data-mui-views] { min-height: 0; padding-bottom: 10px; }
        header.an3WzG_header[data-mui-views="open"] { position: relative; z-index: 60; }
        [data-mui-views] .mui-view-picker {
          display:inline-flex; align-items:center; justify-content:center; gap:4px; padding:0 6px;
          min-width:26px; height:28px; flex:none; color:var(--dsw-alias-label-secondary);
          background:transparent; border:0; border-radius:8px; cursor:pointer; font:inherit;
          font-size:13px; line-height:18px; -webkit-app-region:no-drag;
        }
        [data-mui-views] .an3WzG_crumbCurrent.mui-view-picker {
          display:inline-block; min-width:0; flex:0 1 auto; padding:4px 8px; box-sizing:border-box;
          color:var(--dsw-alias-label-primary); font-size:14px; font-weight:500; line-height:20px;
        }
        [data-mui-views] .mui-view-caption { color:var(--dsw-alias-label-secondary); font-size:12px; white-space:nowrap; max-width:96px; overflow:hidden; text-overflow:ellipsis; cursor:pointer; }
        [data-mui-views] .mui-view-caption:hover { color:var(--dsw-alias-label-primary); }
        [data-mui-views] .mui-view-caption:empty { display:none; }
        [data-mui-views] .mui-view-picker:is(:hover, :focus-visible, [aria-expanded=true]) {
          color:var(--dsw-alias-label-primary); background:var(--dsw-alias-interactive-bg-hover);
        }
        @container (width < 420px) { [data-mui-views] .mui-view-caption { display:none; } }
        [data-mui-views] .an3WzG_tabs {
          position:relative; z-index:5; height:0; min-height:0; gap:0; margin:0; padding:0; overflow:visible;
          flex-flow:column nowrap; align-items:flex-start; visibility:hidden; pointer-events:none;
          -webkit-app-region:no-drag; --mui-view-width:min(100%, 216px);
        }
        [data-mui-views="open"] .an3WzG_tabs { visibility:visible; pointer-events:auto; }
        [data-mui-views] .an3WzG_tabs :is(.an3WzG_viewTabs, .an3WzG_viewsMoreAnchor) {
          display:flex; box-sizing:border-box; position:relative; left:var(--mui-view-left,0px); flex:none;
          width:var(--mui-view-width); flex-flow:column nowrap; gap:0; padding:5px;
          background:var(--dsw-alias-bg-layer-2); color:var(--dsw-alias-label-primary);
          border-radius:12px; box-shadow:var(--dsw-elevation-prominent); -webkit-app-region:no-drag;
        }
        [data-mui-views] .an3WzG_tabs .an3WzG_viewTabs { margin-top:6px; max-height:min(52dvh,360px); overflow:auto; scrollbar-width:thin; }
        [data-mui-views] .an3WzG_viewTabs:has(+ .an3WzG_viewsMoreAnchor) { border-radius:12px 12px 0 0; }
        [data-mui-views] .an3WzG_tabs .an3WzG_viewsMoreAnchor { border-radius:0 0 12px 12px; box-shadow:var(--dsw-elevation-panel); }
        [data-mui-views] .an3WzG_tabs :is(.an3WzG_tab, .an3WzG_viewsMore) {
          box-sizing:border-box; display:flex; flex:none; align-items:center; justify-content:flex-start;
          gap:8px; width:100%; height:auto; min-height:34px; margin:0; padding:6px 10px; border:0;
          border-radius:8px; font:inherit; font-size:13px; line-height:20px; text-align:left;
          color:var(--dsw-alias-label-primary); background:transparent; cursor:pointer;
        }
        [data-mui-views] .an3WzG_tabs .an3WzG_tabLabel { max-width:100%; min-width:0; }
        [data-mui-views] .an3WzG_tabs .an3WzG_tab::after { content:none; }
        [data-mui-views] .an3WzG_headerActions .dscfja_label { display:none; }
        [data-mui-views] .an3WzG_tabs .an3WzG_tab[data-mui-mode]::after {
          content:'— ' attr(data-mui-mode); position:static; display:block; background:none;
          width:auto; height:auto; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
          color:var(--dsw-alias-label-secondary);
          font-size:12px; font-weight:400; line-height:20px;
        }
        [data-mui-views] .an3WzG_tabs .an3WzG_viewsMore::after { content:attr(aria-label); }
        [data-mui-views] .an3WzG_tabs :is(.an3WzG_tab[aria-selected=true], .an3WzG_viewsMoreActive) { color:var(--dsw-alias-state-business-primary); font-weight:600; }
        [data-mui-views] .an3WzG_tabs button:is(:hover,:focus-visible,[aria-expanded=true]) { background:var(--dsw-alias-interactive-bg-hover); }
        [data-mui-views] :is(.mui-view-picker, .an3WzG_tabs button):focus-visible { outline:2px solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary)); outline-offset:-2px; }
        @media (prefers-reduced-motion:no-preference) {
          [data-mui-views] .mui-view-picker { transition:background-color 120ms ease; }
        }
      `;
  doc.head.appendChild(style);
      const mounted = new Map();
      let current = null;
      const moreOpen = entry => entry.row.querySelector(`${moreSelector}[aria-expanded="true"]`);
      const close = (restore = false) => {
        const entry = current;
        if (!entry) return;
        current = null;
        entry.header.dataset.muiViews = 'closed';
        entry.button.setAttribute('aria-expanded', 'false');
        if (restore && entry.button.isConnected) entry.button.focus({preventScroll:true});
      };
      const place = entry => {
        const rect = entry.row.getBoundingClientRect();
        const left = entry.button.getBoundingClientRect().left - rect.left;
        entry.row.style.setProperty('--mui-view-left', `${Math.max(0, Math.min(left, rect.width - 216))}px`);
      };
      const open = (entry, backwards = false) => {
        if (current) close();
        current = entry;
        place(entry);
        entry.header.dataset.muiViews = 'open';
        entry.button.setAttribute('aria-expanded', 'true');
        const rows = [...entry.row.querySelectorAll('button:not(:disabled)')];
        const target = backwards ? rows.at(-1) : rows.find(el => el.matches('[aria-selected=true],.an3WzG_viewsMoreActive')) || rows[0];
        target?.focus({preventScroll:true});
      };
      const syncMode = entry => {
        const chat = entry.row.querySelector(tabSelector);
        if (entry.chat !== chat) entry.chat?.removeAttribute('data-mui-mode');
        entry.chat = chat;
        if (!chat) return;
        const name = entry.header.querySelector('.an3WzG_headerActions .dscfja_label')?.textContent.trim();
        if (!name) { chat.removeAttribute('data-mui-mode'); return; }
        const zh = /[\u3400-\u9fff]/.test(chat.textContent) || doc.documentElement.lang.startsWith('zh');
        const mode = zh && !name.endsWith('模式') ? `${name}模式` : name;
        if (chat.dataset.muiMode !== mode) chat.dataset.muiMode = mode;
      };
      const sync = entry => {
        syncMode(entry);
        const active = entry.row.querySelector(`${tabSelector}[aria-selected=true]`);
        const more = entry.row.querySelector(moreSelector);
        const zh = (doc.documentElement.lang || win.navigator.language).toLowerCase().startsWith('zh') || /[\u3400-\u9fff]/.test(entry.row.textContent);
        const label = active?.textContent.trim() || more?.getAttribute('aria-label') || '';
        const title = `${zh ? '切换视图' : 'Switch view'}${label ? ` · ${label}` : ''}`;
        entry.button.title = title;
        entry.button.setAttribute('aria-label', entry.native ? `${entry.button.textContent} · ${title}` : title);
        const shown = active && active === entry.row.querySelector(tabSelector) ? '' : label;
        const caption = entry.native ? shown : label || (zh ? '视图' : 'Views');
        if (entry.label.textContent !== caption) entry.label.textContent = caption;
        if (current === entry && entry.selected !== active) close(true);
        entry.selected = active;
        if (current === entry) place(entry);
      };
      const remove = entry => {
        if (current === entry) close();
        entry.observer.disconnect();
        entry.resize?.disconnect();
        entry.chat?.removeAttribute('data-mui-mode');
        entry.button.removeEventListener('click',entry.click);
        entry.button.removeEventListener('keydown',entry.key);
        if (entry.native) entry.label.removeEventListener('click',entry.click);
        if (entry.native) {
          entry.button.classList.remove('mui-view-picker');
          for (const [key,value] of entry.saved) {
            if (value === null) entry.button.removeAttribute(key);
            else entry.button.setAttribute(key,value);
          }
        }
        entry.label.remove();
        entry.header.removeAttribute('data-mui-views');
        entry.row.style.removeProperty('--mui-view-left');
        mounted.delete(entry.header);
      };
      const mount = header => {
        const row = header.querySelector(rowSelector);
        const cluster = header.querySelector('.an3WzG_titleCluster');
        const crumbs = cluster?.querySelector('.an3WzG_crumbs');
        const old = mounted.get(header);
        const native = crumbs?.querySelector('span.an3WzG_crumbCurrent');
        if (old && old.row === row && old.native === native && old.label.parentNode === cluster && header.isConnected && row.querySelector(tabSelector)) { syncMode(old); return; }
        if (old) remove(old);
        if (!header.isConnected || !row?.querySelector(tabSelector) || !crumbs || crumbs.parentElement !== cluster) return;
        const button = native || doc.createElement('button');
        const saved = ['title','role','tabindex','aria-label','aria-expanded'].map(k=>[k,button.getAttribute(k)]);
        button.classList.add('mui-view-picker');
        if (native) { button.setAttribute('role','button'); button.tabIndex=0; }
        else button.type = 'button';
        button.setAttribute('aria-expanded','false');
        const label = native ? doc.createElement('span') : button;
        if (native) label.className='mui-view-caption';
        const entry = {header,row,button,label,native,saved};
        entry.click = () => current === entry ? close(true) : open(entry);
        entry.key = event => {
          if (native && (event.key==='Enter' || event.key===' ')) {
            event.preventDefault(); event.stopPropagation(); if (!event.repeat) entry.click(); return;
          }
          if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
          event.preventDefault();
          open(entry, event.key === 'ArrowUp');
        };
        button.addEventListener('click',entry.click);
        button.addEventListener('keydown',entry.key);
        // The caption is a sibling of the native button, so it needs the same toggle handler.
        if (native) label.addEventListener('click',entry.click);
        entry.observer = new win.MutationObserver(() => sync(entry));
        entry.observer.observe(header,{subtree:true,characterData:true});
        if (native) entry.observer.observe(native,{childList:true,characterData:true,subtree:true});
        entry.observer.observe(row, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-selected','aria-label']});
        if (win.ResizeObserver) {
          entry.resize = new win.ResizeObserver(() => { if (current === entry) place(entry); });
          entry.resize.observe(header);
        }
        mounted.set(header,entry);
        crumbs.after(label);
        header.dataset.muiViews = 'closed';
        sync(entry);
      };
      const outside = event => {
        if (!current || current.row.contains(event.target) || current.button.contains(event.target) || current.label.contains(event.target)) return;
        if (event.target.closest?.('.an3WzG_viewsMoreMenu') || (moreOpen(current) && event.target.closest?.('[role=menu]'))) return;
        close();
      };
      const clicked = event => {
        if (!current) return;
        if (current.row.contains(event.target) && event.target.closest(tabSelector)) close(true);
        // Two consecutive unpinned views both have no selected tab. Check whether
        // the native menu dismissed itself rather than relying on aria-selected.
        else if (event.target.closest?.('.an3WzG_viewsMoreMenu') && moreOpen(current)) {
          const entry = current;
          win.requestAnimationFrame(() => {
            if (current === entry && !moreOpen(entry)) close(true);
          });
        }
      };
      const keydown = event => {
        if (!current || moreOpen(current) || event.defaultPrevented) return;
        if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); close(true); return; }
        if (!current.row.contains(event.target)) return;
        const rows = [...current.row.querySelectorAll('button:not(:disabled)')];
        const i = rows.indexOf(event.target);
        const index = {ArrowUp:i-1, ArrowDown:i+1, Home:0, End:rows.length-1}[event.key];
        if (index === undefined || !rows.length) return;
        event.preventDefault();
        rows[(index + rows.length) % rows.length].focus();
      };
      const observer = new win.MutationObserver(records => {
        const dirty = new Set();
        for (const record of records) {
          const header = record.target.closest?.(headerSelector);
          if (header) dirty.add(header);
          for (const node of record.addedNodes) {
            if (node.nodeType !== 1) continue;
            if (node.matches(headerSelector)) dirty.add(node);
            else if (node.childElementCount && !header) node.querySelectorAll(headerSelector).forEach(h => dirty.add(h));
          }
        }
        for (const entry of mounted.values()) if (!entry.header.isConnected) remove(entry);
        dirty.forEach(mount);
      });
      doc.querySelectorAll(headerSelector).forEach(mount);
      observer.observe(doc.body,{childList:true,subtree:true});
      doc.addEventListener('pointerdown',outside,true);
      doc.addEventListener('focusin',outside,true);
      doc.addEventListener('keydown',keydown,true);
      doc.addEventListener('click',clicked,true);
      return () => {
        observer.disconnect();
        doc.removeEventListener('pointerdown',outside,true);
        doc.removeEventListener('focusin',outside,true);
        doc.removeEventListener('keydown',keydown,true);
        doc.removeEventListener('click',clicked,true);
        for (const entry of mounted.values()) remove(entry);
        style.remove();
      };
    }

    function NavigationUI({ t, useSessions, useWorkspaces }) {
      React.useEffect(() => installSidebarMotion(document), []);
      // The host drops folderActive when a project closes. Match the main session
      // directly, including on a switch between two collapsed workspaces.
      const current = useSessions(state => Object.values(state.byId).find(s => s.retainedBy?.mainView > 0)?.id);
      const workspace = useWorkspaces(state => current && state.items.find(w => w.sessionIds.includes(current))?.workspaceId);
      const selected = workspace ? `${wideNav} .wnFoaW_projectRow[data-row-key="workspace:${CSS.escape(workspace)}"]:not(:hover, .wnFoaW_menuOpen) {
        background-color: color-mix(in srgb, var(--dsw-alias-interactive-bg-hover) 62%, transparent);
      }` : '';
      const label = key => JSON.stringify(t(key)).replaceAll('<', '\\3c ');
      return React.createElement(React.Fragment, null, React.createElement(MinimalUI),
        React.createElement('style', null, `${guide} {
          --mui-workspace-label: ${label('guideWorkspace')};
          --mui-dev-label: ${label('guideDevelopment')};
          --mui-extra-label: ${label('guideOther')};
        } ${selected}`));
    }
    bootMark('factory:plugin-ready');
    // Fold the desktop's Windows caption menubar (应用 / 编辑) into one hamburger icon whose
    // dropdown offers both menus. The desktop preload mounts an open-shadow-DOM host
    // [data-windows-menu] into this document; we restyle it from the page without touching
    // host source. The original two buttons stay in place (same rect as the icon, invisible)
    // so their click handlers still open the real native popups; the icon's dropdown just
    // forwards to them.
    const CAPTION_MENU_STYLE = `
      /* The full-screen settings pages (usage, account) mark every other body child inert.
         The host is a body child, so it stays painted at z-index 1100 on top of that page
         while being unable to receive clicks: a visible but dead hamburger. Hide it for as
         long as the page holds it inert; the attribute disappears again when the page closes.
         The onboarding surface only inerts #root, so the menu there still works and stays. */
      /* Defensive only: no host revision seen so far sets inert on the caption host, but a
         modal opened by the desktop shell could, and an inert bar must not paint. */
      :host([inert]) { display: none !important; }
      [role=menubar] { position: relative !important; gap: 0 !important; }
      button[data-minimalui-caption-native] {
        position: absolute !important; left: 0 !important; top: 0 !important;
        width: 30px !important; height: 28px !important; min-width: 0 !important;
        padding: 0 !important; margin: 0 !important;
        opacity: 0 !important; pointer-events: none !important;
      }
      button[data-minimalui-caption-trigger] {
        position: relative; width: 30px; height: 28px; min-width: 30px;
        padding: 0; border: 0; border-radius: 6px; background: transparent;
        color: var(--dsw-alias-label-secondary, #c9ccd1);
        font: inherit; font-size: 0; cursor: default;
      }
      button[data-minimalui-caption-trigger]:hover,
      button[data-minimalui-caption-trigger][aria-expanded='true'] {
        background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.18));
        color: var(--dsw-alias-label-primary, #ffffff);
      }
      button[data-minimalui-caption-trigger]::before {
        content: ""; position: absolute; left: 50%; top: 50%;
        width: 14px; height: 2px; border-radius: 1px;
        background: currentColor; transform: translate(-50%, -50%);
        box-shadow: 0 -5px 0 currentColor, 0 5px 0 currentColor;
      }
      [data-minimalui-caption-panel] {
        position: absolute; top: calc(100% + 2px); left: 0; z-index: 100000;
        box-sizing: border-box; min-width: 176px; padding: 8px 0; border-radius: 16px;
        background: light-dark(#fff, #1f1f1f);
        color: light-dark(#1f1f1f, #e3e3e3);
        border: 1px solid light-dark(rgba(0,0,0,.06), rgba(255,255,255,.08));
        box-shadow: 0 6px 18px rgba(0,0,0,.25);
        font: 14px/20px "Segoe UI", system-ui, sans-serif;
      }
      [data-minimalui-caption-panel][hidden] { display: none !important; }
      .mrow {
        position: relative; display: flex; align-items: center; justify-content: space-between;
        gap: 24px; padding: 8px 24px; border-radius: 0;
        color: inherit; font: inherit; cursor: default; white-space: nowrap;
      }
      .mrow:hover, .mrow:focus-visible, .mrow[aria-expanded='true'] {
        background: light-dark(#f2f2f2, #3d3d3d);
      }
      .mrow:focus-visible { outline: 2px solid Highlight; outline-offset: -2px; }
      .mrow .mlabel { flex: 0 0 auto; }
      .mrow .arrow { font-size: 15px; line-height: 1; opacity: .65; }
    `;
    const CAPTION_DISMISS_DELAY_MS = 180;
    const CAPTION_PRESS_TIMEOUT_MS = 4000;

    function createCaptionMenuHandoff({ activeNative, openNative, close }) {
      let dismissedNative;
      let pendingClick;
      let pressedPointer;
      let dismissTimer;

      function reset() {
        clearTimeout(dismissTimer);
        dismissedNative = undefined;
        pendingClick = undefined;
        pressedPointer = undefined;
      }

      function deferDismiss() {
        clearTimeout(dismissTimer);
        // Bound the wait if a press leaves the window and never releases here.
        const delay = pressedPointer === undefined ? CAPTION_DISMISS_DELAY_MS : CAPTION_PRESS_TIMEOUT_MS;
        dismissTimer = setTimeout(close, delay);
      }

      function activate(target, row, pointerClick = false) {
        const active = activeNative();
        if (active) {
          // A reposted click can arrive before the preload reports dismissal.
          if (pointerClick) pendingClick = { active, target, row, time: Date.now() };
          return;
        }
        if (target === dismissedNative) {
          close();
          return;
        }
        reset();
        openNative(target, row);
      }

      return {
        activate,
        press(pointerId) {
          if (!activeNative() && !dismissedNative) return;
          pressedPointer = pointerId;
          if (dismissedNative) deferDismiss();
        },
        release(pointerId) {
          if (pressedPointer !== pointerId) return;
          pressedPointer = undefined;
          if (dismissedNative) deferDismiss();
        },
        closed(target) {
          // Keep the row under the pointer available for the outside press that
          // Chromium may repost to the window after dismissing its native popup.
          dismissedNative = target;
          const next = pendingClick;
          pendingClick = undefined;
          if (next?.active === target && Date.now() - next.time < CAPTION_PRESS_TIMEOUT_MS) {
            activate(next.target, next.row);
          } else {
            deferDismiss();
          }
        },
        reset,
      };
    }

    function installWindowsCaptionMenu() {
      if (typeof document === 'undefined') return () => {};
      let shadowObserver = null;
      let observedShadow = null;
      let nativeStateObserver = null;
      let langObserver = null;
      let styledHost = null;
      let wiredTrigger = null;
      let captionHandoff = null;
      // Restore the composer's focus and selection before handing Edit to the
      // desktop so native commands still target the original editor.
      let lastEditable = null;
      let lastSel = null;
      const captureEditable = (el) => {
        lastEditable = el;
        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
          lastSel = { start: el.selectionStart, end: el.selectionEnd, dir: el.selectionDirection };
        } else {
          const selection = document.getSelection();
          lastSel = selection && selection.rangeCount
            ? Array.from({ length: selection.rangeCount }, (_, i) => selection.getRangeAt(i).cloneRange())
            : [];
        }
      };
      const onFocusOut = (event) => {
        const target = event.composedPath()[0];
        if (target instanceof HTMLElement && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target.matches('[contenteditable="true"]'))) {
          captureEditable(target);
        }
      };
      document.addEventListener('focusout', onFocusOut, true);
      const restoreEditable = () => {
        if (lastEditable === null || !lastEditable.isConnected) return;
        try {
          lastEditable.focus({ preventScroll: true });
          if (lastEditable instanceof HTMLInputElement || lastEditable instanceof HTMLTextAreaElement) {
            if (lastSel && lastSel.start != null) lastEditable.setSelectionRange(lastSel.start, lastSel.end, lastSel.dir ?? undefined);
          } else if (Array.isArray(lastSel) && lastSel.length > 0) {
            const selection = document.getSelection();
            if (selection) {
              selection.removeAllRanges();
              for (const range of lastSel) selection.addRange(range);
            }
          }
        } catch (error) { /* selection restore is best-effort */ }
      };
      const closeHostPanel = (host) => {
        captionHandoff?.reset();
        const shadow = host?.shadowRoot;
        if (!shadow) return;
        shadow.querySelector('[data-minimalui-caption-panel]')?.setAttribute('hidden', '');
        shadow.querySelector('button[data-minimalui-caption-trigger]')?.setAttribute('aria-expanded', 'false');
      };
      // The bar's own label is the best name for the trigger; without one, follow the UI
      // language rather than freezing a Chinese label into an English session.
      const captionMenuLabel = (bar) => {
        const own = bar.getAttribute('aria-label');
        if (own) return own;
        const lang = (document.documentElement.lang || navigator.language || '').toLowerCase();
        return lang.startsWith('zh') ? '菜单' : 'Menu';
      };
      const wire = (host) => {
        const shadow = host.shadowRoot;
        if (shadow === null) return;
        const bar = shadow.querySelector('[role=menubar]');
        if (bar === null) return;
        let style = shadow.querySelector('style[data-minimal-ui-caption]');
        if (style === null) {
          style = document.createElement('style');
          style.setAttribute('data-minimal-ui-caption', '');
          shadow.appendChild(style);
        }
        // A desktop reload can preserve the preload's shadow root. Refresh its
        // stylesheet too, instead of silently keeping a previous plugin revision.
        if (style.textContent !== CAPTION_MENU_STYLE) style.textContent = CAPTION_MENU_STYLE;
        const natives = [...bar.querySelectorAll(':scope > button')]
          .filter((button) => !button.hasAttribute('data-minimalui-caption-trigger'));
        if (natives.length < 2) return;
        // Only the first two carry the app/edit menus. A bar that grows a third native
        // button keeps it visible instead of hiding a control nobody can reach from the
        // hamburger panel.
        for (const native of natives.slice(0, 2)) {
          native.setAttribute('data-minimalui-caption-native', '');
          // pointer-events:none does not take a control out of the Tab order: the first
          // Tab stop would land on an invisible button and Enter would open the native
          // menu. Park the original tabindex so cleanup can put it back.
          if (!native.hasAttribute('data-minimalui-caption-tabindex')) {
            native.setAttribute('data-minimalui-caption-tabindex', native.getAttribute('tabindex') ?? '');
          }
          native.tabIndex = -1;
        }
        const [appBtn, editBtn] = natives;
        let trigger = bar.querySelector(':scope > button[data-minimalui-caption-trigger]');
        // DOM listeners close over their original implementation. Replace a
        // surviving old trigger/panel once, keeping this installation's own nodes.
        if (trigger !== null && trigger !== wiredTrigger) {
          trigger.remove();
          bar.querySelector(':scope > [data-minimalui-caption-panel]')?.remove();
          trigger = null;
        }
        if (trigger === null) {
          trigger = document.createElement('button');
          trigger.type = 'button';
          trigger.setAttribute('data-minimalui-caption-trigger', '');
          trigger.setAttribute('role', 'menuitem');
          trigger.setAttribute('aria-haspopup', 'menu');
          trigger.setAttribute('aria-expanded', 'false');
          trigger.tabIndex = 0;
          bar.appendChild(trigger);
        }
        // Refreshed every pass: a desktop reload or a language switch changes the bar label
        // without recreating the trigger.
        const nextLabel = captionMenuLabel(bar);
        if (trigger.getAttribute('aria-label') !== nextLabel) trigger.setAttribute('aria-label', nextLabel);
        let panel = bar.querySelector(':scope > [data-minimalui-caption-panel]');
        if (panel === null) {
          panel = document.createElement('div');
          panel.setAttribute('data-minimalui-caption-panel', '');
          panel.setAttribute('role', 'menu');
          panel.setAttribute('hidden', '');
          bar.appendChild(panel);
        }
        if (!panel.id) panel.id = 'minimalui-caption-menu';
        trigger.setAttribute('aria-controls', panel.id);
        if (trigger.__minimaluiCaptionWired) return;
        wiredTrigger = trigger;
        trigger.__minimaluiCaptionWired = true;
        const close = () => closeHostPanel(host);
        const activeNative = () => natives.find((button) => button.getAttribute('aria-expanded') === 'true');
        let previousNative = activeNative();
        // Anchor the host's original popup at the row's right. The hidden button
        // reads its rect synchronously before asking the desktop to open the menu.
        const openNative = (target, row) => {
          if (!panel.isConnected || panel.hidden || !panel.contains(row)) return;
          if (target === editBtn) restoreEditable();
          try {
            const base = target.getBoundingClientRect();
            const dx = Math.round(panel.getBoundingClientRect().right - base.left);
            const dy = Math.round(row.getBoundingClientRect().top - base.bottom);
            target.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
            target.click();
          } finally {
            target.style.transform = '';
          }
        };
        captionHandoff?.reset();
        const handoff = createCaptionMenuHandoff({ activeNative, openNative, close });
        captionHandoff = handoff;
        const trackPress = (event) => {
          if (!panel.hidden && event.isPrimary && event.button === 0) handoff.press(event.pointerId);
        };
        const syncLabels = () => {
          const rows = [
            [(appBtn.textContent || '').trim() || '应用', appBtn],
            [(editBtn.textContent || '').trim() || '编辑', editBtn],
          ];
          panel.replaceChildren(...rows.map(([label, nativeTarget], index) => {
            const row = document.createElement('div');
            row.className = 'mrow';
            row.setAttribute('role', 'menuitem');
            row.setAttribute('aria-haspopup', 'menu');
            row.setAttribute('aria-expanded', 'false');
            row.tabIndex = 0;
            const lbl = document.createElement('span'); lbl.className = 'mlabel'; lbl.textContent = label;
            const arrow = document.createElement('span'); arrow.className = 'arrow'; arrow.textContent = '›';
            arrow.setAttribute('aria-hidden', 'true');
            row.append(lbl, arrow);
            row.addEventListener('pointerdown', trackPress);
            // Hover still only highlights the row. Only a complete click switches menus.
            row.addEventListener('click', (event) => {
              event.preventDefault();
              event.stopPropagation();
              handoff.activate(nativeTarget, row, event.detail > 0);
            });
            row.addEventListener('keydown', (event) => {
              if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handoff.activate(nativeTarget, row);
              } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const next = (index + (event.key === 'ArrowDown' ? 1 : rows.length - 1)) % rows.length;
                panel.querySelectorAll(':scope > .mrow')[next]?.focus();
              }
            });
            return row;
          }));
        };
        const open = () => {
          handoff.reset();
          syncLabels();
          panel.removeAttribute('hidden');
          trigger.setAttribute('aria-expanded', 'true');
        };
        const syncNativeState = () => {
          const active = activeNative();
          const rows = panel.querySelectorAll(':scope > .mrow');
          rows.forEach((row, index) => row.setAttribute('aria-expanded', String(natives[index] === active)));
          const ended = previousNative;
          previousNative = active;
          if (!active && ended && !panel.hidden) handoff.closed(ended);
        };
        nativeStateObserver?.disconnect();
        nativeStateObserver = new MutationObserver(syncNativeState);
        for (const native of natives) {
          nativeStateObserver.observe(native, { attributes: true, attributeFilter: ['aria-expanded'] });
        }
        trigger.addEventListener('pointerdown', trackPress);
        trigger.addEventListener('click', (event) => {
          event.preventDefault();
          event.stopPropagation();
          if (panel.hasAttribute('hidden')) open();
          else close();
        });
        trigger.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
            // Open on the keyboard too, and land on the first/last item. Preventing the
            // default stops the native button click from immediately toggling it shut again.
            event.preventDefault();
            open();
            const items = panel.querySelectorAll(':scope > .mrow');
            (event.key === 'ArrowUp' ? items[items.length - 1] : items[0])?.focus();
          } else if (event.key === 'Escape') {
            event.preventDefault();
            close();
            trigger.focus();
          }
        });
        close();
      };
      const apply = () => {
        const host = document.querySelector('div[data-windows-menu]');
        if (host === null) return;
        wire(host);
        styledHost = host;
        // A desktop reload can swap the whole bar, so keep the observer on the shadow root
        // that is current instead of the first one ever seen.
        if (shadowObserver === null || observedShadow !== host.shadowRoot) {
          shadowObserver?.disconnect();
          observedShadow = host.shadowRoot;
          const observed = host;
          shadowObserver = new MutationObserver(() => {
            if (!observed.isConnected) return;
            // Re-wire after any host update: the bar's aria-label may have changed while
            // the trigger itself survived. wire() is idempotent and refreshes the label.
            wire(observed);
          });
          if (observedShadow) {
            shadowObserver.observe(observedShadow, {
              childList: true, subtree: true, attributes: true, attributeFilter: ['aria-label'],
            });
          }
        }
      };
      apply();
      const bodyObserver = new MutationObserver(() => apply());
      if (document.body !== null) bodyObserver.observe(document.body, { childList: true });
      // A language switch updates <html lang>; the caption trigger is inside the desktop's
      // shadow root, so bodyObserver cannot see it. Re-apply the label on lang changes too.
      langObserver = new MutationObserver(() => apply());
      if (document.documentElement) {
        langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      }
      // Click outside / Escape closes the dropdown; composedPath keeps it correct even
      // though the menu lives inside the desktop preload's shadow root.
      const onPointer = (event) => {
        if (styledHost === null || !styledHost.isConnected) return;
        if (event.composedPath().includes(styledHost)) return;
        closeHostPanel(styledHost);
      };
      const onPointerEnd = (event) => captionHandoff?.release(event.pointerId);
      const onKey = (event) => {
        if (event.key === 'Escape' && styledHost !== null && styledHost.isConnected) closeHostPanel(styledHost);
      };
      document.addEventListener('pointerdown', onPointer, true);
      document.addEventListener('pointerup', onPointerEnd, true);
      document.addEventListener('pointercancel', onPointerEnd, true);
      document.addEventListener('keydown', onKey, true);
      return () => {
        bodyObserver.disconnect();
        if (shadowObserver !== null) shadowObserver.disconnect();
        langObserver?.disconnect();
        langObserver = null;
        observedShadow = null;
        nativeStateObserver?.disconnect();
        captionHandoff?.reset();
        document.removeEventListener('pointerdown', onPointer, true);
        document.removeEventListener('pointerup', onPointerEnd, true);
        document.removeEventListener('pointercancel', onPointerEnd, true);
        document.removeEventListener('keydown', onKey, true);
        document.removeEventListener('focusout', onFocusOut, true);
        if (styledHost !== null && styledHost.isConnected) {
          const shadow = styledHost.shadowRoot;
          shadow?.querySelector('style[data-minimal-ui-caption]')?.remove();
          shadow?.querySelector('button[data-minimalui-caption-trigger]')?.remove();
          shadow?.querySelector('[data-minimalui-caption-panel]')?.remove();
          for (const native of shadow?.querySelectorAll('button[data-minimalui-caption-native]') ?? []) {
            const tabindex = native.getAttribute('data-minimalui-caption-tabindex');
            if (tabindex !== null) {
              if (tabindex === '') native.removeAttribute('tabindex');
              else native.setAttribute('tabindex', tabindex);
              native.removeAttribute('data-minimalui-caption-tabindex');
            }
            native.removeAttribute('data-minimalui-caption-native');
          }
        }
      };
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        try {
        bootMark('apply:enter', [typeof ctx.slots, typeof ctx.slots?.inject, typeof ctx.get, typeof ctx.effect, typeof ctx.locale?.register].join(','));
        ctx.effect(() => installUserMetaReveal());
        ctx.effect(() => installReadBody(document));
        ctx.effect(() => installInputMotion(document));
        ctx.effect(() => installReadProcess(document));
        ctx.effect(() => installReadTabs(document));
        ctx.effect(() => installTaskNotifications(document));
        // Both sidebars open at their narrowest allowed width, and the resize handles
        // stay live: only the layout store's untouched startup values are replaced.
        ctx.effect(() => {
          let timer = 0;
          let tries = 0;
          bootMark('step:1-sidebar');
          const settle = () => {
            timer = 0;
            const declared = ctx.slots.entries('root')[0]?.store;
            const handle = typeof declared === 'function' ? declared() : declared;
            const instance = handle?.create?.();
            const layoutInfo = instance?.getSnapshot?.()?.layoutInfo;
            if (!layoutInfo || typeof instance.actions?.setSidebar !== 'function') {
              if (++tries < 100) timer = setTimeout(settle, 100);
              return;
            }
            if (layoutInfo.sidebar === 280) instance.actions.setSidebar(264);
            if (layoutInfo.rightbar === null) instance.actions.setRightbar(300);
          };
          settle();
          return () => {
            if (timer) clearTimeout(timer);
          };
        });
        bootMark('step:2-locale');
        for (const [language, dict] of Object.entries(dictionaries)) {
          ctx.effect(() => ctx.locale.register(statsNamespace, language, dict));
        }
        // Keep the sidebar toggle in step with the host palette, including the case
        // where the preference is "system" and only the OS flips the resolved scheme.
        // theme is probed rather than injected: a hard inject would keep this plugin's
        // activation open until the service exists, and the whole client boot waits on it.
        ctx.effect(() => {
          let timer = 0;
          let tries = 0;
          let release = null;
          bootMark('step:3-theme-probe');
          const adopt = (snapshot) => {
            const next = snapshot?.active?.colorScheme === 'dark' ? 'dark' : 'light';
            if (next === resolvedScheme) return;
            resolvedScheme = next;
            for (const watcher of schemeWatchers) watcher(next);
          };
          const find = () => {
            timer = 0;
            const theme = peekService(ctx, 'theme');
            if (theme === void 0) {
              if (++tries < 50) timer = setTimeout(find, 200);
              return;
            }
            adopt(theme.getTheme());
            release = ctx.on('theme/change', adopt);
          };
          find();
          return () => {
            if (timer) clearTimeout(timer);
            if (typeof release === 'function') release();
          };
        });
        bootMark('step:4-footer-cell');
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action', id: 'local-minimal-ui-theme-toggle', order: 10,
          locale: statsNamespace,
          inject: () => ({
            setTheme: (id) => {
              const theme = peekService(ctx, 'theme');
              if (theme && typeof theme.setTheme === 'function') theme.setTheme(id);
            },
          }),
        }, ThemeToggle));
        bootMark('step:5-overlay-cell');
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay', id: 'local-minimal-ui', order: -100, locale: statsNamespace,
        }, NavigationUI));
        ctx.slots.inject('settings.general.group.notifications.item', () => ctx.slots.register({
          name: 'settings.general.group.notifications.item', id: 'local-minimal-ui-task-notify', order: 10,
          locale: statsNamespace,
        }, TaskNotifySetting));
        bootMark('step:6-stats-cell');
        ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
          name: 'conversation.input.right', id: 'local-minimal-ui-stats', order: 100,
          locale: statsNamespace,
        }, StatsToolbar));
        // Its own cell: a shipped id is not replaceable from another plugin.
        bootMark('step:7-dock-cells');
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock', id: 'local-minimal-ui-todo', order: 0,
          locale: statsNamespace,
        }, TodoPanel));
        // Renders nothing: it only adds the affordance inside the target message row.
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock', id: 'local-minimal-ui-edit', order: 6,
          locale: statsNamespace,
        }, EditAffordance));
        // Renders nothing: it folds each edited-files card in the transcript.
        ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
          name: 'conversation.input.dock', id: 'local-minimal-ui-changes', order: 7,
          locale: statsNamespace,
        }, ChangesFold));
        // One observer covers all session headers, including panes without a composer.
        ctx.effect(() => installHeaderCounts(document));
        // Resolve the session controller exactly as the host's slash-menu entry does.
        // A missing/retained-less scope must not break the dock: fall back to no controller.
        // Both services are probed for the same reason; the composer can mount long after
        // this plugin, and ctx.inject would hold activation until they appear.
        ctx.effect(() => {
          let timer = 0;
          let tries = 0;
          let disposeSlot = null;
          const find = () => {
            timer = 0;
            bootMark('step:8-input-probe');
            const inputTriggers = peekService(ctx, 'inputTriggers');
            const sessions = peekService(ctx, 'sessions');
            if (inputTriggers === void 0 || sessions === void 0) {
              if (++tries < 50) timer = setTimeout(find, 200);
              return;
            }
            disposeSlot = ctx.slots.inject('conversation.input.dock', () => ctx.slots.register({
              name: 'conversation.input.dock', id: 'local-minimal-ui-command-toggle', order: 9,
              inject: (sessionId) => {
                try {
                  return { controller: inputTriggers.sessionOf(sessions.scope(sessionId)) };
                } catch {
                  return { controller: null };
                }
              },
            }, CommandMenuToggle));
          };
          find();
          return () => {
            if (timer) clearTimeout(timer);
            if (typeof disposeSlot === 'function') disposeSlot();
          };
        });
        // Restore the pre-open reading position after the host folds a work or reasoning block.
        ctx.effect(() => installTranscriptAnchor(document));
        // Collapse the desktop Windows caption menubar (应用 / 编辑) into one hamburger icon.
        ctx.effect(() => installWindowsCaptionMenu());
        bootMark('apply:exit');
        } catch (minimalUiError) {
          bootMark('apply:throw ' + describeError(minimalUiError));
          throw minimalUiError;
        }
      },
    };
  },
});
