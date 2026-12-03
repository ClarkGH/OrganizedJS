/*
Two Sum II, Input Array Is Sorted (unit 2: two pointers)

Given a 1-indexed array of integers numbers sorted in non-decreasing order,
find the two numbers that add up to target. Return their positions as
[index1, index2], counting from 1, with index1 < index2. Each input has
exactly one solution, and you can't use the same element twice.
Use only constant extra space.

numbers = [2, 7, 11, 15], target = 9  ->  [1, 2]
numbers = [-1, 0], target = -1        ->  [1, 2]

Constraints: 2 <= numbers.length <= 3 * 10^4, -1000 <= numbers[i] <= 1000

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [2, 7, 11, 15] with target 18 by hand, then one edge case.
*/

/*
 * Two Sum II, input array sorted
 * Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order
 * find two numbers such that they add up to a specific target number.
 * Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.
 * Return the indices of the two numbers,
 * index1 and index2,
 * added by one as an integer array [index1, index2] of length 2.
 * The tests are generated such that there is exactly one solution.
 * You may not use the same element twice.
 * Your solution must use only constant extra space.
 */
const twoSum = (numbers, target) => {
    let leftPointer = 0,
        rightPointer = numbers.length - 1;
    
    while (leftPointer < rightPointer) {
        if (numbers[leftPointer] + numbers[rightPointer] === target) {
            return [leftPointer + 1, rightPointer + 1];
        }
        
        if (numbers[leftPointer] + numbers[rightPointer] > target) {
            rightPointer--;
        }
        
        if (numbers[leftPointer] + numbers[rightPointer] < target) {
            leftPointer++;
        }
    }
};

module.exports = { twoSum };
