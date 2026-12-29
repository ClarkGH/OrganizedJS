const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { wordHunt } = load('Basic/02.word_search.js');

test('the header examples', () => {
    assert.equal(wordHunt('hi mom', 'mom said hi'), true);
    assert.equal(wordHunt('hi hi', 'hi mom'), false);
    assert.equal(wordHunt('', 'hi'), false);
});

test('an empty second string is false', () => {
    assert.equal(wordHunt('hi', ''), false);
});

test('a repeated word passes when str2 has enough copies', () => {
    assert.equal(wordHunt('hi hi', 'hi there hi'), true);
});

test('matching is case-sensitive', () => {
    assert.equal(wordHunt('Hi', 'hi mom'), false);
});

test('words that look like object properties don\'t confuse it', () => {
    assert.equal(wordHunt('constructor', 'hi mom'), false);
});
