import { useEffect, useRef, useState } from 'react';
import classes from './MailtoFallback.module.css';

const SHOW_MS = 4000;

// Clipboard API needs a secure context; fall back to execCommand otherwise
async function copyText(text: string) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        return ok;
    }
}

/**
 * mailto links do nothing when the visitor has no mail app set up.
 * On every mailto click we let the browser try to open the mail app as usual,
 * and also copy the address and show a small toast so there is always a way to reach us.
 * If the browser won't let us copy, the toast shows the address so it can be copied by hand.
 */
const MailtoFallback = () => {
    const [toast, setToast] = useState<{ address: string; copied: boolean } | null>(null);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => {
        const onClick = async (e: MouseEvent) => {
            if (e.button !== 0) return;
            const link = (e.target as Element | null)?.closest?.('a[href^="mailto:"]');
            if (!link) return;

            const href = link.getAttribute('href') ?? '';
            const email = decodeURIComponent(href.slice('mailto:'.length).split('?')[0]);
            if (!email) return;

            const copied = await copyText(email);
            setToast({ address: email, copied });
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setToast(null), copied ? SHOW_MS : SHOW_MS * 2);
        };

        document.addEventListener('click', onClick);
        return () => {
            document.removeEventListener('click', onClick);
            window.clearTimeout(timer.current);
        };
    }, []);

    return (
        <div className={classes.region} role="status" aria-live="polite">
            {toast && (
                <div className={classes.toast}>
                    <span className={classes.check} aria-hidden="true">{toast.copied ? '✓' : '@'}</span>
                    {toast.copied ? (
                        <span>
                            <strong>{toast.address}</strong> copied to your clipboard
                        </span>
                    ) : (
                        <span>
                            No mail app opened? Email us at <strong>{toast.address}</strong>
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

export default MailtoFallback;
