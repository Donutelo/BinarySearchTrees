const binaryTree = require("./BST");

function printNodeValue(node = null) {
  if (node !== null) {
    console.log(node.value);
  } else {
    console.log(null);
  }
}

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
    expect(tree.includes(3.0000000001)).toBe(false);
  });
});

describe("The insert method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the tree is empty, the value is inserted in the root", () => {
    tree.insert(1);
    expect(tree.root.value).toBe(1);
  });

  test("The value is inserted in tree", () => {
    tree = binaryTree([2]);
    tree.insert(1);
    tree.insert(3);

    expect(tree.includes(1)).toBe(true);
    expect(tree.includes(3)).toBe(true);
  });
});

describe("The deleteItem method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If there is only one node, the tree is erased", () => {
    tree = binaryTree([2]);
    tree.deleteItem(2);
    expect(tree.root).toBe(null);
  });

  test("If the value is in the tree, it is deleted", () => {
    tree = binaryTree([1, 2, 3]);
    tree.deleteItem(1);
    expect(tree.includes(1)).toBe(false);

    tree.deleteItem(3);
    expect(tree.includes(3)).toBe(false);

    tree.deleteItem(2);
    expect(tree.includes(2)).toBe(false);

    tree.insert(2);
    tree.insert(1);
    tree.insert(3);
    tree.deleteItem(2);
    expect(tree.root).toBe(null);
  });

  test("If the value isn't in the list, it should do nothing", () => {
    tree = binaryTree([1, 2, 3]);
    tree.deleteItem(4);
    tree.deleteItem("2");
    tree.deleteItem(NaN);

    expect(tree.includes(1)).toBe(true);
    expect(tree.includes(3)).toBe(true);
    expect(tree.includes(2)).toBe(true);
  });
});

describe("The levelOrderForEach method is working", () => {
  let tree;
  let logSpy;

  beforeEach(() => {
    tree = binaryTree();
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("The method is traversing each node in the right order", () => {
    tree = binaryTree([1, 2, 3]);
    tree.levelOrderForEach(printNodeValue);
    expect(logSpy).toHaveBeenNthCalledWith(1, 2);
    expect(logSpy).toHaveBeenNthCalledWith(2, 1);
    expect(logSpy).toHaveBeenNthCalledWith(3, 3);
    expect(logSpy).toHaveBeenCalledTimes(3);
  });
});

describe("The other OrderForEach methods are working", () => {
  let tree;
  let logSpy;

  beforeEach(() => {
    tree = binaryTree();
    logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  test("The inOrderForEach method is working", () => {
    tree = binaryTree([1, 2, 3]);
    tree.inOrderForEach(printNodeValue);
    expect(logSpy).toHaveBeenNthCalledWith(1, 1);
    expect(logSpy).toHaveBeenNthCalledWith(2, 2);
    expect(logSpy).toHaveBeenNthCalledWith(3, 3);
    expect(logSpy).toHaveBeenCalledTimes(3);
  });

  test("The inOrderForEach method throws an error if the argument is not a function", () => {
    expect(() => tree.inOrderForEach("")).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.inOrderForEach(1)).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.inOrderForEach(null)).toThrow(
      new TypeError("The parameter is not a function"),
    );
  });

  test("The preOrderForEach method is working", () => {
    tree = binaryTree([1, 2, 3]);
    tree.preOrderForEach(printNodeValue);
    expect(logSpy).toHaveBeenNthCalledWith(1, 2);
    expect(logSpy).toHaveBeenNthCalledWith(2, 1);
    expect(logSpy).toHaveBeenNthCalledWith(3, 3);
    expect(logSpy).toHaveBeenCalledTimes(3);
  });

  test("The preOrderForEach method throws an error if the argument is not a function", () => {
    expect(() => tree.preOrderForEach("")).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.preOrderForEach(1)).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.preOrderForEach(null)).toThrow(
      new TypeError("The parameter is not a function"),
    );
  });

  test("The postOrderForEach method is working", () => {
    tree = binaryTree([1, 2, 3]);
    tree.postOrderForEach(printNodeValue);
    expect(logSpy).toHaveBeenNthCalledWith(1, 1);
    expect(logSpy).toHaveBeenNthCalledWith(2, 3);
    expect(logSpy).toHaveBeenNthCalledWith(3, 2);
    expect(logSpy).toHaveBeenCalledTimes(3);
  });

  test("The postOrderForEach method throws an error if the argument is not a function", () => {
    expect(() => tree.postOrderForEach("")).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.postOrderForEach(1)).toThrow(
      new TypeError("The parameter is not a function"),
    );
    expect(() => tree.postOrderForEach(null)).toThrow(
      new TypeError("The parameter is not a function"),
    );
  });
});

describe("The height method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the tree is empty, always return undefined", () => {
    expect(tree.height("")).toBe(undefined);
    expect(tree.height(1)).toBe(undefined);
    expect(tree.height(NaN)).toBe(undefined);
    expect(tree.height(undefined)).toBe(undefined);
  });

  test("If the value is not in the tree, it returns undefined", () => {
    tree = binaryTree([1, 2, 3]);
    expect(tree.height("A")).toBe(undefined);
    expect(tree.height("1")).toBe(undefined);
  });

  test("If the value is in the tree, it's height is corretcly returned", () => {
    tree = binaryTree([1, 2, 3, 4]);
    expect(tree.height(1)).toBe(0);
    expect(tree.height(2)).toBe(2);
    expect(tree.height(3)).toBe(1);
    expect(tree.height(4)).toBe(0);
  });
});

describe("The depth method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the value is not found, the method returns undefined", () => {
    tree = binaryTree([1, 2, 3, 4, 5]);

    expect(tree.depth("")).toBe(undefined);
    expect(tree.depth(0)).toBe(undefined);
    expect(tree.depth("a")).toBe(undefined);
    expect(tree.depth("1")).toBe(undefined);
  });

  test("If the value is found, the right deapth is returned", () => {
    tree = binaryTree([1, 2, 3, 4, 5]);

    expect(tree.depth(1)).toBe(1);
    expect(tree.depth(2)).toBe(2);
    expect(tree.depth(3)).toBe(0);
    expect(tree.depth(4)).toBe(1);
    expect(tree.depth(5)).toBe(2);
  });
});

describe("The isBalanced method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the tree is balanced, returns true", () => {
    expect(tree.isBalanced()).toBe(true);

    tree = binaryTree([1, 2, 3]);
    expect(tree.isBalanced()).toBe(true);

    tree = binaryTree([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(tree.isBalanced()).toBe(true);
  });
});

describe("The rebalance method is working", () => {
  let tree;

  beforeEach(() => {
    tree = binaryTree();
  });

  test("If the tree is rebalanced, returns true", () => {
    tree = binaryTree([1, 2, 3, 4, 5]);
    tree.rebalance();
    expect(tree.isBalanced()).toBe(true);
  });
});