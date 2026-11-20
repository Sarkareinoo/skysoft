import { Link } from '@inertiajs/react';
import { useState } from 'react';
import {
    about,
    contact,
    home,
    products,
    services,
    testimonials,
} from '@/routes';

export type SitePage =
    | 'home'
    | 'about'
    | 'service'
    | 'product'
    | 'testimonials'
    | 'contact';

const links = [
    { label: 'Home', href: home(), page: 'home' },
    { label: 'About', href: about(), page: 'about' },
    { label: 'Services', href: services(), page: 'service' },
    { label: 'Products', href: products(), page: 'product' },
    { label: 'Testimonials', href: testimonials(), page: 'testimonials' },
    { label: 'Contact', href: contact(), page: 'contact' },
] as const;

type NavbarProps = {
    activePage: SitePage;
};

export default function Navbar({ activePage }: NavbarProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header>
            <div className={`wrap nav${isOpen ? ' open' : ''}`} id="nav">
                <Link
                    className="logo"
                    href={home()}
                    onClick={() => setIsOpen(false)}
                >
                    Skysoft<i>.</i>
                </Link>
                {links.map(({ label, href, page }) => (
                    <Link
                        key={page}
                        aria-current={activePage === page ? 'page' : undefined}
                        className={`l${activePage === page ? ' on' : ''}`}
                        href={href}
                        onClick={() => setIsOpen(false)}
                    >
                        {label}
                    </Link>
                ))}
                <Link
                    className="btn"
                    href={contact()}
                    onClick={() => setIsOpen(false)}
                >
                    Get in touch
                </Link>
                <button
                    aria-expanded={isOpen}
                    aria-label="Menu"
                    className="burger"
                    onClick={() => setIsOpen((open) => !open)}
                    type="button"
                >
                    <span aria-hidden="true">&#9776;</span>
                </button>
            </div>
        </header>
    );
}
