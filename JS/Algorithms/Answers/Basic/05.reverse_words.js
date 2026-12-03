/*
Reverse Words (unit 1: strings)

Given a string str of words separated by single spaces, reverse the letters
in every word but keep the words in their original order.
Don't use array.reverse().

str = "hi mom"                      ->  "ih mom"
str = "do you know the muffin man"  ->  "od uoy wonk eht niffum nam"

Constraints: 0 <= str.length <= 10^4. str is all lowercase.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "hi mom" by hand, then one edge case.
*/

// reverse every word in a given string
// every word must stay in place e.g "hi mom" will become "ih mom"
// do not use array.reverse()

// O(n^2)
function reverseWordsInOrder (str) {
  let strArr = str.split(' '),
    answer = '';

  for (let i = 0; i < strArr.length; i++) {
    answer += reverseStr(strArr[i]);
    if (i !== strArr.length - 1) {
      answer += ' ';
    }
  }

  return answer;
}

function reverseStr(str) {
  return str ? reverseStr(str.substr(1)) + str[0] : str
}

// All lower case
reverseWordsInOrder('do you know the muffin man')

module.exports = { reverseWordsInOrder };
