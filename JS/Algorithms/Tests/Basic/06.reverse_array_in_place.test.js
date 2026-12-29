const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { reverseArrInPlace } = load('Basic/06.reverse_array_in_place.js');

test('reverses an even-length array', () => {
    assert.deepEqual(reverseArrInPlace([1, 2, 3, 4]), [4, 3, 2, 1]);
});

test('reverses an odd-length array', () => {
    assert.deepEqual(reverseArrInPlace([1, 2, 3]), [3, 2, 1]);
});

test('returns the same array, not a new one', () => {
    const arr = [1, 2, 3];
    assert.equal(reverseArrInPlace(arr), arr);
    assert.deepEqual(arr, [3, 2, 1]);
});

test('empty and single-element arrays', () => {
    assert.deepEqual(reverseArrInPlace([]), []);
    assert.deepEqual(reverseArrInPlace([7]), [7]);
});

test('doesn\'t use array.reverse()', () => {
    const original = Array.prototype.reverse;
    Array.prototype.reverse = () => {
        throw new Error('array.reverse() was called');
    };
    try {
        assert.deepEqual(reverseArrInPlace([1, 2]), [2, 1]);
    } finally {
        Array.prototype.reverse = original;
    }
});
