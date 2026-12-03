/*
Longest Substring Without Repeating Characters (unit 2: sliding window)

Given a string s, return the length of the longest substring that has no
repeated characters. A substring is a run of characters next to each other.

s = "abcabcbb"  ->  3   ("abc")
s = "pwwkew"    ->  3   ("wke"; "pwke" doesn't count, it skips a character)

Constraints: 0 <= s.length <= 5 * 10^4. s can contain letters, digits,
symbols and spaces.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "pwwkew" by hand, then one edge case.

Brute force approach: 
1. Check every possibly substring s[i to j] and test if all characters are unique. 
A set will do this automatically, or if the interviewer asks we'll have to make our own set.
2. Time is o(n^3)-o(n^2), each substring takes O(n) to scan for duplicates
3. Space is O(min(n,k) where n is string length and k is the size of the set)

Sliding window approach:
1. Map off the last seen index
2. Expand right from 0 to n-1
3. Store each character's most recent index in a map
4. If s[right] is already in the map at the previous index, move left to the greater value of left or the current index
5. update max length with right - left + 1 at each step
O(n) time, where right visits each character once, and lookups take O(1)
Space is the same as brute force
*/

/*
 * Longest Substring Without Repeating Characters.
 * Given a string s,
 * find the length of the longest substring without repeating characters.
 */
const lengthOfLongestSubstring = function(s) {
    let i = 0, j = 0,
        longestLength = 0,
        charSet = new Set();

    while(j < s.length) {
        while (charSet.has(s[j])) {
            charSet.delete(s[i])
            i++;
        }

        charSet.add(s[j]);
        longestLength = Math.max(longestLength, charSet.size);
        j++;
    } 
    
    return longestLength;
};

module.exports = { lengthOfLongestSubstring };
