/*
Binary Search (unit 4: sorting and binary search)

Given an array of integers nums sorted in ascending order and an integer
target, return the index of target in nums. If it isn't there, return -1.
Your solution must run in O(log n) time.

nums = [-1, 0, 3, 5, 9, 12], target = 9  ->  4
nums = [-1, 0, 3, 5, 9, 12], target = 2  ->  -1

Constraints: 1 <= nums.length <= 10^4, -10^4 <= nums[i], target <= 10^4.
Every value in nums is unique.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace target = 2 by hand (write left, right and mid each step),
then one edge case.

/* 
  Binary search algorithms find values in sorted arrays in O(log n) time
  They:
    1. Start in the middle
    2. Check to see if the target value is higher or smaller
    3. Moves left if smaller, right if larger
    4. We throw out the values we no longer need from the equation (right or left half gone!) 
    5. We then cut the problem in half again, restarting the process
    6. We'll do this until we either find the value or not
*/

function search( nums, value ) {

  var indexFloor = -1, // set to -1 as a point where we start 'left' of index 0
    indexCeiling = nums.length; // set to the length so we start 'right' of the final index

  while ( indexFloor + 1 < indexCeiling ) {
    var distance = indexCeiling - indexFloor, //distance between ceiling and floor
      halfOfDistance = Math.floor( distance / 2 ),
      answerIndex = indexFloor + halfOfDistance,
      answerValue = nums[answerIndex];

    if ( value === answerValue ) { 
      console.log( 'The answer is ' + answerValue ); // for your benefit to see it working
      return answerIndex;
    }

    if ( answerValue > value ) {
      indexCeiling = answerIndex; // move the ceiling down, ignore the numbers we know we don't need
    } else {
      indexFloor = answerIndex; // move the floor up, same as when we moved the ceiling
    }
  }

  console.log('Could not find value in provided array');
  return -1;
}

module.exports = { search };
