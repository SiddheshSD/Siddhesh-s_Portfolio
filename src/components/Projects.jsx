import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import '../styles/projects.css';

const projects = [
    {
        title: "ABAMS",
        description: "AI Based Academic Monitoring System",
        tech: ["Python", "Node.js", "MongoDB", "React.js", "Hugging Face", "Socket.io"],
        image: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        github: "https://github.com/SiddheshSD/ABAMS",
        category: "In Progress"
    },
    {
        title: "EDITH AI Assistant",
        description: "An AI assistant that can help you with your daily tasks.",
        tech: ["Python", "Ollama", "TTS", "STT", "Hugging Face", "Socket.io"],
        image: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        github: "https://github.com/SiddheshSD/EDITH_AI_ASSISTANT",
        category: "In Progress"
    },
    {
        title: "AssignHub",
        description: "An mobile application for managing assignments for collage/school students.",
        tech: ["ExpoGo", "JavaScript", "Expo"],
        image: "linear-gradient(135deg, #1a1c2c 0%, #4a192c 100%)",
        github: "https://github.com/SiddheshSD/Assignment_Manager",
        category: "Big Projects"
    },
    {
        title: "Hand Gesture Control",
        description: "A PC software that can control your device using hand gestures.",
        tech: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI"],
        image: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
        github: "https://github.com/SiddheshSD/GestureControl_python",
        category: "Big Projects"
    },
    {
        title: "3D PacMan Game",
        description: "A 3D PacMan game using Unity.",
        tech: ["UnityHub", "C#", "Unity"],
        image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        github: "https://github.com/SiddheshSD/3D_PacMan_Unity",
        category: "Big Projects"
    },
    {
        title: "Task Manager",
        description: "A task manager application for managing tasks.",
        tech: ["Next.js", "Supabase", "Stripe"],
        image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        github: "https://github.com/SiddheshSD/Hackathon_UI_UX",
        demo: "https://task-manager-red-seven-87.vercel.app/",
        category: "Beginner Projects"
    },
    {
        title: "Calculator Web App",
        description: "A calculator web application for calculating tasks.",
        tech: ["HTML", "CSS", "JavaScript"],
        image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        github: "https://github.com/SiddheshSD/Calculator_Beginner_Project",
        demo: "https://calculator-beginner-project.vercel.app/",
        category: "Beginner Projects"
    }
];

import { useState } from 'react';

const Projects = () => {
    const [activeTab, setActiveTab] = useState("Big Projects");
    const tabs = ["In Progress", "Big Projects", "Beginner Projects"];

    const filteredProjects = projects.filter(project => project.category === activeTab);

    return (
        <section id="projects" className="projects section-padding">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="gradient-text"
                    style={{ display: 'block', textAlign: 'center', marginBottom: '40px', fontSize: '2.5rem' }}
                >
                    Featured Projects
                </motion.h2>

                <div className="tabs-container">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <motion.div
                    layout
                    className="projects-grid"
                >
                    {filteredProjects.map((project, index) => (
                        <motion.div
                            layout
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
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
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
