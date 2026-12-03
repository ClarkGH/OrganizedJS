/*
Reverse an Array in Place (unit 2: two pointers)

Given an array arr, reverse it in place and return it. Don't make a new
array, and don't use array.reverse().

arr = [1, 2, 3, 4]  ->  [4, 3, 2, 1]   (the same array, changed)
arr = [1, 2, 3]     ->  [3, 2, 1]

Constraints: 0 <= arr.length <= 10^5

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [1, 2, 3] by hand, then one edge case.
*/

// Do not use array.reverse
function reverseArrInPlace(arr) {
  let head = 0,
    tail = arr.length - 1;
  
  while (head < tail) {
    [arr[head], arr[tail]] = [arr[tail], arr[head]];
    head++;
    tail--;
  }
  return arr;
}

module.exports = { reverseArrInPlace };
