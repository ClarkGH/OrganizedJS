const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { productExceptSelf } = load('Intermediate/09.product_of_array_except_self.js');

// `v + 0` turns -0 into 0: they're equal with ===, but deepEqual tells them apart.
const run = (nums) => productExceptSelf(nums).map((v) => v + 0);

test('the header examples', () => {
    assert.deepEqual(run([1, 2, 3, 4]), [24, 12, 8, 6]);
    assert.deepEqual(run([-1, 1, 0, -3, 3]), [0, 0, 9, 0, 0]);
});

test('two values swap', () => {
    assert.deepEqual(run([2, 3]), [3, 2]);
});

test('two zeros make everything zero', () => {
    assert.deepEqual(run([0, 4, 0]), [0, 0, 0]);
});

test('doesn\'t change the input', () => {
    const nums = [1, 2, 3, 4];
    productExceptSelf(nums);
    assert.deepEqual(nums, [1, 2, 3, 4]);
});
