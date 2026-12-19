# OrganizedJS Plan

What's left to write, in the order I'm writing it. Each checkbox is one rep: one lesson file.

★ = comes up a lot in frontend interviews

## How a rep works

1. Pick the next unchecked item.
2. Write the lesson in the format below.
3. Run it with `node <file>`, then run `pnpm check`.
4. Get a review. A wrong explanation counts as a bug, the same as broken code.
5. Answer 2–3 "what would go wrong if…" questions about it, then check the box.

## Lesson format

It's the layout most lessons already use.

```js
// <Topic>: <Subtopic>

/*
  - What it is, in a sentence or two
  - The rules worth remembering
*/

// Example 1: <name>
// ...code...
// What do you expect to see? Why?

// Example 2: <name>
// ...

/* Review
  What the examples showed, and the gotcha to remember
*/

// Homework (optional): one small task, answer goes in a matching answers file
```

Rules:

- Every file runs top to bottom without crashing, unless it crashes on purpose and says so.
- Write the expected output in a comment next to each log.
- Lessons that need sloppy mode stay that way. `"use strict"` only goes where the lesson is about it.

## Phase 0: Finish what's already promised

- [x] `JS/Basics/Loops/lesson2.js`: for loops
- [ ] `JS/Basics/Loops/lesson3.js`: `while` and `do...while`
- [ ] `JS/Basics/Loops/lesson4.js`: `for...of` vs `for...in`
- [ ] `JS/Basics/Loops/lesson5.js`: `break` and `continue`
- [ ] `JS/Basics/Functions/lesson3.js`: anonymous vs declared functions, parameters (the TODO in Functions/lesson1)
- [ ] `JS/Intermediate/Inheritence/Prototypical/lesson2.js`: the prototype chain ★ (promised as "next lesson")
- [ ] `JS/Intermediate/Inheritence/Classical/lesson1.js`: constructor functions, then `Object.create`, then `class` with `extends` and `super` (also closes the TODO in Objects/lesson6)
- [ ] `JS/Advanced/OOP/lesson1.js`: classical vs prototypal inheritance, composition over inheritance (the links are in `Reading Materials/Javascript/OOP.md`)
- [ ] `JS/Advanced/Functional Programming/map_filter_reduce/`: one lesson each for `map`, `filter`, and `reduce` (the reduce homework answer already exists)
- [ ] `JS/Intermediate/Polyfills/lesson1.js`: fill in its TODO (why polyfills exist and how this one works)

### Interview practice

Problems live in `JS/Algorithms/Drills/`, sorted into `Basic/`, `Intermediate/` and `Advanced/` and numbered in the order to do them. Each drill is a problem comment and an empty function. `JS/Algorithms/Answers/` has the same folders and file names, with the same problem plus notes and a solution, so you can try the drill and then check the answer. The topic (unit) is in each file's header. The categories below are ordered by how often they come up. If the file doesn't have code, I haven't put the effort into solving itself in a digestable way.

