import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { contact, home } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon, type IconName } from '@/components/website/icons';

type ServiceCardStyle = CSSProperties & {
    '--c1': string;
    '--c2': string;
};

type OverviewIllustrationKind = 'network' | 'software' | 'design';

const overviewAreas: {
    illustration: OverviewIllustrationKind;
    title: string;
}[] = [
    { illustration: 'network', title: 'Network' },
    { illustration: 'software', title: 'Software' },
    { illustration: 'design', title: 'Design' },
];

function OverviewIllustration({ kind }: { kind: OverviewIllustrationKind }) {
    if (kind === 'network') {
        return (
            <svg
                aria-hidden="true"
                fill="none"
                stroke="#29a9e1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
                viewBox="0 0 100 90"
            >
                <g strokeOpacity=".6">
                    <path d="M50 20 24 50M50 20l26 30M24 50 12 76M24 50l14 26M76 50 64 76M76 50l12 26" />
                </g>
                <g fill="#0b2140">
                    <circle cx="50" cy="20" r="9" strokeOpacity=".9" />
                    <circle cx="24" cy="50" r="7" />
                    <circle cx="76" cy="50" r="7" />
                </g>
                <g fill="#29a9e1" stroke="none">
                    <circle cx="50" cy="20" r="3.5" />
                    <circle cx="24" cy="50" r="2.8" />
                    <circle cx="76" cy="50" r="2.8" />
                    <circle cx="12" cy="76" r="2.5" />
                    <circle cx="38" cy="76" r="2.5" />
                    <circle cx="64" cy="76" r="2.5" />
                    <circle cx="88" cy="76" r="2.5" />
                </g>
                <circle cx="50" cy="20" r="14" strokeOpacity=".35" />
            </svg>
        );
    }

    if (kind === 'software') {
        return (
            <svg
                aria-hidden="true"
                fill="none"
                stroke="#29a9e1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
                viewBox="0 0 100 90"
            >
                <rect
                    x="8"
                    y="10"
                    width="84"
                    height="64"
                    rx="10"
                    fill="#ffffff0d"
                    strokeOpacity=".6"
                />
                <path d="M8 26h84" strokeOpacity=".35" />
                <g fill="#fff" fillOpacity=".5" stroke="none">
                    <circle cx="17" cy="18" r="2" />
                    <circle cx="25" cy="18" r="2" />
                    <circle cx="33" cy="18" r="2" />
                </g>
                <path d="M18 38h22" strokeWidth="4" />
                <path
                    d="M46 38h28M26 49h32M64 49h14M18 60h18"
                    stroke="#fff"
                    strokeOpacity=".45"
                    strokeWidth="4"
                />
                <path d="M42 60h22" strokeWidth="4" />
            </svg>
        );
    }

    return (
        <svg
            aria-hidden="true"
            fill="none"
            stroke="#29a9e1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
            viewBox="0 0 100 90"
        >
            <rect
                x="14"
                y="10"
                width="54"
                height="58"
                rx="10"
                fill="#29a9e114"
                strokeOpacity=".7"
            />
            <circle cx="41" cy="30" r="9" fill="#29a9e1" stroke="none" />
            <path
                d="M26 48h30M26 56h18"
                stroke="#fff"
                strokeOpacity=".5"
                strokeWidth="3"
            />
            <g stroke="none">
                <circle cx="78" cy="22" r="6" fill="#29a9e1" />
                <circle cx="78" cy="40" r="6" fill="#fff" />
                <circle cx="78" cy="58" r="6" fill="#b3c3d9" />
            </g>
            <path d="M10 80C28 62 46 90 90 74" strokeWidth="1.8" />
            <g fill="#0b2140">
                <rect x="6" y="76" width="8" height="8" rx="2" />
                <rect x="86" y="70" width="8" height="8" rx="2" />
            </g>
        </svg>
    );
}

