const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { letterShifter } = load('Basic/04.shift_letters.js');

test('the header examples', () => {
    assert.equal(letterShifter('abc', 1), 'bcd');
    assert.equal(letterShifter('Hi Zz', 2), 'Jk Bb');
    assert.equal(letterShifter('abc', -1), 'zab');
});

test('wraps from z to a', () => {
    assert.equal(letterShifter('xyz', 3), 'abc');
});

test('a full trip around the alphabet changes nothing', () => {
    assert.equal(letterShifter('Hello', 26), 'Hello');
});

test('shifts bigger than 26 wrap, both directions', () => {
    assert.equal(letterShifter('abc', 27), 'bcd');
    assert.equal(letterShifter('abc', -27), 'zab');
});

test('keeps spaces where they are', () => {
    assert.equal(letterShifter('a b  c', 1), 'b c  d');
});
