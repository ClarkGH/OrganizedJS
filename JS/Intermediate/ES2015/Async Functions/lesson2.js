// Async Functions: async/await vs .then, side by side
// Not written yet. To cover:
// - the same fetch written both ways
// - the mapping: await ↔ .then, try/catch ↔ .catch, return value ↔ returned chain
// - res.text() / res.json() are promises too (the second await)
// - forgetting `return` inside .then
// - fetch doesn't reject on a 404: check res.ok
// - top-level await: .mjs files only (not inside a plain function)
// - don't mix both styles in one function
