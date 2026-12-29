const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { mostRecurringNum } = load('Basic/09.most_recurring_number.js');

test('the header examples, returned as numbers', () => {
    assert.equal(mostRecurringNum([1, 3, 3, 2]), 3);
    assert.equal(mostRecurringNum([5, 5, 4, 4, 4]), 4);
});

test('a single element', () => {
    assert.equal(mostRecurringNum([7]), 7);
});

test('negative numbers', () => {
    assert.equal(mostRecurringNum([-1, -1, 2]), -1);
});

test('a tie returns one of the tied numbers', () => {
    assert.ok([1, 2].includes(mostRecurringNum([1, 2, 2, 1])));
});
