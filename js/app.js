// =============================================
// APP.JS — Main Application Router & Navigation
// =============================================

const App = (() => {
    let currentPage = 'sorting';
    let currentAlgo = 'bubble';

    // DOM
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const mainContent = document.getElementById('main-content');
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    // Overlay for mobile
    let overlay = document.createElement('div');
    overlay.classList.add('sidebar-overlay');
    document.body.appendChild(overlay);

    // ------------------------------------------
    // INITIALIZATION
    // ------------------------------------------
    function init() {
        bindNavigation();
        bindMobileMenu();

        // Initialize all visualisers
        SortingVisualiser.init();
        SearchingVisualiser.init();
        PathfindingVisualiser.init();
        DSVisualiser.init();

        // Set initial state
        navigateTo('sorting', 'bubble');
    }

    // ------------------------------------------
    // NAVIGATION
    // ------------------------------------------
    function bindNavigation() {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const page = item.dataset.page;
                const algo = item.dataset.algo;
                navigateTo(page, algo);

                // Close mobile sidebar
                closeMobileSidebar();
            });
        });
    }

    function navigateTo(page, algo) {
        currentPage = page;
        currentAlgo = algo;

        // Update nav active state
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.page === page && item.dataset.algo === algo) {
                item.classList.add('active');
            }
        });

        // Show correct page
        pages.forEach(p => p.classList.remove('active'));
        const targetPage = document.getElementById(`page-${page}`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // Notify the correct visualiser
        switch (page) {
            case 'sorting':
                SortingVisualiser.setAlgorithm(algo);
                break;
            case 'searching':
                SearchingVisualiser.setAlgorithm(algo);
                break;
            case 'pathfinding':
                PathfindingVisualiser.setAlgorithm(algo);
                break;
            case 'ds':
                DSVisualiser.setDS(algo);
                break;
        }
    }

    // ------------------------------------------
    // MOBILE MENU
    // ------------------------------------------
    function bindMobileMenu() {
        menuToggle.addEventListener('click', toggleMobileSidebar);
        overlay.addEventListener('click', closeMobileSidebar);

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMobileSidebar();
            }
        });
    }

    function toggleMobileSidebar() {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    }

    function closeMobileSidebar() {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    }

    // ------------------------------------------
    // PUBLIC API
    // ------------------------------------------
    return {
        init
    };
})();

// ------------------------------------------
// BOOT
// ------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});