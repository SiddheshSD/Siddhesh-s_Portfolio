import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/projects.css';

const projects = [
    {
        title: "AI Task Manager",
        description: "An intelligent task management application that uses NLP to categorize and prioritize tasks automatically.",
        tech: ["React", "Node.js", "OpenAI API", "MongoDB"],
        image: "linear-gradient(135deg, #1a1c2c 0%, #4a192c 100%)", // Placeholder gradient
        github: "#",
        demo: "#"
    },
    {
        title: "E-Commerce Dashboard",
        description: "A comprehensive dashboard for managing products, orders, and analytics with real-time data visualization.",
        tech: ["Next.js", "TypeScript", "Prisma", "Chart.js"],
        image: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        github: "#",
        demo: "#"
    },
    {
        title: "Social Media App",
        description: "A full-featured social platform with real-time messaging, notifications, and media sharing capabilities.",
        tech: ["React Native", "Firebase", "Redux"],
        image: "linear-gradient(135deg, #12c2e9 0%, #c471ed 50%, #f64f59 100%)",
        github: "#",
        demo: "#"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="projects section-padding">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="gradient-text"
                    style={{ display: 'block', textAlign: 'center', marginBottom: '60px', fontSize: '2.5rem' }}
                >
                    Featured Projects
                </motion.h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="project-card glass-card"
                        >
                            <div
                                className="project-image"
                                style={{ background: project.image }}
                            >
                                {/* In a real app, use an <img> tag here */}
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tech">
                                    {project.tech.map((tech, idx) => (
                                        <span key={idx} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="btn-icon" title="View Code"><FaGithub /></a>
                                    <a href={project.demo} className="btn-icon" title="View Demo"><FaExternalLinkAlt /></a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
