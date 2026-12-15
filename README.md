# Binary Search Trees

A **balanced binary search tree (BST)** implementation in JavaScript, built with factory functions and tested with [Jest](https://jestjs.io/).

The tree is built from an array: values are sorted, duplicates are removed, and the middle element of each subarray becomes the root, which guarantees a balanced tree from the start.

> A study project on data structures, based on The Odin Project's [binary search trees](https://www.theodinproject.com/) exercise. The goal is to reach a valid, well-understood solution rather than the most optimized one (see [Notes and future improvements](#notes-and-future-improvements)).

## Project structure

```
Binary Search Trees/
├── BST.js          # Binary search tree implementation
├── BST.spec.js     # Automated tests (Jest)
├── LinkedList.js   # Linked list (reused from another exercise), used as a queue
├── package.json
└── README.md
```

## Installation

Requires [Node.js](https://nodejs.org/).

```bash
npm install
```

## Running the tests

```bash
# Run the tests once
npm test

# Run the tests in watch mode
npm run watch
```

## Usage

```js
const binaryTree = require("./BST");

const tree = binaryTree([5, 3, 8, 1, 4, 7, 9]);

tree.includes(4); // true
tree.insert(10);
tree.deleteItem(8);
tree.height(5); // height of the node with value 5
tree.depth(5); // depth of the node with value 5
tree.isBalanced(); // true or false
tree.rebalance();

tree.inOrderForEach((node) => console.log(node.value));
```

Each node in the tree has the following shape:

```js
{ value: 2, left: null, right: null }
```

## API

`binaryTree(array = [])` returns an object with a `root` property and the methods below.

| Method | Description |
| --- | --- |
| `root` | Root node of the tree (`null` if the tree is empty). |
| `includes(value)` | Returns `true` if the value is in the tree, `false` otherwise. |
| `insert(value)` | Inserts a value into the tree. Duplicate or non-numeric values are ignored. |
| `deleteItem(value)` | Removes a value from the tree, handling all three cases: leaf node, node with one child, and node with two children (replaced by its successor). Does nothing if the value isn't in the tree. |
| `levelOrderForEach(callback)` | Traverses the tree breadth-first (level by level), calling `callback` with each node. |
| `inOrderForEach(callback)` | In-order traversal (left → root → right). |
| `preOrderForEach(callback)` | Pre-order traversal (root → left → right). |
| `postOrderForEach(callback)` | Post-order traversal (left → right → root). |
| `height(value)` | Height of the node with the given value (number of edges to the farthest leaf). Returns `undefined` if the value isn't in the tree. |
| `depth(value)` | Depth of the node with the given value (number of edges to the root). Returns `undefined` if the value isn't in the tree. |
| `isBalanced()` | Returns `true` if, for every node, the height difference between the left and right subtrees is at most 1. |
| `rebalance()` | Rebuilds the tree in a balanced way from its current values. |

### Remarks

- The traversal methods (`levelOrderForEach`, `inOrderForEach`, `preOrderForEach` and `postOrderForEach`) throw a `TypeError` (`"The parameter is not a function"`) if the argument is not a function.
- The `callback` receives the whole **node**, not just the value. Use `node.value` to access the value.
- The search, insert and delete methods only accept finite numbers; any other value is ignored (or returns `false`/`undefined`, depending on the method).
- The array passed to `binaryTree` should contain **numbers only**. There is no type validation at construction time (see the notes below).

## Linked list

`LinkedList.js` exports `createLinkedList()`, a simple linked list reused from another exercise. `BST.js` only uses the `prepend`, `getTail`, `size` and `removeAt` methods, which implement the **queue** for the level-order traversal.

## Notes and future improvements

Points identified during development and deliberately left for later, since they are outside the scope of the exercise.

### Performance

- **`levelOrderForEach`:** the implementation is recursive and makes one call per node, so the recursion depth is proportional to the **number of nodes** (not the height of the tree). On very large trees this can overflow the call stack. An iterative version is left commented out in the code.
- **Linked-list-based queue:** `size()` and `removeAt(size - 1)` traverse the list at every step, so the cost per node depends on the queue's size at that moment.
- **`height` and `isBalanced`:** `height` takes a value and restarts the search from the root (`returnNode`) on every recursive call, and `isBalanced` calls `height` for every node. The total cost is above linear: roughly `n · log² n` on balanced trees, approaching `n³` on degenerate trees. Taking the **node** instead of the value would remove the repeated search.

### Validation

- `buildTree` doesn't validate the types of the array elements: non-numeric values (such as strings or `NaN`) go through without an error.

### `LinkedList.js` (does not affect `BST.js`)

- `insertAt` creates nodes with `createLinkedList()` instead of `createNode()`.
- `insertAt`'s index validation (`index > size - 1`) prevents inserting at the end of the list, and `tail` is not updated.
- `toString` returns `""` for an empty list, but otherwise logs to the console and returns nothing.

### Tests and code cleanup

- The `isBalanced` tests only cover the `true` case; no test forces it to return `false`.
- The `node` parameter of `returnNode` is unused.

## Technologies

- JavaScript (Node.js)
- Jest
