import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaGamepad, FaChess, FaCamera, FaPlane } from 'react-icons/fa';
import { BsGrid3X3GapFill } from "react-icons/bs";
import '../styles/certificates.css';

const certificates = [
    { title: "Advanced React", issuer: "Meta", date: "2024" },
    { title: "Machine Learning A-Z", issuer: "Udemy", date: "2023" },
    { title: "AWS Cloud Practitioner", issuer: "Amazon", date: "2024" },
    { title: "Node.js Developer", issuer: "LinkedIn", date: "2023" },
];

const hobbies = [
    { name: "Speed Cubing", icon: <BsGrid3X3GapFill />, desc: "3x3 Cube in 20 seconds" },
    { name: "Chess Player", icon: <FaChess />, desc: "1500+ Rating" },
    { name: "Gaming", icon: <FaGamepad />, desc: "Competitive FPS & Strategy" },
    { name: "Photography", icon: <FaCamera />, desc: "Urban & Landscapes" },
];

const Certificates = () => {
    return (
        <>
            <section id="certificates" className="certificates section-padding">
                <div className="container">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="gradient-text"
                        style={{ display: 'block', textAlign: 'center', marginBottom: '50px', fontSize: '2.5rem' }}
                    >
                        Certifications
                    </motion.h2>

                    <motion.div
                        className="certificates-track"
                        drag="x"
                        dragConstraints={{ right: 0, left: -600 }} // Approximate, can be dynamic
                    >
                        {certificates.map((cert, index) => (
                            <motion.div
                                key={index}
                                className="certificate-card glass-card"
                                whileHover={{ scale: 1.05 }}
                            >
                                <FaAward className="cert-icon" />
                                <h3>{cert.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', margin: '10px 0' }}>{cert.issuer}</p>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{cert.date}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            <section id="hobbies" className="hobbies section-padding">
                <div className="container">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="gradient-text"
                        style={{ display: 'block', textAlign: 'center', marginBottom: '50px', fontSize: '2.5rem' }}
                    >
                        Beyond Coding
                    </motion.h2>

                    <div className="hobbies-grid">
                        {hobbies.map((hobby, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="hobby-card glass-card"
                            >
                                <span className="hobby-icon">{hobby.icon}</span>
                                <h3>{hobby.name}</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{hobby.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Certificates;
