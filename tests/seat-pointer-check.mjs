// The takeover composer seat is click-through so its transparent padding stops painting the
// gradient veil over the transcript, but the host mounts business takeovers (the ask-user
// question card, the plan review) as siblings of the composer stack inside that same seat.
// A seat-wide `pointer-events: none` therefore made those panels visible yet unclickable, so
// the stylesheet must re-enable pointer events on the seat's direct children.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const seat = source.search(/\$\{activeComposerSeat\} \{[^}]*pointer-events: none/);
const children = source.search(/\$\{activeComposerSeat\} > \* \{[^}]*pointer-events: auto/);
assert.ok(seat >= 0, 'the takeover seat must stay click-through');
assert.ok(children >= 0, 'the seat children must stay clickable');
assert.ok(children > seat, 'the seat rule must come before the child rule');
// The composer stack keeps its own rule; the child rule must not replace it.
assert.match(source, /\$\{activeComposerSeat\} \.an3WzG_composerStack \{[^}]*pointer-events: auto/,
  'the composer stack must keep its own pointer-events rule');
assert.match(source, /pointer-events: auto/, 'pointer events must be restored');
console.log('Takeover seat: click-through seat with live children: passed.');
