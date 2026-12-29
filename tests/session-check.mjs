import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');

// ---- Edit old message action: never overwrite a live draft ----
const editStart = source.indexOf('    const editableByChat =');
const editEnd = source.indexOf('    // The shipped edited-files card', editStart);
assert.ok(editStart >= 0 && editEnd > editStart, 'EditAffordance source block');
const CreateElement = (type, props, ...children) => ({ type, props: props ?? {}, children });
const Edit = vm.runInNewContext(source.slice(editStart, editEnd) + '\nEditAffordance', {
  React: { createElement: CreateElement },
});
const user = { kind: 'user', visibility: 'visible', data: { messageId: 'm1', content: [{ type: 'text', text: 'previous question' }] } };
const assistant = { kind: 'assistant', visibility: 'visible' };
const chat = (reason = 'error', items = [user, assistant]) => ({
  order: items.map((_, i) => 'n' + i),
  nodes: { get: key => items[Number(key.slice(1))] },
  timeline: { turns: new Map([[1, { status: 'closed', start: { seq: 1 }, end: { seq: 2, data: { reason: { kind: reason } } } }]]) },
});
const t = key => key;
let draft = '';
let draftRev = 0;
const actions = { insertText(value, span) {
  assert.equal(span.start, 0);
  assert.equal(span.end, 0);
  if (span.draftRev !== draftRev) return false;
  draft = value;
  draftRev++;
  return true;
} };
const withInput = input => Edit({ messageId: 'm1', useChat: select => select(chat()),
  useInput: select => select({ draftRev, phase: 'plain', draft: '', attachmentIds: [], ...input }), inputActions: actions, t });
const shown = withInput({});
assert.equal(shown.type, 'button');
shown.props.onClick();
assert.equal(draft, 'previous question');
for (const input of [{ draft: 'my unsent draft' }, { draft: ' ' }, { attachmentIds: ['file'] },
  { phase: 'sending' }, { phase: 'adjudicating' }, { phase: 'submitting' }]) assert.equal(withInput(input).props.disabled, true);
const stale = withInput({});
draftRev++;
draft = 'my unsent draft';
stale.props.onClick();
assert.equal(draft, 'my unsent draft', 'click raced with typing');
const busy = withInput({ draft });
busy.props.onClick();
assert.equal(draft, 'my unsent draft');
assert.equal(Edit({ messageId: 'm1', useChat: select => select(chat('completed')), useInput: select => select({ draft: '', attachmentIds: [] }), inputActions: actions, t }), null);

const render = (state, messageId = 'm1') => Edit({ messageId, useChat: fn => fn(state), useInput: fn => fn({}), inputActions: actions, t });
const long = chat('error', Array.from({ length: 1000 }, (_, i) => i % 10 ? assistant : { ...user, data: { ...user.data, messageId: `m${i / 10}` } }));
const get = long.nodes.get;
let reads = 0;
long.nodes.get = key => { reads++; return get(key); };
for (let i = 0; i < 100; i++) assert.equal(Boolean(render(long, `m${i}`)), i === 99);
assert.equal(reads, 10, 'scan the tail just once across all 100 actions');
assert.equal(render({ ...long, timeline: chat('completed').timeline }, 'm99'), null);
assert.equal(render(chat('error', [user, { kind: 'steering' }])), null);
assert.ok(render(chat('completed', [user, { ...assistant, visibility: 'hidden' }])));

// ---- Completion notifications follow the session status service, not chat DOM ----
const notifyStart = source.indexOf('    function installTaskNotifications(');
const notifyEnd = source.indexOf('    function TaskNotifySetting', notifyStart);
assert.ok(notifyStart >= 0 && notifyEnd > notifyStart, 'installTaskNotifications source block');
let snapshot = new Map([['s', { running: true, pendingInteraction: undefined }]]);
let listener = null;
const service = { getSnapshot: () => snapshot, subscribe: fn => { listener = fn; return () => { listener = null; }; } };
const notices = [];
const background = { defaultView: {}, visibilityState: 'hidden', hasFocus: () => false, documentElement: {} };
const install = vm.runInNewContext(source.slice(notifyStart, notifyEnd) + '\ninstallTaskNotifications', {
  sendTaskNotification: (doc, kind) => notices.push(kind),
});
const stop = install(background, service);
assert.equal(typeof stop, 'function');
listener(); // baseline after installing
assert.deepEqual(notices, [], 'no notification for an already-finished/initial snapshot');
snapshot = new Map([['s', { running: false }]]);
listener();
assert.deepEqual(notices, ['done']);
snapshot = new Map([['s', { running: true, pendingInteraction: { kind: 'question', key: 'q1' } }]]);
listener();
listener();
assert.deepEqual(notices, ['done', 'question']);
snapshot = new Map([['s', { running: false, pendingInteraction: { kind: 'question', key: 'q1' } }]]);
listener();
snapshot = new Map([['s', { running: false }]]);
listener();
assert.deepEqual(notices, ['done', 'question'], 'a pending question suppresses the duplicate completion notice');
const update = running => { snapshot = new Map([['s', { running }]]); listener(); };
notices.length = 0;
update(true); update(undefined); update(true);
assert.deepEqual(notices, []);
update(false); update(false);
assert.deepEqual(notices, ['done']);
update(true); update(undefined); update(false);
assert.deepEqual(notices, ['done', 'done']);
update(true); snapshot = new Map(); listener(); update(false);
assert.equal(notices.length, 2, 'unloading a session is not completion');
notices.length = 0;
const pending = (kind, key) => ({ pendingInteraction: { kind, key } });
snapshot = new Map([['s', pending('approval', 'shared')], ['b', pending('plan-review', 'shared')]]);
listener();
snapshot = new Map([['s', pending('approval', 'shared')], ['b', pending('plan-review', 'shared')]]);
listener();
assert.deepEqual(notices, ['approval', 'plan'], 'deduplication respects session identity and stable keys');
stop();
assert.equal(listener, null);

console.log('Edit-draft protection and session-status notifications: passed.');
