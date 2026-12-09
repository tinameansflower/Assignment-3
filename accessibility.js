(function () {
    function initAccessibility() {
        if (!document.querySelector('.skip-link')) {
            const skipLink = document.createElement('a');
            skipLink.className = 'skip-link';
            skipLink.href = '#main-content';
            skipLink.textContent = 'Skip to main content';
            document.body.insertBefore(skipLink, document.body.firstChild);
        }

        const main = document.querySelector('main');
        if (main) {
            if (!main.id) {
                main.id = 'main-content';
            }
            main.tabIndex = -1;
        }

        document.querySelectorAll('a[target="_blank"]').forEach(link => {
            if (!link.hasAttribute('aria-label') && !link.textContent.trim()) {
                link.setAttribute('aria-label', 'Open link in a new tab');
            } else if (!link.textContent.includes('(opens in new tab)')) {
                link.setAttribute('title',
                    link.title ? `${link.title} (opens in new tab)` : 'Opens in a new tab');
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAccessibility);
    } else {
        initAccessibility();
    }
})();
