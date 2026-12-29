const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { isPalindrome } = load('Basic/15.valid_palindrome.js');

test('the header examples', () => {
    assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
    assert.equal(isPalindrome('race a car'), false);
});

test('nothing but skipped characters is a palindrome', () => {
    assert.equal(isPalindrome(' '), true);
    assert.equal(isPalindrome('.,'), true);
});

test('digits count, unlike the Basic 03 palindrome', () => {
    assert.equal(isPalindrome('0P'), false);
    assert.equal(isPalindrome('1a1'), true);
});

test('skips punctuation on one side only', () => {
    assert.equal(isPalindrome('a.'), true);
});
