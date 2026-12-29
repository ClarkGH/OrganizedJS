// Run the algorithm drill tests with Node's built-in test runner (no install needed).
// Usage: pnpm test               -> tests every drill you've written in JS/Algorithms/Drills
//        pnpm test fizzbuzz      -> only test files whose path includes "fizzbuzz"
//        pnpm test:answers       -> run the same tests against JS/Algorithms/Answers
// Drills whose functions are still empty are listed as "not started" instead of failing.
import { readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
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

// A drill counts as started once any exported function has something in its body.
// If the file can't load or exports nothing, run its test anyway so the real error shows.
function isStarted(testFile) {
    const name = relative(testsDir, testFile).replace(/\.test\.js$/, '.js');
    const target = resolve('JS/Algorithms', answers ? 'Answers' : 'Drills', name);
    let exported;
    try {
        exported = require(target);
    } catch {
        return true;
    }

    const fns = Object.values(exported).filter((value) => typeof value === 'function');
    if (fns.length === 0) return true;
    return fns.some((fn) => !/\{\s*\}$/.test(fn.toString()));
}

const matching = findTests(testsDir).filter((file) => file.includes(filter)).sort();

if (matching.length === 0) {
    console.error(`No test files in ${testsDir} match "${filter}".`);
    process.exit(1);
}

const files = matching.filter(isStarted);
const notStarted = matching.filter((file) => !files.includes(file));

if (notStarted.length > 0) {
    const names = notStarted.map((file) => relative(testsDir, file).replace(/\.test\.js$/, ''));
    console.log(`Not started (empty function), skipped: ${names.join(', ')}\n`);
}

if (files.length === 0) {
    console.log('Nothing to test yet. Fill in a drill, then run this again.');
    process.exit(0);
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
