import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaGitAlt, FaDatabase, FaDocker } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiTailwindcss, SiMongodb, SiPostgresql, SiTensorflow, SiPytorch, SiFigma } from 'react-icons/si';
import '../styles/skills.css';

const skillsData = [
    {
        category: "Full Stack",
        skills: [
            { name: "React", icon: <FaReact /> },
            { name: "Node.js", icon: <FaNodeJs /> },
            { name: "JavaScript", icon: <SiJavascript /> },
            { name: "TypeScript", icon: <SiTypescript /> },
            { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        ]
    },
    {
        category: "AI & Data Science",
        skills: [
            { name: "Python", icon: <FaPython /> },
            { name: "TensorFlow", icon: <SiTensorflow /> },
            { name: "PyTorch", icon: <SiPytorch /> },
            { name: "SQL/NoSQL", icon: <FaDatabase /> },
        ]
    },
    {
        category: "Tools & DevOps",
        skills: [
            { name: "Git", icon: <FaGitAlt /> },
            { name: "Docker", icon: <FaDocker /> },
            { name: "MongoDB", icon: <SiMongodb /> },
            { name: "PostgreSQL", icon: <SiPostgresql /> },
            { name: "Figma", icon: <SiFigma /> },
        ]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="skills section-padding">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="skills-title gradient-text"
                >
                    Technical Skills
                </motion.h2>

                <div className="skills-wrapper">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="skill-category"
                        >
                            <h3>{category.category}</h3>
                            <div className="skills-grid">
                                {category.skills.map((skill, idx) => (
                                    <motion.div
                                        key={idx}
                                        whileHover={{ scale: 1.05 }}
                                        className="skill-card"
                                    >
                                        <span className="skill-icon">{skill.icon}</span>
                                        <span className="skill-name">{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
