import { useEffect, useRef } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import classes from './css/ProductsPage.module.css';
import ProductImage from '../components/product_image/ProductImage';
import LiveDemo from '../components/demo/LiveDemo';
import CtaBanner from '../components/cta/CtaBanner';
import { ArrowRightIcon, CheckIcon, ExternalIcon } from '../components/icons/Icons';
import { products, type Product } from '../../data/content';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { gsap, SplitText, useGSAP, MOTION_OK } from '../../lib/gsap';
import { pageReady } from '../../lib/preloader';

/** One product's case: intro, cover, story and features, gallery, and a link to the next product. */
const ProductDetail = ({ product, next }: { product: Product; next: Product }) => {
    const pageRef = useRef<HTMLElement>(null);
    const heroRef = useRef<HTMLElement>(null);
    const galleryRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        window.scrollTo({ top: 0 });
    }, []);

    useScrollReveal(pageRef);

    // Title slides in word by word
    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(MOTION_OK, () => {
            const split = SplitText.create(`.${classes.heroTitle}`, { type: 'words', mask: 'words' });
            const intro = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
            intro
                .from(split.words, { yPercent: 110, duration: 1, stagger: 0.08 })
                .from(`.${classes.heroIntro}`, { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1 }, '-=0.6');
            pageReady.then(() => intro.play());
            return () => split.revert();
        });
        return () => mm.revert();
    }, { scope: heroRef });

    // Desktop: pin the gallery and scroll it horizontally
    useGSAP(() => {
        const mm = gsap.matchMedia();
        mm.add(`(min-width: 1025px) and ${MOTION_OK}`, () => {
            const track = trackRef.current;
            if (!track) return;
            const distance = () => track.scrollWidth - window.innerWidth;

            gsap.to(track, {
                x: () => -distance(),
                ease: 'none',
                scrollTrigger: {
                    trigger: galleryRef.current,
                    start: 'center center',
                    end: () => `+=${distance()}`,
                    pin: true,
                    scrub: 0.8,
                    invalidateOnRefresh: true,
                },
            });
        });
        return () => mm.revert();
    }, { scope: galleryRef });

    return (
        <main ref={pageRef}>
            <section className={classes.hero} ref={heroRef}>
                <div className={`wrap ${classes.detailHead}`}>
                    <div>
                        <Link className={`${classes.back} ${classes.heroIntro}`} to="/products">← All products</Link>
                        <div className={`${classes.client} ${classes.clientOnDark} ${classes.heroIntro}`}>
                            {product.clientLogos.map((logo) => <img key={logo} src={logo} alt="" />)}
                            <span>Built for {product.client}</span>
                        </div>
                        <h1 className={classes.heroTitle}>{product.name}</h1>
                        <p className={`lead ${classes.heroLead} ${classes.heroIntro}`}>{product.tagline}</p>
                    </div>
                    <a className={`btn btn-primary ${classes.heroIntro}`} href={product.url} target="_blank" rel="noreferrer">
                        Visit {product.name} <ExternalIcon />
                    </a>
                </div>
            </section>

            <article className={classes.case}>
                <div className="wrap">
                    <div className={classes.cover} style={{ aspectRatio: product.cover.ratio }} data-clip>
                        <ProductImage src={product.cover.src} alt={product.cover.alt} />
                    </div>

                    {product.liveDemo && <LiveDemo name={product.name} url={product.url} poster={product.cover.src} />}

                    <div className={classes.details}>
                        <div className={classes.story}>
                            {product.description.map((p, i) => <p key={i} data-reveal>{p}</p>)}
                            <ul className={classes.tags} data-stagger>
                                {product.tags.map((t) => <li key={t}>{t}</li>)}
                            </ul>
                        </div>
                        <ul className={classes.features} data-stagger>
                            {product.features.map((f) => (
                                <li key={f.title}>
                                    <span className={classes.check}><CheckIcon /></span>
                                    <div>
                                        <h3>{f.title}</h3>
                                        <p>{f.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {product.steps && (
                    <section className={classes.steps}>
                        <div className="wrap">
                            <h2 data-reveal>How it works</h2>
                            <ol data-stagger>
                                {product.steps.map((step, i) => (
                                    <li key={step}>
                                        <span className={classes.stepNumber}>{String(i + 1).padStart(2, '0')}</span>
                                        <p>{step}</p>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                )}

                {product.highlights && (
                    <div className={`wrap ${classes.highlights}`}>
                        {product.highlights.map((h) => (
                            <section className={classes.highlight} key={h.title}>
                                <div className={classes.highlightText} data-reveal>
                                    <h2>{h.title}</h2>
                                    <p>{h.text}</p>
                                </div>
                                <div className={classes.highlightImage} data-portrait={h.image.ratio !== undefined && h.image.ratio < 1 ? '' : undefined}>
                                    <div className={classes.highlightFrame} style={{ aspectRatio: h.image.ratio }} data-clip>
                                        <ProductImage src={h.image.src} alt={h.image.alt} />
                                    </div>
                                </div>
                            </section>
                        ))}
                    </div>
                )}

                {product.gallery.length > 0 && (
                <div className={classes.gallery} ref={galleryRef}>
                    <div className={classes.galleryTrack} ref={trackRef}>
                        <div className={classes.galleryIntro}>
                            <h2>A look inside {product.name}</h2>
                        </div>
                        {product.gallery.map((img) => (
                            <figure className={classes.shot} key={img.src}>
                                <div className={classes.shotFrame} style={{ aspectRatio: img.ratio }} data-portrait={img.ratio !== undefined && img.ratio < 1 ? '' : undefined}>
                                    <ProductImage src={img.src} alt={img.alt} />
                                </div>
                                {img.caption && <figcaption>{img.caption}</figcaption>}
                            </figure>
                        ))}
                    </div>
                </div>
                )}
            </article>

            {next.slug !== product.slug && (
                <section className={classes.nextSection}>
                    <div className="wrap">
                        <Link className={classes.next} to={`/products/${next.slug}`} data-reveal>
                            <div className={classes.nextImage}>
                                <ProductImage src={next.cover.src} alt="" />
                            </div>
                            <div className={classes.nextText}>
                                <span className={classes.nextLabel}>Next product</span>
                                <h2>{next.name}</h2>
                                <p>{next.tagline}</p>
                                <span className={classes.readMore}>Read the case <ArrowRightIcon /></span>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            <CtaBanner
                title="Your product could be next"
                text="Whether it's a website, a web app or a native app, we'd love to hear what you're working on."
            />
        </main>
    );
};

/** /products/:slug. Unknown slugs go back to the overview. */
const ProductDetailPage = () => {
    const { slug } = useParams();
    const index = products.findIndex((p) => p.slug === slug);
    if (index === -1) return <Navigate to="/products" replace />;

    const product = products[index];
    const next = products[(index + 1) % products.length];
    // key: remount per product so scroll position and animations start fresh
    return <ProductDetail key={product.slug} product={product} next={next} />;
};

export default ProductDetailPage;
