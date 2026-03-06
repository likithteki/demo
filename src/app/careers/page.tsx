"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Users,
    Award,
    GraduationCap,
    Clock,
    Smartphone,
    Gift,
    Briefcase,
    Shield,
    CheckCircle2
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function CareersPage() {
    return (
        <div className="bg-[#0d1b2e] min-h-screen relative overflow-hidden text-slate-300 antialiased selection:bg-cyan-500/30">
            {/* Header Dots Fade */}
            <div className="absolute top-0 left-0 w-full h-[500px] pointer-events-none">
                <DotGrid className="opacity-60" gridSize={30} dotSize={1} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0d1b2e] h-full" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 pt-32 pb-24">
                {/* Hero */}
                <div className="max-w-4xl mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8">
                            Careers at <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-black">Nexacore</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-400 leading-relaxed max-w-2xl font-medium">
                            Discover opportunities to grow in your career with our dynamic team of cybersecurity professionals.
                        </p>
                    </motion.div>
                </div>

                {/* Overview */}
                <section className="mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                        <div className="lg:col-span-4">
                            <h2 className="text-3xl font-bold text-white sticky top-32">Overview</h2>
                        </div>
                        <div className="lg:col-span-8">
                            <div className="bg-[#0b172a] p-12 rounded-[40px] border border-white/5 relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-50" />
                                <h3 className="text-2xl font-bold text-white mb-6 relative z-10">Working at Nexacore IT Solutions</h3>
                                <p className="text-lg text-slate-400 leading-relaxed mb-0 relative z-10">
                                    At Nexacore IT Solutions, you’ll be part of a dedicated team of cybersecurity professionals focused on solving complex security challenges and delivering exceptional results. Innovation drives everything we do, collaboration fuels our success, and your professional growth remains a top priority.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Join Nexacore? */}
                <section className="mb-32">
                    <div className="mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight text-center">Why Join Nexacore IT Solutions?</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Award,
                                title: "Recognition Culture",
                                desc: "Be part of a workplace that values performance, rewards achievement, and creates real opportunities for career advancement."
                            },
                            {
                                icon: GraduationCap,
                                title: "Professional Development",
                                desc: "Stay ahead in cybersecurity through continuous learning, certifications, and structured training programs."
                            },
                            {
                                icon: Users,
                                title: "Collaborative Environment",
                                desc: "Work within a supportive, high-performing team that encourages innovation, knowledge sharing, and growth."
                            },
                            {
                                icon: Clock,
                                title: "Time Off",
                                desc: "Enjoy paid time off, sick leave, and company holidays so you can recharge and maintain peak performance."
                            },
                            {
                                icon: Smartphone,
                                title: "Flexible Work Hours",
                                desc: "Work remotely with flexible hours, enabling you to maintain a healthy work–life balance without compromising productivity."
                            },
                            {
                                icon: Gift,
                                title: "Exclusive Swag Box",
                                desc: "Celebrate milestones with a curated Nexacore swag box as a token of appreciation for your contribution."
                            }
                        ].map(({ icon: Icon, title, desc }, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-[#0b172a] p-10 rounded-[32px] border border-white/5 hover:border-cyan-400/30 hover:shadow-2xl transition-all duration-300 group"
                            >
                                <div className="w-14 h-14 bg-cyan-400/5 rounded-2xl flex items-center justify-center text-cyan-400 mb-8 border border-white/5 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-500">
                                    <Icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Current Openings */}
                <section className="mb-32">
                    <div className="bg-[#0b172a] p-12 md:p-20 rounded-[48px] border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400/5 blur-[120px] rounded-full" />

                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold text-white mb-10">Current Openings</h2>

                            <div className="min-h-[200px] flex flex-col items-center justify-center text-center border-2 border-dashed border-white/5 rounded-[32px] p-8">
                                <Shield className="w-12 h-12 text-slate-700 mb-6" />
                                <p className="text-xl text-slate-400 max-w-xl mx-auto italic">
                                    "At the moment, we do not have any active job openings. <br className="hidden md:block" /> Please check back soon for future opportunities."
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footnote & CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <p className="text-slate-400 text-lg leading-relaxed mb-12">
                        Thank you for your interest in building the future of cybersecurity with us. Even if you don’t see a listed role, we’re always open to connecting with exceptional talent.
                    </p>
                    <Link
                        href="mailto:careers@nexacore.io"
                        className="inline-flex items-center gap-3 px-10 py-5 bg-blue-600 text-white font-bold rounded-2xl shadow-[0_4px_30px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:-translate-y-1 transition-all duration-300"
                    >
                        Send Your Resume <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>
            </div>

            {/* Background Blur Elements */}
            <div className="absolute top-1/4 -right-64 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 -left-64 w-[600px] h-[600px] bg-cyan-400/5 blur-[120px] rounded-full pointer-events-none" />
        </div>
    );
}
