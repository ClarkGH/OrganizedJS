const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { mean, median, mode } = load('Basic/07.mean_median_mode.js');

const nums = [0, 3, 5, 7, 9, 12, 15, 26, 28, 30, 30, 31, 44, 47, 49, 50];

test('the header example', () => {
    assert.equal(mean(nums), 24.13);
    assert.equal(median(nums), 27);
    assert.deepEqual(mode(nums), [30]);
});

test('mean rounds to 2 decimal places and returns a number', () => {
    assert.equal(mean([1, 2]), 1.5);
    assert.equal(mean([1, 1, 2]), 1.33);
});

test('median of an odd-length list is the middle value', () => {
    assert.equal(median([1, 2, 3]), 2);
});

test('mode returns every value tied for most common', () => {
    assert.deepEqual(mode([1, 2, 2, 3, 3]), [2, 3]);
});

test('mode is empty when every value appears equally often', () => {
    assert.deepEqual(mode([1, 2, 3]), []);
});
