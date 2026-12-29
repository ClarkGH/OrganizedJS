// Loads a drill (or its answer, when run with `pnpm test:answers`) so a test can call it.
const path = require('node:path');

function load(file) {
    const folder = process.env.ORGANIZEDJS_ANSWERS === '1' ? 'Answers' : 'Drills';
    const fullPath = path.join(__dirname, '..', folder, file);
    const exported = require(fullPath);

    if (Object.keys(exported).length === 0) {
        throw new Error(`${folder}/${file} doesn't export anything. Keep the module.exports line at the bottom.`);
    }
    return exported;
}

module.exports = { load };
