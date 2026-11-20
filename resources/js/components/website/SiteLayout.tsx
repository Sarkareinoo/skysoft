import type { ReactNode } from 'react';
import { Head } from '@inertiajs/react';
import Footer from '@/components/website/Footer';
import Navbar, { type SitePage } from '@/components/website/Navbar';
import { IconSprite } from '@/components/website/icons';

type SiteLayoutProps = {
    activePage: SitePage;
    children: ReactNode;
};

export default function SiteLayout({ activePage, children }: SiteLayoutProps) {
    return (
        <div className="website-site">
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <IconSprite />
            <Navbar activePage={activePage} />
            <main id="top">{children}</main>
            <Footer />
        </div>
    );
}
