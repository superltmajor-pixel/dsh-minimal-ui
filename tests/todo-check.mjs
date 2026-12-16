// The old task-panel close-button implementation was replaced by the compact task
// progress row in 0.11.9–0.11.16.  Keep a source-level guard for its current shape.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8');
assert.ok(source.includes('function TodoProgress('), 'the task progress row must be present');
assert.ok(source.includes('.minimalui-todo-inline'), 'the inline task progress row must be styled');
assert.ok(source.includes("'data-minimalui-todo-owner': ''"), 'the replacement must still own the host panel');
assert.ok(!source.includes('TodoPanelWithDismiss'), 'the dismissed task-panel component must be gone');
assert.ok(!source.includes('minimalui-todo-close'), 'the removed close button must not leave code behind');

console.log('Task progress row, ownership and removed close button: passed.');
