import { setTheme, type Theme } from './theme';

const DURATION = 1100;
const FRAMES = 36;         // keyframes; the browser fills in the rest
const POINTS = 120;        // points around the edge of the splash
const DROPS = 12;
const DROP_POINTS = 28;
const WOBBLE = 0.16;       // how uneven the edge is, as part of the radius

/** Coloured rims ahead of the new theme, back to front: class name and width. */
const RIMS = [
    { name: 'theme-splash-teal', width: 1 },
    { name: 'theme-splash-orange', width: 0.45 },
];

const TAU = Math.PI * 2;
const px = (x: number, y: number) => `${x.toFixed(1)}px ${y.toFixed(1)}px`;
const random = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Switches the theme with a splash that bursts out of `button` and covers the page.
 * Every splash has a slightly different shape. Without View Transitions support, or with
 * reduced motion, the theme just switches.
 */
export const splashToTheme = (theme: Theme, button: HTMLElement) => {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setTheme(theme);
        return;
    }

    const box = button.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));

    // Whole numbers of waves, so the edge closes neatly
    const waves = [[3, 0.35], [7, 0.4], [13, 0.25]].map(([n, size]) => ({ n, size, phase: random(0, TAU) }));
    const drops = Array.from({ length: DROPS }, (_, i) => ({
        angle: ((i + random(0.1, 0.9)) / DROPS) * TAU,
        lead: random(1.15, 1.45),
        size: random(0.012, 0.03) * reach,
    }));

    /** The splash at progress p (0 to 1). */
    const shape = (p: number) => {
        const radius = reach * 1.25 * (0.35 * p + 0.65 * p ** 2.2);
        const wobble = WOBBLE * (1 - 0.5 * p);
        const rim = reach * 0.13 * Math.sin(Math.PI * Math.min(1, p * 1.1 + 0.05));
        const edge = (a: number) =>
            radius * (1 + wobble * waves.reduce((sum, v) => sum + v.size * Math.sin(v.n * a + v.phase + p * 1.5), 0));
        return { radius, rim, edge };
    };

    const ring = (extra: (a: number) => number, backwards = false) =>
        Array.from({ length: POINTS + 1 }, (_, i) => {
            const a = ((backwards ? POINTS - i : i) / POINTS) * TAU;
            const r = Math.max(0, extra(a));
            return px(cx + r * Math.cos(a), cy + r * Math.sin(a));
        });

    /** The new theme: everything inside the splash. */
    const pageClip = (p: number) => `polygon(${ring(shape(p).edge).join(',')})`;

    /** A rim: the band just outside the splash, plus the droplets thrown ahead of it. */
    const rimClip = (p: number, width: number) => {
        const { radius, rim, edge } = shape(p);
        const start = px(cx + edge(0), cy);
        const dots = drops.flatMap((d) => {
            const dist = (radius + rim) * d.lead;
            const size = d.size * Math.sqrt(width) * Math.sin(Math.PI * Math.min(1, p * 1.15));
            const x = cx + dist * Math.cos(d.angle);
            const y = cy + dist * Math.sin(d.angle);
            const dot = Array.from({ length: DROP_POINTS + 1 }, (_, i) => {
                const a = (i / DROP_POINTS) * TAU;
                return px(x + size * Math.cos(a), y + size * Math.sin(a));
            });
            return [...dot, start];   // back to the same point, so the connecting line has no width
        });
        // The inner edge runs the other way round, which cuts it out of the outer one
        const outer = ring((a) => edge(a) + rim * width * (1 + 0.35 * Math.sin(5 * a + waves[0].phase)));
        return `polygon(nonzero,${[...outer, ...ring(edge, true), start, ...dots].join(',')})`;
    };

    const frames = (clip: (p: number) => string) =>
        Array.from({ length: FRAMES + 1 }, (_, i) => ({ clipPath: clip(i / FRAMES) }));

    document.querySelectorAll('.theme-splash').forEach((el) => el.remove());
    const rims = RIMS.map(({ name }) => {
        const el = document.createElement('div');
        el.className = `theme-splash ${name}`;
        el.setAttribute('aria-hidden', 'true');
        return el;
    });

    const transition = document.startViewTransition(() => {
        setTheme(theme);
        document.body.append(...rims);
    });

    transition.ready.then(() => {
        const animate = (name: string, clip: (p: number) => string) =>
            document.documentElement.animate(frames(clip), {
                duration: DURATION,
                fill: 'both',
                pseudoElement: `::view-transition-new(${name})`,
            });
        animate('root', pageClip);
        RIMS.forEach(({ name, width }) => animate(name, (p) => rimClip(p, width)));
    }).catch(() => { /* skipped (e.g. hidden tab): the theme itself has still switched */ });

    transition.finished.finally(() => rims.forEach((el) => el.remove()));
};
