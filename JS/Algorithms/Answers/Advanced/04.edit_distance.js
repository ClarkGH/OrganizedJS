/*
Edit Distance (unit 11: 2D dynamic programming)

Given two strings a and b, return the smallest number of steps that turns a
into b. A step is one of: insert a character, delete a character, or replace
a character.

a = "horse",     b = "ros"        ->  3   (horse -> rorse -> rose -> ros)
a = "intention", b = "execution"  ->  5
a = "",          b = "abc"        ->  3

Constraints: 0 <= a.length, b.length <= 500, lowercase English letters.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
Say what dp[i][j] means in one sentence before you write any code, then the three moves it comes from.
Method: the recursive version first, then add memoization, then turn it into a table.
Follow-up: you only ever look at the row above, so get space down to O(min(a, b)).
Frontend link: this is the idea behind a spell checker's "did you mean" and a text diff.
After coding: fill in the table for "horse" / "ros" by hand, then one edge case.

Answer: not written yet (pen and paper first)
*/
function minDistance(a, b) {

}

module.exports = { minDistance };
