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
function wordHunt(str1 = '', str2 = '') {

}

module.exports = { wordHunt };
