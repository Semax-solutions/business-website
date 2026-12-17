import type { ReactNode } from 'react';
import classes from './DemoWindow.module.css';

interface DemoWindowProps {
    title: string;
    intro: string;
    /** Text in the window's title bar. */
    name: string;
    badge: string;
    /** Lower window on phones, for when there is only a start button to show. */
    compact?: boolean;
    children: ReactNode;
}

/** Heading, intro and browser-style frame around a product demo. */
const DemoWindow = ({ title, intro, name, badge, compact, children }: DemoWindowProps) => (
    <section className={classes.section} id="demo">
        <div data-reveal>
            <h2>{title}</h2>
            <p className={`lead ${classes.intro}`}>{intro}</p>
        </div>
        <div className={`${classes.window} ${compact ? classes.compact : ''}`}>
            <div className={classes.bar}>
                <span className={classes.dots} aria-hidden="true"><i /><i /><i /></span>
                <span className={classes.name}>{name}</span>
                <span className={classes.badge}>{badge}</span>
            </div>
            <div className={classes.body}>{children}</div>
        </div>
    </section>
);

export default DemoWindow;
