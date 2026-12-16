// The guide-fold experiment (0.10.63–0.11.15) was removed on request in 0.11.16.
// Check that no half of the old feature survives: no flag, probe, style or menu cell.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
assert.doesNotMatch(source, /GUIDE_FOLD_ENABLED|foldedKinds|foldedStyle|refreshFoldedKinds|FoldedGuideRows|guide-fold/,
  'guide fold code must stay removed');
assert.doesNotMatch(source, /sidebar\.right\.tab\.guide\.actions/,
  'the guide actions cell must not be registered');

console.log('Guide-fold removal, no stale code or cell: passed.');
