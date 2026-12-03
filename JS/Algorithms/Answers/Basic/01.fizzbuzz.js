/*
FizzBuzz (warm-up: conditionals)

Given a positive integer num, return "Fizzbuzz" if it's divisible by both 3
and 5, "Fizz" if it's divisible by 3, "Buzz" if it's divisible by 5, and num
itself otherwise.

num = 15  ->  "Fizzbuzz"
num = 9   ->  "Fizz"
num = 10  ->  "Buzz"
num = 7   ->  7

Constraints: 1 <= num <= 10^4

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace 15 and 10 by hand, then one edge case.
*/

// How to fizzbuzz and so can you

function fizzbuzz(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Fizzbuzz";
  } else if (num % 3 === 0){
    return "Fizz";
  } else if (num % 5 === 0){
    return "Buzz";
  }
  return num;
}

module.exports = { fizzbuzz };
