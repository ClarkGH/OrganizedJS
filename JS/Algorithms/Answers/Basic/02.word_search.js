/*
Word Search (unit 1: hashing)

Given two strings of space-separated words, str1 and str2, return true if
every word in str1 appears in str2. A word used twice in str1 has to appear
at least twice in str2. If either string is empty, return false.

str1 = "hi mom", str2 = "mom said hi"  ->  true
str1 = "hi hi",  str2 = "hi mom"       ->  false   (only one "hi" in str2)
str1 = "",       str2 = "hi"           ->  false

Constraints: 0 <= str1.length, str2.length <= 10^4. Words are separated by
single spaces. Matching is case-sensitive.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "hi hi" / "hi mom" by hand, then one edge case.
*/

// Create a function that will check to see if all of the words in the first string exist in the second

function wordHunt (str1 = '', str2 = '') {
  if (str1 === '' || str2 === '') {
    return false;
  }

  let map = new Map(),
    str1Arr = str1.split(' '),
    str2Arr = str2.split(' ');

  // use get/set with a Map, map[word] would read Map's own properties (try the word 'constructor')
  for (let i = 0; i < str2Arr.length; i++) {
    map.set(str2Arr[i], (map.get(str2Arr[i]) || 0) + 1);
  }

  for (let j = 0; j < str1Arr.length; j++) {
    let count = map.get(str1Arr[j]);
    if (count > 0) {
      map.set(str1Arr[j], count - 1);
    } else {
      return false;
    }
  }
  return true;
}

module.exports = { wordHunt };
