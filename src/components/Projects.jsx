import React, { useEffect, useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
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

const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 699px)').matches : false
    );

    useEffect(() => {
        const mql = window.matchMedia('(max-width: 699px)');
        const onChange = (e) => setIsMobile(e.matches);
        setIsMobile(mql.matches);
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
    }, []);

    return isMobile;
};

const MobileProjectsView = () => (
    <div className="bg-primary py-16 px-4 sm:px-6 text-[#0B4619]">
        <div className="max-w-lg mx-auto">
            <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-highlight/80 mb-2">
                    Interactive Showcase
                </p>
                <h2 className="text-4xl font-bold tracking-tight text-[#0B4619]">
                    My <span className="text-highlight">Projects.</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#0B4619]/75">
                    Five full-stack projects engineered end-to-end.
                </p>
            </div>

            <div className="flex flex-col gap-6">
                {PROJECTS.map((project, idx) => (
                    <article
                        key={project.title}
                        className="rounded-2xl bg-white/95 border border-[#0B6E4F]/15 shadow-sm overflow-hidden transition-transform duration-200 active:scale-[0.99]"
                    >
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B4619]/5">
                            <img
                                src={project.image}
                                alt={project.title}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                            />
                            <span className="absolute top-3 left-3 rounded-full bg-[#0B4619]/85 backdrop-blur-sm px-2.5 py-1 text-[11px] font-mono font-semibold text-white">
                                0{idx + 1} / 0{PROJECTS.length}
                            </span>
                        </div>

                        <div className="p-5">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-highlight">
                                {project.subtitle}
                            </p>
                            <h3 className="mt-1 text-xl font-bold text-[#0B4619]">
                                {project.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#0B4619]/80">
                                {project.description}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-[#0B4619] border border-[#0B6E4F]/15"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-5 flex items-center gap-3 pt-4 border-t border-[#0B6E4F]/10">
                                <a
                                    href={project.liveLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4619]"
                                >
                                    <span>Live Demo</span>
                                    <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                                <a
                                    href={project.githubLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full border border-[#0B6E4F]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0B4619] transition-colors hover:bg-primary/60"
                                >
                                    <Github className="h-3.5 w-3.5" />
                                    <span>GitHub</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </div>
);

const Projects = () => {
    const isMobile = useIsMobile();

    return (
        <section id="projects" className="relative">
            {isMobile ? (
                <MobileProjectsView />
            ) : (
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
            )}
        </section>
    );
};

export default Projects;
