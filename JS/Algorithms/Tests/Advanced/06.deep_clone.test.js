const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { deepClone } = load('Advanced/06.deep_clone.js');

test('the header examples', () => {
    const a = { n: 1, list: [1, { x: 2 }], when: new Date(0) };
    const b = deepClone(a);
    b.list[1].x = 99;
    assert.equal(a.list[1].x, 2);
    assert.notEqual(b.when, a.when);
    assert.equal(b.when.getTime(), 0);

    const loop = { name: 'loop' };
    loop.self = loop;
    const c = deepClone(loop);
    assert.equal(c.self, c);
    assert.notEqual(c, loop);
});

test('primitives come back as they are', () => {
    [0, -1, 'hi', true, null, undefined].forEach((value) => {
        assert.equal(deepClone(value), value);
    });
});

test('arrays stay arrays and are copied all the way down', () => {
    const a = [[1, 2], [3, [4]]];
    const b = deepClone(a);
    assert.ok(Array.isArray(b) && Array.isArray(b[1][1]));
    assert.deepEqual(b, a);
    assert.notEqual(b[1][1], a[1][1]);
});

test('Map and Set contents are copied, not shared', () => {
    const inner = { x: 1 };
    const a = { m: new Map([['k', inner]]), s: new Set([inner]) };
    const b = deepClone(a);
    assert.ok(b.m instanceof Map && b.s instanceof Set);
    assert.equal(b.m.get('k').x, 1);
    assert.notEqual(b.m.get('k'), inner);
    assert.notEqual([...b.s][0], inner);
});

test('an object used twice is still one object in the copy', () => {
    const shared = { v: 1 };
    const a = { left: shared, right: shared };
    const b = deepClone(a);
    assert.equal(b.left, b.right);
    assert.notEqual(b.left, shared);
});

test('a cycle through an array', () => {
    const a = { items: [] };
    a.items.push(a);
    const b = deepClone(a);
    assert.equal(b.items[0], b);
});
