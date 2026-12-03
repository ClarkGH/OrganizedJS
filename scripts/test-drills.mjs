// Run the algorithm drill tests with Node's built-in test runner (no install needed).
// Usage: pnpm test               -> tests every drill you've written in JS/Algorithms/Drills
//        pnpm test fizzbuzz      -> only test files whose path includes "fizzbuzz"
//        pnpm test:answers       -> run the same tests against JS/Algorithms/Answers
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const testsDir = 'JS/Algorithms/Tests';
const args = process.argv.slice(2);
const answers = args.includes('--answers');
const filter = args.find((arg) => !arg.startsWith('--')) ?? '';

function findTests(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    console.error(`Can't read ${dir}: ${error.message}`);
    process.exit(2);
  }

  return entries.flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return findTests(path);
    return entry.name.endsWith('.test.js') ? [path] : [];
  });
}

const files = findTests(testsDir).filter((file) => file.includes(filter)).sort();

if (files.length === 0) {
  console.error(`No test files in ${testsDir} match "${filter}".`);
  process.exit(1);
}

const result = spawnSync(process.execPath, ['--test', ...files], {
  stdio: 'inherit',
  env: { ...process.env, ORGANIZEDJS_ANSWERS: answers ? '1' : '0' },
});

if (result.error) {
  console.error(`Couldn't start the test runner: ${result.error.message}`);
  process.exit(2);
}
process.exit(result.status ?? 1);
