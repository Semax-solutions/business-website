import type { ReactNode } from 'react';
import { CompassIcon, GlobeIcon, PhoneIcon, PlugIcon, ShieldIcon, WebAppIcon } from '../view/components/icons/Icons';

/* ------------------------------------------------------------------
 * All editable site copy lives here, so text can be changed
 * without touching the page layouts.
 * ------------------------------------------------------------------ */

export interface Service {
    icon: ReactNode;
    title: string;
    description: string;
    /** Shown when the card is opened: what you get with this service. */
    details: string[];
    /** Optional link to a product page that shows this service in practice. */
    examples?: { label: string; to: string }[];
    /** Text of the call to action; it opens an email with the service in the subject. */
    cta: string;
}

/* DRAFT: the `details` lists below are a first draft, written from the rest of the site and our
   own projects. Check that each point matches how we actually work before publishing. */
export const services: Service[] = [
    {
        icon: <GlobeIcon />,
        title: 'Websites',
        description: 'Fast, responsive and search-friendly websites that represent your brand. From a sharp landing page to a complete company site that is easy to keep up to date.',
        details: [
            'A design that fits your brand, on phone, tablet and desktop',
            'Fast loading and a search-friendly structure',
            'Content that is easy to keep up to date',
            'Contact forms and links to the tools you already use',
        ],
        cta: 'Plan a website with us',
    },
    {
        icon: <WebAppIcon />,
        title: 'Web applications',
        description: 'Dashboards, portals and platforms that run in the browser. Interactive web apps with live data, user accounts and integrations, like Weatherstation.nu.',
        details: [
            'User accounts, roles and secure sign-in',
            'Live data, charts and dashboards',
            'Multiple organisations, each with their own data',
            'Exports, reports and an audit log of every change',
        ],
        examples: [
            { label: 'Weatherstation.nu', to: '/products/weatherstation' },
            { label: 'Numeto Management', to: '/products/numeto-management' },
        ],
        cta: 'Discuss your web app',
    },
    {
        icon: <PhoneIcon />,
        title: 'Native apps',
        description: 'Apps for iOS, Android and desktop that feel at home on every device. Native or cross-platform, depending on what your users and your budget need.',
        details: [
            'Apps for iOS, Android and desktop',
            'Native or cross-platform, based on your users and budget',
            'An installable web app (PWA) when a full app is not needed',
            'Connected to your existing systems and data',
        ],
        examples: [{ label: 'Numeto Management (PWA)', to: '/products/numeto-management' }],
        cta: 'Discuss your app idea',
    },
    {
        icon: <PlugIcon />,
        title: 'Data & API integration',
        description: 'Connect your systems through robust APIs, data pipelines and real-time synchronisation, so your data flows to where it is needed.',
        details: [
            'APIs that link your systems together',
            'Data from sensors and devices, straight into your dashboards',
            'Real-time synchronisation between applications',
            'Exports in the format your team works with, such as CSV',
        ],
        examples: [{ label: 'Numeto Management ↔ Weatherstation.nu', to: '/products/numeto-management' }],
        cta: 'Connect your systems',
    },
    {
        icon: <CompassIcon />,
        title: 'IT strategy & architecture',
        description: 'Advice on architecture, technology choices and long-term digital strategy. We help you make decisions that still hold up years from now.',
        details: [
            'A review of your current systems and how they fit together',
            'Honest advice on what to build, buy or keep',
            'Technology choices your team can maintain later',
            'A clear plan you can act on, step by step',
        ],
        cta: 'Ask for advice',
    },
    {
        icon: <ShieldIcon />,
        title: 'Maintenance & support',
        description: 'Monitoring, updates, security patches and performance tuning after launch, so your software keeps running smoothly.',
        details: [
            'Monitoring, so problems are spotted early',
            'Updates and security patches',
            'Performance tuning as usage grows',
            'Small improvements and new features after launch',
        ],
        cta: 'Talk about support',
    },
];

/** Languages & frameworks shown in the scrolling marquee. */
export const technologies: string[] = [
    'TypeScript', 'JavaScript', 'React', 'Node.js', 'Java', 'C#', '.NET',
    'Kotlin', 'Swift', 'Python', 'SQL', 'HTML & CSS',
];

export const processSteps = [
    { title: 'Discover', text: 'We start with your goals, users and existing systems, and translate them into a clear plan.' },
    { title: 'Design', text: 'We choose the architecture and the language that fit your use case, not the other way around.' },
    { title: 'Build', text: 'Short iterations with regular demos, so you see progress and can steer along the way.' },
    { title: 'Launch & support', text: 'We deploy, monitor and keep improving your product after it goes live.' },
];

/* ------------------------------------------------------------------
 * Products
 * Images: put your screenshots in /public/products/<folder>/ using the
 * file names below (or change the paths). Missing images show a placeholder.
 * ------------------------------------------------------------------ */

