// =============================================
// DATA STRUCTURE IMPLEMENTATIONS
// Stack, Queue, Linked List, Binary Search Tree
// =============================================

// ------------------------------------------
// STACK
// ------------------------------------------
class StackDS {
    constructor() {
        this.items = [];
        this.maxSize = 12;
    }

    push(val) {
        if (this.items.length >= this.maxSize) {
            return { success: false, message: 'Stack Overflow! Maximum size reached.' };
        }
        this.items.push(val);
        return { success: true, message: `Pushed ${val}`, value: val, index: this.items.length - 1 };
    }

    pop() {
        if (this.items.length === 0) {
            return { success: false, message: 'Stack Underflow! Stack is empty.' };
        }
        const val = this.items.pop();
        return { success: true, message: `Popped ${val}`, value: val, index: this.items.length };
    }

    peek() {
        if (this.items.length === 0) {
            return { success: false, message: 'Stack is empty. Nothing to peek.' };
        }
        const val = this.items[this.items.length - 1];
        return { success: true, message: `Top element: ${val}`, value: val, index: this.items.length - 1 };
    }

    size() {
        return this.items.length;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    getItems() {
        return [...this.items];
    }

    clear() {
        this.items = [];
    }
}

// ------------------------------------------
// QUEUE
// ------------------------------------------
class QueueDS {
    constructor() {
        this.items = [];
        this.maxSize = 15;
    }

    enqueue(val) {
        if (this.items.length >= this.maxSize) {
            return { success: false, message: 'Queue is full! Maximum size reached.' };
        }
        this.items.push(val);
        return { success: true, message: `Enqueued ${val}`, value: val, index: this.items.length - 1 };
    }

    dequeue() {
        if (this.items.length === 0) {
            return { success: false, message: 'Queue is empty! Nothing to dequeue.' };
        }
        const val = this.items.shift();
        return { success: true, message: `Dequeued ${val}`, value: val, index: 0 };
    }

    front() {
        if (this.items.length === 0) {
            return { success: false, message: 'Queue is empty.' };
        }
        const val = this.items[0];
        return { success: true, message: `Front element: ${val}`, value: val, index: 0 };
    }

    rear() {
        if (this.items.length === 0) {
            return { success: false, message: 'Queue is empty.' };
        }
        const val = this.items[this.items.length - 1];
        return { success: true, message: `Rear element: ${val}`, value: val, index: this.items.length - 1 };
    }

    size() {
        return this.items.length;
    }

    isEmpty() {
        return this.items.length === 0;
    }

    getItems() {
        return [...this.items];
    }

    clear() {
        this.items = [];
    }
}

// ------------------------------------------
// LINKED LIST (Singly)
// ------------------------------------------
class LLNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedListDS {
    constructor() {
        this.head = null;
        this._size = 0;
        this.maxSize = 10;
    }

    insertAtHead(val) {
        if (this._size >= this.maxSize) {
            return { success: false, message: 'List is full! Maximum size reached.' };
        }
        const node = new LLNode(val);
        node.next = this.head;
        this.head = node;
        this._size++;
        return { success: true, message: `Inserted ${val} at head`, highlightIndex: 0 };
    }

    insertAtTail(val) {
        if (this._size >= this.maxSize) {
            return { success: false, message: 'List is full! Maximum size reached.' };
        }
        const node = new LLNode(val);
        if (!this.head) {
            this.head = node;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = node;
        }
        this._size++;
        return { success: true, message: `Inserted ${val} at tail`, highlightIndex: this._size - 1 };
    }

    insertAtIndex(val, index) {
        if (this._size >= this.maxSize) {
            return { success: false, message: 'List is full! Maximum size reached.' };
        }
        if (index < 0 || index > this._size) {
            return { success: false, message: `Invalid index. Must be 0-${this._size}.` };
        }
        if (index === 0) return this.insertAtHead(val);
        if (index === this._size) return this.insertAtTail(val);

        const node = new LLNode(val);
        let current = this.head;
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }
        node.next = current.next;
        current.next = node;
        this._size++;
        return { success: true, message: `Inserted ${val} at index ${index}`, highlightIndex: index };
    }

    deleteAtHead() {
        if (!this.head) {
            return { success: false, message: 'List is empty!' };
        }
        const val = this.head.data;
        this.head = this.head.next;
        this._size--;
        return { success: true, message: `Deleted ${val} from head`, value: val, highlightIndex: 0 };
    }

