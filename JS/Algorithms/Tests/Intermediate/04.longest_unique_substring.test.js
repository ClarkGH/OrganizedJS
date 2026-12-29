const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { lengthOfLongestSubstring } = load('Intermediate/04.longest_unique_substring.js');

test('the header examples', () => {
    assert.equal(lengthOfLongestSubstring('abcabcbb'), 3);
    assert.equal(lengthOfLongestSubstring('pwwkew'), 3);
});

test('an empty string', () => {
    assert.equal(lengthOfLongestSubstring(''), 0);
});

test('every character the same', () => {
    assert.equal(lengthOfLongestSubstring('bbbbb'), 1);
});

test('abba: left never moves backward', () => {
    assert.equal(lengthOfLongestSubstring('abba'), 2);
});

test('dvdf: the window restarts in the middle, not at the repeat', () => {
    assert.equal(lengthOfLongestSubstring('dvdf'), 3);
});

test('spaces and symbols count as characters', () => {
    assert.equal(lengthOfLongestSubstring(' '), 1);
    assert.equal(lengthOfLongestSubstring('a b!'), 4);
});