export interface ProductImage {
    src: string;
    alt: string;
    caption?: string;
    /** width / height of the image, used to size its frame */
    ratio?: number;
}

export interface Product {
    slug: string;
    name: string;
    client: string;
    /** Logos shown next to "Built for …"; leave out a company whose logo you don't have yet. */
    clientLogos: string[];
    tagline: string;
    description: string[];
    /** Optional "How it works" steps, shown as a numbered row. */
    steps?: string[];
    /** Shows `url` in a frame below the cover, as a live demo. Only for pages that work without an account. */
    liveDemo?: boolean;
    /** Optional image-and-text blocks, shown alternating left and right. */
    highlights?: { title: string; text: string; image: ProductImage }[];
    features: { title: string; text: string }[];
    tags: string[];
    url: string;
    cover: ProductImage;
    gallery: ProductImage[];
}

export const products: Product[] = [
    {
        slug: 'weatherstation',
        name: 'Weatherstation.nu',
        client: 'Mierij Meteo & Numeto',
        clientLogos: ['/Mierij_Meteo.png', '/Numeto.jpg'],
        tagline: 'A live weather dashboard for professional weather stations: every measurement, warning and trend in one screen.',
        description: [
            'Mierij Meteo has designed and built professional weather measurement equipment since 1983. They place and maintain the weather stations, and their partner Numeto takes care of sales and client relations. For both of them we built Weatherstation.nu: an online platform that brings the measurements from those stations to the browser.',
            'It is made for companies that have a professional weather station on their own site and need to keep an eye on the environment while they work. A forecast for the nearest town is not enough when you have to decide whether it is still safe to work outside in strong wind or heat. Weatherstation.nu shows the real measurements at your own location, right now.',
        ],
        steps: [
            'The weather station on your site measures the weather.',
            'The station sends its measurements to Weatherstation.nu.',
            'You get a public dashboard link to share. where you can see the live measurements!',
            'When the measurements exceed one of your thresholds, you get a warning.',
        ],
        highlights: [
            {
                title: 'Your own dashboard',
                text: 'Each organisation has its own private space with its own dashboards and data. Drag and drop tiles for wind, temperature, humidity, pressure and heat stress into the layout that suits you, and switch units per tile: one person reads wind in m/s, another in Beaufort. Charts show the last hour up to the last 30 days, with a live rain radar right next to your own measurements.',
                image: { src: '/products/weatherstation/charts.jpg', alt: 'Weatherstation.nu wind speed, temperature and WBGT charts', ratio: 1305 / 755 },
            },
            {
                title: 'Built for working safely',
                text: 'The heat-stress tile shows the Wet Bulb Globe Temperature (WBGT) and shows a simple colour with your work advice for each level. Set your own thresholds, such as "WBGT above 28°C", and get a warning when workconditions change. Every warning that was triggered and resolved is kept in a history.',
                image: { src: '/products/weatherstation/mobile-charts.jpg', alt: 'Weatherstation.nu WBGT, pressure and wind speed chart on a phone', ratio: 585 / 1266 },
            },
            {
                title: 'Your data, wherever you need it',
                text: 'The export builds a CSV file in four steps, ready for Excel or your own analysis, and the setup can be saved as a template. Dashboards can be shared through a public link, so people without an account can follow along. Weatherstation.nu is also linked to Numeto Management, where every datalogger in the field shows its live data and status. So we can act quicker on weather your sensors are operating as expected.',
                image: { src: '/products/weatherstation/export-preview.jpg', alt: 'Weatherstation.nu export, step 4: preview of the first CSV rows', ratio: 925 / 715 },
            },
        ],
        features: [
            { title: 'Live measurements', text: 'Wind direction and speed, gusts, temperature, humidity and pressure, with units you can switch per tile (m/s, km/h, Beaufort, °C/°F, hPa and more).' },
            { title: 'Heat stress (WBGT)', text: 'Wet Bulb Globe Temperature with a colour-coded risk flag and clear work advice for each level.' },
            { title: 'Charts & rain radar', text: 'Interactive charts from 1 hour up to 30 days, next to a live Buienradar rain radar.' },
            { title: 'Warnings & thresholds', text: 'Set your own thresholds and keep a history of every warning that was triggered and resolved.' },
            { title: 'Custom dashboards', text: 'Multiple organisations and dashboards, each with its own drag-and-drop layout and audit log.' },
            { title: 'Data export', text: 'Build a CSV from any sensors in four steps: pick the sensors, set up the columns, choose a time range and time zone, and check the first rows before exporting. Save the setup as a template for next time.' },
        ],
        tags: ['Web application', 'Real-time data', 'Data visualisation', 'Multi-tenant', 'API integration'],
        // Public share link of a live dashboard, so visitors can see it without an account
        liveDemo: true,
        url: 'https://weatherstation.nu/share#token=LlhmayPTlxcrAxwTkPboFrB1CgMmwMZ-ysaPzMzNbM8',
        cover: { src: '/products/weatherstation/cover.jpg', alt: 'Weatherstation.nu dashboard with wind compass, wind speed, gust, humidity, temperature, WBGT and pressure tiles', ratio: 1305 / 890 },
        gallery: [
            // charts, mobile-charts and export-preview are shown in the highlights above
            { src: '/products/weatherstation/export-sensors.jpg', alt: 'Weatherstation.nu export, step 1: picking the sensors to export', caption: 'Export: pick sensors', ratio: 925 / 575 },
            { src: '/products/weatherstation/mobile.jpg', alt: 'Weatherstation.nu dashboard on a phone', caption: 'On mobile', ratio: 585 / 1266 },
        ],
    },
    {
        slug: 'numeto-management',
        name: 'Numeto Management',
        client: 'Mierij Meteo & Numeto',
        clientLogos: ['/Mierij_Meteo.png', '/Numeto.jpg'],
        tagline: 'A management tool for sensor equipment in the field: which sensors and dataloggers are where, for which company, and where their data goes.',
        description: [
            'Mierij Meteo and Numeto have sensors, dataloggers and displays running at locations for many different companies. Mierij Meteo places and maintains the equipment, Numeto handles sales and client relations. Numeto Management keeps track of all of it: every location on a map, every device by serial number, and where each measurement ends up.',
            'It is made for the people who place, maintain and sell that equipment. With sensors spread over many sites and companies, it is easy to lose track of which device is where, when it was last checked and whether it still sends data. Numeto Management answers those questions in one place, at the office or on a phone in the field.',
        ],
        steps: [
            'Every location, sensor and datalogger is registered, with its serial number and the company it belongs to.',
            'Dataloggers are linked to Weatherstation.nu, so their live status shows up in the app.',
            'Maintenance due dates show which locations need a visit next.',
            'On site, scanning the NFC tag opens the visit form. The report and the equipment list are updated straight away.',
        ],
        highlights: [
            {
                title: 'Every location at a glance',
                text: 'All locations are on one map, with nearby locations grouped together. Open a location and you see it as a diagram: its sensors, dataloggers and displays, and the company systems their data flows to. Because the app is linked to Weatherstation.nu, a datalogger that stops sending data is highlighted right away.',
                image: { src: '/products/numeto-management/viewer.jpg', alt: 'Numeto Management location viewer: stations with their sensors and dataloggers, linked to Weatherstation.nu', ratio: 1555 / 779 },
            },
            {
                title: 'Every device by serial number',
                text: 'Sensors and dataloggers are tracked by serial number, whether they are in the field or in storage. Every move is kept in a placement history, so you always know where a device has been. Replacement intervals per product give each sensor a due date, which makes it clear what needs attention next.',
                image: { src: '/products/numeto-management/dataloggers.jpg', alt: 'Numeto Management datalogger list with location, destination and Weatherstation status', ratio: 1000 / 500 },
            },
            {
                title: 'Visit reports from the field',
                text: 'Numeto Management works as an app on a phone. On site, scanning the NFC tag at the location opens the visit form for that location. Record a reading and a note per sensor, mark sensors as replaced and add photos and the work done. The report is saved as a page and a PDF, and replaced sensors are updated in the equipment list straight away.',
                image: { src: '/products/numeto-management/visit-report.jpg', alt: 'Numeto Management visit form with a reading and note per sensor', ratio: 550 / 739 },
            },
        ],
        features: [
            { title: 'Map of all locations', text: 'Every location on one map, nearby locations grouped together, and problem locations highlighted by their Weatherstation status.' },
            { title: 'Location viewer', text: 'Each location as a diagram: its sensors, dataloggers and displays, and the company systems their data flows to.' },
            { title: 'Equipment by serial number', text: 'Sensors and dataloggers in the field or in storage, with moves and a full placement history.' },
            { title: 'Maintenance planning', text: 'Replacement intervals per product and due dates per sensor, so it is clear which locations need a visit next.' },
            { title: 'Visit reports', text: 'On site, scanning the NFC tag opens the visit form for that location. Record a reading and a note per sensor, mark sensors as replaced, add photos and the work done. The report is saved as a page and a PDF, and replaced sensors are updated in the equipment list straight away.' },
            { title: 'Product catalog', text: 'Products and their variants with the measurements they provide, used across the forms, views and the Weatherstation link.' },
        ],
        tags: ['Web application', 'Asset management', 'Maps', 'API integration', 'PWA'],
        url: 'https://numeto-management.nl',
        cover: { src: '/products/numeto-management/cover.jpg', alt: 'Numeto Management map with sensor locations in the Netherlands', ratio: 1555 / 779 },
        // viewer, dataloggers and visit-report are shown in the highlights above; add new screenshots here
        gallery: [],
    },
];