const coreServices: {
    icon: IconName;
    title: string;
    description: string;
    items: string[];
    tags: string[];
}[] = [
    {
        icon: 'net',
        title: 'Digital Network',
        description:
            'Secure, fast networks for offices and shops, designed, installed and managed by one team.',
        items: [
            'Advanced IP routing and switching',
            'Network management',
            'CCTV camera and video conferencing',
            'UTM or firewall security',
            'LAN and WAN connectivity',
            'Wi-Fi solutions',
        ],
        tags: ['Routing', 'Security', 'Wi-Fi', 'CCTV'],
    },
    {
        icon: 'code',
        title: 'Software Development',
        description:
            'Software built around how your business actually runs, from first idea to daily use.',
        items: [
            'Custom inventory management systems',
            'Web applications',
            'POS software and hardware',
            'Mail servers and data backup',
        ],
        tags: ['Web', 'POS', 'Inventory', 'Backup'],
    },
    {
        icon: 'pen',
        title: 'Media & Design',
        description:
            'Branding and page management that build a strong, consistent digital presence.',
        items: [
            'Branding and identity',
            'Facebook page management',
            'Customer engagement content',
        ],
        tags: ['Branding', 'Social', 'Content'],
    },
];

const processSteps: { icon: IconName; title: string; description: string }[] = [
    {
        icon: 'search',
        title: 'Discover',
        description:
            'We learn how your business runs, what slows it down, and what you want to achieve.',
    },
    {
        icon: 'layers',
        title: 'Design',
        description:
            'We plan the network, software or brand work so every piece fits your operations and budget.',
    },
    {
        icon: 'code',
        title: 'Build',
        description:
            'Our team develops, installs and configures the solution, with regular check-ins along the way.',
    },
    {
        icon: 'rocket',
        title: 'Launch',
        description:
            'We deploy, test and train your people so the switch-over is smooth and safe.',
    },
    {
        icon: 'headset',
        title: 'Support',
        description:
            'We maintain, monitor and improve your systems so they keep running as you grow.',
    },
];

const otherServices: {
    icon: IconName;
    title: string;
    description: string;
    color: string;
}[] = [
    {
        icon: 'code',
        title: 'Web Applications',
        description: 'Fast, secure web apps tailored to your workflow.',
        color: '#38bdf8',
    },
    {
        icon: 'pos',
        title: 'POS Systems',
        description:
            'Software and hardware for shops, installed and maintained.',
        color: '#fbbf24',
    },
    {
        icon: 'box',
        title: 'Inventory Management',
        description: 'Custom systems that track stock and production.',
        color: '#c084fc',
    },
    {
        icon: 'mail',
        title: 'Mail Servers',
        description: 'Reliable business email under your own domain.',
        color: '#fb7185',
    },
    {
        icon: 'cloud',
        title: 'Data Backup',
        description: 'Scheduled backups so your data is always recoverable.',
        color: '#2dd4bf',
    },
    {
        icon: 'cam',
        title: 'CCTV & Video',
        description: 'Camera systems and video conferencing for teams.',
        color: '#a3e635',
    },
    {
        icon: 'shield',
        title: 'UTM & Firewall',
        description: 'Network security that keeps threats out.',
        color: '#34d399',
    },
    {
        icon: 'wifi',
        title: 'Wi-Fi Solutions',
        description: 'Strong, secure wireless coverage across your site.',
        color: '#60a5fa',
    },
];

