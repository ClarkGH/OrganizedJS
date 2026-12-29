const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { isValid } = load('Basic/18.valid_parentheses.js');

test('the header examples', () => {
    assert.equal(isValid('()[]{}'), true);
    assert.equal(isValid('([)]'), false);
    assert.equal(isValid('{[]}'), true);
});

test('deep nesting is valid', () => {
    assert.equal(isValid('([{}])'), true);
});

test('the wrong closing type is invalid', () => {
    assert.equal(isValid('(]'), false);
});

test('a closer with nothing open is invalid', () => {
    assert.equal(isValid(')'), false);
    assert.equal(isValid(')('), false);
});

test('anything left open at the end is invalid', () => {
    assert.equal(isValid('('), false);
    assert.equal(isValid('(()'), false);
});
