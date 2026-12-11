const binaryTree = require("./BST");

describe("The function is returning a balanced binary tree", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("An empty list returns an empty tree", () => {
    tree = binaryTree([]);
    expect(tree.root).toEqual(null);
  });

  test("A list returns the equivalent balanced binary tree", () => {
    tree = binaryTree([1, 2, 3]);
    expect(tree.root).toEqual({
      value: 2,
      right: { value: 3, right: null, left: null },
      left: { value: 1, right: null, left: null },
    });
  });
});

describe("The includes method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the list is empty, always returns false", () => {
    expect(tree.includes("")).toBe(false);
    expect(tree.includes(undefined)).toBe(false);
    expect(tree.includes(1)).toBe(false);
  });

  test("If the list has the value, it returns true", () => {
    tree = binaryTree([1, 2, 3]);
    expect(tree.includes(1)).toBe(true);
    expect(tree.includes(2)).toBe(true);
    expect(tree.includes(3)).toBe(true);
  });

  test("If the list doesn't have the value, it returns false", () => {
    tree = binaryTree([1, 2, 3]);
    expect(tree.includes(4)).toBe(false);
    expect(tree.includes("2")).toBe(false);
    expect(tree.includes(3.000000000000000001)).toBe(false);
  });
});