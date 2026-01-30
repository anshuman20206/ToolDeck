
import { DS_IMAGES } from './ds-images';

export type DataStructure = {
    id: string;
    name: string;
    category: 'Linear' | 'Non-Linear' | 'Hash-Based' | 'Advanced';
    description: string;
    useCases: string;
    imageUrl: string;
    imageHint: string;
};

const DS_DEFINITIONS: Omit<DataStructure, 'imageUrl' | 'imageHint'>[] = [
    // Linear
    {
        id: 'array',
        name: 'Array',
        category: 'Linear',
        description: 'An array is a collection of items stored at contiguous memory locations. It is the simplest data structure where each data element can be randomly accessed by using its index number.',
        useCases: 'Storing collections of items (e.g., a list of numbers), implementing other data structures like stacks and queues, lookup tables or matrices.',
    },
    {
        id: 'linked-list',
        name: 'Linked List',
        category: 'Linear',
        description: 'A linked list is a linear data structure, in which the elements are not stored at contiguous memory locations. The elements in a linked list are linked using pointers.',
        useCases: 'Implementing stacks and queues, image viewers, music players (next/previous song), dynamic memory allocation.',
    },
    {
        id: 'stack',
        name: 'Stack',
        category: 'Linear',
        description: 'A stack is a linear data structure that follows the LIFO (Last-In, First-Out) principle. It has one end, and all operations (push, pop) are performed only at this end.',
        useCases: 'Function call management (call stack), undo/redo functionality in text editors, expression evaluation (e.g., infix to postfix).',
    },
    {
        id: 'queue',
        name: 'Queue',
        category: 'Linear',
        description: 'A queue is a linear data structure that follows the FIFO (First-In, First-Out) principle. It has two ends: a front and a rear. Elements are added at the rear and removed from the front.',
        useCases: 'CPU scheduling, handling requests on a single shared resource (like a printer), data buffers (e.g., in streaming data).',
    },
    // Non-Linear
    {
        id: 'tree',
        name: 'Tree',
        category: 'Non-Linear',
        description: 'A tree is a hierarchical data structure that consists of nodes connected by edges. Each tree has a root node, and all other nodes are descendants of the root.',
        useCases: 'File systems, database indexing (B-Trees), representing hierarchical data like an organization chart, Abstract Syntax Trees in compilers.',
    },
    {
        id: 'graph',
        name: 'Graph',
        category: 'Non-Linear',
        description: 'A graph is a non-linear data structure consisting of nodes (or vertices) and edges that connect pairs of nodes. Graphs can be directed or undirected.',
        useCases: 'Social networks, Google Maps (pathfinding algorithms like Dijkstra\'s), recommendation engines, network routing protocols.',
    },
    {
        id: 'heap',
        name: 'Heap',
        category: 'Non-Linear',
        description: 'A heap is a specialized tree-based data structure that satisfies the heap property. In a max heap, for any given node C, if P is a parent node of C, then the value of P is greater than or equal to the value of C. In a min heap, the value of P is less than or equal to the value of C.',
        useCases: 'Implementing priority queues, Heap Sort algorithm, finding the kth largest/smallest element efficiently.',
    },
    // Hash-Based
    {
        id: 'hash-table',
        name: 'Hash Table',
        category: 'Hash-Based',
        description: 'A hash table is a data structure that implements an associative array abstract data type, a structure that can map keys to values. A hash table uses a hash function to compute an index into an array of buckets or slots, from which the desired value can be found.',
        useCases: 'Database indexing, caches, implementing dictionaries or sets, looking up IP addresses from hostnames (DNS).',
    },
    // Advanced
    {
        id: 'trie',
        name: 'Trie',
        category: 'Advanced',
        description: 'A Trie, also known as a digital tree or prefix tree, is a tree-like data structure that proves to be very efficient for solving problems on strings. It is used to store and retrieve keys in a dataset of strings.',
        useCases: 'Autocomplete features in search engines, spell checkers, IP routing (longest prefix matching).',
    },
    {
        id: 'segment-tree',
        name: 'Segment Tree',
        category: 'Advanced',
        description: 'A segment tree is a tree data structure for storing information about intervals, or segments. It allows querying which of the stored segments contain a given point.',
        useCases: 'Range sum queries, range minimum/maximum queries on an array, computational geometry problems.',
    },
    {
        id: 'fenwick-tree',
        name: 'Fenwick Tree',
        category: 'Advanced',
        description: 'A Fenwick tree, also known as a Binary Indexed Tree (BIT), is a data structure that can efficiently update elements and calculate prefix sums in a table of numbers.',
        useCases: 'Efficiently calculating prefix sums, which is useful in problems involving cumulative frequency or range sum queries where updates are also frequent.',
    },
    {
        id: 'disjoint-set',
        name: 'Disjoint Set Union',
        category: 'Advanced',
        description: 'A Disjoint Set Union (DSU) or Union-Find data structure is a data structure that keeps track of a set of elements partitioned into a number of disjoint (non-overlapping) subsets. It provides two primary operations: find (determine which subset an element is in) and union (join two subsets into a single subset).',
        useCases: 'Kruskal\'s algorithm for finding Minimum Spanning Tree, detecting cycles in a graph, network connectivity problems.',
    },
];

export const DATA_STRUCTURES: DataStructure[] = DS_DEFINITIONS.map(ds => ({
    ...ds,
    imageUrl: DS_IMAGES[ds.id]?.imageUrl || 'https://placehold.co/600x400.png',
    imageHint: DS_IMAGES[ds.id]?.imageHint || 'data structure'
}));
