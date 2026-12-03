/*
Two Sum (unit 1: hashing)

Given an array of integers nums and an integer target, return the indices of
the two numbers that add up to target. Each input has exactly one solution,
and you can't use the same element twice. Return the indices in any order.

nums = [2, 7, 11, 15], target = 9  ->  [0, 1]
nums = [3, 2, 4], target = 6       ->  [1, 2]

Constraints: 2 <= nums.length <= 10^4, -10^9 <= nums[i], target <= 10^9

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [3, 2, 4] by hand, then one edge case.
*/

/*
 * Two Sum
 * Given an array of integers nums and an integer target,
 * return indices of the two numbers such that they add up to target.
 * You may assume that each input would have exactly one solution,
 * and you may not use the same element twice.
 * You can return the answer in any order.
 */
const twoSum = (nums, target) => {
    const hashMap = {},
          answerMap = new Map();
    
    let i = 0;
        
    while(i < nums.length) {
        if(typeof answerMap.get(target - nums[i]) === 'number') {
            return [answerMap.get(target - nums[i]), i];
        } else {
            answerMap.set(nums[i], i);
        }
        
        i++;
    }

    return [];
}

module.exports = { twoSum };
