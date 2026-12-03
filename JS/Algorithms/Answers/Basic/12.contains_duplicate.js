/*
Contains Duplicate (unit 1: hashing)

Given an integer array nums, return true if any value appears at least
twice, and false if every value is different.

nums = [1, 2, 3, 1]  ->  true
nums = [1, 2, 3, 4]  ->  false

Constraints: 1 <= nums.length <= 10^5, -10^9 <= nums[i] <= 10^9

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [1, 2, 3, 1] by hand, then one edge case.
*/

/*
 * Contains Duplicate Walue
 * Given an integer array nums,
 * return true if any value appears at least twice in the array.
 * return false if every element is distinct.
 * Constraints:
 * 1 <= nums.length <= 105
 * -109 <= nums[i] <= 109
 */
const containsDuplicate = (nums) => {
    const occuringNumMap = new Map;
    let answer = false;
    
    nums.forEach((num) => {
        if(occuringNumMap.get(num)) {
            answer = true;
        }
        
        occuringNumMap.set(num, true);
    });
    
    return answer;
};

module.exports = { containsDuplicate };
