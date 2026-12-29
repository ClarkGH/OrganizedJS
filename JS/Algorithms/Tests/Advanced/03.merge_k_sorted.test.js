const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { mergeKSorted } = load('Advanced/03.merge_k_sorted.js');

test('the header examples', () => {
    assert.deepEqual(mergeKSorted([[1, 4, 5], [1, 3, 4], [2, 6]]), [1, 1, 2, 3, 4, 4, 5, 6]);
    assert.deepEqual(mergeKSorted([]), []);
    assert.deepEqual(mergeKSorted([[]]), []);
});

test('one array comes back as a copy of itself', () => {
    assert.deepEqual(mergeKSorted([[1, 2, 3]]), [1, 2, 3]);
});

test('negatives, duplicates and empty arrays mixed in', () => {
    assert.deepEqual(mergeKSorted([[], [-5, 0, 0], [-5], [], [3]]), [-5, -5, 0, 0, 3]);
});

test('many small arrays', () => {
    const lists = Array.from({ length: 1000 }, (_, i) => [i % 7, 100 + i]);
    const expected = lists.flat().sort((x, y) => x - y);
    assert.deepEqual(mergeKSorted(lists), expected);
});

test('doesn\'t change the input', () => {
    const lists = [[1, 3], [2]];
    mergeKSorted(lists);
    assert.deepEqual(lists, [[1, 3], [2]]);
});
