// =============================================
// SEARCHING ALGORITHMS — Generator-based
// Yields: { type, indices, array, found, mid, low, high }
// Types: 'check', 'found', 'not-found', 'eliminate', 'set-range', 'done'
// =============================================

const SearchingAlgorithms = {

    // ------------------------------------------
    // LINEAR SEARCH
    // ------------------------------------------
    *linearSearch(arr, target) {
        for (let i = 0; i < arr.length; i++) {
            yield { type: 'check', index: i, array: [...arr] };

            if (arr[i] === target) {
                yield { type: 'found', index: i, array: [...arr] };
                yield { type: 'done', index: i, found: true, array: [...arr] };
                return;
            }

            yield { type: 'passed', index: i, array: [...arr] };
        }

        yield { type: 'done', index: -1, found: false, array: [...arr] };
    },

    // ------------------------------------------
    // BINARY SEARCH (requires sorted array)
    // ------------------------------------------
    *binarySearch(arr, target) {
        let low = 0;
        let high = arr.length - 1;

        yield { type: 'set-range', low, high, mid: -1, array: [...arr] };

        while (low <= high) {
            const mid = Math.floor((low + high) / 2);

            yield { type: 'set-range', low, high, mid, array: [...arr] };
            yield { type: 'check-mid', index: mid, low, high, array: [...arr] };

            if (arr[mid] === target) {
                yield { type: 'found', index: mid, array: [...arr] };
                yield { type: 'done', index: mid, found: true, array: [...arr] };
                return;
            }

            if (arr[mid] < target) {
                // Eliminate left half
                yield { type: 'eliminate', from: low, to: mid, direction: 'left', array: [...arr] };
                low = mid + 1;
            } else {
                // Eliminate right half
                yield { type: 'eliminate', from: mid, to: high, direction: 'right', array: [...arr] };
                high = mid - 1;
            }

            yield { type: 'set-range', low, high, mid: -1, array: [...arr] };
        }

        yield { type: 'done', index: -1, found: false, array: [...arr] };
    }
};

// Algorithm metadata
const SearchingInfo = {
    linear: {
        name: 'Linear Search',
        description: 'Linear Search is the simplest searching algorithm. It sequentially checks each element of the list until a match is found or the whole list has been searched. It works on both sorted and unsorted arrays.',
        best: 'O(1)',
        average: 'O(n)',
        worst: 'O(n)',
        space: 'O(1)',
        timeBadge: 'Time: O(n)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Small or unsorted datasets, linked lists (no random access), simple lookups where overhead of sorting is not justified, searching for first occurrence.'
    },
    binary: {
        name: 'Binary Search',
        description: 'Binary Search is an efficient algorithm for finding an item in a sorted list. It works by repeatedly dividing the search interval in half. If the target value is less than the middle element, the search continues in the lower half; otherwise, it continues in the upper half.',
        best: 'O(1)',
        average: 'O(log n)',
        worst: 'O(log n)',
        space: 'O(1)',
        timeBadge: 'Time: O(log n)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Large sorted datasets, dictionary lookups, finding boundaries (lower/upper bound), database indexing, auto-complete features. Array must be sorted first.'
    }
};