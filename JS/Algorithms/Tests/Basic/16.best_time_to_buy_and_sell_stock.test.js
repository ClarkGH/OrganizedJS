const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { maxProfit } = load('Basic/16.best_time_to_buy_and_sell_stock.js');

test('the header examples', () => {
    assert.equal(maxProfit([7, 1, 5, 3, 6, 4]), 5);
    assert.equal(maxProfit([7, 6, 4, 3, 1]), 0);
});

test('a single day means no trade', () => {
    assert.equal(maxProfit([5]), 0);
});

test('a later, lower buy day can win', () => {
    // Buying at 2 makes 2, but buying at 1 and selling at 7 makes 6.
    assert.equal(maxProfit([2, 4, 1, 7]), 6);
});

test('flat prices make nothing', () => {
    assert.equal(maxProfit([3, 3, 3]), 0);
});
