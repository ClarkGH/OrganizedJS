const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { reverseNum } = load('Basic/11.reverse_integer.js');

test('the header examples', () => {
    assert.equal(reverseNum(123), 321);
    assert.equal(reverseNum(-120), -21);
});

test('a single digit and zero', () => {
    assert.equal(reverseNum(5), 5);
    assert.equal(reverseNum(0), 0);
});

test('drops zeros that end up in front', () => {
    assert.equal(reverseNum(1000), 1);
});

test('returns a number, not a string', () => {
    assert.equal(typeof reverseNum(123), 'number');
});
