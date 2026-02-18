// =============================================
// PATHFINDING VISUALISER — Controller
// =============================================

const PathfindingVisualiser = (() => {
    // Grid dimensions
    let ROWS = 20;
    let COLS = 20;

    // State
    let grid = [];        // 2D array: 'empty', 'wall', 'start', 'end'
    let startNode = [2, 2];
    let endNode = [17, 17];
    let currentAlgo = 'dijkstra';
    let speed = 2;
    let isRunning = false;
    let isMouseDown = false;
    let drawMode = 'wall'; // 'wall', 'start', 'end'

    // DOM
    const gridContainer = document.getElementById('pathfinding-grid');
    const modeSelect = document.getElementById('grid-mode');
    const speedSlider = document.getElementById('path-speed');
    const speedValue = document.getElementById('path-speed-value');
    const btnStart = document.getElementById('btn-path-start');
    const btnMaze = document.getElementById('btn-path-maze');
    const btnClear = document.getElementById('btn-path-clear');
    const visitedDisplay = document.getElementById('path-visited');
    const lengthDisplay = document.getElementById('path-length');
    const statusDisplay = document.getElementById('path-status');

    const speedMap = { 1: 60, 2: 20, 3: 5 };
    const speedLabels = { 1: 'Slow', 2: 'Medium', 3: 'Fast' };

    // ------------------------------------------
    // INITIALIZATION
    // ------------------------------------------
    function init() {
        adjustGridSize();
        initGrid();
        renderGrid();
        bindEvents();
        updateInfo(currentAlgo);
    }

    function adjustGridSize() {
        // Adjust grid size based on screen width
        if (window.innerWidth <= 500) {
            ROWS = 12;
            COLS = 10;
        } else if (window.innerWidth <= 900) {
            ROWS = 15;
            COLS = 15;
        } else {
            ROWS = 20;
            COLS = 20;
        }
        gridContainer.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
    }

    function initGrid() {
        grid = Array.from({ length: ROWS }, () => Array(COLS).fill('empty'));
        // Adjust start/end for grid size
        startNode = [Math.min(2, ROWS - 1), Math.min(2, COLS - 1)];
        endNode = [Math.min(ROWS - 3, ROWS - 1), Math.min(COLS - 3, COLS - 1)];
        grid[startNode[0]][startNode[1]] = 'start';
        grid[endNode[0]][endNode[1]] = 'end';
    }

    function bindEvents() {
        modeSelect.addEventListener('change', (e) => {
            drawMode = e.target.value;
        });

        speedSlider.addEventListener('input', (e) => {
            speed = parseInt(e.target.value);
            speedValue.textContent = speedLabels[speed];
        });

        btnStart.addEventListener('click', startVisualization);
        btnMaze.addEventListener('click', generateMaze);
        btnClear.addEventListener('click', clearBoard);

        // Grid mouse/touch events
        gridContainer.addEventListener('mousedown', (e) => {
            if (isRunning) return;
            isMouseDown = true;
            handleCellInteraction(e);
        });

        gridContainer.addEventListener('mousemove', (e) => {
            if (!isMouseDown || isRunning) return;
            handleCellInteraction(e);
        });

        gridContainer.addEventListener('mouseup', () => {
            isMouseDown = false;
        });

        gridContainer.addEventListener('mouseleave', () => {
            isMouseDown = false;
        });

        // Touch support
        gridContainer.addEventListener('touchstart', (e) => {
            if (isRunning) return;
            e.preventDefault();
            isMouseDown = true;
            handleTouchInteraction(e);
        });

        gridContainer.addEventListener('touchmove', (e) => {
            if (!isMouseDown || isRunning) return;
            e.preventDefault();
            handleTouchInteraction(e);
        });

        gridContainer.addEventListener('touchend', () => {
            isMouseDown = false;
        });

        window.addEventListener('resize', () => {
            if (!isRunning) {
                adjustGridSize();
                initGrid();
                renderGrid();
            }
        });
    }

    function handleCellInteraction(e) {
        const cell = e.target;
        if (!cell.classList.contains('grid-cell')) return;
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        toggleCell(row, col);
    }

    function handleTouchInteraction(e) {
        const touch = e.touches[0];
        const cell = document.elementFromPoint(touch.clientX, touch.clientY);
        if (!cell || !cell.classList.contains('grid-cell')) return;
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        toggleCell(row, col);
    }

    function toggleCell(row, col) {
        if (row === undefined || col === undefined) return;
        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) return;

        switch (drawMode) {
            case 'wall':
                if (grid[row][col] === 'empty') {
                    grid[row][col] = 'wall';
                } else if (grid[row][col] === 'wall') {
                    grid[row][col] = 'empty';
                }
                break;

            case 'start':
                // Remove old start
                grid[startNode[0]][startNode[1]] = 'empty';
                startNode = [row, col];
                grid[row][col] = 'start';
                break;

            case 'end':
                // Remove old end
                grid[endNode[0]][endNode[1]] = 'empty';
                endNode = [row, col];
                grid[row][col] = 'end';
                break;
        }

        renderGrid();
    }

    // ------------------------------------------
    // RENDER GRID
    // ------------------------------------------
    function renderGrid() {
        gridContainer.innerHTML = '';
        gridContainer.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                const cell = document.createElement('div');
                cell.classList.add('grid-cell');
                cell.dataset.row = r;
                cell.dataset.col = c;

                switch (grid[r][c]) {
                    case 'wall':
                        cell.classList.add('wall');
                        break;
                    case 'start':
                        cell.classList.add('start');
                        break;
                    case 'end':
                        cell.classList.add('end');
                        break;
                }

                gridContainer.appendChild(cell);
            }
        }
    }

    function getCellElement(row, col) {
        return gridContainer.querySelector(`[data-row="${row}"][data-col="${col}"]`);
    }

    // ------------------------------------------
    // VISUALIZATION
    // ------------------------------------------
    function startVisualization() {
        if (isRunning) return;

        // Clear previous visualization (keep walls)
        clearVisualization();
        isRunning = true;

        btnStart.disabled = true;
        btnMaze.disabled = true;
        btnClear.disabled = true;
        modeSelect.disabled = true;

        statusDisplay.textContent = 'Running...';
        visitedDisplay.textContent = '0';
        lengthDisplay.textContent = '0';

        // Build a simple grid representation for the algorithm
        const gridData = Array.from({ length: ROWS }, (_, r) =>
            Array.from({ length: COLS }, (_, c) => grid[r][c] === 'wall' ? 'wall' : 'empty')
        );

        let result;
        switch (currentAlgo) {
            case 'dijkstra':
                result = PathfindingAlgorithms.dijkstra(gridData, startNode, endNode, ROWS, COLS);
                break;
            case 'bfs':
                result = PathfindingAlgorithms.bfs(gridData, startNode, endNode, ROWS, COLS);
                break;
            case 'dfs':
                result = PathfindingAlgorithms.dfs(gridData, startNode, endNode, ROWS, COLS);
                break;
        }

        animateResult(result);
    }

    function animateResult(result) {
        const { visited, path } = result;
        let i = 0;

        // Animate visited nodes
        function animateVisited() {
            if (i < visited.length) {
                const [r, c] = visited[i];
                const cell = getCellElement(r, c);
                if (cell && !cell.classList.contains('start') && !cell.classList.contains('end')) {
                    cell.classList.add('visited', 'visited-anim');
                }
                visitedDisplay.textContent = i + 1;
                i++;
                setTimeout(animateVisited, speedMap[speed]);
            } else {
                // Done visiting, now animate path
                if (path.length > 0) {
                    statusDisplay.textContent = 'Path found!';
                    animatePath(path);
                } else {
                    statusDisplay.textContent = 'No path found!';
                    lengthDisplay.textContent = '0';
                    finishVisualization();
                }
            }
        }

        animateVisited();
    }

    function animatePath(path) {
        let j = 0;

        function step() {
            if (j < path.length) {
                const [r, c] = path[j];
                const cell = getCellElement(r, c);
                if (cell) {
                    cell.classList.remove('visited', 'visited-anim');
                    cell.classList.add('path', 'path-anim');
                }
                lengthDisplay.textContent = j + 1;
                j++;
                setTimeout(step, speedMap[speed] * 2.5);
            } else {
                lengthDisplay.textContent = path.length + 1; // +1 for direct path including endpoints
                finishVisualization();
            }
        }

        step();
    }

    function finishVisualization() {
        isRunning = false;
        btnStart.disabled = false;
        btnMaze.disabled = false;
        btnClear.disabled = false;
        modeSelect.disabled = false;
    }

    function clearVisualization() {
        const cells = gridContainer.querySelectorAll('.grid-cell');
        cells.forEach(cell => {
            cell.classList.remove('visited', 'visited-anim', 'path', 'path-anim');
        });
        visitedDisplay.textContent = '0';
        lengthDisplay.textContent = '0';
    }

    // ------------------------------------------
    // CLEAR & MAZE
    // ------------------------------------------
    function clearBoard() {
        if (isRunning) return;
        initGrid();
        renderGrid();
        statusDisplay.textContent = 'Ready';
        visitedDisplay.textContent = '0';
        lengthDisplay.textContent = '0';
    }

    function generateMaze() {
        if (isRunning) return;

        const mazeGrid = PathfindingAlgorithms.generateMaze(ROWS, COLS, startNode, endNode);

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                if (r === startNode[0] && c === startNode[1]) {
                    grid[r][c] = 'start';
                } else if (r === endNode[0] && c === endNode[1]) {
                    grid[r][c] = 'end';
                } else {
                    grid[r][c] = mazeGrid[r][c];
                }
            }
        }

        renderGrid();
        statusDisplay.textContent = 'Maze generated!';

        // Animate maze walls appearing
        animateMazeGeneration();
    }

    function animateMazeGeneration() {
        const walls = gridContainer.querySelectorAll('.grid-cell.wall');
        if (typeof anime !== 'undefined') {
            anime({
                targets: Array.from(walls),
                scale: [0, 1],
                duration: 400,
                delay: anime.stagger(5),
                easing: 'easeOutElastic(1, .8)'
            });
        }
    }

    // ------------------------------------------
    // INFO PANEL
    // ------------------------------------------
    function updateInfo(algo) {
        const info = PathfindingInfo[algo];
        if (!info) return;

        document.getElementById('pathfinding-title').textContent = info.name;
        document.getElementById('path-time-badge').textContent = info.timeBadge;
        document.getElementById('path-space-badge').textContent = info.spaceBadge;
        document.getElementById('pathfinding-description').textContent = info.description;
        document.getElementById('path-time-info').textContent = info.time;
        document.getElementById('path-space-info').textContent = info.space;
        document.getElementById('path-usecases').textContent = info.useCases;
    }

    // ------------------------------------------
    // SET ALGORITHM
    // ------------------------------------------
    function setAlgorithm(algo) {
        if (isRunning) return;
        currentAlgo = algo;
        updateInfo(algo);
        clearVisualization();
        statusDisplay.textContent = 'Ready';
    }

    return {
        init,
        setAlgorithm
    };
})();