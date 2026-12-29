const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('../load.js');

const { findOrder } = load('Advanced/02.course_schedule_order.js');

// Many orders can be right, so check the rules instead of one exact answer.
function assertValidOrder(order, numCourses, prerequisites) {
    assert.equal(order.length, numCourses, 'every course appears once');
    assert.deepEqual([...order].sort((x, y) => x - y), Array.from({ length: numCourses }, (_, i) => i));
    const position = new Map(order.map((course, i) => [course, i]));
    prerequisites.forEach(([a, b]) => {
        assert.ok(position.get(b) < position.get(a), `${b} must come before ${a}`);
    });
}

test('the header examples', () => {
    assertValidOrder(findOrder(2, [[1, 0]]), 2, [[1, 0]]);
    const four = [[1, 0], [2, 0], [3, 1], [3, 2]];
    assertValidOrder(findOrder(4, four), 4, four);
    assert.deepEqual(findOrder(2, [[1, 0], [0, 1]]), []);
    assert.deepEqual(findOrder(1, []), [0]);
});

test('courses with no prerequisites still show up', () => {
    assertValidOrder(findOrder(3, [[1, 0]]), 3, [[1, 0]]);
});

test('a cycle deep in the graph means no order', () => {
    assert.deepEqual(findOrder(4, [[1, 0], [2, 1], [3, 2], [1, 3]]), []);
});

test('a course that needs itself means no order', () => {
    assert.deepEqual(findOrder(2, [[0, 0]]), []);
});

test('a long chain at the size limit', () => {
    const n = 2000;
    const chain = Array.from({ length: n - 1 }, (_, i) => [i + 1, i]);
    assertValidOrder(findOrder(n, chain), n, chain);
});
