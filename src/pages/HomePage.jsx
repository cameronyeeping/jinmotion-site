import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CtaBanner from '../components/CtaBanner';
import MethodologyGraphic from '../components/MethodologyGraphic';
import PartnerCarousel from '../components/PartnerCarousel';
import { homePage } from '../data/siteContent';

const HomePage = ({ onContactClick }) => {
    useEffect(() => { document.title = 'Home | J in Motion'; }, []);
    const featuredProjects = (homePage.portfolio.featuredIds || homePage.portfolio.projects.map(({ id }) => id))
        .map((id) => homePage.portfolio.projects.find((project) => project.id === id)).filter(Boolean).slice(0, 4);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-wrapper" style={{ minHeight: '90vh', position: 'relative', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
                <div className="hero-bg-media" style={{ position: 'absolute', inset: 0, zIndex: -2 }}>
                    <img
                        src={homePage.hero.bgImage}
                        alt={homePage.hero.bgAlt}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                </div>
                <div className="hero-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(35, 24, 21, 0.8), rgba(35, 24, 21, 0.4))', zIndex: -1 }}></div>
                <div className="container" style={{ position: 'relative', zIndex: 1, padding: '0 24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
                    <div className="hero-content" style={{ maxWidth: '700px' }}>
                        <h1 className="hero-title" style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(3rem, 5vw, 4.5rem)', color: 'var(--text-light-primary)', margin: '0 0 24px 0', lineHeight: 1.1 }}>{homePage.hero.title}</h1>
                        <p className="hero-subtitle" style={{ fontSize: '1.25rem', color: 'var(--text-light-secondary)', margin: '0 0 40px 0', lineHeight: 1.6, maxWidth: '600px' }}>
                            {homePage.hero.subtitle}
                        </p>
                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                            <Link to={homePage.hero.primaryTo || '/projects'} className="btn-primary" style={{ backgroundColor: 'var(--accent-green)', color: 'var(--text-light-primary)', padding: '16px 32px', borderRadius: 'var(--radius-pill)', textDecoration: 'none', fontWeight: 600, transition: 'background var(--transition-fast)' }}>{homePage.hero.btnPrimary}</Link>
                            <Link to={homePage.hero.secondaryTo || '/about'} className="btn-secondary" style={{ backgroundColor: 'transparent', color: 'var(--text-light-primary)', padding: '16px 32px', borderRadius: 'var(--radius-pill)', textDecoration: 'none', fontWeight: 600, border: '1px solid var(--border-dark)', transition: 'background var(--transition-fast)' }}>{homePage.hero.btnSecondary}</Link>
                        </div>
                    </div>
                </div>
            </section>


            {/* Content Section */}
            <section className="section-light" style={{ padding: '80px 0', backgroundColor: 'var(--bg-light)' }}>
                <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
                    <div style={{ display: 'flex', gap: '48px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            <h2 className="heading-accent" style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--text-dark-primary)', margin: '0 0 24px 0', lineHeight: 1.2 }}>{homePage.approach.heading}</h2>
                            {homePage.approach.paragraphs.map((paragraph, index) => (
                                <p key={index} style={{ color: 'var(--text-dark-secondary)', fontSize: '1.125rem', lineHeight: 1.7, margin: index === homePage.approach.paragraphs.length - 1 ? 0 : '0 0 24px' }}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            <img
                                src={homePage.approach.image}
                                alt={homePage.approach.imageAlt}
                                style={{ width: '100%', borderRadius: 'var(--radius-md)', display: 'block', objectFit: 'cover' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', marginTop: '32px' }}>
                        <Link 
                            to="/about" 
                            className="btn-primary" 
                            style={{ 
                                backgroundColor: 'var(--accent-green)', 
                                color: 'var(--text-light-primary)',
                                padding: '16px 32px', 
                                borderRadius: 'var(--radius-pill)', 
                                textDecoration: 'none', 
                                fontWeight: 600, 
                                transition: 'background var(--transition-fast)' 
                                }}
                        >Learn more</Link>
                    </div>
                </div>
            </section>

            <section className="section-light home-help-section">
                <div className="container">
                    <h2>{homePage.help.heading}</h2>
                    <div className="home-help-grid">
                        {homePage.help.items.map((item) => (
                            <article key={item.title}>
                                <h3><Link to="/services">{item.title}</Link></h3>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                    <div className="home-why">
                        <h2>{homePage.help.whyHeading}</h2>
                        <p>{homePage.help.whyDescription}</p>
                    </div>
                </div>
            </section>

            {/* The JiM Co Method Graphic Section */}
            <MethodologyGraphic />

            {/* Portfolio Gallery Section */}
            <section className="section-light" style={{ backgroundColor: 'var(--bg-light-secondary)', padding: '80px 0' }}>
                <div className="container" style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', color: 'var(--text-dark-primary)', margin: '0 0 40px 0' }}>{homePage.portfolio.heading}</h2>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '40px' }}>
                        {featuredProjects.map((project) => (
                            <Link
                                key={project.id}
                                to={`/projects/${project.id}`}
                                style={{
                                    display: 'block',
                                    borderRadius: 'var(--radius-sm)',
                                    overflow: 'hidden',
                                    textDecoration: 'none',
                                    backgroundColor: 'var(--bg-light-card)',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)'
                                }}
                                className="project-thumbnail"
                            >
                                <div style={{ overflow: 'hidden' }}>
                                    <img
                                        src={project.thumbnailImage || project.image}
                                        alt={project.title}
                                        style={{
                                            width: '100%',
                                            display: 'block',
                                            aspectRatio: '4/3',
                                            objectFit: 'cover',
                                            transition: 'transform 0.3s ease'
                                        }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                </div>
                                <div style={{ padding: '16px' }}>
                                    <span style={{ fontWeight: 600, color: 'var(--text-dark-primary)', display: 'block', fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>{project.title}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <Link to="/projects" className="btn-primary" style={{ marginTop: '32px' }}>
                        {homePage.portfolio.viewMoreText}
                    </Link>
                </div>
            </section>

            {/* Our Partners Section */}
            {homePage.clients && (
                <PartnerCarousel heading={homePage.clients.heading} items={homePage.clients.items} />
            )}
            {/* CTA Section */}
            <CtaBanner onContactClick={onContactClick} />
        </div>
    );
};

export default HomePage;
