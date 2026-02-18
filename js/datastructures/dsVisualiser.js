// =============================================
// DATA STRUCTURES VISUALISER — Controller
// =============================================

const DSVisualiser = (() => {
    // Current data structure instances
    let stack = new StackDS();
    let queue = new QueueDS();
    let linkedList = new LinkedListDS();
    let bst = new BSTDS();

    let currentDS = 'stack';
    let isAnimating = false;

    // DOM Elements
    const canvas = document.getElementById('ds-canvas');
    const valueInput = document.getElementById('ds-value');
    const indexInput = document.getElementById('ds-index');
    const buttonsContainer = document.getElementById('ds-buttons');
    const sizeDisplay = document.getElementById('ds-size');
    const lastOpDisplay = document.getElementById('ds-last-op');
    const statusDisplay = document.getElementById('ds-status');

    // ------------------------------------------
    // INITIALIZATION
    // ------------------------------------------
    function init() {
        renderButtons(currentDS);
        renderDS();
        updateInfo(currentDS);
        bindGlobalEvents();
    }

    function bindGlobalEvents() {
        valueInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const firstBtn = buttonsContainer.querySelector('.btn');
                if (firstBtn) firstBtn.click();
            }
        });
    }

    // ------------------------------------------
    // BUTTON RENDERING
    // ------------------------------------------
    function renderButtons(ds) {
        buttonsContainer.innerHTML = '';
        const info = DSInfo[ds];
        if (!info) return;

        info.buttons.forEach(btnLabel => {
            const btn = document.createElement('button');
            btn.classList.add('btn');
            btn.textContent = btnLabel;

            // Style based on action type
            if (btnLabel === 'Clear') {
                btn.classList.add('btn-danger');
            } else if (btnLabel.includes('Delete') || btnLabel === 'Pop' || btnLabel === 'Dequeue') {
                btn.classList.add('btn-warning');
            } else if (btnLabel.includes('Search') || btnLabel === 'Peek' || btnLabel === 'Front' || btnLabel === 'Rear') {
                btn.classList.add('btn-secondary');
            } else if (btnLabel.includes('order') || btnLabel.includes('Order')) {
                btn.classList.add('btn-secondary');
            } else {
                btn.classList.add('btn-primary');
            }

            btn.addEventListener('click', () => handleAction(ds, btnLabel));
            buttonsContainer.appendChild(btn);
        });

        // Show/hide index input based on DS type
        const indexGroup = indexInput.closest('.control-group');
        if (ds === 'linkedlist') {
            indexGroup.style.display = '';
        } else {
            indexGroup.style.display = 'none';
        }
    }

    // ------------------------------------------
    // ACTION HANDLER
    // ------------------------------------------
    function handleAction(ds, action) {
        if (isAnimating) return;

        const val = parseInt(valueInput.value);
        const idx = parseInt(indexInput.value);
        let result;

        switch (ds) {
            case 'stack':
                result = handleStackAction(action, val);
                break;
            case 'queue':
                result = handleQueueAction(action, val);
                break;
            case 'linkedlist':
                result = handleLLAction(action, val, idx);
                break;
            case 'bst':
                result = handleBSTAction(action, val);
                break;
        }

        if (result) {
            lastOpDisplay.textContent = result.message;
            statusDisplay.textContent = result.success ? 'Success' : 'Error';
            statusDisplay.style.color = result.success ? 'var(--accent-green)' : 'var(--accent-red)';
        }

        updateSize();
        valueInput.value = '';
        valueInput.focus();
    }

    // --- STACK ACTIONS ---
    function handleStackAction(action, val) {
        switch (action) {
            case 'Push':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const pushResult = stack.push(val);
                renderDS();
                if (pushResult.success) animateNewNode(pushResult.index, 'stack');
                return pushResult;

            case 'Pop':
                const popResult = stack.pop();
                if (popResult.success) {
                    animateRemoveNode(popResult.index, 'stack', () => renderDS());
                } else {
                    renderDS();
                }
                return popResult;

            case 'Peek':
                const peekResult = stack.peek();
                renderDS();
                if (peekResult.success) highlightNode(peekResult.index, 'stack');
                return peekResult;

            case 'Clear':
                stack.clear();
                renderDS();
                return { success: true, message: 'Stack cleared' };
        }
    }

    // --- QUEUE ACTIONS ---
    function handleQueueAction(action, val) {
        switch (action) {
            case 'Enqueue':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const enqResult = queue.enqueue(val);
                renderDS();
                if (enqResult.success) animateNewNode(enqResult.index, 'queue');
                return enqResult;

            case 'Dequeue':
                const deqResult = queue.dequeue();
                if (deqResult.success) {
                    animateRemoveNode(0, 'queue', () => renderDS());
                } else {
                    renderDS();
                }
                return deqResult;

            case 'Front':
                const frontResult = queue.front();
                renderDS();
                if (frontResult.success) highlightNode(0, 'queue');
                return frontResult;

            case 'Rear':
                const rearResult = queue.rear();
                renderDS();
                if (rearResult.success) highlightNode(queue.size() - 1, 'queue');
                return rearResult;

            case 'Clear':
                queue.clear();
                renderDS();
                return { success: true, message: 'Queue cleared' };
        }
    }

    // --- LINKED LIST ACTIONS ---
    function handleLLAction(action, val, idx) {
        switch (action) {
            case 'Insert Head':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const ihResult = linkedList.insertAtHead(val);
                renderDS();
                if (ihResult.success) animateNewNode(ihResult.highlightIndex, 'linkedlist');
                return ihResult;

            case 'Insert Tail':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const itResult = linkedList.insertAtTail(val);
                renderDS();
                if (itResult.success) animateNewNode(itResult.highlightIndex, 'linkedlist');
                return itResult;

            case 'Insert At':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                if (isNaN(idx)) return { success: false, message: 'Enter a valid index!' };
                const iaResult = linkedList.insertAtIndex(val, idx);
                renderDS();
                if (iaResult.success) animateNewNode(iaResult.highlightIndex, 'linkedlist');
                return iaResult;

            case 'Delete Head':
                const dhResult = linkedList.deleteAtHead();
                if (dhResult.success) {
                    animateRemoveNode(0, 'linkedlist', () => renderDS());
                } else {
                    renderDS();
                }
                return dhResult;

            case 'Delete Tail':
                const dtIdx = linkedList.size() - 1;
                const dtResult = linkedList.deleteAtTail();
                if (dtResult.success) {
                    animateRemoveNode(dtIdx, 'linkedlist', () => renderDS());
                } else {
                    renderDS();
                }
                return dtResult;

            case 'Delete Value':
                if (isNaN(val)) return { success: false, message: 'Enter a value to delete!' };
                const dvResult = linkedList.deleteByValue(val);
                renderDS();
                return dvResult;

            case 'Search':
                if (isNaN(val)) return { success: false, message: 'Enter a value to search!' };
                const sResult = linkedList.search(val);
                renderDS();
                if (sResult.traversal) animateLLSearch(sResult.traversal, sResult.success);
                return sResult;

            case 'Clear':
                linkedList.clear();
                renderDS();
                return { success: true, message: 'Linked list cleared' };
        }
    }

    // --- BST ACTIONS ---
    function handleBSTAction(action, val) {
        switch (action) {
            case 'Insert':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const insResult = bst.insert(val);
                renderDS();
                if (insResult.success) animateBSTPath(insResult.path, val, 'insert');
                return insResult;

            case 'Delete':
                if (isNaN(val)) return { success: false, message: 'Enter a valid number!' };
                const delResult = bst.delete(val);
                renderDS();
                if (delResult.success) animateBSTPath(delResult.path, val, 'delete');
                return delResult;

            case 'Search':
                if (isNaN(val)) return { success: false, message: 'Enter a value to search!' };
                const searchResult = bst.search(val);
                renderDS();
                animateBSTPath(searchResult.path, val, searchResult.success ? 'found' : 'not-found');
                return searchResult;

            case 'Inorder':
                const inResult = bst.inorder();
                renderDS();
                showTraversalResult('Inorder', inResult);
                animateBSTTraversal(inResult);
                return { success: true, message: `Inorder: [${inResult.join(', ')}]` };

            case 'Preorder':
                const preResult = bst.preorder();
                renderDS();
                showTraversalResult('Preorder', preResult);
                animateBSTTraversal(preResult);
                return { success: true, message: `Preorder: [${preResult.join(', ')}]` };

            case 'Postorder':
                const postResult = bst.postorder();
                renderDS();
                showTraversalResult('Postorder', postResult);
                animateBSTTraversal(postResult);
                return { success: true, message: `Postorder: [${postResult.join(', ')}]` };

            case 'Level Order':
                const levelResult = bst.levelorder();
                renderDS();
                showTraversalResult('Level Order', levelResult);
                animateBSTTraversal(levelResult);
                return { success: true, message: `Level Order: [${levelResult.join(', ')}]` };

            case 'Clear':
                bst.clear();
                renderDS();
                return { success: true, message: 'BST cleared' };
        }
    }

    // ------------------------------------------
    // RENDERING
    // ------------------------------------------
    function renderDS() {
        canvas.innerHTML = '';

        switch (currentDS) {
            case 'stack':
                renderStack();
                break;
            case 'queue':
                renderQueue();
                break;
            case 'linkedlist':
                renderLinkedList();
                break;
            case 'bst':
                renderBST();
                break;
        }

        updateSize();
    }

    // --- STACK RENDER ---
    function renderStack() {
        const items = stack.getItems();

        if (items.length === 0) {
            canvas.innerHTML = `
                <div class="stack-visual">
                    <div class="empty-state">
                        <span class="icon">📦</span>
                        <span>Stack is empty</span>
                    </div>
                </div>
            `;
            return;
        }

        const stackDiv = document.createElement('div');
        stackDiv.classList.add('stack-visual');

        // Top label
        const topLabel = document.createElement('div');
        topLabel.classList.add('stack-label', 'top-label');
        topLabel.textContent = '← TOP';
        stackDiv.appendChild(topLabel);

        items.forEach((val, i) => {
            const node = document.createElement('div');
            node.classList.add('ds-node');
            node.textContent = val;
            node.dataset.index = i;
            stackDiv.appendChild(node);
        });

        canvas.appendChild(stackDiv);
    }

    // --- QUEUE RENDER ---
    function renderQueue() {
        const items = queue.getItems();

        if (items.length === 0) {
            canvas.innerHTML = `
                <div class="queue-visual">
                    <div class="empty-state">
                        <span class="icon">📬</span>
                        <span>Queue is empty</span>
                    </div>
                </div>
            `;
            return;
        }

        const queueDiv = document.createElement('div');
        queueDiv.classList.add('queue-visual');

        // Labels
        const frontLabel = document.createElement('div');
        frontLabel.classList.add('queue-label', 'front-label');
        frontLabel.textContent = 'FRONT →';
        queueDiv.appendChild(frontLabel);

        const rearLabel = document.createElement('div');
        rearLabel.classList.add('queue-label', 'rear-label');
        rearLabel.textContent = '← REAR';
        queueDiv.appendChild(rearLabel);

        items.forEach((val, i) => {
            const node = document.createElement('div');
            node.classList.add('ds-node');
            node.textContent = val;
            node.dataset.index = i;
            queueDiv.appendChild(node);
        });

        canvas.appendChild(queueDiv);
    }

    // --- LINKED LIST RENDER ---
    function renderLinkedList() {
        const items = linkedList.toArray();

        if (items.length === 0) {
            canvas.innerHTML = `
                <div class="ll-visual">
                    <div class="empty-state">
                        <span class="icon">🔗</span>
                        <span>Linked List is empty</span>
                    </div>
                </div>
            `;
            return;
        }

        const llDiv = document.createElement('div');
        llDiv.classList.add('ll-visual');

        // HEAD label
        const headLabel = document.createElement('span');
        headLabel.style.cssText = 'font-size:11px;color:var(--accent-green);font-weight:700;margin-right:8px;';
        headLabel.textContent = 'HEAD →';
        llDiv.appendChild(headLabel);

        items.forEach((val, i) => {
            const wrapper = document.createElement('div');
            wrapper.classList.add('ll-node-wrapper');

            const node = document.createElement('div');
            node.classList.add('ll-node');
            node.dataset.index = i;

            const dataDiv = document.createElement('div');
            dataDiv.classList.add('data');
            dataDiv.textContent = val;

            const nextDiv = document.createElement('div');
            nextDiv.classList.add('next-ptr');
            nextDiv.textContent = i < items.length - 1 ? '●' : '∅';

            node.appendChild(dataDiv);
            node.appendChild(nextDiv);
            wrapper.appendChild(node);

            if (i < items.length - 1) {
                const arrow = document.createElement('span');
                arrow.classList.add('ll-arrow');
                arrow.textContent = '→';
                wrapper.appendChild(arrow);
            }

            llDiv.appendChild(wrapper);
        });

        // NULL terminator
        const nullSpan = document.createElement('span');
        nullSpan.classList.add('ll-null');
        nullSpan.textContent = 'NULL';
        llDiv.appendChild(nullSpan);

        canvas.appendChild(llDiv);
    }

    // --- BST RENDER ---
    function renderBST() {
        if (bst.size() === 0) {
            canvas.innerHTML = `
                <div class="bst-visual">
                    <div class="empty-state">
                        <span class="icon">🌳</span>
                        <span>BST is empty. Insert a value to begin.</span>
                    </div>
                </div>
            `;
            return;
        }

        const treeData = bst.getTreeData();
        const bstDiv = document.createElement('div');
        bstDiv.classList.add('bst-visual');

        // Calculate required height
        const maxY = Math.max(...treeData.nodes.map(n => n.y));
        bstDiv.style.minHeight = `${maxY + 60}px`;

        // SVG for edges
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.style.position = 'absolute';
        svg.style.top = '0';
        svg.style.left = '0';

        treeData.edges.forEach(edge => {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', `${edge.x1}%`);
            line.setAttribute('y1', edge.y1);
            line.setAttribute('x2', `${edge.x2}%`);
            line.setAttribute('y2', edge.y2);
            line.setAttribute('stroke', 'var(--border-color)');
            line.setAttribute('stroke-width', '2');
            svg.appendChild(line);
        });

        bstDiv.appendChild(svg);

        // Nodes
        treeData.nodes.forEach(node => {
            const nodeDiv = document.createElement('div');
            nodeDiv.classList.add('bst-node');
            nodeDiv.textContent = node.data;
            nodeDiv.dataset.value = node.data;
            nodeDiv.style.left = `${node.x}%`;
            nodeDiv.style.top = `${node.y}px`;
            bstDiv.appendChild(nodeDiv);
        });

        canvas.appendChild(bstDiv);
    }

    // ------------------------------------------
    // ANIMATIONS
    // ------------------------------------------
    function animateNewNode(index, dsType) {
        isAnimating = true;
        setTimeout(() => {
            let nodes;
            if (dsType === 'stack') {
                nodes = canvas.querySelectorAll('.stack-visual .ds-node');
            } else if (dsType === 'queue') {
                nodes = canvas.querySelectorAll('.queue-visual .ds-node');
            } else if (dsType === 'linkedlist') {
                nodes = canvas.querySelectorAll('.ll-node');
            }

            if (nodes && nodes[index]) {
                nodes[index].classList.add('adding');
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: nodes[index],
                        scale: [0, 1],
                        opacity: [0, 1],
                        translateY: dsType === 'stack' ? [-30, 0] : [0, 0],
                        translateX: dsType === 'queue' ? [30, 0] : [0, 0],
                        duration: 500,
                        easing: 'easeOutElastic(1, .6)',
                        complete: () => { isAnimating = false; }
                    });
                } else {
                    isAnimating = false;
                }
            } else {
                isAnimating = false;
            }
        }, 50);
    }

    function animateRemoveNode(index, dsType, callback) {
        isAnimating = true;
        let nodes;
        if (dsType === 'stack') {
            nodes = canvas.querySelectorAll('.stack-visual .ds-node');
        } else if (dsType === 'queue') {
            nodes = canvas.querySelectorAll('.queue-visual .ds-node');
        } else if (dsType === 'linkedlist') {
            nodes = canvas.querySelectorAll('.ll-node-wrapper');
        }

        if (nodes && nodes[index]) {
            if (typeof anime !== 'undefined') {
                anime({
                    targets: nodes[index],
                    scale: [1, 0],
                    opacity: [1, 0],
                    translateY: dsType === 'stack' ? [0, -40] : [0, 0],
                    translateX: dsType === 'queue' ? [0, -40] : [0, 0],
                    duration: 400,
                    easing: 'easeInQuad',
                    complete: () => {
                        isAnimating = false;
                        if (callback) callback();
                    }
                });
            } else {
                isAnimating = false;
                if (callback) callback();
            }
        } else {
            isAnimating = false;
            if (callback) callback();
        }
    }

    function highlightNode(index, dsType) {
        let nodes;
        if (dsType === 'stack') {
            nodes = canvas.querySelectorAll('.stack-visual .ds-node');
        } else if (dsType === 'queue') {
            nodes = canvas.querySelectorAll('.queue-visual .ds-node');
        }

        if (nodes && nodes[index]) {
            nodes[index].classList.add('highlight');
            if (typeof anime !== 'undefined') {
                anime({
                    targets: nodes[index],
                    scale: [1, 1.2, 1.1],
                    duration: 500,
                    easing: 'easeOutElastic(1, .5)'
                });
            }
            setTimeout(() => {
                nodes[index].classList.remove('highlight');
            }, 1500);
        }
    }

    function animateLLSearch(traversal, found) {
        isAnimating = true;
        const nodes = canvas.querySelectorAll('.ll-node');
        let i = 0;

        function step() {
            if (i > 0 && nodes[i - 1]) {
                nodes[i - 1].classList.remove('highlight');
            }

            if (i >= traversal.length) {
                isAnimating = false;
                return;
            }

            const t = traversal[i];
            if (nodes[t.index]) {
                if (t.isTarget) {
                    nodes[t.index].classList.add('found');
                    if (typeof anime !== 'undefined') {
                        anime({
                            targets: nodes[t.index],
                            scale: [1, 1.2, 1.1],
                            duration: 500,
                            easing: 'easeOutElastic(1, .5)',
                            complete: () => { isAnimating = false; }
                        });
                    } else {
                        isAnimating = false;
                    }
                    return;
                } else {
                    nodes[t.index].classList.add('highlight');
                    if (typeof anime !== 'undefined') {
                        anime({
                            targets: nodes[t.index],
                            scale: [1, 1.1, 1],
                            duration: 300,
                            easing: 'easeOutQuad'
                        });
                    }
                }
            }

            i++;
            setTimeout(step, 500);
        }

        step();
    }

    function animateBSTPath(path, targetVal, type) {
        if (!path || path.length === 0) return;

        isAnimating = true;
        const bstNodes = canvas.querySelectorAll('.bst-node');
        let i = 0;

        function step() {
            // Remove previous highlight
            if (i > 0) {
                bstNodes.forEach(n => {
                    if (parseInt(n.dataset.value) === path[i - 1]) {
                        n.classList.remove('highlight');
                    }
                });
            }

            if (i >= path.length) {
                // Final state
                bstNodes.forEach(n => {
                    if (parseInt(n.dataset.value) === targetVal) {
                        if (type === 'found' || type === 'insert') {
                            n.classList.add('found');
                        } else if (type === 'delete') {
                            n.classList.add('removing');
                        }
                    }
                });
                setTimeout(() => {
                    isAnimating = false;
                    if (type === 'delete') renderDS();
                }, 800);
                return;
            }

            bstNodes.forEach(n => {
                if (parseInt(n.dataset.value) === path[i]) {
                    n.classList.add('highlight');
                    if (typeof anime !== 'undefined') {
                        anime({
                            targets: n,
                            scale: [{ value: 1.3, duration: 200 }, { value: 1, duration: 200 }],
                            easing: 'easeOutQuad'
                        });
                    }
                }
            });

            i++;
            setTimeout(step, 500);
        }

        step();
    }

    function animateBSTTraversal(order) {
        if (!order || order.length === 0) return;

        isAnimating = true;
        const bstNodes = canvas.querySelectorAll('.bst-node');
        let i = 0;

        function step() {
            if (i > 0) {
                bstNodes.forEach(n => {
                    if (parseInt(n.dataset.value) === order[i - 1]) {
                        n.classList.remove('highlight');
                        n.classList.add('found');
                    }
                });
            }

            if (i >= order.length) {
                setTimeout(() => {
                    bstNodes.forEach(n => n.classList.remove('found', 'highlight'));
                    isAnimating = false;
                }, 1500);
                return;
            }

            bstNodes.forEach(n => {
                if (parseInt(n.dataset.value) === order[i]) {
                    n.classList.add('highlight');
                    if (typeof anime !== 'undefined') {
                        anime({
                            targets: n,
                            scale: [1, 1.3, 1],
                            duration: 400,
                            easing: 'easeOutElastic(1, .6)'
                        });
                    }
                }
            });

            i++;
            setTimeout(step, 450);
        }

        step();
    }

    function showTraversalResult(name, result) {
        // Remove existing traversal result
        const existing = canvas.querySelector('.traversal-result');
        if (existing) existing.remove();

        const div = document.createElement('div');
        div.classList.add('traversal-result');
        div.textContent = `${name}: [${result.join(' → ')}]`;
        canvas.appendChild(div);
    }

    // ------------------------------------------
    // UTILITY
    // ------------------------------------------
    function updateSize() {
        let size = 0;
        switch (currentDS) {
            case 'stack': size = stack.size(); break;
            case 'queue': size = queue.size(); break;
            case 'linkedlist': size = linkedList.size(); break;
            case 'bst': size = bst.size(); break;
        }
        sizeDisplay.textContent = size;
    }

    // ------------------------------------------
    // INFO PANEL
    // ------------------------------------------
    function updateInfo(ds) {
        const info = DSInfo[ds];
        if (!info) return;

        document.getElementById('ds-title').textContent = info.name;
        document.getElementById('ds-time-badge').textContent = info.timeBadge;
        document.getElementById('ds-description').textContent = info.description;
        document.getElementById('ds-usecases').textContent = info.useCases;

        // Build complexity table
        const table = document.getElementById('ds-complexity-table');
        table.innerHTML = '<tr><th>Operation</th><th>Time</th></tr>';
        info.operations.forEach(op => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${op.op}</td><td>${op.time}</td>`;
            table.appendChild(tr);
        });
    }

    // ------------------------------------------
    // SET DATA STRUCTURE
    // ------------------------------------------
    function setDS(ds) {
        currentDS = ds;
        renderButtons(ds);
        renderDS();
        updateInfo(ds);
        lastOpDisplay.textContent = '—';
        statusDisplay.textContent = 'Ready';
        statusDisplay.style.color = 'var(--accent-cyan)';
    }

    return {
        init,
        setDS
    };
})();