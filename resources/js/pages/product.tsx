import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { contact, home } from '@/routes';
import SiteLayout from '@/components/website/SiteLayout';
import { Icon, type IconName } from '@/components/website/icons';

type ProductCategory = 'software' | 'infra';
type ProductFilter = 'all' | ProductCategory;

const productFilters: { value: ProductFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'software', label: 'Business software' },
    { value: 'infra', label: 'Infrastructure & security' },
];

const products: {
    number: string;
    category: ProductCategory;
    label: string;
    icon: IconName;
    color: string;
    title: string;
    description: string;
    tags: string[];
}[] = [
    {
        number: '01',
        category: 'software',
        label: 'Software',
        icon: 'pos',
        color: '#fbbf24',
        title: 'POS system',
        description:
            'Software and hardware for shops, installed and maintained to fit the way you sell.',
        tags: ['Software', 'Hardware', 'Installation', 'Maintenance'],
    },
    {
        number: '02',
        category: 'software',
        label: 'Software',
        icon: 'box',
        color: '#c084fc',
        title: 'Inventory management',
        description:
            'Custom systems that track stock and production, built around how your business runs.',
        tags: ['Stock tracking', 'Production tracking', 'Custom built'],
    },
    {
        number: '03',
        category: 'software',
        label: 'Software',
        icon: 'code',
        color: '#38bdf8',
        title: 'Web applications',
        description: 'Fast, secure web apps tailored to your workflow.',
        tags: ['Tailored', 'Secure', 'Fast'],
    },
    {
        number: '04',
        category: 'infra',
        label: 'Infrastructure',
        icon: 'mail',
        color: '#fb7185',
        title: 'Mail server',
        description: 'Reliable business email under your own domain.',
        tags: ['Business email', 'Your own domain'],
    },
    {
        number: '05',
        category: 'infra',
        label: 'Infrastructure',
        icon: 'cloud',
        color: '#2dd4bf',
        title: 'Data backup',
        description: 'Scheduled backups so your data is always recoverable.',
        tags: ['Scheduled', 'Recoverable'],
    },
    {
        number: '06',
        category: 'infra',
        label: 'Security',
        icon: 'shield',
        color: '#34d399',
        title: 'UTM and firewall',
        description:
            'Network security that keeps threats out of your office and shop.',
        tags: ['UTM', 'Firewall', 'Network security'],
    },
];

export default function Product() {
    const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');

    return (
        <>
            <Head title="Products | Skysoft Co., Ltd." />
            <SiteLayout activePage="product">
                <section className="hero ah ph">
                    <div className="wrap">
                        <nav aria-label="Breadcrumb" className="crumb">
                            <Link href={home()}>Home</Link>
                            <span aria-hidden="true">/</span>
                            <b aria-current="page">Products</b>
                        </nav>
                        <h1>Products built around how your business runs.</h1>
                        <p>
                            Point-of-sale, inventory, web applications, mail,
                            backup and security. Each one is tailored, installed
                            and maintained by our team.
                        </p>
                        <div className="hpills">
                            {[
                                'POS',
                                'Inventory',
                                'Web apps',
                                'Mail',
                                'Backup',
                                'Security',
                            ].map((item) => (
                                <span key={item}>{item}</span>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="bgdots">
                    <section className="wrap pfwrap">
                        <div className="pfhead">
                            <div>
                                <span className="eyebrow">Product range</span>
                                <h2>Our products</h2>
                            </div>
                            <div
                                aria-label="Filter products"
                                className="tabs"
                                id="pfilter"
                                role="group"
                                style={{ margin: 0 }}
                            >
                                {productFilters.map((filter) => (
                                    <button
                                        aria-pressed={
                                            activeFilter === filter.value
                                        }
                                        data-f={filter.value}
                                        key={filter.value}
                                        onClick={() =>
                                            setActiveFilter(filter.value)
                                        }
                                        type="button"
                                    >
                                        {filter.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="pgrid">
                            {products.map((product) => (
                                <article
                                    className="pcard"
                                    data-cat={product.category}
                                    hidden={
                                        activeFilter !== 'all' &&
                                        activeFilter !== product.category
                                    }
                                    key={product.number}
                                >
                                    <div aria-hidden="true" className="pt">
                                        <span className="pn2">
                                            {product.number}
                                        </span>
                                        <span className="pc">
                                            {product.label}
                                        </span>
                                        <span
                                            className="pi2"
                                            style={{
                                                backgroundColor: product.color,
                                            }}
                                        >
                                            <Icon name={product.icon} />
                                        </span>
                                    </div>
                                    <div className="pbody">
                                        <h3>{product.title}</h3>
                                        <p>{product.description}</p>
                                        <div className="ptags">
                                            {product.tags.map((tag) => (
                                                <span key={tag}>{tag}</span>
                                            ))}
                                        </div>
                                        <Link className="more" href={contact()}>
                                            Ask about this product{' '}
                                            <Icon name="arrow" />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </section>
                </div>

                <div className="bgsvc">
                    <section className="wrap spot">
                        <article className="svr rev">
                            <div aria-hidden="true" className="svv">
                                <b className="num">FEATURED</b>
                                <div className="art">
                                    <div className="featured-product">
                                        <Icon name="pos" />
                                        <span>Point of sale</span>
                                        <span>Ready for business</span>
                                    </div>
                                </div>
                                <div className="tg">
                                    <span>Software</span>
                                    <span>Hardware</span>
                                    <span>Maintenance</span>
                                </div>
                            </div>
                            <div className="svd">
                                <span className="eyebrow">
                                    Featured product
                                </span>
                                <h3>POS system for shops and stores</h3>
                                <p>
                                    Tailored point-of-sale installation,
                                    customization, and maintenance, so your
                                    counter runs the way your shop does.
                                </p>
                                <ul className="steps3">
                                    <li>
                                        <Icon name="box" />
                                        <b>Installation</b>
                                        <span>
                                            Software and hardware set up on
                                            site.
                                        </span>
                                    </li>
                                    <li>
                                        <Icon name="code" />
                                        <b>Customization</b>
                                        <span>
                                            Shaped around your products and
                                            workflow.
                                        </span>
                                    </li>
                                    <li>
                                        <Icon name="headset" />
                                        <b>Maintenance</b>
                                        <span>
                                            Looked after by the team that built
                                            it.
                                        </span>
                                    </li>
                                </ul>
                                <Link className="more" href={contact()}>
                                    Ask about POS <Icon name="arrow" />
                                </Link>
                            </div>
                        </article>
                    </section>
                </div>

                <section className="wrap endcta">
                    <div className="banner">
                        <div>
                            <h2>Not sure which product fits?</h2>
                            <p>
                                Tell us how your business runs and our team will
                                recommend the right setup.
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
