// =============================================
// PATHFINDING ALGORITHMS
// Returns { visited: [[row,col],...], path: [[row,col],...] }
// =============================================

const PathfindingAlgorithms = {

    // ------------------------------------------
    // DIJKSTRA'S ALGORITHM
    // ------------------------------------------
    dijkstra(grid, start, end, rows, cols) {
        const visited = [];
        const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
        const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
        const visitedSet = Array.from({ length: rows }, () => Array(cols).fill(false));

        dist[start[0]][start[1]] = 0;

        // Simple priority queue using array (adequate for grid size)
        const pq = [[0, start[0], start[1]]];

        const directions = [
            [-1, 0], [1, 0], [0, -1], [0, 1]
        ];

        while (pq.length > 0) {
            // Extract min distance
            pq.sort((a, b) => a[0] - b[0]);
            const [d, row, col] = pq.shift();

            if (visitedSet[row][col]) continue;
            visitedSet[row][col] = true;

            // Don't add start to visited animation
            if (row !== start[0] || col !== start[1]) {
                visited.push([row, col]);
            }

            // Found end
            if (row === end[0] && col === end[1]) {
                break;
            }

            for (const [dr, dc] of directions) {
                const nr = row + dr;
                const nc = col + dc;

                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                    !visitedSet[nr][nc] && grid[nr][nc] !== 'wall') {
                    const newDist = d + 1;
                    if (newDist < dist[nr][nc]) {
                        dist[nr][nc] = newDist;
                        prev[nr][nc] = [row, col];
                        pq.push([newDist, nr, nc]);
                    }
                }
            }
        }

        // Reconstruct path
        const path = this._reconstructPath(prev, start, end);
        return { visited, path };
    },

    // ------------------------------------------
    // BFS (Breadth-First Search)
    // ------------------------------------------
    bfs(grid, start, end, rows, cols) {
        const visited = [];
        const visitedSet = Array.from({ length: rows }, () => Array(cols).fill(false));
        const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
        const queue = [[start[0], start[1]]];
        visitedSet[start[0]][start[1]] = true;

        const directions = [
            [-1, 0], [1, 0], [0, -1], [0, 1]
        ];

        while (queue.length > 0) {
            const [row, col] = queue.shift();

            if (row !== start[0] || col !== start[1]) {
                visited.push([row, col]);
            }

            if (row === end[0] && col === end[1]) {
                break;
            }

            for (const [dr, dc] of directions) {
                const nr = row + dr;
                const nc = col + dc;

                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                    !visitedSet[nr][nc] && grid[nr][nc] !== 'wall') {
                    visitedSet[nr][nc] = true;
                    prev[nr][nc] = [row, col];
                    queue.push([nr, nc]);
                }
            }
        }

        const path = this._reconstructPath(prev, start, end);
        return { visited, path };
    },

    // ------------------------------------------
    // DFS (Depth-First Search)
    // ------------------------------------------
    dfs(grid, start, end, rows, cols) {
        const visited = [];
        const visitedSet = Array.from({ length: rows }, () => Array(cols).fill(false));
        const prev = Array.from({ length: rows }, () => Array(cols).fill(null));
        let found = false;

        const directions = [
            [-1, 0], [0, 1], [1, 0], [0, -1]
        ];

        const stack = [[start[0], start[1]]];

        while (stack.length > 0 && !found) {
            const [row, col] = stack.pop();

            if (visitedSet[row][col]) continue;
            visitedSet[row][col] = true;

            if (row !== start[0] || col !== start[1]) {
                visited.push([row, col]);
            }

            if (row === end[0] && col === end[1]) {
                found = true;
                break;
            }

            for (const [dr, dc] of directions) {
                const nr = row + dr;
                const nc = col + dc;

                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols &&
                    !visitedSet[nr][nc] && grid[nr][nc] !== 'wall') {
                    prev[nr][nc] = [row, col];
                    stack.push([nr, nc]);
                }
            }
        }

        const path = found ? this._reconstructPath(prev, start, end) : [];
        return { visited, path };
    },

    // ------------------------------------------
    // PATH RECONSTRUCTION (shared helper)
    // ------------------------------------------
    _reconstructPath(prev, start, end) {
        const path = [];
        let current = end;

        // Check if we actually reached the end
        if (!prev[end[0]][end[1]] && (end[0] !== start[0] || end[1] !== start[1])) {
            return []; // No path found
        }

        while (current) {
            path.unshift(current);
            const [r, c] = current;
            if (r === start[0] && c === start[1]) break;
            current = prev[r][c];
            if (!current) return []; // Safety check
        }

        // Remove start and end from path animation (they keep their colors)
        if (path.length > 0) {
            path.shift(); // Remove start
        }
        if (path.length > 0) {
            path.pop(); // Remove end
        }

        return path;
    },

    // ------------------------------------------
    // RANDOM MAZE GENERATOR (Recursive backtracker style)
    // ------------------------------------------
    generateMaze(rows, cols, start, end) {
        const grid = Array.from({ length: rows }, () => Array(cols).fill('wall'));

        // Carve passages
        const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

        const directions = [
            [-2, 0], [2, 0], [0, -2], [0, 2]
        ];

        function shuffle(arr) {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
            return arr;
        }

        function carve(r, c) {
            visited[r][c] = true;
            grid[r][c] = 'empty';

            const shuffled = shuffle([...directions]);
            for (const [dr, dc] of shuffled) {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
                    // Carve the wall between
                    grid[r + dr / 2][c + dc / 2] = 'empty';
                    carve(nr, nc);
                }
            }
        }

        // Start carving from an odd cell
        const startR = start[0] % 2 === 0 ? start[0] + 1 : start[0];
        const startC = start[1] % 2 === 0 ? start[1] + 1 : start[1];
        carve(Math.min(startR, rows - 2), Math.min(startC, cols - 2));

        // Ensure start and end are clear
        grid[start[0]][start[1]] = 'empty';
        grid[end[0]][end[1]] = 'empty';

        // Clear around start and end
        const clearAround = (r, c) => {
            [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dr, dc]) => {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                    grid[nr][nc] = 'empty';
                }
            });
        };
        clearAround(start[0], start[1]);
        clearAround(end[0], end[1]);

        // Add some random passages to make it less dense
        for (let i = 0; i < Math.floor(rows * cols * 0.08); i++) {
            const rr = Math.floor(Math.random() * rows);
            const rc = Math.floor(Math.random() * cols);
            if (grid[rr][rc] === 'wall') {
                grid[rr][rc] = 'empty';
            }
        }

        return grid;
    }
};

