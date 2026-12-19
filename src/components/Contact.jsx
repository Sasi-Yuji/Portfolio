import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { PaperPlane } from '@/components/ui/paper-plane';

// Using FormSubmit.co for zero-backend, zero-config email delivery
const Contact = () => {
    const contactInfo = [
        { icon: <Mail size={22} />, title: 'Email', value: 'kumarsasi9081@gmail.com', href: 'mailto:kumarsasi9081@gmail.com' },
        { icon: <Phone size={22} />, title: 'Phone', value: '+91 9566726011', href: 'tel:+919566726011' },
        { icon: <MapPin size={22} />, title: 'Location', value: 'Coimbatore, India', href: null },
    ];

    const handleSubmit = async (data) => {
        try {
            const response = await fetch("https://formsubmit.co/ajax/kumarsasi9081@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    "Full Name": data.name || "Visitor",
                    "Email Address": data.email,
                    "Subject": "New Portfolio Letter",
                    "Message": data.message,
                    "_subject": `New Portfolio Message from ${data.name || data.email}`,
                    "_template": "table",
                    "_captcha": "false"
                })
            });

            const result = await response.json();
            if (result.success !== "true") {
                console.error("FormSubmit Error Context:", result);
            }
        } catch (error) {
            console.error('Submission Error:', error);
        }
    };

    return (
        <section id="contact" className="py-16 md:py-24 relative overflow-hidden bg-secondary/10">
            <div className="main-container relative z-10">
                <div className="flex flex-col items-center mb-12 md:mb-20 text-center">
                    <motion.span
                        className="text-accent font-black tracking-[0.3em] uppercase text-[10px] md:text-xs mb-4"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        Communication
                    </motion.span>
                    <motion.h2
                        className="text-4xl md:text-6xl font-black"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Get In <span className="text-gradient">Touch</span>
                    </motion.h2>
                    <motion.div
                        className="w-20 md:w-32 h-2 bg-gradient-to-r from-[#0B4619] to-[#A3E635] mt-6 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                    ></motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
                    {/* Left Column: Contact Text & Info */}
                    <motion.div
                        className="lg:col-span-5 flex flex-col space-y-10 md:space-y-16"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="text-center lg:text-left">
                            <h3 className="text-2xl md:text-4xl font-black mb-6 flex flex-col md:flex-row items-center lg:items-start md:items-center gap-4 tracking-tighter">
                                <div className="p-3 rounded-2xl bg-accent text-white shadow-lg shadow-accent/20">
                                    <MessageSquare size={24} />
                                </div>
                                <span className="mt-2 md:mt-0">Let's Discuss Solutions</span>
                            </h3>
                            <p className="text-highlight/60 text-base md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                                I'm ready to bring my Full Stack experience to your next big idea.
                                Whether it's a corporate portal or a custom HRM, I build for scale.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-6 md:gap-8">
                            {contactInfo.map((info, index) => (
                                <motion.div
                                    key={index}
                                    className="flex flex-col lg:flex-row items-center lg:items-start gap-4 md:gap-6 group"
                                    whileHover={{ x: 5 }}
                                >
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl md:rounded-3xl bg-white shadow-xl shadow-accent/5 border border-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                                        {info.icon}
                                    </div>
                                    <div className="text-center lg:text-left">
                                        <p className="text-[10px] font-black text-highlight/30 uppercase tracking-[0.2em] mb-1">{info.title}</p>
                                        {info.href ? (
                                            <a href={info.href} className="text-sm md:text-lg font-black text-highlight group-hover:text-accent transition-colors break-all md:break-normal px-4 md:px-0">
                                                {info.value}
                                            </a>
                                        ) : (
                                            <span className="text-sm md:text-lg font-black text-highlight">{info.value}</span>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Paper Plane Contact Form */}
                    <motion.div
                        className="lg:col-span-7 w-full"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <PaperPlane
                            to="Sasikumar"
                            accent="#0B6E4F"
                            placeholder="Let me know how I can help..."
                            sentTitle="Message Delivered!"
                            watermark={false}
                            onSubmit={handleSubmit}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
