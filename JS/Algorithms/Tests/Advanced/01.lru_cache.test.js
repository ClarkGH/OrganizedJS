const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { createLRUCache } = load('Advanced/01.lru_cache.js');

test('the header example', () => {
    const cache = createLRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    assert.equal(cache.get(1), 1);
    cache.put(3, 3);
    assert.equal(cache.get(2), -1);
    cache.put(4, 4);
    assert.equal(cache.get(1), -1);
    assert.equal(cache.get(3), 3);
    assert.equal(cache.get(4), 4);
});

test('a missing key gives -1', () => {
    assert.equal(createLRUCache(1).get(7), -1);
});

test('updating a key changes its value and does not evict anything', () => {
    const cache = createLRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(1, 10);
    assert.equal(cache.get(1), 10);
    assert.equal(cache.get(2), 2);
});

test('updating a key counts as using it', () => {
    const cache = createLRUCache(2);
    cache.put(1, 1);
    cache.put(2, 2);
    cache.put(1, 10);
    cache.put(3, 3);
    assert.equal(cache.get(2), -1);
    assert.equal(cache.get(1), 10);
});

test('capacity 1 keeps only the newest key', () => {
    const cache = createLRUCache(1);
    cache.put(1, 1);
    cache.put(2, 2);
    assert.equal(cache.get(1), -1);
    assert.equal(cache.get(2), 2);
});

test('two caches do not share entries', () => {
    const a = createLRUCache(2);
    const b = createLRUCache(2);
    a.put(1, 1);
    assert.equal(b.get(1), -1);
});
