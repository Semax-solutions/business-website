import { useState } from 'react';
import classes from './LiveDemo.module.css';
import DemoWindow from './DemoWindow';
import { ArrowRightIcon, ExternalIcon } from '../icons/Icons';

interface LiveDemoProps {
    name: string;
    url: string;
    poster: string;
}

/** The real product in a frame. It only loads after a click, so the page itself stays fast. */
const LiveDemo = ({ name, url, poster }: LiveDemoProps) => {
    const [started, setStarted] = useState(false);
    const [loaded, setLoaded] = useState(false);

    return (
        <DemoWindow
            title="Try it live"
            intro="This is a real dashboard with live measurements from a weather station. Switch units, or change the time range of a chart."
            name={name}
            badge="Live"
            compact={!started}
        >
            {started ? (
                <>
                    <p className={classes.loading}>Loading the dashboard…</p>
                    <iframe
                        className={`${classes.frame} ${loaded ? classes.loaded : ''}`}
                        src={url}
                        onLoad={() => setLoaded(true)}
                        title={`${name} live dashboard`}
                        sandbox="allow-scripts allow-same-origin allow-popups"
                    />
                </>
            ) : (
                <div className={classes.start}>
                    <img className={classes.poster} src={poster} alt="" loading="lazy" />
                    <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
                        Start live demo <ArrowRightIcon />
                    </button>
                    <a className={classes.newTab} href={url} target="_blank" rel="noreferrer">
                        Open in a new tab <ExternalIcon />
                    </a>
                    <p>No account needed.</p>
                </div>
            )}
        </DemoWindow>
    );
};

export default LiveDemo;
