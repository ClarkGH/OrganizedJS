const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { groupAnagrams } = load('Intermediate/05.group_anagrams.js');

// Any order is allowed, inside each group and in the list, so sort both before comparing.
const normalize = (groups) =>
    groups.map((g) => [...g].sort()).sort((a, b) => (a.join() < b.join() ? -1 : 1));

test('the header examples', () => {
    assert.deepEqual(
        normalize(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])),
        normalize([['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']]),
    );
    assert.deepEqual(normalize(groupAnagrams([''])), [['']]);
    assert.deepEqual(normalize(groupAnagrams(['a'])), [['a']]);
});

test('same letters, different counts are not anagrams', () => {
    assert.deepEqual(normalize(groupAnagrams(['aab', 'abb'])), [['aab'], ['abb']]);
});

test('repeated words stay in the group', () => {
    assert.deepEqual(normalize(groupAnagrams(['ab', 'ba', 'ab'])), [['ab', 'ab', 'ba']]);
});

test('a joined-letters key can\'t collide', () => {
    assert.deepEqual(normalize(groupAnagrams(['bdddddddddd', 'bbbbbbbbbbc'])), [['bbbbbbbbbbc'], ['bdddddddddd']]);
});
