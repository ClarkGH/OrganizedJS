const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { threeSumClosest } = load('Intermediate/03.three_sum_closest.js');

// Slow but obviously right: try every triplet.
function bruteForce(nums, target) {
    let best = nums[0] + nums[1] + nums[2];
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                const sum = nums[i] + nums[j] + nums[k];
                if (Math.abs(sum - target) < Math.abs(best - target)) best = sum;
            }
        }
    }
    return best;
}

test('the header example', () => {
    assert.equal(threeSumClosest([-1, 2, 1, -4], 1), 2);
});

test('returns the target when a triplet hits it exactly', () => {
    assert.equal(threeSumClosest([0, 0, 0], 0), 0);
    assert.equal(threeSumClosest([1, 2, 3, 4], 9), 9);
});

test('targets far below and far above every sum', () => {
    assert.equal(threeSumClosest([1, 1, 1, 0], -100), 2);
    assert.equal(threeSumClosest([1, 1, 1, 0], 100), 3);
});

test('doesn\'t change nums (sort a copy)', () => {
    const nums = [-1, 2, 1, -4];
    assert.equal(threeSumClosest(nums, 1), 2);
    assert.deepEqual(nums, [-1, 2, 1, -4]);
});

test('matches the brute force answer', () => {
    const cases = [
        [[-3, -2, -5, 3, -4], -1],
        [[4, 0, 5, -5, 3, 3, 0, -4, -5], -2],
        [[1, 1, -1, -1, 3], -1],
        [[10, 20, 30, 40, 50, 60], 74],
    ];
    for (const [nums, target] of cases) {
        assert.equal(threeSumClosest([...nums], target), bruteForce(nums, target), `nums ${nums}, target ${target}`);
    }
});
