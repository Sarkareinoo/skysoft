import { Head, Link } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import { home } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon } from '@/components/website/icons';

const nextSteps = [
    {
        icon: 'headset',
        title: 'We get back to you',
        description:
            'A member of our team reads your message and replies promptly.',
    },
    {
        icon: 'search',
        title: 'We learn your needs',
        description:
            'We look at how your business runs so the solution fits how you work.',
    },
    {
        icon: 'rocket',
        title: 'We build and support',
        description:
            'We design, install and maintain it, and stay available afterwards.',
    },
] as const;

export default function Contact() {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
    }

    return (
        <>
            <Head title="Contact | Skysoft Co., Ltd." />
            <SiteLayout activePage="contact">
                <section className="hero ah">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb" className="crumb">
                            <Link href={home()}>Home</Link>
                            <span aria-hidden="true">/</span>
                            <b aria-current="page">Contact</b>
                        </nav>
                        <h1>Have a project in mind? Let’s talk.</h1>
                        <p>
                            Tell us about your network, POS, software or design
                            needs and our team will respond promptly.
                        </p>
                        <div className="hpills">
                            <span>Yangon office</span>
                            <span>info@skysoft.com.mm</span>
                            <span>09 778 900 900</span>
                        </div>
                    </div>
                </section>

                <section className="contact cform">
                    <div className="wrap cgrid">
                        <div>
                            <span className="eyebrow">Contact us</span>
                            <h2>Get in touch with Skysoft.</h2>
                            <p>
                                Send us a few details about what you need. You
                                can also call or email us directly.
                            </p>
                            <ul className="info">
                                <li>
                                    <Icon name="pin" />
                                    <div>
                                        <b>Yangon Office</b>
                                        <br />
                                        No.1, Corner of Ingyin Myaing &amp;
                                        Sabel St, 23 Ward Thuwunna Bridge, 11072
                                    </div>
                                </li>
                                <li>
                                    <Icon name="phone" />
                                    <div>
                                        <b>Phone</b>
                                        <br />
                                        09 778 900 900
                                        <br />
                                        09 788788 466
                                        <br />
                                        09 788788 566
                                    </div>
                                </li>
                                <li>
                                    <Icon name="mail" />
                                    <div>
                                        <b>Email</b>
                                        <br />
                                        <a href="mailto:info@skysoft.com.mm">
                                            info@skysoft.com.mm
                                        </a>
                                    </div>
                                </li>
                                <li>
                                    <Icon name="globe" />
                                    <div>
                                        <b>Website</b>
                                        <br />
                                        www.skysoft.com.mm
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <form noValidate onSubmit={handleSubmit}>
                            <label htmlFor="f-name">
                                Your name
                                <input
                                    autoComplete="name"
                                    id="f-name"
                                    name="name"
                                    required
                                />
                            </label>
                            <label htmlFor="f-company">
                                Company
                                <input
                                    autoComplete="organization"
                                    id="f-company"
                                    name="company"
                                />
                            </label>
                            <label htmlFor="f-email">
                                Email
                                <input
                                    autoComplete="email"
                                    id="f-email"
                                    name="email"
                                    required
                                    type="email"
                                />
                            </label>
                            <label htmlFor="f-phone">
                                Phone
                                <input
                                    autoComplete="tel"
                                    id="f-phone"
                                    name="phone"
                                    type="tel"
                                />
                            </label>
                            <label className="full" htmlFor="f-service">
                                What do you need?
                                <select id="f-service" name="service">
                                    <option>Digital Network</option>
                                    <option>Software Development</option>
                                    <option>POS systems</option>
                                    <option>Mail and backup</option>
                                    <option>Media &amp; Design</option>
                                    <option>Something else</option>
                                </select>
                            </label>
                            <label className="full" htmlFor="f-msg">
                                Project details
                                <textarea
                                    id="f-msg"
                                    name="message"
                                    placeholder="Tell us about your business and what you would like to build or fix."
                                />
                            </label>
                            <div className="full">
                                <button className="btn dk" type="submit">
                                    Send message <Icon name="arrow" />
                                </button>
                            </div>
                            {submitted && (
                                <p className="ok">
                                    Thank you. In this preview the form does not
                                    send anything yet.
                                </p>
                            )}
                        </form>
                    </div>
                </section>

                <div className="bgdots">
                    <section className="wrap steps">
                        <div className="fhead">
                            <span className="eyebrow">
                                After you write to us
                            </span>
                            <h2>What happens next.</h2>
                            <p>
                                A simple path from your first message to a
                                working solution.
                            </p>
                        </div>
                        <div className="cards3b">
                            {nextSteps.map((step, index) => (
                                <div className="card" key={step.title}>
                                    <div className="bd">
                                        <Icon name={step.icon} />
                                    </div>
                                    <span className="sn">STEP {index + 1}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </SiteLayout>
        </>
    );
}
