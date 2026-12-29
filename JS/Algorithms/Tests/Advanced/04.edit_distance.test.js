const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { minDistance } = load('Advanced/04.edit_distance.js');

test('the header examples', () => {
    assert.equal(minDistance('horse', 'ros'), 3);
    assert.equal(minDistance('intention', 'execution'), 5);
    assert.equal(minDistance('', 'abc'), 3);
});

test('deleting everything', () => {
    assert.equal(minDistance('abc', ''), 3);
});

test('two empty strings and two equal strings need no steps', () => {
    assert.equal(minDistance('', ''), 0);
    assert.equal(minDistance('same', 'same'), 0);
});

test('one replace', () => {
    assert.equal(minDistance('cat', 'cut'), 1);
});

test('the order of the strings does not matter', () => {
    assert.equal(minDistance('ros', 'horse'), 3);
});

test('long strings at the size limit finish', () => {
    assert.equal(minDistance('a'.repeat(500), 'b'.repeat(500)), 500);
});
