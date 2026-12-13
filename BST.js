const createLinkedList = require("./LinkedList");

function createNode(value = null) {
  const node = {
    value,
    left: null,
    right: null,
  };

  return node;
}

function binaryTree(array = []) {
  const tree = {
    root: buildTree(array),

    initialOrderCheck(callback) {
      if (typeof callback !== "function")
        throw new TypeError("The parameter is not a function");
      if (this.root === null) return null;
    },

    returnNode(value = null, node = null) {
      if (!Number.isFinite(value)) return undefined;

      let currentNode = this.root;

      while (currentNode !== null) {
        if (value === currentNode.value) {
          return currentNode;
        } else if (value < currentNode.value) {
          currentNode = currentNode.left;
        } else if (value > currentNode.value) {
          currentNode = currentNode.right;
        }
      }

      return undefined;
    },

    includes(value) {
      if (!Number.isFinite(value)) return false;

      let currentNode = this.root;

      while (currentNode !== null) {
        if (value === currentNode.value) {
          return true;
        } else if (value < currentNode.value) {
          currentNode = currentNode.left;
        } else if (value > currentNode.value) {
          currentNode = currentNode.right;
        }
      }

      return false;
    },

    insert(value) {
      if (!Number.isFinite(value)) return;

      if (this.root === null) {
        this.root = buildTree([value]);
        return;
      }

      let currentNode = this.root;

      while (currentNode !== null) {
        if (value === currentNode.value) {
          return;
        } else if (value < currentNode.value) {
          if (currentNode.left === null) {
            currentNode.left = createNode(value);
            return;
          }

          currentNode = currentNode.left;
        } else if (value > currentNode.value) {
          if (currentNode.right === null) {
            currentNode.right = createNode(value);
            return;
          }

          currentNode = currentNode.right;
        }
      }
    },

    deleteItem(value) {
      if (!Number.isFinite(value)) return;
      if (this.root === null) return;

      let currentNode = this.root;

      while (currentNode !== null) {
        if (value === currentNode.value) {
          this.root = null;
          return;
        } else if (value > currentNode.value) {
          if (value === currentNode.right) {
            currentNode.right = null;
            return;
          }

          currentNode = currentNode.right;
        } else if (value < currentNode.value) {
          if (value === currentNode.left) {
            currentNode.left = null;
            return;
          }

          currentNode = currentNode.left;
        }
      }
    },

    levelOrderForEach(callback) {
      if (this.initialOrderCheck(callback) === null) return;

      let queue = createLinkedList();
      queue.prepend(this.root);

      // Implementation with recursion:
      searchForLevelOrder(queue, callback);

      /*
      // Implementation without recursion:
      let currentNode;
      while(queue.size() !== 0) {
        currentNode = queue.getTail();
        callback(currentNode);
        if (currentNode.left !== null) queue.prepend(currentNode.left);
        if (currentNode.right !== null) queue.prepend(currentNode.right);
        queue.removeAt(queue.size() - 1);
      };
      */
    },

    inOrderForEach(callback) {
      if (this.initialOrderCheck(callback) === null) return;

      let currentNode = this.root;
      searchForInOrderEach(currentNode, callback);
    },

    preOrderForEach(callback) {
      if (this.initialOrderCheck(callback) === null) return;

      let currentNode = this.root;
      searchForPreOrderEach(currentNode, callback);
    },

    postOrderForEach(callback) {
      if (this.initialOrderCheck(callback) === null) return;

      let currentNode = this.root;
      searchForPostOrderEach(currentNode, callback);
    },

    height(value) {
      let node = this.returnNode(value);
      if (node === undefined) return undefined;

      if (node.right === null && node.left === null) {
        return 0;
      } else if (node.right !== null && node.left === null) {
        return 1 + this.height(node.right.value);
      } else if (node.right === null && node.left !== null) {
        return 1 + this.height(node.left.value);
      } else {
        return (
          1 +
          Math.max(this.height(node.left.value), this.height(node.right.value))
        );
      }
    },

    depth(value) {
      if (!Number.isFinite(value)) return;

      let deapth = 0;
      let currentNode = this.root;

      while (currentNode !== null) {
        if (value === currentNode.value) {
          return deapth;
        } else if (value < currentNode.value) {
          deapth++;
          currentNode = currentNode.left;
        } else if (value > currentNode.value) {
          deapth++;
          currentNode = currentNode.right;
        }
      }

      return undefined;
    },

    isBalanced(node = this.root) {
      if (node === null) return true;

      let leftChild = null;
      if (node.left !== null && node.left !== undefined) {
        leftChild = node.left;
      }

      let rightChild = null;
      if (node.right !== null && node.right !== undefined) {
        rightChild = node.right;
      }

      let heightLeftTree;
      if (leftChild !== null) {
        heightLeftTree = this.height(leftChild.value);
      } else {
        heightLeftTree = -1;
      }

      let heightRightTree;
      if (rightChild !== null) {
        heightRightTree = this.height(rightChild.value);
      } else {
        heightRightTree = -1;
      }

      if (Math.abs(heightLeftTree - heightRightTree) > 1) {
        return false;
      } else {
        return this.isBalanced(leftChild) && this.isBalanced(rightChild);
      }
    },

    rebalance() {
      const values = [];
      this.inOrderForEach((node) => values.push(node.value));
      this.root = buildTree(values);
    },
  };

  return tree;
}

function searchForInOrderEach(root, callback) {
  if (root === null) return;

  searchForInOrderEach(root.left, callback);
  callback(root);
  searchForInOrderEach(root.right, callback);
}

function searchForPreOrderEach(root, callback) {
  if (root === null) return;

  callback(root);
  searchForPreOrderEach(root.left, callback);
  searchForPreOrderEach(root.right, callback);
}

function searchForPostOrderEach(root, callback) {
  if (root === null) return;

  searchForPostOrderEach(root.left, callback);
  searchForPostOrderEach(root.right, callback);
  callback(root);
}

function searchForLevelOrder(queue, callback) {
  if (queue.size() === 0) return;

  let currentNode = queue.getTail();
  callback(currentNode);

  queue.removeAt(queue.size() - 1);

  if (currentNode.left !== null) queue.prepend(currentNode.left);
  if (currentNode.right !== null) queue.prepend(currentNode.right);

  searchForLevelOrder(queue, callback);
}

function isSortedAndUnique(array) {
  for (let i = 1; i < array.length; i++) {
    if (array[i] <= array[i - 1]) return false;
  }

  return true;
}

function buildTree(array) {
  let cleanArray;
  if (!isSortedAndUnique(array)) {
    cleanArray = [...new Set([...array].sort((a, b) => a - b))];
  } else {
    cleanArray = array;
  }

  const start = 0;
  const end = cleanArray.length - 1;

  if (start > end) return null;
  const mid = Math.floor((start + end) / 2);
  const treeNode = createNode(cleanArray[mid]);

  treeNode.left = buildTree(cleanArray.slice(start, mid));
  treeNode.right = buildTree(cleanArray.slice(mid + 1, end + 1));

  return treeNode;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

module.exports = binaryTree;
