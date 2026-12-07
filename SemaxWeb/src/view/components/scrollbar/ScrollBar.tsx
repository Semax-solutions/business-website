import { useEffect, useRef, useState } from 'react';
import classes from './ScrollBar.module.css';

const MIN_THUMB = 48;
const HIDE_NATIVE_CLASS = 'custom-scrollbar';

/**
 * Page scrollbar that floats over the content (no track) and starts below the fixed header.
 * Only used with a mouse/trackpad: touch devices keep their native overlay scrollbar.
 */
const ScrollBar = () => {
    const [enabled, setEnabled] = useState(() => window.matchMedia('(pointer: fine)').matches);
    const railRef = useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState(false);

    // Follow pointer changes (e.g. a tablet with a keyboard/trackpad attached)
    useEffect(() => {
        const mq = window.matchMedia('(pointer: fine)');
        const onChange = () => setEnabled(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const root = document.documentElement;
        root.classList.add(HIDE_NATIVE_CLASS);

        let frame = 0;
        const update = () => {
            frame = 0;
            const rail = railRef.current;
            const thumb = thumbRef.current;
            if (!rail || !thumb) return;

            const viewH = window.innerHeight;
            const docH = root.scrollHeight;
            const railH = rail.clientHeight;
            const maxScroll = docH - viewH;

            if (maxScroll <= 0) {
                rail.style.visibility = 'hidden';
                return;
            }
            rail.style.visibility = '';

            const thumbH = Math.max(MIN_THUMB, (railH * viewH) / docH);
            const top = (window.scrollY / maxScroll) * (railH - thumbH);
            thumb.style.height = `${thumbH}px`;
            thumb.style.transform = `translateY(${top}px)`;
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        // Page height changes on route switches, image loads and reveal animations
        const resizeObserver = new ResizeObserver(schedule);
        resizeObserver.observe(document.body);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        update();

        return () => {
            root.classList.remove(HIDE_NATIVE_CLASS);
            resizeObserver.disconnect();
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            cancelAnimationFrame(frame);
        };
    }, [enabled]);

    const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        const rail = railRef.current;
        const thumb = thumbRef.current;
        if (!rail || !thumb) return;
        e.preventDefault();

        const startY = e.clientY;
        const startScroll = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll / (rail.clientHeight - thumb.offsetHeight);

        thumb.setPointerCapture(e.pointerId);
        setDragging(true);

        const onMove = (ev: PointerEvent) => {
            window.scrollTo({ top: startScroll + (ev.clientY - startY) * ratio, behavior: 'instant' });
        };
        const onUp = () => {
            setDragging(false);
            thumb.removeEventListener('pointermove', onMove);
            thumb.removeEventListener('pointerup', onUp);
            thumb.removeEventListener('pointercancel', onUp);
        };
        thumb.addEventListener('pointermove', onMove);
        thumb.addEventListener('pointerup', onUp);
        thumb.addEventListener('pointercancel', onUp);
    };

    if (!enabled) return null;

    return (
        <div ref={railRef} className={classes.rail} aria-hidden="true">
            <div
                ref={thumbRef}
                className={`${classes.thumb} ${dragging ? classes.dragging : ''}`}
                onPointerDown={onPointerDown}
            />
        </div>
    );
};

export default ScrollBar;