export default function Service() {
    return (
        <>
            <Head title="Services | Skysoft Co., Ltd." />
            <SiteLayout activePage="service">
                <section className="hero ah">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb" className="crumb">
                            <Link href={home()}>Home</Link>
                            <span aria-hidden="true">/</span>
                            <b aria-current="page">Services</b>
                        </nav>
                        <h1>
                            Everything your business runs on, from one team.
                        </h1>
                        <p>
                            Network, software, and design services that fit
                            together, so your systems work as one.
                        </p>
                        <div className="hpills">
                            {[
                                'Networks',
                                'Software',
                                'POS',
                                'Backup',
                                'Design',
                            ].map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="bgdots">
                    <section className="wrap ov">
                        <div aria-hidden="true" className="ovp">
                            {overviewAreas.map((item) => (
                                <div className="pn" key={item.title}>
                                    <div className="pa">
                                        <OverviewIllustration
                                            kind={item.illustration}
                                        />
                                    </div>
                                    <b>{item.title}</b>
                                </div>
                            ))}
                        </div>
                        <div>
                            <span className="eyebrow">Overview</span>
                            <h2>
                                One partner for your network, software and
                                brand.
                            </h2>
                            <p>
                                Skysoft Co., Ltd. provides digital solution
                                services for organisations that want technology
                                to support the way they work, not get in the
                                way.
                            </p>
                            <ul className="pts">
                                <li>
                                    <Icon name="shield" />
                                    <div>
                                        <b>Security-minded</b>
                                        <span>
                                            Networks and data protected from the
                                            start.
                                        </span>
                                    </div>
                                </li>
                                <li>
                                    <Icon name="monitor" />
                                    <div>
                                        <b>Built around you</b>
                                        <span>
                                            Solutions shaped by how your
                                            business operates.
                                        </span>
                                    </div>
                                </li>
                                <li>
                                    <Icon name="pin" />
                                    <div>
                                        <b>Local team</b>
                                        <span>
                                            A responsive team based in Yangon.
                                        </span>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </section>
                </div>

                <div className="bgsvc">
                    <section className="wrap svcs">
                        <div className="shead">
                            <h2>Core services</h2>
                            <p>Three areas where we do our deepest work.</p>
                        </div>
                        {coreServices.map((service, index) => (
                            <article
                                className={`svr${index === 1 ? ' rev' : ''}`}
                                key={service.title}
                            >
                                <div aria-hidden="true" className="svv">
                                    <b className="num">0{index + 1}</b>
                                    <div className="art">
                                        <div className="service-illustration">
                                            <Icon name={service.icon} />
                                        </div>
                                    </div>
                                    <div className="tg">
                                        {service.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="svd">
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <ul>
                                        {service.items.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                    <Link className="more" href={contact()}>
                                        Talk to us <Icon name="arrow" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </section>
                </div>

                <section className="wrap flow">
                    <div className="fhead">
                        <span className="eyebrow">Process</span>
                        <h2>How we work</h2>
                        <p>
                            A clear path from the first conversation to
                            long-term support.
                        </p>
                    </div>
                    <ol className="tl">
                        {processSteps.map((step, index) => {
                            const stepNumber = `Step 0${index + 1}`;
                            const isLeft = index % 2 === 0;

                            return (
                                <li
                                    className={`tli ${isLeft ? 'l' : 'r'}`}
                                    key={step.title}
                                >
                                    {isLeft && (
                                        <div className="tlc">
                                            <small className="mk">
                                                {stepNumber}
                                            </small>
                                            <h3>{step.title}</h3>
                                            <p>{step.description}</p>
                                        </div>
                                    )}
                                    {!isLeft && (
                                        <span className="tlk">
                                            {stepNumber}
                                        </span>
                                    )}
                                    <span className="tln">
                                        <Icon name={step.icon} />
                                    </span>
                                    {isLeft && (
                                        <span className="tlk">
                                            {stepNumber}
                                        </span>
                                    )}
                                    {!isLeft && (
                                        <div className="tlc">
                                            <small className="mk">
                                                {stepNumber}
                                            </small>
                                            <h3>{step.title}</h3>
                                            <p>{step.description}</p>
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ol>
                </section>

                <section className="inno os">
                    <div className="wrap osl">
                        <div className="osh">
                            <span className="eyebrow">More from Skysoft</span>
                            <h2>Other IT services</h2>
                            <p>
                                Practical solutions that keep your operations
                                running smoothly, from the front counter to the
                                server room.
                            </p>
                            <Link className="btn" href={contact()}>
                                Ask about a service
                            </Link>
                            <div aria-hidden="true" className="dots">
                                {otherServices.slice(0, 6).map((service) => (
                                    <i
                                        key={service.title}
                                        style={{
                                            backgroundColor: service.color,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="osg2">
                            {otherServices.map((service, index) => {
                                const colorStyle: ServiceCardStyle = {
                                    '--c1': service.color,
                                    '--c2': service.color,
                                };

                                return (
                                    <article
                                        className="osc"
                                        key={service.title}
                                        style={colorStyle}
                                    >
                                        <span className="oi">
                                            <Icon name={service.icon} />
                                        </span>
                                        <div>
                                            <h3>{service.title}</h3>
                                            <p>{service.description}</p>
                                        </div>
                                        <b className="osn">{`0${index + 1}`}</b>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </SiteLayout>
        </>
    );
}
