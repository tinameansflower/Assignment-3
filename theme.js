(function () {
    const storageKey = 'portfolio-theme';

    function getInitialTheme() {
        let savedTheme = null;
        try {
            savedTheme = localStorage.getItem(storageKey);
        } catch (error) {
            console.warn('Theme preference storage is unavailable:', error);
        }
        if (savedTheme === 'light' || savedTheme === 'dark') {
            return savedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        document.documentElement.style.colorScheme = theme;

        const toggle = document.querySelector('.theme-toggle');
        if (toggle) {
            toggle.querySelectorAll('[data-theme-option]').forEach(button => {
                const isActive = button.dataset.themeOption === theme;
                button.setAttribute('aria-pressed', String(isActive));
            });
        }
    }

    function initTitleAnimation() {
        document.querySelectorAll('h1 .gradient-title').forEach(title => {
            const letters = document.createDocumentFragment();

            Array.from(title.textContent).forEach((character, index) => {
                const letter = document.createElement('span');
                letter.className = 'title-letter';
                letter.style.animationDelay = `${index * 45}ms`;
                letter.textContent = character;
                letters.appendChild(letter);
            });

            title.classList.add('title-animated');
            title.replaceChildren(letters);
        });
    }

    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);

    function initThemeToggle() {
        if (document.querySelector('.theme-toggle')) {
            return;
        }

        const toggle = document.createElement('div');
        toggle.className = 'theme-toggle';
        toggle.setAttribute('role', 'group');
        toggle.setAttribute('aria-label', 'Color theme');

        ['light', 'dark'].forEach(theme => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'theme-option';
            button.dataset.themeOption = theme;
            button.textContent = theme.toUpperCase();
            button.setAttribute('aria-label', `Use ${theme} mode`);
            button.addEventListener('click', () => {
                try {
                    localStorage.setItem(storageKey, theme);
                } catch (error) {
                    console.warn('Theme preference could not be saved:', error);
                }
                applyTheme(theme);
            });
            toggle.appendChild(button);
        });

        document.body.appendChild(toggle);
        applyTheme(document.documentElement.dataset.theme || initialTheme);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initThemeToggle);
        document.addEventListener('DOMContentLoaded', initTitleAnimation);
    } else {
        initThemeToggle();
        initTitleAnimation();
    }
})();
