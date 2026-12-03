/*
Most Recurring Number (unit 1: hashing)

Given an array of integers arr, return the number that appears most often.
If there's a tie, return any of the tied numbers.

arr = [1, 3, 3, 2]     ->  3
arr = [5, 5, 4, 4, 4]  ->  4

Constraints: 1 <= arr.length <= 10^5

Say out loud first: brute force + Big O, your approach + Big O (time and space).
After coding: trace [5, 5, 4, 4, 4] by hand, then one edge case.
*/

// Find the most frequently recurring number in an array
function mostRecurringNum(arr){
  let numMap = {},
    answerFrequency = 0,
    answer;
  
  for (let i = 0; i < arr.length; i++){
    if (numMap[arr[i]]) {
      numMap[arr[i]]++;
    } else {
      numMap[arr[i]] = 1;
    }
  }

  for (let num in numMap) {
    if (numMap[num] > answerFrequency) {
      answer = Number(num);
      answerFrequency = numMap[num];
    }
  }
  return answer;
}

module.exports = { mostRecurringNum };
