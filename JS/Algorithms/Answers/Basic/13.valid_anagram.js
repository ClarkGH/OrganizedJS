/*
Valid Anagram (unit 1: hashing)

Given two strings s and t, return true if t is an anagram of s, and false
otherwise. An anagram uses all the same letters, the same number of times,
in any order.

s = "anagram", t = "nagaram"  ->  true
s = "rat",     t = "car"      ->  false

Constraints: 1 <= s.length, t.length <= 5 * 10^4. s and t are lowercase
letters.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "rat" / "car" by hand, then one edge case.
*/

/*
 * Anagram
 * Given two strings s and t,
 * return true if t is an anagram of s,
 * and false otherwise.
 * An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase,
 * typically using all the original letters exactly once.
 */
const isAnagram = (s, t) => {
    const anagramMap = new Map(),
          comparableAnagramMap = new Map();
    
    // String size must be consistent unless we consider ignoring special characters.
    if (s.length !== t.length) return false;

    // Single item, just compare so I can get the naive submission through.
    if (s.length === 1 && s[0] !== t[0] ) return false; 
    
    // Fill our map up with characters and their # of occurrences in the first string.
    for (let i = 0; i < s.length; i++) {
        if (anagramMap.get(s[i])) {
            anagramMap.set(s[i], anagramMap.get(s[i]) + 1);
        } else {
            anagramMap.set(s[i], 1);
        }
    }
    
    // Fill our comparison map up with characters and their # of occurrences in the second string.
    for (let j = 0; j < t.length; j++) {
        if (comparableAnagramMap.get(t[j])) {
            comparableAnagramMap.set(t[j], comparableAnagramMap.get(t[j]) + 1);
        } else {
            comparableAnagramMap.set(t[j], 1);
        }
    }
    
    // Another uneccessary size match to prevent another loop if we can.
    if (anagramMap.size !== comparableAnagramMap.size) return false;
    
    // Each Map must have the same keys and key counts, or they are not anagrams.
    for (const [key, value] of anagramMap) {
        if (value !== comparableAnagramMap.get(key)) {
            return false;
        }
    }
    
    return true;
};

module.exports = { isAnagram };
