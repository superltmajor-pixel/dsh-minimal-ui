// Regression checks for the real switch logic, without a desktop window or mock DOM.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
const start = source.indexOf('    const CAPTION_DISMISS_DELAY_MS = ');
const end = source.indexOf('    function installWindowsCaptionMenu() {', start);
assert.ok(start >= 0 && end > start, 'handoff helper must be present in the client');
const handoffSource = source.slice(start, end) + '\ncreateCaptionMenuHandoff';

function fixture() {
  let now = 0;
  let timerId = 0;
  const timers = new Map();
  let active;
  let hidden = false;
  const opened = [];
  const createHandoff = runInNewContext(handoffSource, {
    Date: { now: () => now },
    setTimeout(callback, delay) {
      const id = ++timerId;
      timers.set(id, { callback, at: now + delay });
      return id;
    },
    clearTimeout(id) { timers.delete(id); },
  });
  const handoff = createHandoff({
    activeNative: () => active,
    openNative(target, row) {
      assert.equal(active, undefined, 'native popups must never overlap');
      assert.equal(hidden, false, 'the row must still be available when opening the popup');
      assert.equal(row, `${target}-row`);
      active = target;
      opened.push(target);
    },
    close() {
      handoff.reset();
      hidden = true;
    },
  });
  return {
    handoff,
    opened,
    get hidden() { return hidden; },
    activate(target, pointerClick = true) { handoff.activate(target, `${target}-row`, pointerClick); },
    nativeClosed() {
      const ended = active;
      assert.ok(ended, 'a native popup must be open');
      active = undefined;
      if (!hidden) handoff.closed(ended);
    },
    elapsed(ms) {
      const end = now + ms;
      while (true) {
        const next = [...timers].filter(([, timer]) => timer.at <= end)
          .sort(([, left], [, right]) => left.at - right.at)[0];
        if (!next) break;
        const [id, { at, callback }] = next;
        now = at;
        timers.delete(id);
        callback();
      }
      now = end;
    },
  };
}

for (const [from, to] of [['application', 'edit'], ['edit', 'application']]) {
  test(`${from} to ${to} when dismissal arrives before the click`, () => {
    const f = fixture();
    f.activate(from);
    f.nativeClosed();
    f.elapsed(150);
    assert.equal(f.hidden, false, 'do not expose the control under the other row');
    f.handoff.press(1);
    f.elapsed(250);
    assert.equal(f.hidden, false, 'keep the press target until release');
    assert.deepEqual(f.opened, [from], 'press alone cannot switch');
    f.handoff.release(1);
    f.activate(to);
    f.elapsed(5000);
    assert.equal(f.hidden, false, 'the old timer cannot close the new menu');
    assert.deepEqual(f.opened, [from, to]);
  });

  test(`${from} to ${to} when the click arrives before dismissal`, () => {
    const f = fixture();
    f.activate(from);
    f.handoff.press(1);
    f.handoff.release(1);
    f.activate(to);
    assert.deepEqual(f.opened, [from]);
    f.nativeClosed();
    f.elapsed(5000);
    assert.equal(f.hidden, false);
    assert.deepEqual(f.opened, [from, to]);
  });
}

test('a press that began before dismissal stays available through release', () => {
  const f = fixture();
  f.activate('edit');
  f.handoff.press(1);
  f.nativeClosed();
  f.elapsed(250);
  assert.equal(f.hidden, false);
  f.handoff.release(1);
  f.activate('application');
  assert.deepEqual(f.opened, ['edit', 'application']);
});

test('a second click on the same row dismisses instead of reopening', () => {
  for (const callbackFirst of [true, false]) {
    const f = fixture();
    f.activate('edit');
    if (callbackFirst) f.nativeClosed();
    f.activate('edit');
    if (!callbackFirst) f.nativeClosed();
    assert.equal(f.hidden, true);
    assert.deepEqual(f.opened, ['edit']);
  }
});

test('ordinary native dismissal closes the parent without reopening a menu', () => {
  const f = fixture();
  f.activate('application');
  f.nativeClosed();
  f.elapsed(180);
  assert.equal(f.hidden, true);
  assert.deepEqual(f.opened, ['application']);
});

test('a canceled or lost press cannot strand the parent menu', () => {
  for (const release of [true, false]) {
    const f = fixture();
    f.activate('application');
    f.handoff.press(1);
    f.nativeClosed();
    f.handoff.release(2);
    f.elapsed(250);
    assert.equal(f.hidden, false, 'an unrelated pointer cannot end the press');
    if (release) f.handoff.release(1);
    f.elapsed(release ? 180 : 4000);
    assert.equal(f.hidden, true);
    assert.deepEqual(f.opened, ['application']);
  }
});

test('closing or disposing clears queued clicks and timers', () => {
  const f = fixture();
  f.activate('edit');
  f.activate('application');
  f.handoff.reset();
  f.nativeClosed();
  f.handoff.reset();
  f.elapsed(5000);
  assert.equal(f.hidden, false, 'no timer fires after reset');
  assert.deepEqual(f.opened, ['edit']);
});

test('keys received while native is open and stale clicks do not queue a later switch', () => {
  for (const pointerClick of [true, false]) {
    const f = fixture();
    f.activate('edit');
    f.activate('application', pointerClick);
    f.elapsed(pointerClick ? 4000 : 0);
    f.nativeClosed();
    f.elapsed(180);
    assert.equal(f.hidden, true);
    assert.deepEqual(f.opened, ['edit']);
  }
});