// Algorithm metadata
const PathfindingInfo = {
    dijkstra: {
        name: "Dijkstra's Algorithm",
        description: "Dijkstra's algorithm finds the shortest path between nodes in a weighted graph. On an unweighted grid, it behaves identically to BFS. It uses a priority queue to always expand the node with the smallest known distance, guaranteeing the shortest path.",
        time: 'O(V² ) or O((V+E) log V) with min-heap',
        space: 'O(V)',
        timeBadge: 'Time: O(V²)',
        spaceBadge: 'Space: O(V)',
        useCases: 'GPS navigation, network routing (OSPF), shortest path in weighted graphs, map applications, robot navigation. Guarantees the shortest path.'
    },
    bfs: {
        name: 'Breadth-First Search (BFS)',
        description: 'BFS explores all neighbor nodes at the present depth before moving on to nodes at the next depth level. On an unweighted grid, it guarantees the shortest path. It uses a queue (FIFO) data structure.',
        time: 'O(V + E)',
        space: 'O(V)',
        timeBadge: 'Time: O(V + E)',
        spaceBadge: 'Space: O(V)',
        useCases: 'Shortest path in unweighted graphs, level-order tree traversal, social network connections (degrees of separation), web crawlers, peer-to-peer networks.'
    },
    dfs: {
        name: 'Depth-First Search (DFS)',
        description: 'DFS explores as far as possible along each branch before backtracking. It uses a stack (LIFO) data structure. DFS does NOT guarantee the shortest path, but it uses less memory than BFS and is useful for topological sorting and cycle detection.',
        time: 'O(V + E)',
        space: 'O(V)',
        timeBadge: 'Time: O(V + E)',
        spaceBadge: 'Space: O(V)',
        useCases: 'Maze solving, topological sorting, cycle detection, finding connected components, puzzle solving (Sudoku), strongly connected components (Tarjan/Kosaraju).'
    }
};