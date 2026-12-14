/*
Merge K Sorted Arrays (unit 8: heaps)

Given an array of k arrays, each sorted from smallest to largest, return one
sorted array with every value from all of them.

lists = [[1, 4, 5], [1, 3, 4], [2, 6]]  ->  [1, 1, 2, 3, 4, 4, 5, 6]
lists = []                              ->  []
lists = [[]]                            ->  []

Constraints: 0 <= k <= 10^4, 0 <= each array's length <= 500, the total
number of values n is at most 10^4, -10^4 <= value <= 10^4.

Say out loud first: brute force + Big O (concatenate and sort), your approach + Big O (in terms of n and k).
JavaScript has no heap. Ask the interviewer whether you can assume one; here, write a small min-heap yourself (push, pop, peek, size).
Follow-up: divide and conquer (merge pairs, like merge sort) gets the same Big O with no heap. Say why.
After coding: trace the first example by hand (draw the heap after each pop), then one edge case.

Answer: not written yet (pen and paper first)
*/
function mergeKSorted(lists) {

}

module.exports = { mergeKSorted };
