import React from 'react';

const Footer = () => {
    return (
        <footer className="glass-panel" style={{ margin: '40px 20px', padding: '20px', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>
                Nodeshare @ 2026 Created at Hackthethrone.
                Made with <a href="https://www.convex.dev/" target="_blank" rel="noopener noreferrer">Convex</a>.
            </p>
        </footer>
    );
};

export default Footer;
