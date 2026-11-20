import { Head, Link } from '@inertiajs/react';
import type { CSSProperties } from 'react';
import { contact, home, services } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon, type IconName } from '@/components/website/icons';

type ProgressStyle = CSSProperties & {
    '--w': string;
};

const clientStories: {
    number: string;
    icon: IconName;
    tags: string[];
    category: string;
    quote: string;
    initials: string;
    name: string;
    role: string;
}[] = [
    {
        number: '01',
        icon: 'box',
        tags: ['Inventory system', 'Custom software'],
        category: 'Software Development',
        quote: 'Skysoft developed a custom inventory management system that transformed how we track production. Professional team, clear communication, and outstanding results.',
        initials: 'SM',
        name: 'Daw Su Mon',
        role: 'General Manager, Horizon Manufacturing',
    },
    {
        number: '02',
        icon: 'wifi',
        tags: ['Store network', 'POS system'],
        category: 'Network and POS',
        quote: 'Skysoft set up our entire store network and POS system flawlessly. Their team was responsive, professional, and delivered on time. Our daily operations run smoother than ever.',
        initials: 'AM',
        name: 'U Aung Min',
        role: 'Operations Manager, Retail Solutions Co.',
    },
    {
        number: '03',
        icon: 'pen',
        tags: ['Branding', 'Facebook pages'],
        category: 'Media & Design',
        quote: 'From branding to our Facebook page management, Skysoft helped us build a strong digital presence. We saw a noticeable increase in customer engagement within the first month.',
        initials: 'KM',
        name: 'Daw Khin Myat',
        role: 'Marketing Director, Golden Star Trading',
    },
];

const mentionRows: {
    label: string;
    icon: IconName;
    mentions: [boolean, boolean, boolean];
}[] = [
    { label: 'Professional', icon: 'shield', mentions: [true, true, false] },
    {
        label: 'Great results',
        icon: 'globe',
        mentions: [true, false, true],
    },
    { label: 'Responsive', icon: 'headset', mentions: [false, true, false] },
    { label: 'On time', icon: 'cloud', mentions: [false, true, false] },
    {
        label: 'Clear communication',
        icon: 'mail',
        mentions: [true, false, false],
    },
];

const clients = [
    { initials: 'SM', name: 'Horizon' },
    { initials: 'AM', name: 'Retail Solutions' },
    { initials: 'KM', name: 'Golden Star' },
];

export default function Testimonials() {
    return (
        <>
            <Head title="Testimonials | Skysoft Co., Ltd." />
            <SiteLayout activePage="testimonials">
                <section className="hero ah">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb" className="crumb">
                            <Link href={home()}>Home</Link>
                            <span aria-hidden="true">/</span>
                            <b aria-current="page">Testimonials</b>
                        </nav>
                        <h1>
                            Clients who trust us with the systems they run on.
                        </h1>
                        <p>
                            Networks, point-of-sale, custom software and
                            branding. Here is what the teams we have worked with
                            say.
                        </p>
                        <div className="hpills">
                            <span className="lbl">Trusted by</span>
                            <span>Horizon Manufacturing</span>
                            <span>Retail Solutions Co.</span>
                            <span>Golden Star Trading</span>
                        </div>
                        <div className="hstats">
                            <div>
                                <b>26</b>
                                <span>Happy clients</span>
                            </div>
                            <div>
                                <b>32</b>
                                <span>Services offered</span>
                            </div>
                            <div>
                                <b>2+</b>
                                <span>Years of excellence</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="bgsvc">
                    <section className="wrap svcs tsvc">
                        <div className="shead">
                            <h2>Client stories</h2>
                            <p>Three projects, three industries, one team.</p>
                        </div>
                        {clientStories.map((story) => (
                            <article className="svr" key={story.initials}>
                                <div aria-hidden="true" className="svv">
                                    <b className="num">{story.number}</b>
                                    <div className="art">
                                        <div className="service-illustration">
                                            <Icon name={story.icon} />
                                        </div>
                                    </div>
                                    <div className="tg">
                                        {story.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="svd">
                                    <span className="eyebrow">
                                        {story.category}
                                    </span>
                                    <blockquote className="bq">
                                        {story.quote}&rdquo;
                                    </blockquote>
                                    <div className="who">
                                        <span className="av">
                                            {story.initials}
                                        </span>
                                        <div>
                                            {story.name}
                                            <small>{story.role}</small>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </section>
                </div>

                <div className="bgdots">
                    <section className="wrap mmsec">
                        <div className="mmg">
                            <div>
                                <span className="eyebrow">Common threads</span>
                                <h2>What clients mention most</h2>
                                <p>
                                    We went back through each testimonial and
                                    marked which qualities the client brought up
                                    in their own words.
                                </p>
                                <div className="mmleg">
                                    <span>
                                        <i className="d y">
                                            <Icon name="arrow" />
                                        </i>
                                        Mentioned
                                    </span>
                                    <span>
                                        <i className="d n" />
                                        Not mentioned
                                    </span>
                                </div>
                                <Link className="btn dk" href={services()}>
                                    See our services
                                </Link>
                            </div>
                            <div
                                aria-label="Qualities mentioned by each client"
                                className="mm"
                                role="table"
                            >
                                <div className="mm-h" role="row">
                                    <span className="t" role="columnheader">
                                        Quality
                                    </span>
                                    {clients.map((client) => (
                                        <span
                                            className="c"
                                            key={client.initials}
                                            role="columnheader"
                                        >
                                            <span className="av">
                                                {client.initials}
                                            </span>
                                            <span>{client.name}</span>
                                        </span>
                                    ))}
                                    <span
                                        className="t mm-c"
                                        role="columnheader"
                                    >
                                        Mentions
                                    </span>
                                </div>
                                {mentionRows.map((row) => {
                                    const total =
                                        row.mentions.filter(Boolean).length;
                                    const progressStyle: ProgressStyle = {
                                        '--w': `${Math.round((total / 3) * 100)}%`,
                                    };

                                    return (
                                        <div
                                            className="mm-r"
                                            key={row.label}
                                            role="row"
                                        >
                                            <div
                                                className="mm-t"
                                                role="rowheader"
                                            >
                                                <i>
                                                    <Icon name={row.icon} />
                                                </i>
                                                {row.label}
                                            </div>
                                            {row.mentions.map(
                                                (mentioned, index) => (
                                                    <span
                                                        aria-label={
                                                            mentioned
                                                                ? 'Mentioned'
                                                                : 'Not mentioned'
                                                        }
                                                        className={`d ${mentioned ? 'y' : 'n'}`}
                                                        key={
                                                            clients[index]
                                                                .initials
                                                        }
                                                        role="img"
                                                    >
                                                        {mentioned && (
                                                            <Icon name="arrow" />
                                                        )}
                                                    </span>
                                                ),
                                            )}
                                            <div className="mm-c">
                                                <span>
                                                    <b>{total}</b> of 3 clients
                                                </span>
                                                <span className="mm-b">
                                                    <i style={progressStyle} />
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>
                </div>

                <section className="wrap endcta">
                    <div className="banner">
                        <div>
                            <h2>Want results like these?</h2>
                            <p>
                                Tell us about your project and our team will
                                respond promptly.
                            </p>
                        </div>
                        <Link className="btn" href={contact()}>
                            Get in touch
                        </Link>
                    </div>
                </section>
            </SiteLayout>
        </>
    );
}
