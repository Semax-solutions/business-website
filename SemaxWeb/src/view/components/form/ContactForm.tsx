import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { services } from '../../../data/content';
import { ArrowRightIcon } from '../icons/Icons';
import classes from './ContactForm.module.css';

const CONTACT_EMAIL = 'info@semaxsolutions.nl';

// The site is static (GitHub Pages), so FormSubmit turns a submission into an email.
// The first submission from a new domain sends an activation link to CONTACT_EMAIL;
// messages are only delivered after that link has been clicked.
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const TIMEOUT_MS = 15000;

const topics = [...services.map((s) => s.title), 'Something else'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

const ContactForm = () => {
    const id = useId();
    const [status, setStatus] = useState<Status>('idle');
    // Holds the visitor's message as an email, in case sending fails
    const [mailto, setMailto] = useState('');
    const sentRef = useRef<HTMLDivElement>(null);

    // The form disappears after sending: move focus to the confirmation
    useEffect(() => {
        if (status === 'sent') sentRef.current?.focus();
    }, [status]);

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === 'sending') return;

        const data = new FormData(e.currentTarget);
        const value = (name: string) => String(data.get(name) ?? '').trim();
        const subject = `Website request: ${value('topic')} (${value('name')})`;
        const fields = {
            'Looking for': value('topic'),
            Message: value('message'),
            Name: value('name'),
            Company: value('company') || '-',
            email: value('email'),
            Phone: value('phone') || '-',
        };
        const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n');
        setMailto(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
        setStatus('sending');

        try {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({ ...fields, _subject: subject, _replyto: fields.email, _template: 'table', _honey: value('_honey') }),
                signal: AbortSignal.timeout(TIMEOUT_MS),
            });
            const result = await res.json();
            // FormSubmit can answer 200 with success "false", so check both
            if (!res.ok || String(result.success) !== 'true') throw new Error(result.message);
            setStatus('sent');
        } catch (err) {
            console.error('Contact form could not be sent:', err);
            setStatus('error');
        }
    };

    if (status === 'sent') {
        return (
            <div className={classes.sent} ref={sentRef} tabIndex={-1} role="status">
                <h3>Thanks, your message is sent</h3>
                <p>We'll get back to you using the contact details you left.</p>
            </div>
        );
    }

    return (
        <form className={classes.form} onSubmit={onSubmit}>
            <div className={`${classes.field} ${classes.wide}`}>
                <label htmlFor={`${id}-topic`}>What are you looking for?</label>
                <select id={`${id}-topic`} name="topic" defaultValue="" required>
                    <option value="" disabled>Choose an option</option>
                    {topics.map((t) => <option key={t}>{t}</option>)}
                </select>
            </div>
            <div className={`${classes.field} ${classes.wide}`}>
                <label htmlFor={`${id}-message`}>Tell us more</label>
                <textarea
                    id={`${id}-message`}
                    name="message"
                    rows={5}
                    maxLength={5000}
                    placeholder="What do you want to build, and who is it for?"
                    required
                />
            </div>
            <div className={classes.field}>
                <label htmlFor={`${id}-name`}>Name</label>
                <input id={`${id}-name`} name="name" type="text" autoComplete="name" maxLength={100} required />
            </div>
            <div className={classes.field}>
                <label htmlFor={`${id}-company`}>Company <span>(optional)</span></label>
                <input id={`${id}-company`} name="company" type="text" autoComplete="organization" maxLength={100} />
            </div>
            <div className={classes.field}>
                <label htmlFor={`${id}-email`}>Email</label>
                <input id={`${id}-email`} name="email" type="email" autoComplete="email" maxLength={200} required />
            </div>
            <div className={classes.field}>
                <label htmlFor={`${id}-phone`}>Phone <span>(optional)</span></label>
                <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" maxLength={30} />
            </div>

            {/* Spam trap: people never see this, bots fill it in */}
            <input className={classes.trap} name="_honey" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <div className={classes.wide}>
                <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : <>Send message <ArrowRightIcon /></>}
                </button>
                <div role="alert">
                    {status === 'error' && (
                        <p className={classes.error}>
                            Your message could not be sent. Try again, or <a href={mailto}>send it from your own email app</a>.
                        </p>
                    )}
                </div>
            </div>
        </form>
    );
};

export default ContactForm;
