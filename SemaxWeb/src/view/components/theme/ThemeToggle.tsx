import { useSyncExternalStore } from 'react';
import classes from './ThemeToggle.module.css';
import { MoonIcon, SunIcon } from '../icons/Icons';
import { getTheme, subscribeTheme } from '../../../lib/theme';
import { splashToTheme } from '../../../lib/themeSplash';

const ThemeToggle = () => {
    const dark = useSyncExternalStore(subscribeTheme, getTheme) === 'dark';
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';

    return (
        <button
            type="button"
            className={classes.toggle}
            onClick={(e) => splashToTheme(dark ? 'light' : 'dark', e.currentTarget)}
            aria-label={label}
            title={label}
        >
            {dark ? <SunIcon /> : <MoonIcon />}
        </button>
    );
};

export default ThemeToggle;
