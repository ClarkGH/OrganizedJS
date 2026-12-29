const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { fizzbuzz } = load('Basic/01.fizzbuzz.js');

test('divisible by 3 and 5 returns "Fizzbuzz"', () => {
    assert.equal(fizzbuzz(15), 'Fizzbuzz');
    assert.equal(fizzbuzz(45), 'Fizzbuzz');
});

test('divisible by 3 only returns "Fizz"', () => {
    assert.equal(fizzbuzz(9), 'Fizz');
    assert.equal(fizzbuzz(3), 'Fizz');
});

test('divisible by 5 only returns "Buzz"', () => {
    assert.equal(fizzbuzz(10), 'Buzz');
    assert.equal(fizzbuzz(5), 'Buzz');
});

test('anything else returns the number itself, not a string', () => {
    assert.equal(fizzbuzz(7), 7);
    assert.equal(fizzbuzz(1), 1);
});