    deleteAtTail() {
        if (!this.head) {
            return { success: false, message: 'List is empty!' };
        }
        if (!this.head.next) {
            const val = this.head.data;
            this.head = null;
            this._size--;
            return { success: true, message: `Deleted ${val} from tail`, value: val, highlightIndex: 0 };
        }
        let current = this.head;
        while (current.next.next) {
            current = current.next;
        }
        const val = current.next.data;
        current.next = null;
        this._size--;
        return { success: true, message: `Deleted ${val} from tail`, value: val, highlightIndex: this._size };
    }

    deleteByValue(val) {
        if (!this.head) {
            return { success: false, message: 'List is empty!' };
        }
        if (this.head.data === val) {
            return this.deleteAtHead();
        }
        let current = this.head;
        let index = 0;
        while (current.next) {
            index++;
            if (current.next.data === val) {
                current.next = current.next.next;
                this._size--;
                return { success: true, message: `Deleted ${val}`, value: val, highlightIndex: index };
            }
            current = current.next;
        }
        return { success: false, message: `Value ${val} not found in list.` };
    }

    search(val) {
        let current = this.head;
        let index = 0;
        const traversal = [];
        while (current) {
            traversal.push({ index, value: current.data, isTarget: current.data === val });
            if (current.data === val) {
                return { success: true, message: `Found ${val} at index ${index}`, index, traversal };
            }
            current = current.next;
            index++;
        }
        return { success: false, message: `Value ${val} not found.`, index: -1, traversal };
    }

    toArray() {
        const arr = [];
        let current = this.head;
        while (current) {
            arr.push(current.data);
            current = current.next;
        }
        return arr;
    }

    size() {
        return this._size;
    }

    clear() {
        this.head = null;
        this._size = 0;
    }
}

// ------------------------------------------
// BINARY SEARCH TREE
// ------------------------------------------
class BSTNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

class BSTDS {
    constructor() {
        this.root = null;
        this._size = 0;
        this.maxSize = 15;
    }

    insert(val) {
        if (this._size >= this.maxSize) {
            return { success: false, message: 'Tree is full! Maximum size reached.' };
        }

        const path = [];

        const insertNode = (node, value) => {
            if (!node) {
                this._size++;
                return new BSTNode(value);
            }
            path.push(node.data);
            if (value < node.data) {
                node.left = insertNode(node.left, value);
            } else if (value > node.data) {
                node.right = insertNode(node.right, value);
            } else {
                return node; // Duplicate
            }
            return node;
        };

        const sizeBefore = this._size;
        this.root = insertNode(this.root, val);

        if (this._size === sizeBefore) {
            return { success: false, message: `Value ${val} already exists in tree.` };
        }

        return { success: true, message: `Inserted ${val}`, path, value: val };
    }

    delete(val) {
        let found = false;
        const path = [];

        const deleteNode = (node, value) => {
            if (!node) return null;
            path.push(node.data);

            if (value < node.data) {
                node.left = deleteNode(node.left, value);
            } else if (value > node.data) {
                node.right = deleteNode(node.right, value);
            } else {
                found = true;
                // Node with one child or no child
                if (!node.left) return node.right;
                if (!node.right) return node.left;

                // Node with two children: get inorder successor
                let successor = node.right;
                while (successor.left) {
                    successor = successor.left;
                }
                node.data = successor.data;
                node.right = deleteNode(node.right, successor.data);
            }
            return node;
        };

        this.root = deleteNode(this.root, val);

        if (found) {
            this._size--;
            return { success: true, message: `Deleted ${val}`, path, value: val };
        }
        return { success: false, message: `Value ${val} not found in tree.`, path };
    }

    search(val) {
        const path = [];
        let found = false;

        const searchNode = (node, value) => {
            if (!node) return;
            path.push(node.data);
            if (value === node.data) {
                found = true;
                return;
            }
            if (value < node.data) {
                searchNode(node.left, value);
            } else {
                searchNode(node.right, value);
            }
        };

        searchNode(this.root, val);

        if (found) {
            return { success: true, message: `Found ${val}`, path, value: val };
        }
        return { success: false, message: `Value ${val} not found.`, path };
    }

