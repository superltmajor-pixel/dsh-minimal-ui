// Regression checks for the composer seat hold that keeps the transcript still while the
// composer folds and unfolds — without a browser or a mock DOM.
//
// Folding shrinks the composer inside the transcript's scroll box. Where the transcript sits
// on the floor of a scrollable column the browser clamps scrollTop by the fold delta and the
// whole conversation slides; unfolding pushes it back. The client therefore holds the seat at
// its exact current height across the change and repairs, in the same frame, whatever a clamp
// still swallowed. These checks pin the arithmetic of that repair and the order of the two
// steps that make it work.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const start = source.indexOf('    function foldScrollLoss(');
const end = source.indexOf('    function installCaretQuiet(', start);
assert.ok(start >= 0 && end > start, 'fold scroll loss rule must be present in the client');
const foldScrollLoss = runInNewContext(source.slice(start, end) + '\nfoldScrollLoss', {});

test('a fold that clamps nothing needs no repair', () => {
  assert.equal(foldScrollLoss(420, 420), 0);
  // Scrolled further down (or grown) — the view moved the way the user wanted.
  assert.equal(foldScrollLoss(420, 480), 0);
});

test('a clamped fold reports exactly the height it swallowed', () => {
  assert.equal(foldScrollLoss(420, 373), 47);
  assert.equal(foldScrollLoss(1200, 1136), 64);
  assert.equal(foldScrollLoss(96, 0), 96);
});

test('sub-pixel movement is not worth a repair', () => {
  assert.equal(foldScrollLoss(420, 419.6), 0);
  assert.ok(foldScrollLoss(420, 419.4) > 0);
});

test('the seat is held before the fold marker flips', () => {
  const syncStart = source.indexOf('      const sync = (editor) => {');
  const syncEnd = source.indexOf('      const onInput = ', syncStart);
  assert.ok(syncStart >= 0 && syncEnd > syncStart, 'sync must be present in the client');
  const body = source.slice(syncStart, syncEnd);
  const hold = body.indexOf('holdSeat(card, seat, wantCollapsed)');
  const marker = body.indexOf("card.setAttribute('data-minimalui-collapsed', '')");
  assert.ok(hold >= 0, 'sync must hold the seat');
  assert.ok(marker > hold, 'the hold must run before the fold marker flips');
});

test('a same-frame repair hands the lost height back and restores the position', () => {
  assert.match(source, /new ResizeObserver\(/);
  assert.match(source, /foldWindows\.set\(scroller, \{ top: scroller\.scrollTop/);
  assert.match(source, /scroller\.scrollTop = span\.top;/);
  assert.match(source, /seat\.style\.minHeight = \(seat\.getBoundingClientRect\(\)\.height \+ lost\) \+ 'px';/);
});

test('the reservation is released when the transcript can absorb the fold', () => {
  assert.match(source, /const settleSeat = \(card, seat\) => \{/);
  assert.match(source, /if \(!foldScrollLoss\(top, scroller\.scrollTop\)\) return;/);
  assert.match(source, /seat\.style\.minHeight = held;/);
});
