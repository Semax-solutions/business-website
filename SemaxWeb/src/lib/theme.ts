export type Theme = 'light' | 'dark';

/* The inline script in index.html uses the same key and sets the theme before the first paint. */
const KEY = 'theme';

const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

const savedTheme = (): Theme | null => {
    try {
        const t = localStorage.getItem(KEY);
        return t === 'light' || t === 'dark' ? t : null;
    } catch {
        return null; // storage can be blocked
    }
};

export const getTheme = (): Theme =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

const listeners = new Set<() => void>();

const apply = (theme: Theme) => {
    document.documentElement.dataset.theme = theme;
    listeners.forEach((l) => l());
};

/** Switches the theme and remembers it as the visitor's own choice. */
export const setTheme = (theme: Theme) => {
    try { localStorage.setItem(KEY, theme); } catch { /* only lasts for this visit */ }
    apply(theme);
};

export const subscribeTheme = (listener: () => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
};

// Keep following the system setting until the visitor picks a theme
systemDark.addEventListener('change', (e) => {
    if (!savedTheme()) apply(e.matches ? 'dark' : 'light');
});
