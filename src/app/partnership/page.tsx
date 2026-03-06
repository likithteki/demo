"use client";

import { motion } from "framer-motion";
import { Handshake, Target, Rocket, ShieldCheck, ArrowRight, Users, Briefcase, Zap } from "lucide-react";
import Link from "next/link";

export default function PartnershipPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* 1. Hero Section */}
                <section className="mb-32">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1e3a8a] text-xs font-black mb-8 uppercase tracking-widest">
                                Global Partnership Program
                            </div>
                            <h1 className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 leading-[1.1] italic">
                                Elevate Your <br />
                                <span className="text-[#f08a30]">Strategic Impact</span>
                            </h1>
                            <p className="text-slate-600 leading-relaxed text-xl font-medium mb-10 max-w-xl">
                                Join NexaCore's elite ecosystem of technology leaders and strategic consultants. Together, we architect the future of digital trust.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-6">
                                <Link href="/contact" className="px-10 py-5 bg-[#1e3a8a] text-white font-black rounded-2xl shadow-xl hover:bg-blue-800 transition-all flex items-center justify-center gap-3">
                                    Become a Partner <ArrowRight className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="lg:w-1/2 relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group"
                        >
                            <img
                                src="/images/professional/team_collaboration.png"
                                alt="Partnership Collaboration"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                        </motion.div>
                    </div>
                </section>

                {/* 2. Professional Commitment Section */}
                <section className="mb-32 p-12 md:p-24 rounded-[4rem] bg-slate-50 border border-slate-100 relative overflow-hidden text-center group">
                    <img src="/images/professional/global_hq.png" className="absolute inset-0 w-full h-full object-cover opacity-[0.03] grayscale group-hover:scale-110 transition-transform duration-1000" alt="Global Headquarters" />
                    <div className="max-w-4xl mx-auto relative z-10">
                        <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Our Commitment</span>
                        <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic leading-none">Unwavering Professional Integrity</h2>
                        <p className="text-xl text-slate-500 font-medium mb-12 max-w-3xl mx-auto">
                            At NexaCore, partnership is more than a contract. It's a commitment to technical excellence, radical transparency, and shared success. We empower our partners with deep technical intelligence and offensive-minded research to provide unmatched value to their clients.
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { title: "Technical Excellence", desc: "Access to veteran security engineers and offensive research methodologies.", icon: <Zap className="w-8 h-8" /> },
                                { title: "Transparency", desc: "Open communication and collaborative incident response frameworks.", icon: <ShieldCheck className="w-8 h-8" /> },
                                { title: "Shared Growth", desc: "Scalable revenue streams and strategic market positioning.", icon: <Rocket className="w-8 h-8" /> }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm transition-all hover:border-[#f08a30]/30"
                                >
                                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#1e3a8a] mx-auto mb-6">
                                        {item.icon}
                                    </div>
                                    <h4 className="text-xl font-black text-[#1e3a8a] mb-4 italic">{item.title}</h4>
                                    <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 3. Partnership Types */}
                <section className="mb-32">
                    <div className="text-center mb-24">
                        <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Engagement Models</span>
                        <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic leading-none">Partnership Frameworks</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Strategic Consultants",
                                desc: "For management consultants and advisory firms who need high-fidelity technical validation for their enterprise clients.",
                                image: "/images/professional/consultant_laptop.png",
                                icon: <Briefcase className="w-6 h-6" />
                            },
                            {
                                title: "Technology Partners",
                                desc: "Integrating NexaCore's offensive intelligence into your software ecosystem for enhanced resilience.",
                                image: "/images/professional/analyst_tablet.png",
                                icon: <Handshake className="w-6 h-6" />
                            }
                        ].map((type, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.6 }}
                                className="group relative rounded-[3.5rem] overflow-hidden bg-white border border-slate-100 shadow-xl transition-all duration-500 hover:-translate-y-2"
                            >
                                <div className="h-[300px] overflow-hidden">
                                    <img src={type.image} alt={type.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
                                </div>
                                <div className="p-12 relative z-10">
                                    <div className="w-12 h-12 bg-[#1e3a8a] text-white rounded-xl flex items-center justify-center mb-6 shadow-lg">
                                        {type.icon}
                                    </div>
                                    <h3 className="text-3xl font-black text-[#1e3a8a] mb-6 tracking-tight italic">{type.title}</h3>
                                    <p className="text-slate-600 text-lg font-medium mb-8 leading-relaxed">{type.desc}</p>
                                    <Link href="/contact" className="inline-flex items-center gap-2 text-[#f08a30] font-black uppercase tracking-widest text-sm hover:translate-x-2 transition-transform">
                                        Explore Framework <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Final CTA */}
                <section className="text-center bg-[#1e3a8a] p-16 md:p-32 rounded-[5rem] relative overflow-hidden shadow-2xl group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-transparent"></div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative z-10"
                    >
                        <h2 className="text-3xl md:text-6xl font-black text-white mb-10 tracking-tighter leading-tight italic">
                            Architect Your <br />
                            <span className="text-[#f08a30]">Partnership Future</span>
                        </h2>
                        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-14 font-medium opacity-80">
                            Partner with the leaders in offensive intelligence and enterprise defense.
                        </p>
                        <Link href="/contact" className="inline-block px-14 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-105">
                            Apply for Partnership
                        </Link>
                    </motion.div>
                </section>
            </div>
        </div>
    );
}
