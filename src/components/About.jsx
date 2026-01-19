import React from 'react';
import { motion } from 'framer-motion';
import '../styles/about.css';

const About = () => {
    return (
        <section id="about" className="about section-padding">
            <div className="container">
                <div className="about-grid">

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-text"
                    >
                        <h2 className="gradient-text" style={{ marginBottom: '30px' }}>About Me</h2>
                        <p>
                            I am a Computer Engineering Student with a passion for building intelligent systems.
                            My journey involves bridging the gap between robust software engineering and cutting-edge AI technologies.
                        </p>
                        <p>
                            With a strong foundation in full-stack development and machine learning, I solve complex problems by creating efficient, scalable, and user-centric solutions.
                            I am constantly learning and adapting to the newest tech trends.
                        </p>

                        <div className="about-stats">
                            <div className="glass-card stat-card">
                                <span className="stat-number">10+</span>
                                <span className="stat-label">Projects Built</span>
                            </div>
                            <div className="glass-card stat-card">
                                <span className="stat-number">3+</span>
                                <span className="stat-label">Years Coding</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="about-image-container"
                    >
                        <div className="glass-card code-card">
                            <span className="code-line"><span className="keyword">const</span> <span className="function">Developer</span> = {'{'}</span>
                            <span className="code-line">&nbsp;&nbsp;name: <span className="string">'Siddhesh'</span>,</span>
                            <span className="code-line">&nbsp;&nbsp;skills: [<span className="string">'React'</span>, <span className="string">'Node'</span>, <span className="string">'AI/ML'</span>],</span>
                            <span className="code-line">&nbsp;&nbsp;hardWorker: <span className="keyword">true</span>,</span>
                            <span className="code-line">&nbsp;&nbsp;problemSolver: <span className="keyword">true</span>,</span>
                            <span className="code-line">&nbsp;&nbsp;hireable: <span className="function">function</span>() {'{'}</span>
                            <span className="code-line">&nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> <span className="keyword">true</span>;</span>
                            <span className="code-line">&nbsp;&nbsp;{'}'}</span>
                            <span className="code-line">{'}'};</span>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
