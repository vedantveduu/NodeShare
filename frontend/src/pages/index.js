import React from 'react';
import { Link } from 'react-router-dom';
import logo from './img/logo.png'
import code from './img/code.png'
import coder from './img/coder.webp'
import globe from './img/globe.avif'
import Footer from './../components/Footer'

const Navbar = () => {
    return (
        <nav className="glass-panel" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 32px',
            marginBottom: '40px'
        }}>
            <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={logo} alt="Logo" style={{ height: '40px' }} />
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-display)' }}>Nodeshare</span>
            </div>
            <div className="nav-links" style={{ display: 'flex', gap: '20px' }}>
                <Link to="/login" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--accent-cyan)' }}>Login</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
            </div>
        </nav>
    );
};

const Hero = () => {
    return (
        <header style={{
            textAlign: 'center',
            padding: '60px 20px',
            maxWidth: '900px',
            margin: '0 auto'
        }}>
            <h1 style={{
                fontSize: '4rem',
                marginBottom: '20px',
                background: 'linear-gradient(to right, #fff, #a0a0b0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Global Compute. <br />
                <span className="text-gradient">Undefined Possibilities.</span>
            </h1>
            <p style={{
                fontSize: '1.25rem',
                color: 'var(--text-muted)',
                marginBottom: '40px',
                lineHeight: '1.6'
            }}>
                Harness the power of idle computers worldwide. Monetize your downtime or access infinite scale for your heaviest workloads.
            </p>
            <Link to="/login" className="btn-primary" style={{ padding: '16px 40px', fontSize: '1.2rem' }}>
                Start Computing
            </Link>
        </header>
    );
};

const FeatureSection = () => {
    return (
        <div className="container" style={{ padding: '60px 0' }}>
            <div className="grid-cols-2" style={{ alignItems: 'center', marginBottom: '80px' }}>
                <div className="glass-card" style={{ padding: '40px' }}>
                    <h2 className="text-gradient">What is Nodeshare?</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                        We connect underutilized hardware with high-demand workloads. Whether you're sleeping, walking, or working on light tasks, your computer has untapped power. Nodeshare creates a marketplace for that power.
                    </p>
                </div>
                <div className="image-container" style={{ textAlign: 'center' }}>
                    <img src={globe} alt="Global Network" style={{ maxWidth: '100%', borderRadius: 'var(--radius-md)', boxShadow: 'var(--glass-shadow)' }} />
                </div>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'center', marginBottom: '80px', direction: 'rtl' }}>
                <div className="glass-card" style={{ padding: '40px', direction: 'ltr' }}>
                    <h2 className="text-gradient">How computation works</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                        Hosts register their availability. Clients submit code variants (Python, Docker containers). The network matches supply with demand, executing code securely in sandboxed environments and handling credit transfers automatically.
                    </p>
                </div>
                <div className="image-container" style={{ textAlign: 'center', direction: 'ltr' }}>
                    <img src={code} alt="Code Execution" style={{ maxWidth: '100%', borderRadius: 'var(--radius-md)', boxShadow: 'var(--glass-shadow)' }} />
                </div>
            </div>

            <div className="grid-cols-2" style={{ alignItems: 'center' }}>
                <div className="glass-card" style={{ padding: '40px' }}>
                    <h2 className="text-gradient">For Everyone</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: '1.8' }}>
                        <strong>Providers:</strong> Earn credits by leaving your PC on. <br />
                        <strong>Developers:</strong> Access a supercomputer fraction of the cost. <br />
                        <strong>Researchers:</strong> Run massive parallel simulations without buying hardware.
                    </p>
                </div>
                <div className="image-container" style={{ textAlign: 'center' }}>
                    <img src={coder} alt="Community" style={{ maxWidth: '100%', borderRadius: 'var(--radius-md)', boxShadow: 'var(--glass-shadow)' }} />
                </div>
            </div>
        </div>
    );
};

const Home = () => {
    return (
        <div className="container" style={{ paddingTop: '20px' }}>
            <Navbar />
            <Hero />
            <FeatureSection />
            <Footer />
        </div>
    );
};

export default Home;
