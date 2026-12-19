// The building blocks
// Not written yet. To cover:
// - object types
// - arrays vs. tuples (priority)
//   - [number, number] (one pair) vs. Array<[number, number]> (many pairs)
//   - why an array literal is inferred as number[], not a tuple, and how to get a tuple
//   - indexing number[] gives number | undefined under noUncheckedIndexedAccess; tuples don't
//   - why ?. doesn't fix "possibly undefined" on an index lookup
//   - arrays compare by reference: includes([4, 3]) is false, so use a Set of strings
// - readonly
// - optional properties vs. undefined
// - index signatures and Record
