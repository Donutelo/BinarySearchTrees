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

    includes(value) {
      if (this.root === null) return false;

      let currentNode = this.root;
      let data = this.root.value;

      while (currentNode !== null) {
        if (value === data) {
          return true;
        } else if (value < data) {
          currentNode = currentNode.left;

          if (currentNode === null) {
            break;
          }

          data = currentNode.value;

        } else if (value > data) {
          currentNode = currentNode.right;
          
          if (currentNode === null) {
            break;
          }

          data = currentNode.value;
        }
      }

      /*
      includes(left);
      if (this.root.value === value) return true;
      includes(right);
      */

      return false;
    },
  };

  return tree;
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
    cleanArray = [...new Set(array.sort((a, b) => a - b))];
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

module.exports = binaryTree;
