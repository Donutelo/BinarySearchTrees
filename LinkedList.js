function createNode(value = null) {
  const node = {
    value,
    nextNode: null,
  };

  return node;
}

function createLinkedList(name = "") {
  const obj = {
    name,
    head: null,
    tail: null,

    append(value) {
      const node = createNode(value);

      if (this.head === null) {
        this.head = node;
      } else {
        this.tail.nextNode = node;
      }

      this.tail = node;
    },

    prepend(value) {
      const node = createNode(value);

      if (this.head === null) {
        this.tail = node;
      } else {
        node.nextNode = this.head;
      }

      this.head = node;
    },

    size() {
      let n = 0;
      let currentNode = this.head;

      while (currentNode !== null) {
        n++;
        currentNode = currentNode.nextNode;
      }

      return n;
    },

    getHead() {
      return this.head?.value;
    },

    getTail() {
      return this.tail?.value;
    },

    at(index) {
      if (!Number.isInteger(index) || index < 0) return undefined;

      let currentNode = this.head;

      for (let i = 0; i < index && currentNode !== null; i++) {
        currentNode = currentNode.nextNode;
      }

      return currentNode?.value;
    },

    pop() {
      if (this.head === null) return undefined;

      const value = this.head.value;
      this.head = this.head.nextNode;

      if (this.head === null) this.tail = null;

      return value;
    },

    contains(value) {
      let currentNode = this.head;

      while (currentNode !== null) {
        if (currentNode.value === value) {
          return true;
        }

        currentNode = currentNode.nextNode;
      }

      return false;
    },

    findIndex(value) {
      let currentNode = this.head;
      let index = 0;

      while (currentNode !== null) {
        if (currentNode.value === value) return index;

        currentNode = currentNode.nextNode;
        index++;
      }

      return -1;
    },

    toString() {
      if (this.head === null) return "";

      const nodes = [];
      let currentNode = this.head;

      while (currentNode !== null) {
        nodes.push(`( ${currentNode.value} )`);
        currentNode = currentNode.nextNode;
      }

      console.log(`${nodes.join(" -> ")} -> null`);
    },

    insertAt(index, ...values) {
      let size = this.size();
      if (0 > index || index > size - 1)
        throw new RangeError("Value out of range");

      if (!Number.isInteger(index))
        throw new TypeError("Index must be a integer");

      if (values.length === 0) return;

      let previousNode = null;
      let currentNode = this.head;

      for (let i = 0; i < index; i++) {
        previousNode = currentNode;
        currentNode = currentNode.nextNode;
      }

      let firstNewNode = null;
      let lastNewNode = null;

      for (const value of values) {
        const newNode = createLinkedList();
        newNode.value = value;

        if (firstNewNode === null) {
          firstNewNode = newNode;
        } else {
          lastNewNode.nextNode = newNode;
        }

        lastNewNode = newNode;
      }

      lastNewNode.nextNode = currentNode;

      if (previousNode === null) {
        this.head = firstNewNode;
      } else {
        previousNode.nextNode = firstNewNode;
      }
    },

    removeAt(index) {
      if (!Number.isInteger(index)) {
        throw new TypeError("Index must be a integer");
      }

      let size = this.size();
      if (0 > index || index > size - 1) {
        throw new RangeError("Value out of range");
      }

      if (index === 0) {
        this.head = this.head.nextNode;

        if (this.head === null) {
          this.tail = null;
        }

        return;
      }

      let previousNode = this.head;

      for (let i = 0; i < index - 1; i++) {
        previousNode = previousNode.nextNode;
      }

      const removedNode = previousNode.nextNode;
      previousNode.nextNode = removedNode.nextNode;

      if (removedNode === this.tail) {
        this.tail = previousNode;
      }
    },
  };

  return obj;
}

module.exports = createLinkedList;
