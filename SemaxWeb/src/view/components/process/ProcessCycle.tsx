import { useRef, useState, type CSSProperties } from 'react';
import classes from './ProcessCycle.module.css';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from '../../../lib/gsap';
import { processSteps } from '../../../data/content';

/* Ring geometry (SVG units) */
const C = 200;          // centre
const R = 150;          // ring radius
const N = processSteps.length;
const SEG = 360 / N;
const GAP = 9;          // space between segments (degrees), partly filled by the round line ends
/* Pinned scroll: pauses before and after the turn, as parts of the turn itself (which is 1) */
const HOLD_BEFORE = 0.15;
const HOLD_AFTER = 0.3;

/** One colour per step, in order. */
const COLORS = [
    'var(--primary-color-main)',
    'var(--primary-color-deep)',
    'var(--secondary-color-highligts)',
    'var(--accent-color-complementary)',
];

/** Point on the ring; 0 degrees is the top, going clockwise. */
const at = (deg: number, r = R) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: +(C + r * Math.cos(rad)).toFixed(2), y: +(C + r * Math.sin(rad)).toFixed(2) };
};

/** A thick arc from `from` to `to` degrees. */
const arcPath = (from: number, to: number) => {
    const a = at(from);
    const b = at(to);
    return `M${a.x} ${a.y} A${R} ${R} 0 0 1 ${b.x} ${b.y}`;
};

/* Steps are placed anticlockwise, so turning the ring clockwise brings the next step to the top. */
const segments = processSteps.map((_, i) => arcPath(-i * SEG - SEG / 2 + GAP / 2, -i * SEG + SEG / 2 - GAP / 2));

/** Middle of each segment, in degrees. */
const mid = (i: number) => -i * SEG;

/** Ring rotation that puts step `i` at the top. */
const rotationFor = (i: number) => -mid(i);

/** Label position (as % of the ring box) for step `i` at ring rotation `rot`. */
const labelPos = (i: number, rot: number) => {
    const p = at(mid(i) + rot);
    return { left: `${p.x / 4}%`, top: `${p.y / 4}%` };
};

/** Which step is closest to the top at ring rotation `rot`. */
const stepAtTop = (rot: number) => {
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < N; i++) {
        const d = Math.abs((((mid(i) + rot) % 360) + 540) % 360 - 180);
        if (d < bestDist) { best = i; bestDist = d; }
    }
    return best;
};

/**
 * How we work, as a cycle: four segments around a ring, one per step, in the order
 * Discover → Design → Build → Launch & support → back to Discover.
 * The title and ring stay pinned and the ring turns smoothly as you scroll. The step at the top is the selected one and is
 * highlighted in the list. Clicking a step scrolls to where it is on top.
 */
const ProcessCycle = ({ title }: { title: string }) => {
    const [active, setActive] = useState(0);
    const root = useRef<HTMLDivElement>(null);
    const ringGroup = useRef<SVGGElement>(null);
    const pills = useRef<(HTMLSpanElement | null)[]>([]);
    const rot = useRef(rotationFor(0));
    const turning = useRef<gsap.core.Tween | null>(null);
    const trigger = useRef<ScrollTrigger | null>(null);

    /** Turn the ring to `deg` degrees and move the labels with it (they stay upright). */
    const apply = (deg: number) => {
        rot.current = deg;
        ringGroup.current?.setAttribute('transform', `rotate(${deg} ${C} ${C})`);
        pills.current.forEach((el, i) => {
            if (!el) return;
            const pos = labelPos(i, deg);
            el.style.left = pos.left;
            el.style.top = pos.top;
        });
        const step = stepAtTop(deg);
        setActive((prev) => (prev === step ? prev : step));
    };

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            // The whole section stays pinned while the ring turns evenly with the scroll, from
            // Discover on top to Launch & support on top. It holds still for a moment before
            // and after the turn, so the next section doesn't come in straight away.
            // Pinning the full-width section (not the block inside it) keeps it from shifting.
            const section = root.current!.closest('section') ?? root.current!;
            // At least a full screen tall with the content centred, so no other section peeks in while pinned
            gsap.set(section, { minHeight: '100svh', display: 'flex', flexDirection: 'column', justifyContent: 'center' });
            const proxy = { r: rotationFor(0) };
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: section,
                    start: 'center center',
                    end: () => `+=${window.innerHeight * 2.2}`,
                    pin: true,
                    anticipatePin: 1,
                    scrub: 1,
                    invalidateOnRefresh: true,
                },
            });
            tl.to({}, { duration: HOLD_BEFORE })
              .to(proxy, { r: rotationFor(N - 1), duration: 1, ease: 'none', onUpdate: () => apply(proxy.r) })
              .to({}, { duration: HOLD_AFTER });
            trigger.current = tl.scrollTrigger ?? null;
            return () => { trigger.current = null; };
        });
        return () => mm.revert();
    }, { scope: root });

    /** Clicking a step scrolls to where that step is on top (or turns directly without motion). */
    const select = (i: number) => {
        const st = trigger.current;
        if (st) {
            const progress = (HOLD_BEFORE + i / (N - 1)) / (HOLD_BEFORE + 1 + HOLD_AFTER);
            window.scrollTo({ top: st.start + progress * (st.end - st.start), behavior: 'smooth' });
            return;
        }
        turning.current?.kill();
        const target = rotationFor(i);
        const diff = ((((target - rot.current) % 360) + 540) % 360) - 180;
        const proxy = { r: rot.current };
        turning.current = gsap.to(proxy, {
            r: rot.current + diff,
            duration: 0.8,
            ease: 'power3.inOut',
            onUpdate: () => apply(proxy.r),
            onComplete: () => { turning.current = null; },
        });
    };

    const startRot = rotationFor(0);

    return (
        <div ref={root}>
            <h2 className={classes.title} data-reveal>{title}</h2>
            <div className={classes.cycle}>
                <div className={classes.ring} data-reveal aria-hidden="true">
                    <svg viewBox="0 0 400 400">
                        <circle className={classes.track} cx={C} cy={C} r={R} />
                        <g ref={ringGroup} transform={`rotate(${startRot} ${C} ${C})`}>
                            {segments.map((d, i) => (
                                <path key={i} className={`${classes.arc} ${i === active ? classes.on : ''}`} d={d} style={{ '--c': COLORS[i] } as CSSProperties} />
                            ))}
                        </g>
                        <circle className={classes.core} cx={C} cy={C} r="96" />
                    </svg>
                    <p className={classes.coreText}>Launch is a start, not the end</p>
                    {processSteps.map((s, i) => (
                        <span
                            key={s.title}
                            ref={(el) => { pills.current[i] = el; }}
                            className={`${classes.pill} ${i === active ? classes.pillOn : ''}`}
                            style={{ ...labelPos(i, startRot), '--c': COLORS[i] } as CSSProperties}
                        >
                            {s.title}
                        </span>
                    ))}
                </div>

                <ol className={classes.list} data-stagger>
                    {processSteps.map((s, i) => (
                        <li key={s.title} className={i === active ? classes.current : ''}>
                            <button
                                type="button"
                                className={`${classes.item} ${i === active ? classes.itemOn : ''}`}
                                style={{ '--c': COLORS[i] } as CSSProperties}
                                aria-pressed={i === active}
                                onClick={() => select(i)}
                            >
                                <span className={classes.num}>{i + 1}</span>
                                <span>
                                    <strong>{s.title}.</strong> {s.text}
                                </span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
};

export default ProcessCycle;
