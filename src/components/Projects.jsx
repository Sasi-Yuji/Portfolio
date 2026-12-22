import React from 'react';
import { ScrollableHeroPortfolio } from '@/components/ui/scrollable-hero-portfolio';
import hrmImg from '../assets/HRM.png';
import infoImg from '../assets/info.png';
import ecommerceImg from '../assets/e-commerce.png';
import knowLawImg from '../assets/know law.png';
import budgetImg from '../assets/budget.png';
import workingAvatar from '../assets/working_Avatar.png';

const PROJECTS = [
    {
        title: "Crewly – HRM System",
        subtitle: "Enterprise HRM",
        description: "Enterprise-grade HRM with Role-Based Access Control and real-time Socket.IO modules for task tracking and leave management.",
        techStack: ["MERN", "Socket.IO", "RBAC", "Tailwind"],
        liveLink: "https://hrm-rykg.onrender.com",
        githubLink: "https://github.com/Sasi-Yuji",
        image: hrmImg,
        color: "#0B4619",
    },
    {
        title: "InfoLexus Portal",
        subtitle: "Corporate Portal",
        description: "High-performance corporate web portal featuring complex Framer Motion animations and secure Nodemailer integrations.",
        techStack: ["React", "Express", "Framer Motion", "Multer"],
        liveLink: "https://infolexus.com/",
        githubLink: "https://github.com/Sasi-Yuji",
        image: infoImg,
        color: "#50C878",
    },
    {
        title: "Vintage E-Commerce",
        subtitle: "Full-Stack Store",
        description: "Retro-themed full-stack shopping application with a dedicated Admin Dashboard and Redux state management.",
        techStack: ["React", "Redux", "Express", "MongoDB"],
        liveLink: "https://e-commerce-hwih.onrender.com",
        githubLink: "https://github.com/Sasi-Yuji",
        image: ecommerceImg,
        color: "#1B4332",
    },
    {
        title: "Know-Your-Laws",
        subtitle: "Social Impact Platform",
        description: "Social impact platform providing simplified legal guidance for small businesses and everyday citizens.",
        techStack: ["MERN", "Responsive UI", "REST API"],
        liveLink: "https://know-your-laws-1.onrender.com",
        githubLink: "https://github.com/Sasi-Yuji",
        image: knowLawImg,
        color: "#2D6A4F",
    },
    {
        title: "Budget Tracker",
        subtitle: "FinTech Dashboard",
        description: "Financial dashboard featuring transaction analytics, interactive data visualization, and PDF export capabilities.",
        techStack: ["React", "Chart.js", "State Management"],
        liveLink: "https://personalbudgettracker-hazel.vercel.app/",
        githubLink: "https://github.com/Sasi-Yuji",
        image: budgetImg,
        color: "#40916C",
    },
];

const Projects = () => {
    return (
        <section id="projects" className="relative">
            <ScrollableHeroPortfolio
                brand="Sasikumar R"
                edition="Projects"
                coverLabel="Projects · Full-Stack"
                eyebrow="Interactive Showcase"
                headline="My"
                headlineAccent="Projects."
                intro="Five full-stack projects collected in one interactive book."
                scrollHint="Scroll to open the book"
                year="2026"
                theme="light"
                backAvatar={workingAvatar}
                projects={PROJECTS}
            />
        </section>
    );
};

export default Projects;
