const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { reverseWordsInOrder } = load('Basic/05.reverse_words.js');

test('the header examples', () => {
    assert.equal(reverseWordsInOrder('hi mom'), 'ih mom');
    assert.equal(reverseWordsInOrder('do you know the muffin man'), 'od uoy wonk eht niffum nam');
});

test('a single word', () => {
    assert.equal(reverseWordsInOrder('abc'), 'cba');
});

test('an empty string', () => {
    assert.equal(reverseWordsInOrder(''), '');
});

test('doesn\'t use array.reverse()', () => {
    const original = Array.prototype.reverse;
    Array.prototype.reverse = () => {
        throw new Error('array.reverse() was called');
    };
    try {
        assert.equal(reverseWordsInOrder('hi mom'), 'ih mom');
    } finally {
        Array.prototype.reverse = original;
    }
});
