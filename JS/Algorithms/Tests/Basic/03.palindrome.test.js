const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { isPalindrome } = load('Basic/03.palindrome.js');

test('the header examples', () => {
    assert.equal(isPalindrome('Madam, I\'m Adam'), true);
    assert.equal(isPalindrome('I have no friends'), false);
});

test('ignores case', () => {
    assert.equal(isPalindrome('Racecar'), true);
});

test('ignores digits, since only letters count', () => {
    assert.equal(isPalindrome('ab12ba'), true);
});

test('an empty string reads the same both ways', () => {
    assert.equal(isPalindrome(''), true);
});
