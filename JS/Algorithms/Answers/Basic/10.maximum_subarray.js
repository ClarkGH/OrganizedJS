/*
Maximum Subarray (unit 11: dynamic programming)

Given an integer array nums, find the subarray with the largest sum and
return that sum. A subarray is a run of elements next to each other, with
at least one element.

nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]  ->  6   ([4, -1, 2, 1])
nums = [-3, -1, -2]                     ->  -1

Constraints: 1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [-2, 1, -3, 4, -1, 2, 1] by hand, then one edge case.
*/

// Find the maximum subarray

var maximumSubArray = function (nums) {
  let current_max = nums[0],
    answer = nums[0];

  for (var i = 1; i < nums.length; i++) {
    current_max = Math.max(nums[i], current_max + nums[i]);
    answer = Math.max(current_max, answer);
  }
  return answer;

};

module.exports = { maximumSubArray };
