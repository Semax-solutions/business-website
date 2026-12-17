import ContactForm from '../form/ContactForm';
import classes from './CtaBanner.module.css';

interface CtaBannerProps {
    title: string;
    text: string;
}

/** Contact section at the bottom of every page. */
const CtaBanner = ({ title, text }: CtaBannerProps) => (
    <section id="contact" className="section">
        <div className="wrap">
            <div className={classes.banner} data-reveal>
                <div className={classes.content}>
                    <h2 className={classes.title}>{title}</h2>
                    <p className={classes.text}>{text}</p>
                    <p className={classes.text}>
                        Prefer email? <a href="mailto:info@semaxsolutions.nl">info@semaxsolutions.nl</a>
                    </p>
                </div>
                <ContactForm />
            </div>
        </div>
    </section>
);

export default CtaBanner;
