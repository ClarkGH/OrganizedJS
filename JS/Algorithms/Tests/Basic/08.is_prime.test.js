const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { isPrime } = load('Basic/08.is_prime.js');

test('the header examples', () => {
    assert.equal(isPrime(13), true);
    assert.equal(isPrime(12), false);
    assert.equal(isPrime(1), false);
});

test('2 is the smallest prime', () => {
    assert.equal(isPrime(2), true);
});

test('0, negatives and decimals are not prime', () => {
    assert.equal(isPrime(0), false);
    assert.equal(isPrime(-7), false);
    assert.equal(isPrime(2.5), false);
});

test('squares of primes are not prime', () => {
    assert.equal(isPrime(9), false);
    assert.equal(isPrime(49), false);
});

test('bigger primes', () => {
    assert.equal(isPrime(97), true);
    assert.equal(isPrime(7919), true);
});
