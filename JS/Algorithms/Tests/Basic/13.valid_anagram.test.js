const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { isAnagram } = load('Basic/13.valid_anagram.js');

test('the header examples', () => {
    assert.equal(isAnagram('anagram', 'nagaram'), true);
    assert.equal(isAnagram('rat', 'car'), false);
});

test('different lengths are never anagrams', () => {
    assert.equal(isAnagram('a', 'ab'), false);
});

test('single letters', () => {
    assert.equal(isAnagram('a', 'a'), true);
    assert.equal(isAnagram('a', 'b'), false);
});

test('same letters with different counts', () => {
    assert.equal(isAnagram('aab', 'abb'), false);
});
