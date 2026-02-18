// =============================================
// SEARCHING VISUALISER — Controller
// =============================================

const SearchingVisualiser = (() => {
    // State
    let array = [];
    let arraySize = 20;
    let speed = 2;
    let currentAlgo = 'linear';
    let generator = null;
    let animationId = null;
    let isRunning = false;
    let steps = 0;
    let eliminatedIndices = new Set();
    let passedIndices = new Set();

    // DOM Elements
    const container = document.getElementById('searching-array');
    const sizeSlider = document.getElementById('search-array-size');
    const sizeValue = document.getElementById('search-size-value');
    const speedSlider = document.getElementById('search-speed');
    const speedValue = document.getElementById('search-speed-value');
    const targetInput = document.getElementById('search-target');
    const btnGenerate = document.getElementById('btn-search-generate');
    const btnStart = document.getElementById('btn-search-start');
    const btnReset = document.getElementById('btn-search-reset');
    const stepsDisplay = document.getElementById('search-steps');
    const statusDisplay = document.getElementById('search-status');
    const resultDisplay = document.getElementById('search-result');

    const speedMap = { 1: 600, 2: 250, 3: 60 };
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

        btnStart.addEventListener('click', startSearch);
        btnReset.addEventListener('click', resetSearch);
    }

    // ------------------------------------------
    // ARRAY GENERATION
    // ------------------------------------------
    function generateArray() {
        array = [];
        eliminatedIndices.clear();
        passedIndices.clear();
        resetCounters();

        for (let i = 0; i < arraySize; i++) {
            array.push(Math.floor(Math.random() * 99) + 1);
        }

        // If binary search, sort the array
        if (currentAlgo === 'binary') {
            array.sort((a, b) => a - b);
        }

        renderArray();
        statusDisplay.textContent = 'Ready';
        resultDisplay.textContent = '—';
    }

    // ------------------------------------------
    // RENDER ARRAY
    // ------------------------------------------
    function renderArray(highlightInfo = {}) {
        container.innerHTML = '';

        array.forEach((val, idx) => {
            const cell = document.createElement('div');
            cell.classList.add('search-cell');

            const valueSpan = document.createElement('span');
            valueSpan.textContent = val;

            const indexSpan = document.createElement('span');
            indexSpan.classList.add('cell-index');
            indexSpan.textContent = idx;

            cell.appendChild(valueSpan);
            cell.appendChild(indexSpan);

            // Apply highlight classes
            if (highlightInfo.checking === idx) {
                cell.classList.add('checking');
            }
            if (highlightInfo.found === idx) {
                cell.classList.add('found');
            }
            if (highlightInfo.mid === idx) {
                cell.classList.add('mid');
            }
            if (highlightInfo.inRange) {
                if (idx >= highlightInfo.inRange.low && idx <= highlightInfo.inRange.high) {
                    cell.classList.add('in-range');
                }
            }
            if (eliminatedIndices.has(idx)) {
                cell.classList.add('eliminated');
            }
            if (passedIndices.has(idx)) {
                cell.classList.add('not-found');
            }
            if (highlightInfo.notFound) {
                cell.classList.add('not-found');
            }

            container.appendChild(cell);
        });
    }

    // ------------------------------------------
    // SEARCH CONTROL
    // ------------------------------------------
    function startSearch() {
        if (isRunning) return;

        const target = parseInt(targetInput.value);
        if (isNaN(target)) {
            statusDisplay.textContent = 'Enter a valid target number!';
            targetInput.focus();
            shakeElement(targetInput);
            return;
        }

        // Reset state
        eliminatedIndices.clear();
        passedIndices.clear();
        resetCounters();
        isRunning = true;

        btnStart.disabled = true;
        btnGenerate.disabled = true;
        sizeSlider.disabled = true;
        targetInput.disabled = true;

        statusDisplay.textContent = 'Searching...';
        resultDisplay.textContent = '—';

        // Get generator
        switch (currentAlgo) {
            case 'linear':
                generator = SearchingAlgorithms.linearSearch(array, target);
                break;
            case 'binary':
                generator = SearchingAlgorithms.binarySearch(array, target);
                break;
        }

        runAnimation();
    }

    function runAnimation() {
        if (!generator) return;

        const step = generator.next();

        if (step.done) {
            finishSearch(false, -1);
            return;
        }

        const action = step.value;
        processAction(action);

        if (action.type === 'done') {
            finishSearch(action.found, action.index);
            return;
        }

        animationId = setTimeout(() => runAnimation(), speedMap[speed]);
    }

    function processAction(action) {
        steps++;
        stepsDisplay.textContent = steps;

        switch (action.type) {
            case 'check':
                renderArray({ checking: action.index });
                statusDisplay.textContent = `Checking index ${action.index} (value: ${array[action.index]})`;
                break;

            case 'check-mid':
                renderArray({
                    mid: action.index,
                    inRange: { low: action.low, high: action.high }
                });
                statusDisplay.textContent = `Checking mid index ${action.index} (value: ${array[action.index]})`;
                break;

            case 'passed':
                passedIndices.add(action.index);
                renderArray();
                break;

            case 'found':
                renderArray({ found: action.index });
                statusDisplay.textContent = `Found at index ${action.index}!`;
                // Animate found element
                animateFound(action.index);
                break;

            case 'eliminate':
                for (let i = action.from; i <= action.to; i++) {
                    eliminatedIndices.add(i);
                }
                renderArray();
                statusDisplay.textContent = `Eliminated ${action.direction} half`;
                break;

            case 'set-range':
                if (action.mid >= 0) {
                    renderArray({
                        mid: action.mid,
                        inRange: { low: action.low, high: action.high }
                    });
                } else {
                    renderArray({
                        inRange: { low: action.low, high: action.high }
                    });
                }
                break;

            case 'done':
                // Handled in finishSearch
                break;
        }
    }

    function finishSearch(found, index) {
        isRunning = false;

        btnStart.disabled = false;
        btnGenerate.disabled = false;
        sizeSlider.disabled = false;
        targetInput.disabled = false;

        if (found) {
            statusDisplay.textContent = 'Found ✓';
            resultDisplay.textContent = `Found at index ${index}`;
            resultDisplay.style.color = 'var(--accent-green)';
            renderArray({ found: index });
        } else {
            statusDisplay.textContent = 'Not Found ✗';
            resultDisplay.textContent = 'Element not in array';
            resultDisplay.style.color = 'var(--accent-red)';
            renderArray({ notFound: true });
        }
    }

    function animateFound(index) {
        const cells = container.querySelectorAll('.search-cell');
        if (cells[index] && typeof anime !== 'undefined') {
            anime({
                targets: cells[index],
                scale: [1, 1.3, 1.1],
                duration: 600,
                easing: 'easeOutElastic(1, .5)'
            });
        }
    }

    function shakeElement(el) {
        if (typeof anime !== 'undefined') {
            anime({
                targets: el,
                translateX: [0, -10, 10, -10, 10, 0],
                duration: 400,
                easing: 'easeInOutSine'
            });
        }
    }

    function resetSearch() {
        clearTimeout(animationId);
        isRunning = false;
        generator = null;
        eliminatedIndices.clear();
        passedIndices.clear();
        resetCounters();

        btnStart.disabled = false;
        btnGenerate.disabled = false;
        sizeSlider.disabled = false;
        targetInput.disabled = false;

        statusDisplay.textContent = 'Ready';
        resultDisplay.textContent = '—';
        resultDisplay.style.color = 'var(--accent-cyan)';

        generateArray();
    }

    function resetCounters() {
        steps = 0;
        stepsDisplay.textContent = '0';
    }

    // ------------------------------------------
    // INFO PANEL
    // ------------------------------------------
    function updateInfo(algo) {
        const info = SearchingInfo[algo];
        if (!info) return;

        document.getElementById('searching-title').textContent = info.name;
        document.getElementById('search-time-badge').textContent = info.timeBadge;
        document.getElementById('search-space-badge').textContent = info.spaceBadge;
        document.getElementById('searching-description').textContent = info.description;
        document.getElementById('search-best').textContent = info.best;
        document.getElementById('search-avg').textContent = info.average;
        document.getElementById('search-worst').textContent = info.worst;
        document.getElementById('search-space').textContent = info.space;
        document.getElementById('search-usecases').textContent = info.useCases;
    }

    // ------------------------------------------
    // SET ALGORITHM
    // ------------------------------------------
    function setAlgorithm(algo) {
        if (isRunning) {
            resetSearch();
        }
        currentAlgo = algo;
        updateInfo(algo);
        generateArray();
    }

    return {
        init,
        setAlgorithm,
        generateArray
    };
})();