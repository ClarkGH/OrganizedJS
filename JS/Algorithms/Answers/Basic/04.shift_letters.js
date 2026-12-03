/*
Shift Letters (unit 1: strings)

Given a string str and an integer num, shift each letter num places forward
in the alphabet, wrapping from z back to a. A negative num shifts backward.
Keep each letter's case, and leave spaces where they are.

str = "abc", num = 1     ->  "bcd"
str = "Hi Zz", num = 2   ->  "Jk Bb"
str = "abc", num = -1    ->  "zab"

Constraints: str only has letters and spaces. -10^4 <= num <= 10^4

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace "Hi Zz" with num = 2 by hand, then one edge case.
*/

// Create a function that shifts each letter up the n amount upwards in the alphabet. We will not account for special characters instead of spaces
// I don't like this, this feels over engineered
function letterShifter (str, num) {
  let alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],
    lowerCaseStr = str.toLowerCase(),
    answer = '',
    alphaRemainder = num % 26;
  
  for (let i = 0; i < lowerCaseStr.length; i++) {
    let currChar = lowerCaseStr[i];

    if (currChar === ' ') {
      answer += currChar;
      continue;
    }

    let alphaIndex = alphabet.indexOf(currChar),
      updatedAlphaIndex = alphaIndex + alphaRemainder;
    
    if (updatedAlphaIndex > 25) {
      updatedAlphaIndex -= 26;
    }

    if (updatedAlphaIndex < 0 ) {
      updatedAlphaIndex += 26;
    }

    if (str[i] === str[i].toUpperCase()) {
      answer += alphabet[updatedAlphaIndex].toUpperCase();
    } else {
      answer += alphabet[updatedAlphaIndex];
    }
  }

  return answer;
}

module.exports = { letterShifter };
