/*
LRU Cache (unit 6: linked lists)

Build a cache that holds at most capacity entries. When it's full and a new key
comes in, drop the least recently used one. Reading a key with get counts as
using it, and so does writing it with put.

createLRUCache(capacity) returns an object with:
  get(key)         ->  the value, or -1 if the key isn't there
  put(key, value)  ->  adds or updates the key

const cache = createLRUCache(2);
cache.put(1, 1); cache.put(2, 2);
cache.get(1);     ->  1   (1 is now the most recent)
cache.put(3, 3);  ->  drops 2, the least recently used
cache.get(2);     ->  -1
cache.put(4, 4);  ->  drops 1
cache.get(1);     ->  -1
cache.get(3);     ->  3
cache.get(4);     ->  4

Constraints: 1 <= capacity <= 3000, keys and values are integers, up to
2 * 10^5 calls. get and put must both run in O(1) on average.

Say out loud first: brute force + Big O, your approach + Big O (time and space).
Say why a plain array of keys isn't O(1), and what each structure in your answer is for.
Follow-up: a Map remembers insertion order. Can you do it with only a Map? Then do it again with a Map plus a doubly linked list, the way an interviewer expects.
After coding: trace the example by hand (draw the list after every call), then one edge case.

Answer: not written yet (pen and paper first)
*/
function createLRUCache(capacity) {

}

module.exports = { createLRUCache };
