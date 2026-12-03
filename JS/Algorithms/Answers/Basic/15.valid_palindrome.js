/*
Valid Palindrome (unit 2: two pointers)

Given a string s, return true if it's a palindrome and false otherwise.
Ignore case, and skip anything that isn't a letter or a digit.

s = "A man, a plan, a canal: Panama"  ->  true
s = "race a car"                      ->  false

Constraints: 1 <= s.length <= 2 * 10^5. Solve it without building a new
string.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "race a car" by hand (write i and j each step), then one edge case.
*/

/*
 * Valid Palindrome
 * Given a string s,
 * return true if it is a palindrome,
 * or false otherwise.
 */
const isPalindrome = (s) => {
    let i = 0,
        j = s.length - 1;

    while (i < j) {  
        const leftPointerAtInvalidPoint = s[i].match(/[\W_]+/g),
              rightPointerAtInvalidPoint = s[j].match(/[\W_]+/g);
        
        if (leftPointerAtInvalidPoint) i++;
        if (rightPointerAtInvalidPoint) j--;
        
        if (!leftPointerAtInvalidPoint && !rightPointerAtInvalidPoint) {
            if (s[i].toLowerCase() === s[j].toLowerCase()) {
                i++;
                j--;    
            } else {
                return false;   
            }
        }
    }
    
    return true;
};

module.exports = { isPalindrome };
