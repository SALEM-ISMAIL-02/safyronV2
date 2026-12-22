(() => {
    const storageKey = 'safyron-theme';
    const root = document.documentElement;
    const system = matchMedia('(prefers-color-scheme: dark)');
    const themeColor = document.querySelector('meta[name="theme-color"]');
    const colors = { dark: '#050b16', light: '#ffffff' };
    let toggle;
    let preference;

    function readPreference() {
        try {
            const saved = localStorage.getItem(storageKey);
            return saved === 'light' || saved === 'dark' ? saved : null;
        } catch {
            return null;
        }
    }

    function applyTheme() {
        const theme = preference || (system.matches ? 'dark' : 'light');
        const changed = root.dataset.theme !== theme;
        root.dataset.theme = theme;
        themeColor.setAttribute('content', colors[theme]);

        if (toggle) {
            const label = theme === 'dark' ? toggle.dataset.lightLabel : toggle.dataset.darkLabel;
            toggle.setAttribute('aria-label', label);
            toggle.title = label;
        }
        if (changed) window.dispatchEvent(new CustomEvent('safyron:theme', { detail: { theme } }));
    }

    preference = readPreference();
    applyTheme();

    system.addEventListener('change', () => {
        if (!preference) applyTheme();
    });
    window.addEventListener('storage', (event) => {
        if (event.key === storageKey || event.key === null) {
            preference = readPreference();
            applyTheme();
        }
    });
    document.addEventListener('DOMContentLoaded', () => {
        toggle = document.querySelector('[data-theme-toggle]');
        applyTheme();
        toggle.hidden = false;
        toggle.addEventListener('click', () => {
            preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try {
                localStorage.setItem(storageKey, preference);
            } catch {
                // The current page can still switch themes without storage.
            }
            applyTheme();
        });
    });
})();
