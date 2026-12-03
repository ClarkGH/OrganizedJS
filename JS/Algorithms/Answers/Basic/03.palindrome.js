/*
Palindrome (unit 1: strings)

Given a string str, return true if it reads the same forward and backward.
Only the letters a-z count: ignore case, spaces, punctuation and digits.

str = "Madam, I'm Adam"    ->  true
str = "I have no friends"  ->  false

Constraints: 0 <= str.length <= 10^4

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "Madam, I'm Adam" by hand, then one edge case.
*/

function isPalindrome(str) {
  let validChars = 'abcdefghijklmnopqrstuvwxyz'.split(''),
    chunk = str.toLowerCase(),
    charArr = chunk.split(''),
    answerArr = [];
  
    charArr.forEach( char => {
      if (validChars.indexOf(char) > -1) {
        answerArr = [...answerArr, char];
      }
    });

    return answerArr.join('') === answerArr.reverse().join('');

}

isPalindrome('Madam, I\'m Adam');
isPalindrome('I have no friends');

module.exports = { isPalindrome };
