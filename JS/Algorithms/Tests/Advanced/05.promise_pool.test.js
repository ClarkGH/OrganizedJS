const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { runWithLimit } = load('Advanced/05.promise_pool.js');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Makes tasks that record how many are running at once and how many ever started.
function tracker() {
    const stats = { running: 0, most: 0, started: 0 };
    const task = (ms, value, fail = false) => async () => {
        stats.started += 1;
        stats.running += 1;
        stats.most = Math.max(stats.most, stats.running);
        await sleep(ms);
        stats.running -= 1;
        if (fail) throw new Error(value);
        return value;
    };
    return { stats, task };
}

test('the header example: results in task order, not finish order', async () => {
    const { stats, task } = tracker();
    const result = await runWithLimit([task(30, 'a'), task(10, 'b'), task(20, 'c')], 2);
    assert.deepEqual(result, ['a', 'b', 'c']);
    assert.equal(stats.most, 2);
});

test('no tasks resolves to an empty array', async () => {
    assert.deepEqual(await runWithLimit([], 3), []);
});

test('never runs more than the limit', async () => {
    const { stats, task } = tracker();
    const tasks = Array.from({ length: 12 }, (_, i) => task(5 + (i % 3) * 5, i));
    const result = await runWithLimit(tasks, 3);
    assert.deepEqual(result, Array.from({ length: 12 }, (_, i) => i));
    assert.equal(stats.most, 3);
});

test('a limit of 1 runs them one at a time', async () => {
    const { stats, task } = tracker();
    await runWithLimit([task(5, 1), task(5, 2), task(5, 3)], 1);
    assert.equal(stats.most, 1);
});

test('a limit bigger than the task count runs them all at once', async () => {
    const { stats, task } = tracker();
    await runWithLimit([task(10, 1), task(10, 2)], 10);
    assert.equal(stats.most, 2);
});

test('rejects with the first error and starts nothing new', async () => {
    const { stats, task } = tracker();
    const tasks = [task(10, 'boom', true), task(40, 'slow'), task(5, 'x'), task(5, 'y'), task(5, 'z')];
    await assert.rejects(runWithLimit(tasks, 2), { message: 'boom' });
    await sleep(80);
    assert.equal(stats.started, 2);
});