- [ ] Arrays and hashing ★: done: contains duplicate, valid anagram, two sum. Next: group anagrams, top k frequent, product of array except self, longest consecutive sequence
- [ ] Two pointers ★: done: valid palindrome, two sum II, 3Sum. Next: container with most water, trapping rain water
- [ ] Sliding window ★: done: best time to buy and sell stock, longest substring without repeating characters. Next: longest repeating character replacement, minimum window substring
- [ ] Stack ★: valid parentheses, min stack, daily temperatures
- [ ] Binary search: done: plain binary search. Next: search in rotated sorted array, Koko eating bananas
- [ ] Linked list: reverse, merge two sorted, detect a cycle, LRU cache
- [ ] Trees ★: max depth, invert, validate BST, level order, lowest common ancestor
- [ ] Heaps: kth largest, merge k sorted lists (write the heap by hand; JS doesn't have one)
- [ ] Graphs ★: number of islands, clone graph, course schedule (topological sort)
- [ ] Backtracking: subsets, permutations, combination sum
- [ ] 1D dynamic programming: climbing stairs, house robber, coin change
- [ ] Intervals: merge intervals, insert interval
- [ ] Greedy: maximum subarray, jump game
- [ ] Tries: implement a trie, word search II
- [ ] 2D dynamic programming: unique paths, longest common subsequence
- [ ] Advanced graphs, bit manipulation, math and geometry: only if a company's interview needs them

Drills waiting on answers: Basic 18–19, Intermediate 05–09, and the Advanced set (LRU cache, course schedule order, merge k sorted, edit distance, promise pool, deep clone).

### Everyday JS from memory

Short reps of the everyday code that fades when an AI writes it for you. A rep is 15–20 minutes, no AI and no googling. When you blank, write down what you blanked on: that's the next rep. Get a review after, not during.

Lessons to write for it:

- [ ] `JS/Intermediate/ES2015/Async Functions/lesson2.js`: async/await vs `.then`, side by side ★
- [ ] `JS/Advanced/Nodejs/Scraping/lesson1.js`: fetch, parse, select, handle what's missing (written 2026-12-10, waiting on review)

Reps (do each from a blank file until it's boring):

- [ ] Fetch a URL, check `res.ok`, read the body; failures exit with a clear message ★
- [ ] Rewrite one async function as a `.then` chain, and back ★
- [ ] Scrape a table: rows → objects, missing cells → `null`, relative links → absolute
- [ ] Parse HTML in the browser with `DOMParser` and `querySelectorAll`
- [ ] `Promise.all` vs `Promise.allSettled` on a mix of good and bad URLs
- [ ] `map` / `filter` / `reduce` / `Object.groupBy` on an array of objects ★
- [ ] Read a JSON file with `fs/promises`, change it, write it back
- [ ] Event delegation on a list: one listener, find the clicked item ★
- [ ] Debounce a search input ★

## Phase 1: Basics gaps

- [ ] `JS/Basics/Conditionals/lesson1.js`: `if` / `else if` / `else`
- [ ] `JS/Basics/Conditionals/lesson2.js`: `switch`, including fall-through
- [ ] `JS/Basics/Coercion/lesson1.js`: `==` vs `===` ★
- [ ] `JS/Basics/Coercion/lesson2.js`: truthy and falsy values ★
- [ ] `JS/Basics/Variables/lesson4.js`: `let` and `const`: block scope, the temporal dead zone, and why `const` doesn't mean immutable ★
- [ ] `JS/Basics/Functions/lesson4.js`: arrow functions, including that they don't get their own `this` ★
- [ ] `JS/Basics/Functions/lesson5.js`: default parameters
- [ ] `JS/Basics/Objects/ES2015/lesson2.js`: destructuring objects and arrays
- [ ] `JS/Basics/Primitives/lesson4.js`: string methods
- [ ] `JS/Basics/Arrays/lesson5.js`: non-mutating array methods (`slice`, `concat`, `includes`, `find`, `some`, `every`)
- [ ] `JS/Basics/Objects/lesson7.js`: JSON (`stringify`, `parse`, and what doesn't survive the round trip)

## Phase 2: Intermediate gaps

- [ ] `JS/Intermediate/Modules/lesson1.js`: ES modules (`import` / `export`)
- [ ] `JS/Intermediate/Modules/lesson2.js`: CommonJS vs ES modules, and why `require` and `import` don't mix freely
- [ ] `JS/Intermediate/Async/lesson2.js`: the event loop: microtasks vs macrotasks ★
- [ ] `JS/Intermediate/Async/lesson3.js`: `fetch` and `AbortController` ★
- [ ] `JS/Intermediate/ES2015/Collections/lesson1.js`: `Map` and `Set` vs plain objects and arrays
- [ ] `JS/Intermediate/ES2015/Collections/lesson2.js`: `WeakMap` and `WeakSet`
- [ ] `JS/Intermediate/ES2015/Iterators/lesson1.js`: `Symbol.iterator` (connects the generators lessons to `for...of`)
- [ ] `JS/Intermediate/Objects/lesson1.js`: getters and setters
- [ ] `JS/Intermediate/Error-Handling/lesson3.js`: custom error classes
- [ ] `JS/Intermediate/ES2020/lesson1.js`: optional chaining `?.` and nullish coalescing `??` ★

## Phase 3: Advanced gaps

- [ ] `JS/Advanced/Functional Programming/lesson2.js`: currying and compose
- [ ] `JS/Advanced/Functional Programming/lesson3.js`: immutability (spread copies, `Object.freeze`, shallow vs deep)
- [ ] `JS/Advanced/Functional Programming/lesson4.js`: debounce and throttle ★
- [ ] `JS/Advanced/OOP/lesson2.js`: private class fields `#x` and static members
- [ ] `JS/Advanced/Metaprogramming/lesson1.js`: `Proxy` and `Reflect`
- [ ] `JS/Advanced/Regex/lesson1.js`: regex basics, flags, and groups
- [ ] `JS/Advanced/Browser/lesson1.js`: the DOM: selecting and updating elements ★
- [ ] `JS/Advanced/Browser/lesson2.js`: events, bubbling, and event delegation ★
- [ ] `JS/Advanced/Nodejs/lesson1.js`: `fs` and `path`
- [ ] `JS/Advanced/Nodejs/lesson2.js`: `EventEmitter` and streams
- [ ] `JS/Advanced/Nodejs/Expressjs/lesson2.js`: routes, params, and middleware
- [ ] `JS/Testing/lesson1.js`: first tests with Node's built-in `node:test` (no dependencies). **Decide:** keep `JS/Jest/README.md` or replace it? Enzyme is dead.

## Phase 4: Newer JS

These go in year folders, the same way `ES2015/` works.

- [ ] `ES2020+`: `Promise.allSettled` / `Promise.any` (placeholder: `JS/Intermediate/Promises/lesson5.js`), top-level `await`, `structuredClone`, `.at()`
- [ ] `ES2023`: `toSorted` / `toReversed` / `toSpliced` / `with` (the non-mutating versions of Arrays/lesson3–4)
- [ ] `ES2024`: `Object.groupBy`, `Promise.withResolvers`
- [ ] `ES2025` [VERIFY which year these landed]: Set methods (`union`, `intersection`, …) and iterator helpers

## Phase 5: Data structures and algorithms

Practice problems for these go in `JS/Algorithms/Drills/` and `JS/Algorithms/Answers/`, the same as the existing ones.

- [ ] `JS/Data Structures/Stack and Queue/`: build both, and see why `shift` is O(n)
- [ ] `JS/Data Structures/Hash Table/`: build one, handle collisions
- [ ] `JS/Data Structures/Heap/`: min-heap, push and pop
- [ ] `JS/Data Structures/Graph/`: adjacency list, breadth-first and depth-first search ★
- [ ] `JS/Data Structures/Trie/`: insert and prefix search
- [ ] `JS/Data Structures/Binary Search Tree/`: post-order and level-order (breadth-first) traversal
- [ ] Algorithms: merge sort, quicksort
- [ ] Algorithms: dynamic programming (memoized fibonacci, then climbing stairs)
- [ ] Algorithms: sliding window and two pointers ★ (lesson versions; the practice problems are in "Now: interview practice")

## Phase 6: TypeScript

### Setup (one-time)

- [x] `pnpm add -D typescript` (7.0.2). This is the repo's first dependency, so `node_modules/` is in `.gitignore`.
- [x] `tsconfig.json`: `strict`, `noEmit`, `erasableSyntaxOnly` (rejects syntax Node can't strip), `verbatimModuleSyntax` (forces `import type`), `allowImportingTsExtensions` (imports use `./file.ts`, the same path Node needs). Each flag has a comment explaining it.
- [x] `TS/package.json` sets `"type": "module"`, so TS lessons are ES modules. The JS lessons aren't affected.
- [x] Added a `"typecheck": "tsc"` script. `pnpm check` skips `.ts` files on purpose: `node --check` doesn't strip types.
- Run lessons with `node <file>.ts`. Node 26 strips the types and runs what's left.
- Lessons that use Node APIs (`fs`, `path`) will need `@types/node`, plus `"node"` added to `types` in tsconfig.

Each topic has a placeholder `lesson1.ts` listing what to cover. Clark writes the lessons, then we review them together.

### TS/Basics

- [ ] BuildingBlocks: objects, arrays vs. tuples, `readonly`, optional vs. `undefined`, `Record` (priority: tuples tripped me up in Advent of Code day 3)
- [ ] Runtime: types vanish at runtime, `as`, enum and namespace ★
- [ ] StructuralTyping: shapes not names, excess property checks, branded types ★
- [ ] Inference: annotate vs. infer, widening, literal types, `as const`
- [ ] SpecialTypes: `any` vs. `unknown` vs. `never`, `void` vs. `undefined` ★

### TS/Intermediate

- [ ] Narrowing: unions, intersections, control flow, type predicates, assertion functions ★
- [ ] TypeVsInterface: declaration merging, `extends` vs. `&` ★
- [ ] FunctionTypes: overloads, `this`, optional and rest parameters, assignability
- [ ] Generics: constraints, defaults, inference, when not to use them ★
- [ ] TypeOperators: `keyof`, `typeof` on types, indexed access, utility types

### TS/Advanced

- [ ] TypeLevel: conditional types, `infer`, mapped types, template literal types
- [ ] Unsoundness: where TypeScript is wrong on purpose
- [ ] Config: strict flags, `.d.ts` files and `@types`, `satisfies`
