import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import classes from './Card.module.css'
import { ArrowRightIcon, CheckIcon } from '../icons/Icons';

interface CardProps {
    icon?: ReactNode,
    title: string,
    description: string,
    /** Extra points shown when the card is opened. Without them the card is not expandable. */
    details?: string[],
    examples?: { label: string; to: string }[],
    /** Call to action at the bottom of the opened card; opens an email about this service. */
    cta?: string,
    open?: boolean,
    onToggle?: () => void,
}

const CONTACT_EMAIL = 'info@semaxsolutions.nl';

const Card = ({ icon, title, description, details, examples, cta, open = false, onToggle }: CardProps) => {
    const panelId = useId();
    const expandable = !!details?.length;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Question about: ${title}`)}`;

    return (
        <article className={`${classes.card} ${expandable ? classes.expandable : ''} ${open ? classes.open : ''}`} data-open={open || undefined}>
            {icon && <div className={classes.icon}>{icon}</div>}
            <h3 className={classes.title}>
                {expandable ? (
                    // The button stretches over the whole card, so clicking anywhere opens it
                    <button type="button" className={classes.toggle} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
                        {title}
                        <span className={classes.plus} aria-hidden="true" />
                    </button>
                ) : title}
            </h3>
            <p className={classes.description}>{description}</p>

            {expandable && (
                <div id={panelId} className={classes.panel} inert={!open}>
                    <div className={classes.panelInner}>
                        <ul className={classes.details}>
                            {details!.map((d) => (
                                <li key={d}><CheckIcon />{d}</li>
                            ))}
                        </ul>
                        {examples && examples.length > 0 && (
                            <p className={classes.examples}>
                                Example: {examples.map((ex, i) => (
                                    <span key={ex.to + ex.label}>
                                        {i > 0 && ', '}
                                        <Link to={ex.to}>{ex.label}</Link>
                                    </span>
                                ))}
                            </p>
                        )}
                        {cta && (
                            <a className={`btn btn-primary ${classes.cta}`} href={mailto}>
                                {cta} <ArrowRightIcon />
                            </a>
                        )}
                    </div>
                </div>
            )}
        </article>
    )
}

export default Card;
