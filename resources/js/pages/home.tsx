import { Head, Link } from '@inertiajs/react';
import { about, contact } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon, type IconName } from '@/components/website/icons';

const services: {
    icon: IconName;
    title: string;
    description: string;
    items?: string[];
    featured?: boolean;
    wide?: boolean;
}[] = [
    {
        icon: 'net',
        title: 'Digital Network',
        description: 'Secure, fast networks for offices and shops.',
        items: [
            'Advanced IP routing and switching',
            'Network management',
            'CCTV camera and video conferencing',
            'UTM or firewall security',
            'LAN and WAN connectivity',
            'Wi-Fi solutions',
        ],
        featured: true,
        wide: true,
    },
    {
        icon: 'code',
        title: 'Software Development',
        description: 'Software built around how your business actually runs.',
        items: [
            'Custom inventory management systems',
            'Web applications',
            'POS software and hardware',
            'Mail servers and data backup',
        ],
        wide: true,
    },
    {
        icon: 'pen',
        title: 'Media & Design',
        description:
            'Branding and Facebook page management that build a strong digital presence.',
    },
    {
        icon: 'pos',
        title: 'POS systems',
        description:
            'Tailored point-of-sale installation, customization, and maintenance.',
    },
    {
        icon: 'db',
        title: 'Mail and backup',
        description:
            'Business email and data backup that keep your operations running.',
    },
];

const capabilities = [
    {
        icon: 'net',
        title: 'Processes',
        description:
            'Technology becomes a new enabling factor for business processes, built on in-depth knowledge of the market and specific industrial contexts.',
    },
    {
        icon: 'code',
        title: 'Applications',
        description:
            'Skysoft designs and develops application solutions aimed at meeting core business needs.',
    },
    {
        icon: 'server',
        title: 'Technologies',
        description:
            'We optimise the use of innovative technologies, creating solutions that guarantee maximum operational efficiency and flexibility.',
    },
] as const;

const testimonials = [
    {
        initials: 'SM',
        quote: '“Skysoft developed a custom inventory management system that transformed how we track production. Professional team, clear communication, and outstanding results.”',
        name: 'Daw Su Mon',
        role: 'General Manager, Horizon Manufacturing',
    },
    {
        initials: 'AM',
        quote: '“Skysoft set up our entire store network and POS system flawlessly. Their team was responsive, professional, and delivered on time. Our daily operations run smoother than ever.”',
        name: 'U Aung Min',
        role: 'Operations Manager, Retail Solutions Co.',
    },
    {
        initials: 'KM',
        quote: '“From branding to our Facebook page management, Skysoft helped us build a strong digital presence. We saw a noticeable increase in customer engagement within the first month.”',
        name: 'Daw Khin Myat',
        role: 'Marketing Director, Golden Star Trading',
    },
] as const;

