// =============================================
// SORTING ALGORITHMS — Generator-based for step-by-step animation
// Each algorithm yields actions: { type, indices, array }
// Types: 'compare', 'swap', 'overwrite', 'sorted', 'pivot', 'section'
// =============================================

const SortingAlgorithms = {

    // ------------------------------------------
    // BUBBLE SORT
    // ------------------------------------------
    *bubbleSort(arr) {
        const a = [...arr];
        const n = a.length;
        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            for (let j = 0; j < n - i - 1; j++) {
                yield { type: 'compare', indices: [j, j + 1], array: [...a] };
                if (a[j] > a[j + 1]) {
                    [a[j], a[j + 1]] = [a[j + 1], a[j]];
                    swapped = true;
                    yield { type: 'swap', indices: [j, j + 1], array: [...a] };
                }
            }
            yield { type: 'sorted', indices: [n - i - 1], array: [...a] };
            if (!swapped) {
                // Mark all remaining as sorted
                for (let k = 0; k < n - i - 1; k++) {
                    yield { type: 'sorted', indices: [k], array: [...a] };
                }
                break;
            }
        }
        yield { type: 'sorted', indices: [0], array: [...a] };
        yield { type: 'done', indices: [], array: [...a] };
    },

    // ------------------------------------------
    // SELECTION SORT
    // ------------------------------------------
    *selectionSort(arr) {
        const a = [...arr];
        const n = a.length;
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            yield { type: 'pivot', indices: [minIdx], array: [...a] };
            for (let j = i + 1; j < n; j++) {
                yield { type: 'compare', indices: [minIdx, j], array: [...a] };
                if (a[j] < a[minIdx]) {
                    minIdx = j;
                    yield { type: 'pivot', indices: [minIdx], array: [...a] };
                }
            }
            if (minIdx !== i) {
                [a[i], a[minIdx]] = [a[minIdx], a[i]];
                yield { type: 'swap', indices: [i, minIdx], array: [...a] };
            }
            yield { type: 'sorted', indices: [i], array: [...a] };
        }
        yield { type: 'sorted', indices: [n - 1], array: [...a] };
        yield { type: 'done', indices: [], array: [...a] };
    },

    // ------------------------------------------
    // INSERTION SORT
    // ------------------------------------------
    *insertionSort(arr) {
        const a = [...arr];
        const n = a.length;
        yield { type: 'sorted', indices: [0], array: [...a] };
        for (let i = 1; i < n; i++) {
            const key = a[i];
            let j = i - 1;
            yield { type: 'pivot', indices: [i], array: [...a] };
            while (j >= 0) {
                yield { type: 'compare', indices: [j, j + 1], array: [...a] };
                if (a[j] > key) {
                    a[j + 1] = a[j];
                    yield { type: 'overwrite', indices: [j + 1], array: [...a] };
                    j--;
                } else {
                    break;
                }
            }
            a[j + 1] = key;
            yield { type: 'overwrite', indices: [j + 1], array: [...a] };
            // Mark all 0..i as in sorted-so-far position
            for (let k = 0; k <= i; k++) {
                yield { type: 'sorted', indices: [k], array: [...a] };
            }
        }
        yield { type: 'done', indices: [], array: [...a] };
    },

    // ------------------------------------------
    // MERGE SORT
    // ------------------------------------------
    *mergeSort(arr) {
        const a = [...arr];
        const n = a.length;
        yield* this._mergeSortHelper(a, 0, n - 1);
        for (let i = 0; i < n; i++) {
            yield { type: 'sorted', indices: [i], array: [...a] };
        }
        yield { type: 'done', indices: [], array: [...a] };
    },

    *_mergeSortHelper(a, left, right) {
        if (left >= right) return;
        const mid = Math.floor((left + right) / 2);
        yield* this._mergeSortHelper(a, left, mid);
        yield* this._mergeSortHelper(a, mid + 1, right);
        yield* this._merge(a, left, mid, right);
    },

    *_merge(a, left, mid, right) {
        const leftArr = a.slice(left, mid + 1);
        const rightArr = a.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;

        yield { type: 'section', indices: Array.from({ length: right - left + 1 }, (_, idx) => left + idx), array: [...a] };

        while (i < leftArr.length && j < rightArr.length) {
            yield { type: 'compare', indices: [left + i, mid + 1 + j], array: [...a] };
            if (leftArr[i] <= rightArr[j]) {
                a[k] = leftArr[i];
                yield { type: 'overwrite', indices: [k], array: [...a] };
                i++;
            } else {
                a[k] = rightArr[j];
                yield { type: 'overwrite', indices: [k], array: [...a] };
                j++;
            }
            k++;
        }
        while (i < leftArr.length) {
            a[k] = leftArr[i];
            yield { type: 'overwrite', indices: [k], array: [...a] };
            i++;
            k++;
        }
        while (j < rightArr.length) {
            a[k] = rightArr[j];
            yield { type: 'overwrite', indices: [k], array: [...a] };
            j++;
            k++;
        }
    },

    // ------------------------------------------
    // QUICK SORT
    // ------------------------------------------
    *quickSort(arr) {
        const a = [...arr];
        const n = a.length;
        yield* this._quickSortHelper(a, 0, n - 1);
        for (let i = 0; i < n; i++) {
            yield { type: 'sorted', indices: [i], array: [...a] };
        }
        yield { type: 'done', indices: [], array: [...a] };
    },

    *_quickSortHelper(a, low, high) {
        if (low < high) {
            let pivotIndex = yield* this._partition(a, low, high);
            yield { type: 'sorted', indices: [pivotIndex], array: [...a] };
            yield* this._quickSortHelper(a, low, pivotIndex - 1);
            yield* this._quickSortHelper(a, pivotIndex + 1, high);
        } else if (low === high) {
            yield { type: 'sorted', indices: [low], array: [...a] };
        }
    },

    *_partition(a, low, high) {
        const pivot = a[high];
        yield { type: 'pivot', indices: [high], array: [...a] };
        let i = low - 1;
        for (let j = low; j < high; j++) {
            yield { type: 'compare', indices: [j, high], array: [...a] };
            if (a[j] < pivot) {
                i++;
                if (i !== j) {
                    [a[i], a[j]] = [a[j], a[i]];
                    yield { type: 'swap', indices: [i, j], array: [...a] };
                }
            }
        }
        [a[i + 1], a[high]] = [a[high], a[i + 1]];
        yield { type: 'swap', indices: [i + 1, high], array: [...a] };
        return i + 1;
    },

    // ------------------------------------------
    // HEAP SORT
    // ------------------------------------------
    *heapSort(arr) {
        const a = [...arr];
        const n = a.length;

        // Build max heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            yield* this._heapify(a, n, i);
        }

        // Extract elements one by one
        for (let i = n - 1; i > 0; i--) {
            [a[0], a[i]] = [a[i], a[0]];
            yield { type: 'swap', indices: [0, i], array: [...a] };
            yield { type: 'sorted', indices: [i], array: [...a] };
            yield* this._heapify(a, i, 0);
        }
        yield { type: 'sorted', indices: [0], array: [...a] };
        yield { type: 'done', indices: [], array: [...a] };
    },

    *_heapify(a, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < n) {
            yield { type: 'compare', indices: [left, largest], array: [...a] };
            if (a[left] > a[largest]) {
                largest = left;
            }
        }

        if (right < n) {
            yield { type: 'compare', indices: [right, largest], array: [...a] };
            if (a[right] > a[largest]) {
                largest = right;
            }
        }

        if (largest !== i) {
            [a[i], a[largest]] = [a[largest], a[i]];
            yield { type: 'swap', indices: [i, largest], array: [...a] };
            yield* this._heapify(a, n, largest);
        }
    }
};

