
export type DSImageData = {
    [key: string]: {
        imageUrl: string;
        imageHint: string;
    };
};

export const DS_IMAGES: DSImageData = {
    array: {
        imageUrl: '/images/array.png',
        imageHint: 'data structure'
    },
    'linked-list': {
        imageUrl: '/images/linked.jpeg',
        imageHint: 'linked list'
    },
    stack: {
        imageUrl: '/images/stack.png',
        imageHint: 'stack books'
    },
    queue: {
        imageUrl: '/images/queue.png',
        imageHint: 'people queue'
    },
    tree: {
        imageUrl: '/images/tree.png',
        imageHint: 'tree diagram'
    },
    graph: {
        imageUrl: '/images/graph.png',
        imageHint: 'network graph'
    },
    heap: {
        imageUrl: '/images/heap.png',
        imageHint: 'heap diagram'
    },
    'hash-table': {
        imageUrl: '/images/hashtable.png',
        imageHint: 'flow chart'
    },
    trie: {
        imageUrl: '/images/trie.png',
        imageHint: 'prefix tree'
    },
    'segment-tree': {
        imageUrl: '/images/segment.png',
        imageHint: 'segmentation diagram'
    },
    'fenwick-tree': {
        imageUrl: '/images/fenwick.png',
        imageHint: 'binary tree'
    },
    'disjoint-set': {
        imageUrl: '/images/disjoint.png',
        imageHint: 'venn diagram'
    },
};
