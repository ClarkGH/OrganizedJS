# Organized JS

## Purpose

I firmly hold the belief that you need to write code to get good with writing code. These are my notes compiled in an organized format. 

Currently I'm only covering JavaScript, but do plan on adding more later.

## To get the most out of my code

1. Look up the subject you're interested in
2. Run the code on a web/node console
3. When in doubt, review the documentation and play with the concept

## Where to start?

#### Regardless of where you are as a programmer, I recommend one of two things:

1. Start at JS/Basics/lesson1.js
2. Start at any topic's lesson1.js file (each folder follows the same layout)

## Algorithm drills

Practice problems live in `JS/Algorithms/`, split into `Basic/`, `Intermediate/` and `Advanced/` and numbered in the order I'd do them.

- `Drills/` has each problem and an empty function for you to fill in.
- `Answers/` has the same files with my notes and a solution. Try the drill first, then peek.

Each problem's comment lists examples, constraints, and what to say out loud before you start coding, the same as you would in an interview.

Every drill has tests in `JS/Algorithms/Tests/`. Write your answer in the drill file, then run:

```
pnpm test fizzbuzz     # test one drill (any part of the file name works)
pnpm test Basic        # test a whole level
pnpm test              # test every drill
```

Drills you haven't started (the function is still empty) are skipped and listed, so you only see results for the ones you've tried.

No install needed, it uses Node's built-in test runner. Keep the `module.exports` line at the bottom of the drill, that's how the test finds your function.

## TypeScript (in progress)

`TS/` is split into `Basics/`, `Intermediate/` and `Advanced/`, one folder per topic. Each topic's `lesson1.ts` lists what it will cover until the lesson is written.

- Run a lesson with `node <file>.ts`. Node strips the types and runs the rest.
- Run `pnpm install` once, then `pnpm typecheck` to check every TS lesson.