// Algorithm metadata
const SortingInfo = {
    bubble: {
        name: 'Bubble Sort',
        description: 'Bubble Sort is the simplest sorting algorithm that works by repeatedly swapping the adjacent elements if they are in the wrong order. It passes through the list multiple times, and in each pass, the largest unsorted element "bubbles up" to its correct position.',
        best: 'O(n)',
        average: 'O(n²)',
        worst: 'O(n²)',
        space: 'O(1)',
        timeBadge: 'Time: O(n²)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Educational purposes, nearly sorted small arrays, detecting if array is already sorted. Not recommended for large datasets due to quadratic time complexity.'
    },
    selection: {
        name: 'Selection Sort',
        description: 'Selection Sort divides the input list into two parts: a sorted sub-list built up from left to right, and the remaining unsorted sub-list. It repeatedly selects the minimum element from the unsorted sub-list and moves it to the end of the sorted sub-list.',
        best: 'O(n²)',
        average: 'O(n²)',
        worst: 'O(n²)',
        space: 'O(1)',
        timeBadge: 'Time: O(n²)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Small arrays, situations where memory writes are costly (makes at most O(n) swaps), educational purposes. Performs fewer swaps than Bubble Sort.'
    },
    insertion: {
        name: 'Insertion Sort',
        description: 'Insertion Sort builds the final sorted array one item at a time. It iterates through the input elements and grows a sorted output list. At each iteration, it removes one element from the input data and inserts it in the correct position in the sorted list.',
        best: 'O(n)',
        average: 'O(n²)',
        worst: 'O(n²)',
        space: 'O(1)',
        timeBadge: 'Time: O(n²)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Small or nearly sorted datasets, online algorithms (sorting as data arrives), stable sort needed. Efficient for small n and used as base case in hybrid algorithms like Timsort.'
    },
    merge: {
        name: 'Merge Sort',
        description: 'Merge Sort is a divide-and-conquer algorithm that divides the input array into two halves, recursively sorts each half, and then merges the two sorted halves. It guarantees O(n log n) performance regardless of input distribution.',
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        space: 'O(n)',
        timeBadge: 'Time: O(n log n)',
        spaceBadge: 'Space: O(n)',
        useCases: 'Large datasets requiring guaranteed O(n log n) performance, linked lists (no random access needed), stable sort required, external sorting for data too large to fit in memory.'
    },
    quick: {
        name: 'Quick Sort',
        description: 'Quick Sort is a divide-and-conquer algorithm that selects a "pivot" element and partitions the array around it such that elements smaller than the pivot go to the left and larger elements go to the right. It then recursively sorts the sub-arrays.',
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n²)',
        space: 'O(log n)',
        timeBadge: 'Time: O(n log n)',
        spaceBadge: 'Space: O(log n)',
        useCases: 'General-purpose sorting, arrays (cache-friendly), in-place sorting when memory is constrained. Default sorting algorithm in many standard libraries. Worst case can be avoided with randomized pivot selection.'
    },
    heap: {
        name: 'Heap Sort',
        description: 'Heap Sort uses a binary heap data structure to sort elements. It first builds a max-heap from the input data, then repeatedly extracts the maximum element from the heap and places it at the end of the sorted array, reducing the heap size each time.',
        best: 'O(n log n)',
        average: 'O(n log n)',
        worst: 'O(n log n)',
        space: 'O(1)',
        timeBadge: 'Time: O(n log n)',
        spaceBadge: 'Space: O(1)',
        useCases: 'Guaranteed O(n log n) performance with O(1) extra space, embedded systems with limited memory, priority queue implementation. Not stable but in-place.'
    }
};