export default function Home() {
    return (
        <>
            <Head title="Skysoft Co., Ltd. | Custom Software Solutions" />
            <SiteLayout activePage="home">
                <section className="hero">
                    <div className="wrap">
                        <div className="hgrid">
                            <div>
                                <h1>Custom software solutions.</h1>
                                <p>
                                    POS systems, web applications, mail servers,
                                    and data backup solutions tailored to your
                                    business operations.
                                </p>
                                <div className="cta">
                                    <a className="btn" href="#services">
                                        Our services
                                    </a>
                                    <Link className="btn out" href={about()}>
                                        About us
                                    </Link>
                                </div>
                            </div>
                            <ul
                                aria-label="Examples of systems we run"
                                className="panel"
                            >
                                <li>
                                    <Icon name="pos" />
                                    POS system
                                    <em>Online</em>
                                </li>
                                <li>
                                    <Icon name="mail" />
                                    Mail server
                                    <em>Running</em>
                                </li>
                                <li>
                                    <Icon name="db" />
                                    Nightly backup
                                    <em>Completed</em>
                                </li>
                                <li>
                                    <Icon name="shield" />
                                    Firewall
                                    <em>Protected</em>
                                </li>
                            </ul>
                        </div>
                        <div className="stats">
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
                    <section className="wrap about" id="intro">
                        <div>
                            <h2>
                                A digital partner that adds value to your whole
                                organisation.
                            </h2>
                            <p>
                                Our company has been providing digital solution
                                services. Our team consists of highly motivated
                                professionals with relevant expertise and
                                certification.
                            </p>
                            <div className="chips">
                                <span>
                                    <b>Skysoft Co., Ltd.</b>
                                </span>
                                <span>info@skysoft.com.mm</span>
                            </div>
                        </div>
                        <ul className="comp">
                            {capabilities.map((item) => (
                                <li key={item.title}>
                                    <Icon name={item.icon} />
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>

                <div className="bgsvc">
                    <section className="wrap svc" id="services">
                        <div className="shead">
                            <h2>Our services</h2>
                            <p>
                                Network, software, and design work from one
                                team, so your systems fit together.
                            </p>
                        </div>
                        <div className="bento">
                            {services.map((service) => (
                                <article
                                    className={`tile${service.wide ? ' w' : ''}${service.featured ? ' k' : ''}`}
                                    key={service.title}
                                >
                                    <Icon name={service.icon} />
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    {service.items && (
                                        <ul>
                                            {service.items.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    )}
                                </article>
                            ))}
                        </div>
                    </section>
                </div>

                <section className="inno">
                    <div className="wrap igrid">
                        <div>
                            <h2>
                                Technological innovation is the basis of
                                Skysoft.
                            </h2>
                            <p>
                                We have always pursued one objective: giving our
                                clients the tools to increase flexibility and
                                efficiency.
                            </p>
                            <p>
                                Skysoft is a leading provider of integrated
                                solutions for the design, upgrade and expansion
                                of business networks. Infrastructure solutions
                                consolidate and optimize IT resources, improving
                                clients’ business productivity through high
                                quality and high performance.
                            </p>
                            <Link className="btn" href={contact()}>
                                Talk to us
                            </Link>
                        </div>
                        <div className="caps">
                            <div>
                                <Icon name="shield" />
                                <h3>Security</h3>
                                <p>
                                    End-to-end network and data security
                                    solutions
                                </p>
                            </div>
                            <div>
                                <Icon name="server" />
                                <h3>Infrastructure</h3>
                                <p>
                                    High-performance server and storage systems
                                </p>
                            </div>
                            <div>
                                <Icon name="globe" />
                                <h3>Connectivity</h3>
                                <p>Reliable LAN, WAN and wireless networks</p>
                            </div>
                            <div>
                                <Icon name="monitor" />
                                <h3>Productivity</h3>
                                <p>
                                    Custom software to streamline your
                                    operations
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="wrap quotes" id="testimonials">
                    <h2>What our clients say</h2>
                    <div className="qgrid">
                        {testimonials.map((testimonial) => (
                            <figure className="q" key={testimonial.initials}>
                                <blockquote>{testimonial.quote}</blockquote>
                                <figcaption className="who">
                                    <span className="av">
                                        {testimonial.initials}
                                    </span>
                                    <div>
                                        {testimonial.name}
                                        <small>{testimonial.role}</small>
                                    </div>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </section>

                <section className="contact" id="contact">
                    <div className="wrap">
                        <div className="banner">
                            <div>
                                <h2>Have a project in mind?</h2>
                                <p>
                                    Tell us about it and our team will respond
                                    promptly.
                                </p>
                            </div>
                            <a
                                className="btn"
                                href="mailto:info@skysoft.com.mm"
                            >
                                Get in touch
                            </a>
                        </div>
                        <div className="cc3">
                            <div className="cc">
                                <Icon name="pin" />
                                <h3>Yangon Office</h3>
                                <p>
                                    No.1, Corner of Ingyin Myaing &amp; Sabel
                                    St, 23 Ward Thuwunna Bridge, 11072
                                </p>
                            </div>
                            <div className="cc">
                                <Icon name="phone" />
                                <h3>Phone</h3>
                                <p>
                                    09 778 900 900
                                    <br />
                                    09 788788 466
                                    <br />
                                    09 788788 566
                                </p>
                            </div>
                            <div className="cc">
                                <Icon name="mail" />
                                <h3>Email and web</h3>
                                <p>
                                    info@skysoft.com.mm
                                    <br />
                                    www.skysoft.com.mm
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </SiteLayout>
        </>
    );
}
