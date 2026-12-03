/*
Reverse an Integer (warm-up: math)

Given an integer number, return it with its digits in reverse order. Keep
the sign, and drop any zeros that end up in front.

number = 123   ->  321
number = -120  ->  -21

Constraints: -10^9 <= number <= 10^9

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace -120 by hand, then one edge case.
*/

// Reverse an integer's order

// simple solution
function reverseNum(number) {
  // reverse the digits without the minus sign, then put the sign back
  return Math.sign(number) * parseInt(Math.abs(number).toString().split('').reverse().join(''));
}

module.exports = { reverseNum };
