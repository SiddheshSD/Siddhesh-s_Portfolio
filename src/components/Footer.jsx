import React from 'react';
import '../styles/navbar.css'; // Reusing styles

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <p>© {new Date().getFullYear()} Siddhesh Dicholkar. All rights reserved.</p>
                <p style={{ marginTop: '10px', fontSize: '0.8rem', opacity: 0.6 }}>
                    Built with React, Vite & Framer Motion
                </p>
            </div>
        </footer>
    );
};

export default Footer;
