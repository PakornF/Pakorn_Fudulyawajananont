# Merge Three Sorted Collections

A TypeScript implementation of a function that merges three pre-sorted integer collections into a single array sorted in ascending order, without using any sort function.

## Problem

```
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- `collection_1` and `collection_2` are sorted ascending (min 0 → max)
- `collection_3` is sorted descending (max → min 0)
- The result must be sorted ascending
- No sort function may be used

## Approach

The function uses a **three-way merge** with one pointer per collection:

- `collection_1` and `collection_2` are read from the front (index 0 upward).
- `collection_3` is read from the back (last index downward), which visits its values in ascending order without reversing or sorting it.
- At each step, the smallest of the current values is appended to the result.

**Complexity:** O(n) time and O(n) space for the result, where n is the total number of elements. The input arrays are not modified.

## Requirements

- [Node.js](https://nodejs.org/) 18 or newer (includes npm)

## Setup

```bash
git clone https://github.com/PakornF/Pakorn_Fudulyawajananont.git
cd Pakorn_Fudulyawajananont
npm install
```

## Run the code

```bash
npm start
```

This compiles the TypeScript into `dist/` and runs the demo.

Expected output:
```
The demo merges `[0, 3, 5, 9]`, `[1, 2, 8, 10]` and `[11, 7, 4, 0]`.
Expected output:

merged: [
   0,  0, 1, 2, 3,
   4,  5, 7, 8, 9,
  10, 11
]
```

## Run the unit tests

```bash
npm test
```

The tests cover:

- A normal merge of three collections
- All collections empty, and some collections empty
- Single-element collections and collections of different lengths
- Duplicate values within and across collections
- The input arrays are not modified
- `Array.prototype.sort` is never called
- 200 randomized runs that check the result is in ascending order and contains exactly the input values

## Notes

- TypeScript is pinned to version 5 for compatibility with `ts-jest`.
- `self_introduction.MOV` is stored with Git LFS. To download it with the clone, install [Git LFS](https://git-lfs.com/) first, or view it directly on GitHub.