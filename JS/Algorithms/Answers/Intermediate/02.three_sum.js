/*
3Sum (unit 2: two pointers)

Given an integer array nums, return every triplet [nums[i], nums[j], nums[k]]
where i, j and k are different indices and the three values add up to 0.
The answer can't contain the same triplet twice. Return the triplets, and the
numbers inside each one, in any order.

nums = [-1, 0, 1, 2, -1, -4]  ->  [[-1, -1, 2], [-1, 0, 1]]
nums = [0, 1, 1]              ->  []
nums = [0, 0, 0]              ->  [[0, 0, 0]]

Constraints: 3 <= nums.length <= 3000, -10^5 <= nums[i] <= 10^5

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [-1, 0, 1, 2, -1, -4] by hand, then one edge case.
*/

/*
 * 3Sum
 * Given an integer array nums,
 * return all the triplets [nums[i], nums[j], nums[k]] such that:
 * i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.
 * Notice that the solution set must not contain duplicate triplets.
 */

const threeSum = (nums) => {
    // Sort the array to make our lives easier.
    const sortedNums = nums.sort((a, b) => a - b),
          answerSet = [];
    
    for (let i = 0; i < sortedNums.length; i++) {
        if (sortedNums[i] > 0) break;
        if (i === 0 || sortedNums[i] !== sortedNums[i - 1]) {
            const occurringNums = new Set();
            
            for (let j = i + 1; j < nums.length; j++) {
                const target = -sortedNums[i] - sortedNums[j];
                
                if (occurringNums.has(target)) {
                    answerSet.push([sortedNums[i], sortedNums[j], target]);

                    while (j + 1 < sortedNums.length && sortedNums[j] === sortedNums[j + 1]) {
                        j++;
                    }
                }
                occurringNums.add(sortedNums[j]);
            }
        }
    }
    
    return answerSet;
};

module.exports = { threeSum };
