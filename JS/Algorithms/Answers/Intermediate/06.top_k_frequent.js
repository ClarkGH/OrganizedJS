/*
Top K Frequent Elements (unit 1: frequency counts)

Given an integer array nums and an integer k, return the k values that show
up most often. Return them in any order.

nums = [1, 1, 1, 2, 2, 3], k = 2  ->  [1, 2]
nums = [1], k = 1                 ->  [1]

Constraints: 1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4,
1 <= k <= the number of different values. The answer is always unique.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
Follow-up: can you beat O(n log n)? (Hint: a count can never be bigger than n.)
After coding: trace [1, 1, 1, 2, 2, 3], k = 2 by hand, then one edge case.

Answer: not written yet (pen and paper first)
*/

/** Frequency Hashmap O(nlogn) worst case if k = n
 * 1. Iterate through arr
 * 2. arr value is the key, frequency is the value
 * 3. Iterate through the map
 * 4. Store k amount of the keys with the largest frequencies to answer array
 * 5. Return answer array
*/

// Hashmap soln.
function topKFrequent(nums, k) {
    if (k < 1) return [];

    const lookup = new Map();

    nums.forEach((num) => {
        if (lookup.has(num)) {
            lookup.set(num, lookup.get(num) + 1);
        } else {
            lookup.set(num, 1);
        }
    });

    // Create key-value tuples nested in an array
    const sortedLookup = [...lookup.entries()].sort((a, b) => b[1] - a[1]);
    const answer = [];

    for (let i = 0; i < k; i++) {
        answer.push(sortedLookup[i][0]);
    }

    return answer;
}

module.exports = { topKFrequent };
