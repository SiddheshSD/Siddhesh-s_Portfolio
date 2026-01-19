import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import '../styles/hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-content">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="hero-title"
                >
                    Computer Engineering Student | AI & Web Developer
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-name gradient-text"
                >
                    Siddhesh Dicholkar
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="hero-tagline"
                >
                    I build high-performance web applications and intelligent AI solutions.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="cta-buttons"
                >
                    <Link to="projects" smooth={true} duration={500}>
                        <button className="btn btn-primary">View Projects</button>
                    </Link>
                    <Link to="contact" smooth={true} duration={500}>
                        <button className="btn btn-secondary">Get in Touch</button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
