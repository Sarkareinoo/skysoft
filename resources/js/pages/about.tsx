import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { home } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon, type IconName } from '@/components/website/icons';

const competenceAreas: {
    name: string;
    icon: IconName;
    description: string;
    tags: string[];
}[] = [
    {
        name: 'Processes',
        icon: 'net',
        description:
            'Based on in-depth knowledge of both the market and specific industrial contexts, we introduce technology as a new enabling factor for your business processes.',
        tags: ['Market knowledge', 'Industrial contexts'],
    },
    {
        name: 'Applications',
        icon: 'code',
        description:
            'Skysoft designs and develops application solutions aimed at meeting core business needs.',
        tags: ['Custom development', 'Core business needs'],
    },
    {
        name: 'Technologies',
        icon: 'server',
        description:
            'Skysoft optimises the use of innovative technologies, creating solutions that guarantee maximum operational efficiency and flexibility for its clients.',
        tags: [
            'Innovative technologies',
            'Operational efficiency',
            'Flexibility',
        ],
    },
];

const offerings: {
    icon: IconName;
    title: string;
    description: string;
    tags: string[];
}[] = [
    {
        icon: 'net',
        title: 'Digital Network',
        description:
            'Networks for offices and shops that stay secure and connected.',
        tags: [
            'IP routing and switching',
            'Network management',
            'CCTV camera',
            'Video conferencing',
            'UTM or firewall',
            'LAN and WAN',
            'Wi-Fi',
        ],
    },
    {
        icon: 'code',
        title: 'Software Development',
        description: 'Software built around how your business actually runs.',
        tags: [
            'Inventory management',
            'Web applications',
            'POS software and hardware',
            'Mail servers',
            'Data backup',
        ],
    },
    {
        icon: 'pen',
        title: 'Media & Design',
        description: 'A strong digital presence that brings customers closer.',
        tags: ['Branding', 'Facebook page management', 'Customer engagement'],
    },
];

export default function About() {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <>
            <Head title="About | Skysoft Co., Ltd." />
            <SiteLayout activePage="about">
                <section className="hero ah">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb" className="crumb">
                            <Link href={home()}>Home</Link>
                            <span aria-hidden="true">/</span>
                            <b aria-current="page">About</b>
                        </nav>
                        <h1>A partner that adds value to your technology.</h1>
                        <p>
                            Skysoft Co., Ltd. provides digital solution
                            services: networks, software, and design that help
                            your organisation work better.
                        </p>
                        <div className="hstats">
                            <div>
                                <b>2+</b>
                                <span>Years of excellence</span>
                            </div>
                            <div>
                                <b>32</b>
                                <span>Services offered</span>
                            </div>
                            <div>
                                <b>26</b>
                                <span>Happy clients</span>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="bgdots">
                    <section className="wrap story">
                        <div>
                            <h2>Who we are</h2>
                            <p>
                                Our company has been providing digital solution
                                services. Our team consists of highly motivated
                                professionals with relevant expertise and
                                certification.
                            </p>
                            <p>
                                This background provides your organisation with
                                a business partner who will add value to the
                                overall digital technology representation of
                                your organisation.
                            </p>
                        </div>
                        <aside className="idcard">
                            <div
                                className="logo"
                                style={{ fontSize: '1.8rem', marginBottom: 18 }}
                            >
                                Skysoft<i>.</i>
                            </div>
                            <ul>
                                <li>
                                    <Icon name="monitor" />
                                    <div>
                                        <small>Company</small>
                                        Skysoft Co., Ltd.
                                    </div>
                                </li>
                                <li>
                                    <Icon name="mail" />
                                    <div>
                                        <small>Email</small>
                                        info@skysoft.com.mm
                                    </div>
                                </li>
                                <li>
                                    <Icon name="globe" />
                                    <div>
                                        <small>Website</small>
                                        www.skysoft.com.mm
                                    </div>
                                </li>
                                <li>
                                    <Icon name="pin" />
                                    <div>
                                        <small>Office</small>
                                        Yangon
                                    </div>
                                </li>
                            </ul>
                        </aside>
                    </section>
                </div>

                <div className="bgsvc">
                    <section className="wrap tabsec">
                        <h2>Three areas of competence</h2>
                        <p style={{ maxWidth: '34em' }}>
                            The understanding and use of technology involves the
                            introduction of a new enabling factor for business
                            processes.
                        </p>
                        <div
                            aria-label="Areas of competence"
                            className="tabs"
                            role="tablist"
                        >
                            {competenceAreas.map((area, index) => (
                                <button
                                    aria-controls={`p${index + 1}`}
                                    aria-selected={activeTab === index}
                                    id={`t${index + 1}`}
                                    key={area.name}
                                    onClick={() => setActiveTab(index)}
                                    onKeyDown={(event) => {
                                        const direction =
                                            event.key === 'ArrowRight'
                                                ? 1
                                                : event.key === 'ArrowLeft'
                                                  ? -1
                                                  : 0;

                                        if (direction === 0) {
                                            return;
                                        }

                                        event.preventDefault();
                                        const nextTab =
                                            (index +
                                                direction +
                                                competenceAreas.length) %
                                            competenceAreas.length;
                                        setActiveTab(nextTab);
                                        document
                                            .getElementById(`t${nextTab + 1}`)
                                            ?.focus();
                                    }}
                                    role="tab"
                                    tabIndex={activeTab === index ? 0 : -1}
                                    type="button"
                                >
                                    {area.name}
                                </button>
                            ))}
                        </div>
                        {competenceAreas.map((area, index) => (
                            <div
                                aria-labelledby={`t${index + 1}`}
                                className="tp"
                                hidden={activeTab !== index}
                                id={`p${index + 1}`}
                                key={area.name}
                                role="tabpanel"
                            >
                                <div aria-hidden="true" className="vis">
                                    <Icon name={area.icon} />
                                </div>
                                <div>
                                    <h3>{area.name}</h3>
                                    <p>{area.description}</p>
                                    <div>
                                        {area.tags.map((tag) => (
                                            <span className="pill" key={tag}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </section>
                </div>

                <section className="wrap" style={{ padding: '0 0 112px' }}>
                    <h2>What we do</h2>
                    <div className="cards3b">
                        {offerings.map((offering) => (
                            <article className="card" key={offering.title}>
                                <div className="bd">
                                    <Icon name={offering.icon} />
                                </div>
                                <h3>{offering.title}</h3>
                                <p>{offering.description}</p>
                                {offering.tags.map((tag) => (
                                    <span className="pill" key={tag}>
                                        {tag}
                                    </span>
                                ))}
                            </article>
                        ))}
                    </div>
                </section>

                <section className="inno">
                    <div className="wrap q2">
                        <div>
                            <span aria-hidden="true" className="qm">
                                “
                            </span>
                            <h2>
                                Giving clients the tools to increase flexibility
                                and efficiency.
                            </h2>
                        </div>
                        <div>
                            <p>
                                Technological innovation has formed the basis
                                for the development of Skysoft, a company that
                                has always pursued this objective.
                            </p>
                            <p>
                                Skysoft is a leading provider of integrated
                                solutions for the design, upgrade and expansion
                                of business networks. Infrastructure solutions
                                consolidate and optimize IT resources, improving
                                clients’ business productivity through high
                                quality and high performance.
                            </p>
                            <div className="outp">
                                {[
                                    'Security',
                                    'Infrastructure',
                                    'Connectivity',
                                    'Productivity',
                                ].map((item) => (
                                    <span className="pill" key={item}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </SiteLayout>
        </>
    );
}
