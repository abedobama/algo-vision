// =============================================
// SORTING VISUALISER — Controller
// Handles rendering, animation loop, controls
// =============================================

const SortingVisualiser = (() => {
    // State
    let array = [];
    let arraySize = 30;
    let speed = 2; // 1=slow, 2=medium, 3=fast
    let currentAlgo = 'bubble';
    let generator = null;
    let animationId = null;
    let isRunning = false;
    let isPaused = false;
    let sortedIndices = new Set();
    let comparisons = 0;
    let swaps = 0;
    let operations = 0;

    // DOM Elements
    const barsContainer = document.getElementById('sorting-bars');
    const sizeSlider = document.getElementById('array-size');
    const sizeValue = document.getElementById('size-value');
    const speedSlider = document.getElementById('speed-control');
    const speedValue = document.getElementById('speed-value');
    const btnGenerate = document.getElementById('btn-generate');
    const btnStart = document.getElementById('btn-start');
    const btnPause = document.getElementById('btn-pause');
    const btnReset = document.getElementById('btn-reset');
    const operationCount = document.getElementById('operation-count');
    const comparisonCount = document.getElementById('comparison-count');
    const swapCount = document.getElementById('swap-count');
    const sortStatus = document.getElementById('sort-status');

    // Speed map (ms per step)
    const speedMap = { 1: 150, 2: 40, 3: 5 };
    const speedLabels = { 1: 'Slow', 2: 'Medium', 3: 'Fast' };

    // ------------------------------------------
    // INITIALIZATION
    // ------------------------------------------
    function init() {
        generateArray();
        bindEvents();
        updateInfo(currentAlgo);
    }

    function bindEvents() {
        sizeSlider.addEventListener('input', (e) => {
            arraySize = parseInt(e.target.value);
            sizeValue.textContent = arraySize;
            if (!isRunning) generateArray();
        });

        speedSlider.addEventListener('input', (e) => {
            speed = parseInt(e.target.value);
            speedValue.textContent = speedLabels[speed];
        });

        btnGenerate.addEventListener('click', () => {
            if (!isRunning) generateArray();
        });

        btnStart.addEventListener('click', startSort);
        btnPause.addEventListener('click', togglePause);
        btnReset.addEventListener('click', resetSort);
    }

    // ------------------------------------------
    // ARRAY GENERATION
    // ------------------------------------------
    function generateArray() {
        array = [];
        sortedIndices.clear();
        resetCounters();
        for (let i = 0; i < arraySize; i++) {
            array.push(Math.floor(Math.random() * 290) + 10);
        }
        renderBars(array);
        sortStatus.textContent = 'Ready';
    }

    // ------------------------------------------
    // BAR RENDERING
    // ------------------------------------------
    function renderBars(arr, highlightInfo = {}) {
        barsContainer.innerHTML = '';
        const maxVal = Math.max(...arr);
        arr.forEach((val, idx) => {
            const bar = document.createElement('div');
            bar.classList.add('bar');
            const heightPercent = (val / maxVal) * 100;
            bar.style.height = `${heightPercent}%`;

            // Apply classes based on state
            if (highlightInfo.comparing && highlightInfo.comparing.includes(idx)) {
                bar.classList.add('comparing');
            }
            if (highlightInfo.swapping && highlightInfo.swapping.includes(idx)) {
                bar.classList.add('swapping');
            }
            if (highlightInfo.pivot && highlightInfo.pivot.includes(idx)) {
                bar.classList.add('pivot');
            }
            if (highlightInfo.selected && highlightInfo.selected.includes(idx)) {
                bar.classList.add('selected');
            }
            if (sortedIndices.has(idx)) {
                bar.classList.add('sorted');
            }

            barsContainer.appendChild(bar);
        });
    }

    // ------------------------------------------
    // SORTING CONTROL
    // ------------------------------------------
    function startSort() {
        if (isRunning && !isPaused) return;

        if (isPaused) {
            // Resume
            isPaused = false;
            btnPause.textContent = 'Pause';
            sortStatus.textContent = 'Sorting...';
            runAnimation();
            return;
        }

        // Fresh start
        sortedIndices.clear();
        resetCounters();
        isRunning = true;
        isPaused = false;

        // Disable controls during sort
        btnStart.disabled = true;
        btnPause.disabled = false;
        btnReset.disabled = false;
        btnGenerate.disabled = true;
        sizeSlider.disabled = true;

        sortStatus.textContent = 'Sorting...';

        // Get generator for current algorithm
        switch (currentAlgo) {
            case 'bubble':
                generator = SortingAlgorithms.bubbleSort(array);
                break;
            case 'selection':
                generator = SortingAlgorithms.selectionSort(array);
                break;
            case 'insertion':
                generator = SortingAlgorithms.insertionSort(array);
                break;
            case 'merge':
                generator = SortingAlgorithms.mergeSort(array);
                break;
            case 'quick':
                generator = SortingAlgorithms.quickSort(array);
                break;
            case 'heap':
                generator = SortingAlgorithms.heapSort(array);
                break;
        }

        runAnimation();
    }

    function runAnimation() {
        if (!generator || isPaused) return;

        const step = generator.next();

        if (step.done) {
            finishSort();
            return;
        }

        const action = step.value;
        processAction(action);

        animationId = setTimeout(() => runAnimation(), speedMap[speed]);
    }

    function processAction(action) {
        const { type, indices, array: arr } = action;

        operations++;
        operationCount.textContent = operations;

        switch (type) {
            case 'compare':
                comparisons++;
                comparisonCount.textContent = comparisons;
                renderBars(arr, { comparing: indices });
                break;

            case 'swap':
                swaps++;
                swapCount.textContent = swaps;
                array = [...arr];
                renderBars(arr, { swapping: indices });
                break;

            case 'overwrite':
                array = [...arr];
                renderBars(arr, { swapping: indices });
                break;

            case 'sorted':
                indices.forEach(i => sortedIndices.add(i));
                array = [...arr];
                renderBars(arr);
                break;

            case 'pivot':
                renderBars(arr, { pivot: indices });
                break;

            case 'section':
                renderBars(arr, { selected: indices });
                break;

            case 'done':
                array = [...arr];
                // Mark all as sorted
                for (let i = 0; i < arr.length; i++) {
                    sortedIndices.add(i);
                }
                renderBars(arr);
                break;
        }
    }

    function togglePause() {
        if (!isRunning) return;

        if (isPaused) {
            isPaused = false;
            btnPause.textContent = 'Pause';
            sortStatus.textContent = 'Sorting...';
            runAnimation();
        } else {
            isPaused = true;
            btnPause.textContent = 'Resume';
            sortStatus.textContent = 'Paused';
            clearTimeout(animationId);
        }
    }

    function resetSort() {
        clearTimeout(animationId);
        isRunning = false;
        isPaused = false;
        generator = null;
        sortedIndices.clear();
        resetCounters();

        btnStart.disabled = false;
        btnPause.disabled = true;
        btnPause.textContent = 'Pause';
        btnReset.disabled = true;
        btnGenerate.disabled = false;
        sizeSlider.disabled = false;

        sortStatus.textContent = 'Ready';
        generateArray();
    }

    function finishSort() {
        isRunning = false;
        isPaused = false;

        btnStart.disabled = false;
        btnPause.disabled = true;
        btnPause.textContent = 'Pause';
        btnReset.disabled = false;
        btnGenerate.disabled = false;
        sizeSlider.disabled = false;

        sortStatus.textContent = 'Complete ✓';

        // Final celebration animation
        animateSortedBars();
    }

    function animateSortedBars() {
        const bars = barsContainer.querySelectorAll('.bar');
        bars.forEach((bar, i) => {
            setTimeout(() => {
                bar.classList.add('sorted');
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: bar,
                        scaleY: [1.15, 1],
                        duration: 300,
                        easing: 'easeOutElastic(1, .6)'
                    });
                }
            }, i * 15);
        });
    }

    function resetCounters() {
        comparisons = 0;
        swaps = 0;
        operations = 0;
        operationCount.textContent = '0';
        comparisonCount.textContent = '0';
        swapCount.textContent = '0';
    }

    // ------------------------------------------
    // INFO PANEL UPDATE
    // ------------------------------------------
    function updateInfo(algo) {
        const info = SortingInfo[algo];
        if (!info) return;

        document.getElementById('sorting-title').textContent = info.name;
        document.getElementById('sorting-time-badge').textContent = info.timeBadge;
        document.getElementById('sorting-space-badge').textContent = info.spaceBadge;
        document.getElementById('sorting-description').textContent = info.description;
        document.getElementById('sort-best').textContent = info.best;
        document.getElementById('sort-avg').textContent = info.average;
        document.getElementById('sort-worst').textContent = info.worst;
        document.getElementById('sort-space').textContent = info.space;
        document.getElementById('sort-usecases').textContent = info.useCases;
    }

    // ------------------------------------------
    // SET ALGORITHM (called from app.js nav)
    // ------------------------------------------
    function setAlgorithm(algo) {
        if (isRunning) {
            resetSort();
        }
        currentAlgo = algo;
        updateInfo(algo);
        generateArray();
    }

    // Public API
    return {
        init,
        setAlgorithm,
        generateArray
    };
})();