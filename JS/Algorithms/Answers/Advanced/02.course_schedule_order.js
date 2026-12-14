/*
Course Schedule Order (unit 9: topological sort)

There are numCourses courses, numbered 0 to numCourses - 1. Each pair
[a, b] in prerequisites means you must take b before a. Return an order that
takes every course. If several orders work, return any of them. If it can't be
done (there's a cycle), return an empty array.

numCourses = 2, prerequisites = [[1, 0]]                          ->  [0, 1]
numCourses = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]  ->  [0, 1, 2, 3] or [0, 2, 1, 3]
numCourses = 2, prerequisites = [[1, 0], [0, 1]]                  ->  []
numCourses = 1, prerequisites = []                                ->  [0]

Constraints: 1 <= numCourses <= 2000, 0 <= prerequisites.length <= 5000,
no pair shows up twice.

Say out loud first: brute force + Big O, your approach + Big O (time and space, in terms of V and E).
Say how your approach notices a cycle.
Follow-up: you did it with BFS (Kahn's) or DFS. Do it the other way.
Frontend link: this is how a bundler orders modules, and how a package manager orders installs.
After coding: trace the 4-course example by hand (in-degrees and the queue, or the DFS states), then the cycle case.

Answer: not written yet (pen and paper first)
*/
function findOrder(numCourses, prerequisites) {

}

module.exports = { findOrder };
