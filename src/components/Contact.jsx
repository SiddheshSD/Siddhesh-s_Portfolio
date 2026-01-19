import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter, FaInstagram } from 'react-icons/fa';
import { AiFillInstagram } from "react-icons/ai";
import '../styles/contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        alert('Message sent! (Simulation)');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="contact section-padding">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="gradient-text"
                    style={{ display: 'block', textAlign: 'center', marginBottom: '50px', fontSize: '2.5rem' }}
                >
                    Get In Touch
                </motion.h2>

                <div className="contact-wrapper">
                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                className="form-input"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="form-input"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <textarea
                                name="message"
                                placeholder="Your Message"
                                required
                                className="form-input"
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Send Message
                        </button>
                    </motion.form>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="social-links"
                    >
                        <a href="https://github.com/SiddheshSD" className="social-btn"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/siddhesh-dicholkar/" className="social-btn"><FaLinkedin /></a>
                        <a href="https://instagram.com/siddhesh_005" className="social-btn"><AiFillInstagram /></a>
                        <a href="mailto:siddheshdicholkar2005@gmail.com" className="social-btn"><FaEnvelope /></a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
