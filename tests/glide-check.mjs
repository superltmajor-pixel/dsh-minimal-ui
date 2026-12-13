// Secondary pages (menus, listboxes, tab bars and the settings dialog's left nav) reuse the
// same sliding hover highlight as the two sidebars. The row paint lives in a `::before` layer
// so only the fill travels; the row keeps its own radius, text and padding, so nothing shifts.
// The motion itself is JS (Web Animations on a pseudo-element), so this check guards the
// contract the JS depends on: which rows and lists participate, that the host's own hover
// background is neutralised for exactly the non-disabled rows, and that the JS row/list
// selectors extend the sidebar ones instead of replacing them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');

// 1. Semantic-role selectors, never host hash class names.
assert.match(source, /const glideList = ':is\(\[role="menu"\], \[role="listbox"\], \[role="tablist"\], \[role="dialog"\] nav\)'/,
  'glideList must cover menu, listbox, tablist and the settings dialog nav');
assert.match(source, /const glideRow = ':is\(\[role="menuitem"\], \[role="menuitemcheckbox"\], \[role="menuitemradio"\], \[role="option"\], \[role="tab"\], \[role="dialog"\] nav button\)'/,
  'glideRow must cover the menu/listbox/tab roles and settings nav buttons');

// 2. The paint is a pseudo-element sized to the row, so geometry never changes.
assert.match(source, /\$\{glideRow\} \{ position: relative; isolation: isolate; \}/,
  'glide rows must establish a positioning and stacking context for the ::before layer');
assert.match(source, /\$\{glideList\} \$\{glideRow\}::before \{[^}]*border-radius: inherit/,
  'the ::before fill must inherit the row radius');
assert.match(source, /\$\{glideList\} \$\{glideRow\}::before \{[^}]*background: var\(--dsw-alias-interactive-bg-hover\)/,
  'the ::before fill must use the host hover token');

// 3. Shown on hover or keyboard focus, host background neutralised only for enabled rows.
assert.match(source, /\$\{glideList\} \$\{glideRow\}:is\(:hover, :focus-visible\)::before \{ opacity: 1; \}/,
  'hover and keyboard focus must reveal the fill');
assert.match(source, /\$\{glideList\} \$\{glideRow\}:hover:not\(:disabled, \[aria-disabled="true"\]\) \{ background-color: transparent; \}/,
  'the host hover background must be neutralised, but not on disabled rows');
assert.match(source, /\$\{glideList\} \$\{glideRow\}:disabled::before, \$\{glideList\} \$\{glideRow\}\[aria-disabled="true"\]::before \{ opacity: 0; \}/,
  'disabled rows must never paint the fill');

// 4. The JS animator must extend the sidebar row/list sets, not replace them.
const rowClosest = source.search(/event\.target\.closest\?\.\(`\$\{guideRow\}, \$\{navRow\}, \$\{glideRow\}, \$\{readingRow\}`\)/);
const listClosest = source.search(/row\?\.closest\(`\$\{guide\}, \$\{wideNav\} \.wtg9ga_scrollArea, \$\{glideList\}, \[data-changed-files\] \.HOHHba_list`\)/);
assert.ok(rowClosest >= 0, 'installSidebarMotion must match glide rows alongside sidebar rows');
assert.ok(listClosest >= 0, 'installSidebarMotion must match glide lists alongside the sidebar lists');
assert.ok(rowClosest < listClosest, 'the row lookup must come before the list lookup');

// Table rows are not list items: their fill belongs to the row, so the list is the table body and
// the paint goes on the first cell (a `tr` pseudo-element would add a phantom column).
assert.match(source, /const table = row\?\.localName === 'tr';/,
  'table rows must be detected before resolving the list');
assert.match(source, /const list = table \? row\.parentElement : row\?\.closest\(/,
  'table rows must resolve their list to the table body');
assert.match(source, /play\(table \? row\.cells\[0\] : row,/,
  'the travelling fill must be painted on the first cell of a table row');

// 5. Reduced motion falls back to a static state instead of animating.
assert.match(source, /if \(reduce\.matches \|\| event\.buttons\) return;/,
  'reduced motion and dragging must skip the animated glide');

console.log('Secondary-page glide: semantic rows, inherited fill, neutralised host hover: passed.');