    // Traversals
    inorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            traverse(node.left);
            result.push(node.data);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    preorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            result.push(node.data);
            traverse(node.left);
            traverse(node.right);
        };
        traverse(this.root);
        return result;
    }

    postorder() {
        const result = [];
        const traverse = (node) => {
            if (!node) return;
            traverse(node.left);
            traverse(node.right);
            result.push(node.data);
        };
        traverse(this.root);
        return result;
    }

    levelorder() {
        const result = [];
        if (!this.root) return result;
        const queue = [this.root];
        while (queue.length > 0) {
            const node = queue.shift();
            result.push(node.data);
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        return result;
    }

    // Get tree structure for rendering
    getTreeData() {
        const nodes = [];
        const edges = [];

        const traverse = (node, x, y, spread, depth) => {
            if (!node) return;
            nodes.push({ data: node.data, x, y, depth });

            if (node.left) {
                const childX = x - spread;
                const childY = y + 65;
                edges.push({ x1: x, y1: y, x2: childX, y2: childY });
                traverse(node.left, childX, childY, spread * 0.55, depth + 1);
            }
            if (node.right) {
                const childX = x + spread;
                const childY = y + 65;
                edges.push({ x1: x, y1: y, x2: childX, y2: childY });
                traverse(node.right, childX, childY, spread * 0.55, depth + 1);
            }
        };

        const startX = 50; // percentage
        const startY = 35;
        const initialSpread = 22;
        traverse(this.root, startX, startY, initialSpread, 0);

        return { nodes, edges };
    }

    size() {
        return this._size;
    }

    clear() {
        this.root = null;
        this._size = 0;
    }
}

// Data structure metadata
const DSInfo = {
    stack: {
        name: 'Stack',
        description: 'A Stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. Elements are added and removed from the same end, called the "top". Think of it as a stack of plates — you can only add or remove from the top.',
        timeBadge: 'Push/Pop: O(1)',
        operations: [
            { op: 'Push', time: 'O(1)' },
            { op: 'Pop', time: 'O(1)' },
            { op: 'Peek', time: 'O(1)' },
            { op: 'Search', time: 'O(n)' }
        ],
        useCases: 'Function call stack, undo/redo operations, expression evaluation and syntax parsing, browser history (back button), depth-first search, balanced parentheses checking.',
        buttons: ['Push', 'Pop', 'Peek', 'Clear']
    },
    queue: {
        name: 'Queue',
        description: 'A Queue is a linear data structure that follows the First-In-First-Out (FIFO) principle. Elements are added at the rear (enqueue) and removed from the front (dequeue). Think of it as a line of people waiting — first come, first served.',
        timeBadge: 'Enqueue/Dequeue: O(1)',
        operations: [
            { op: 'Enqueue', time: 'O(1)' },
            { op: 'Dequeue', time: 'O(1)' },
            { op: 'Front', time: 'O(1)' },
            { op: 'Search', time: 'O(n)' }
        ],
        useCases: 'Process scheduling (CPU), breadth-first search, printer job queue, message queues, request handling in web servers, buffering (streaming).',
        buttons: ['Enqueue', 'Dequeue', 'Front', 'Rear', 'Clear']
    },
    linkedlist: {
        name: 'Linked List',
        description: 'A Linked List is a linear data structure where each element (node) contains data and a reference (pointer) to the next node. Unlike arrays, linked lists do not store elements in contiguous memory locations, allowing efficient insertions and deletions.',
        timeBadge: 'Insert/Delete: O(1)–O(n)',
        operations: [
            { op: 'Insert Head', time: 'O(1)' },
            { op: 'Insert Tail', time: 'O(n)' },
            { op: 'Delete', time: 'O(n)' },
            { op: 'Search', time: 'O(n)' }
        ],
        useCases: 'Dynamic memory allocation, implementing stacks and queues, polynomial arithmetic, adjacency lists for graphs, music playlist (prev/next), undo functionality.',
        buttons: ['Insert Head', 'Insert Tail', 'Insert At', 'Delete Head', 'Delete Tail', 'Delete Value', 'Search', 'Clear']
    },
    bst: {
        name: 'Binary Search Tree',
        description: 'A Binary Search Tree (BST) is a tree data structure where each node has at most two children. For every node, all values in the left subtree are smaller and all values in the right subtree are larger. This property enables efficient searching, insertion, and deletion.',
        timeBadge: 'Avg: O(log n)',
        operations: [
            { op: 'Insert', time: 'O(log n) avg' },
            { op: 'Delete', time: 'O(log n) avg' },
            { op: 'Search', time: 'O(log n) avg' },
            { op: 'Traversal', time: 'O(n)' }
        ],
        useCases: 'Database indexing, auto-complete, spell checkers, file systems, expression trees, priority queues (with balanced BST), range queries.',
        buttons: ['Insert', 'Delete', 'Search', 'Inorder', 'Preorder', 'Postorder', 'Level Order', 'Clear']
    }
};