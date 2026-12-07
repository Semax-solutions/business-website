import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import classes from './css/ProductsPage.module.css';
import ProductImage from '../components/product_image/ProductImage';
import CtaBanner from '../components/cta/CtaBanner';
import { ArrowRightIcon } from '../components/icons/Icons';
import { products } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { gsap, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap';
import { pageReady } from '../../lib/preloader';

/** /products: an overview card per product, each opening its own case page. */
const ProductsPage = () => {
    const pageRef = useRef<HTMLElement>(null);
    const heroRef = useRef<HTMLElement>(null);

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    useScrollReveal(pageRef);

    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const split = SplitText.create(`.${classes.heroTitle}`, { type: 'words', mask: 'words' });
            const intro = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
            intro
                .from(split.words, { yPercent: 110, duration: 1, stagger: 0.08 })
                .from(`.${classes.heroLead}`, { y: 24, autoAlpha: 0, duration: 0.8 }, '-=0.6');
            pageReady.then(() => intro.play());

            return () => split.revert();
        });
        return () => mm.revert();
    }, { scope: heroRef });

    return (
        <main ref={pageRef}>
            <section className={classes.hero} ref={heroRef}>
                <div className="wrap">
                    <h1 className={classes.heroTitle}>Built by Semax, used every day.</h1>
                    <p className={`lead ${classes.heroLead}`}>
                        A selection of the products we have designed and built together with our partners,
                        from first idea to a live platform.
                    </p>
                </div>
            </section>

            <section className="section">
                <div className={`wrap ${classes.productGrid}`} data-stagger>
                    {products.map((p) => (
                        <Link key={p.slug} className={classes.productCard} to={`/products/${p.slug}`}>
                            <div className={classes.cardImage}>
                                <ProductImage src={p.cover.src} alt={p.cover.alt} />
                            </div>
                            <div className={classes.cardBody}>
                                <span className={classes.cardClient}>Built for {p.client}</span>
                                <h2>{p.name}</h2>
                                <p>{p.tagline}</p>
                                <ul className={classes.tags}>
                                    {p.tags.slice(0, 3).map((t) => <li key={t}>{t}</li>)}
                                </ul>
                                <span className={classes.readMore}>Read the case <ArrowRightIcon /></span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <CtaBanner
                title="Your product could be next"
                text="Whether it's a website, a web app or a native app, we'd love to hear what you're working on."
            />
        </main>
    );
};

export default ProductsPage;
