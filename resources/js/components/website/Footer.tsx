import { Link } from '@inertiajs/react';
import {
    about,
    contact,
    home,
    products,
    services,
    testimonials,
} from '@/routes';

const links = [
    { label: 'Home', href: home() },
    { label: 'About', href: about() },
    { label: 'Services', href: services() },
    { label: 'Products', href: products() },
    { label: 'Testimonials', href: testimonials() },
    { label: 'Contact', href: contact() },
];

export default function Footer() {
    return (
        <footer>
            <div className="wrap">
                <div className="fgrid">
                    <div>
                        <Link
                            className="logo"
                            href={home()}
                            style={{ fontSize: '1.6rem' }}
                        >
                            Skysoft<i>.</i>
                        </Link>
                        <p style={{ marginTop: 12 }}>
                            We are a team of passionate people whose goal is to
                            improve everyone’s life through reliable digital
                            solutions.
                        </p>
                    </div>
                    <div>
                        <h4>Useful links</h4>
                        <ul>
                            {links.map(({ label, href }) => (
                                <li key={label}>
                                    <Link href={href}>{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4>Connect with us</h4>
                        <ul>
                            <li>
                                <a href="mailto:info@skysoft.com.mm">
                                    info@skysoft.com.mm
                                </a>
                            </li>
                            <li>
                                <a href="tel:+959778900900">09 778 900 900</a>
                            </li>
                            <li>Yangon Office</li>
                        </ul>
                    </div>
                </div>
                <div className="copy">
                    © 2026 Skysoft Co., Ltd. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
