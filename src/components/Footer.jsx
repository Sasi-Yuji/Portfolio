import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Github, Mail, Code2, Instagram } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

const Footer = () => {
    const footerRef = useRef(null);
    const isInView = useInView(footerRef, { once: true, amount: 0.1 });

    const socialLinks = [
        { icon: <Linkedin size={18} />, href: 'https://www.linkedin.com/in/sasikumar-r-23994228b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', label: 'LinkedIn' },
        { icon: <Github size={18} />, href: 'https://github.com/Sasi-Yuji', label: 'GitHub' },
        { icon: <Instagram size={18} />, href: 'https://www.instagram.com/melo_mane.18?igsh=MWxiaXV2N3h6NnBwMw==', label: 'Instagram' },
        { icon: <Mail size={18} />, href: 'mailto:kumarsasi9081@gmail.com', label: 'Email' },
    ];

    const renderLetters = (word, startIndex = 0) =>
        [...word].map((char, i) => (
            <motion.span
                key={i}
                className="inline-block"
                initial={{ y: '105%', opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: '105%', opacity: 0 }}
                transition={{
                    duration: 2.0,
                    ease: EASE,
                    delay: 0.3 + (startIndex + i) * 0.16,
                }}
                whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE } }}
            >
                {char === ' ' ? '\u00A0' : char}
            </motion.span>
        ));

    return (
        <footer ref={footerRef} className="py-16 md:py-24 bg-primary border-t border-white/5 relative overflow-hidden">
            <div className="main-container relative z-10">
                {/* Animated Thank You & Tapes */}
                <div className="flex flex-col items-center text-center mb-16 md:mb-20">
                    <h2
                        className="text-6xl sm:text-7xl md:text-8xl font-normal tracking-[-0.045em] leading-[0.9] text-[#0d1115] overflow-hidden py-1"
                        style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                        <span>{renderLetters('Thank', 0)}</span>
                        <span className="inline-block w-[0.22em]" />
                        <em className="italic tracking-[-0.06em]">{renderLetters('You', 5)}</em>
                    </h2>

                    <div
                        className="flex flex-col items-center mt-4 md:mt-5 text-xl sm:text-2xl md:text-4xl leading-none tracking-[-0.03em]"
                        style={{ fontFamily: "'Instrument Serif', Georgia, serif" }}
                    >
                        <motion.span
                            initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
                            animate={isInView ? { clipPath: 'inset(-20% -2% -20% -2%)' } : { clipPath: 'inset(-20% 100% -20% 0)' }}
                            transition={{ duration: 1.9, ease: EASE, delay: 1.7 }}
                            whileHover={{ rotate: -3, x: -4, y: -2 }}
                            className="relative inline-block px-4 py-1.5 text-white -rotate-[1.6deg] -translate-x-2 cursor-default"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 -z-10"
                                style={{
                                    backgroundColor: '#1f78d1',
                                    clipPath: 'polygon(0 4%,1.2% 0,98.6% 3%,100% 0,99.2% 30%,100% 58%,98.8% 100%,1.6% 97%,0 100%,.9% 64%,0 34%)',
                                }}
                            />
                            Looking Forward to
                        </motion.span>
                        <motion.span
                            initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
                            animate={isInView ? { clipPath: 'inset(-20% -2% -20% -2%)' } : { clipPath: 'inset(-20% 100% -20% 0)' }}
                            transition={{ duration: 1.9, ease: EASE, delay: 2.5 }}
                            whileHover={{ rotate: 1.6, x: 4, y: -2 }}
                            className="relative inline-block px-4 py-1.5 mt-1 text-white rotate-[0.5deg] translate-x-1 cursor-default"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 -z-10"
                                style={{
                                    backgroundColor: '#0d1115',
                                    clipPath: 'polygon(0 4%,1.2% 0,98.6% 3%,100% 0,99.2% 30%,100% 58%,98.8% 100%,1.6% 97%,0 100%,.9% 64%,0 34%)',
                                }}
                            />
                            Connect with You!
                        </motion.span>
                    </div>
                </div>

                {/* Original Footer Brand & Socials */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-16">
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h2 className="text-4xl font-black text-gradient mb-4 tracking-tighter">
                            {'<'}SASI{' />'}
                        </h2>
                        <p className="text-highlight/50 text-xs md:text-sm font-bold tracking-wide flex flex-col md:flex-row items-center gap-2 md:gap-3">
                            <span className="flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full border border-accent/20">
                                <Code2 size={16} className="text-accent" />
                                Full Stack Specialist
                            </span>
                            <span className="hidden md:block text-accent/30">|</span>
                            <span className="text-highlight/30">Crafting High-Performance Solutions</span>
                        </p>
                    </div>

                    <div className="flex gap-4 md:gap-6">
                        {socialLinks.map((social, index) => (
                            <a
                                key={index}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-white shadow-xl shadow-accent/5 border border-accent/5 flex items-center justify-center text-highlight/60 hover:text-white hover:bg-accent hover:border-accent hover:-translate-y-2 transition-all duration-500 group"
                                aria-label={social.label}
                            >
                                {React.cloneElement(social.icon, { size: 20, className: "group-hover:scale-110 transition-transform" })}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-highlight/5 gap-8">
                    <p className="text-highlight/30 text-[10px] font-black uppercase tracking-[0.2em] text-center md:text-left">
                        &copy; {new Date().getFullYear()} Sasikumar R. <span className="hidden md:inline">|</span> <span className="text-accent/40">Architecting the Future</span>
                    </p>
                    <div className="flex items-center gap-2.5 text-highlight/40 text-[10px] font-black uppercase tracking-[0.2em]">
                        <span>Designed &amp; Developed by</span>
                        <motion.span
                            initial={{ clipPath: 'inset(-20% 100% -20% 0)' }}
                            animate={isInView ? { clipPath: 'inset(-20% -10% -20% 0)' } : { clipPath: 'inset(-20% 100% -20% 0)' }}
                            transition={{ duration: 3.8, ease: [0.55, 0.1, 0.35, 1], delay: 1.6 }}
                            className="normal-case tracking-normal text-2xl md:text-3xl font-semibold text-highlight leading-none px-1"
                            style={{ fontFamily: "'Caveat', 'Segoe Script', 'Brush Script MT', cursive" }}
                        >
                            Sasikumar R
                        </motion.span>
                    </div>
                </div>
            </div>

            {/* Ambient Background Glow */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        </footer>
    );
};

export default Footer;
