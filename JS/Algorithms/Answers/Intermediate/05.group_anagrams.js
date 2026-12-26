/*
Group Anagrams (unit 1: grouping by key)

Given an array of strings strs, group the words that are anagrams of each
other (same letters, same counts, any order). Return the groups in any order,
and the words inside each group in any order.

strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
  ->  [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
strs = [""]   ->  [[""]]
strs = ["a"]  ->  [["a"]]

Constraints: 1 <= strs.length <= 10^4, 0 <= strs[i].length <= 100,
strs[i] is lowercase English letters only.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
Name the key you group by and why two anagrams always get the same key.
After coding: trace ["eat", "tea", "tan"] by hand, then one edge case.

Answer: not written yet (pen and paper first)
*/

// My Solution: double-check against others

// Create a lookup map, with a sorted word as the key and an array of its associated words
// for each word
// sort word's characters alphabetically
// Add sorted word as key, and push the word as one of its values
// Return an array of each of the map's values
// O(n·m log m) time, O(n·m) space

function groupAnagrams(strs) {
  const lookup = new Map();
  const answer = [];

  strs.forEach(str => {
    const sortedStr = String(str.split('').sort((a, b) => a.localeCompare(b)));

    if (!lookup.has(sortedStr)) lookup.set(sortedStr, []);

    lookup.get(sortedStr).push(str);
  });

  lookup.forEach((val) => {
    answer.push(val);
  });

  return answer;
}

// Not my solution, the only way you'll know this in an interview is if you practiced this algorithm and any SMART interviewer will notice
// Counting version: O(n·m) time, O(n·m) space. Same Map, but the key is the
// 26 letter counts instead of the sorted word, so there's no m log m sort.
function groupAnagramsByCount(strs) {
  const lookup = new Map();

  strs.forEach(str => {
    const counts = new Array(26).fill(0);
    for (const ch of str) counts[ch.charCodeAt(0) - 97]++;
    // The separator matters: without it, counts [1, 11] and [11, 1] both join to "111".
    const key = counts.join(',');

    if (!lookup.has(key)) lookup.set(key, []);

    lookup.get(key).push(str);
  });

  return [...lookup.values()];
}

module.exports = { groupAnagrams, groupAnagramsByCount };
