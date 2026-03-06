"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldAlert, ArrowRight, CheckCircle2, Globe, Smartphone, Server } from "lucide-react";
import DotGrid from "@/components/global/DotGrid";
import VAPTTabs from "@/components/services/VAPTTabs";

export default function VAPTPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Vulnerability Assessment & <br />
                            <span className="text-[#f08a30]">Penetration Testing</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                          We  Identify, exploit, and help remediate security vulnerabilities across your entire digital ecosystem. From cloud-native web apps to legacy enterprise infrastructure.
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="#sub-services" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                View Sub Services
                            </Link>
                            <Link href="/contact" className="px-8 py-4 bg-white text-[#1e3a8a] font-bold rounded-xl border-2 border-[#1e3a8a] hover:bg-blue-50 transition-all duration-300">
                                Request a Free VAPT Consultation ⮕
                            </Link>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group"
                    >
                        <img
                            src="/images/professional/hacker_research.png"
                            alt="Offensive Security Research"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* Sub-services Selector */}
                <div id="sub-services" className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] tracking-tight">Our <span className="text-[#f08a30]">VAPT</span> Services</h3>
                    </div>

                    <div className="mb-20 relative aspect-[21/9] rounded-[4rem] overflow-hidden border-8 border-white shadow-2xl group">
                        <img
                            src="/images/services/vapt_specialist.png"
                            alt="Advanced Penetration Testing"
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/60 to-transparent flex items-center p-16">
                            <div className="max-w-md">
                                <h4 className="text-white text-3xl font-black italic mb-4">Real-World <br /> Adversary Simulation</h4>
                                <p className="text-blue-100 font-medium">We don't just find vulnerabilities; we help you understand their operational impact on your business logic.</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Web App Pentesting",
                                icon: Globe,
                                desc: "Comprehensive testing for OWASP Top 10, business logic flaws, and complex auth bypasses.",
                                link: "/services/vapt/webapp-pentesting",
                            },
                            {
                                title: "Mobile App Pentesting",
                                icon: Smartphone,
                                desc: "Offensive security for iOS and Android apps, focusing on binary analysis and data leakage.",
                                link: "/services/vapt/mobile-pentesting",
                            },
                            {
                                title: "API Pentesting",
                                icon: Server,
                                desc: "Deep-dive security audits for REST, GraphQL, and microservices architectures.",
                                link: "/services/vapt/api-pentesting",
                            }
                        ].map((service, i) => (
                            <Link key={i} href={service.link}>
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                    whileHover={{ y: -10 }}
                                    className="bg-white p-10 rounded-[2rem] border border-slate-200 hover:border-[#f08a30]/50 hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)] transition-all h-full flex flex-col group relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -z-10 group-hover:bg-blue-50 transition-colors"></div>
                                    <service.icon className="w-12 h-12 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                                    <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#1e3a8a] transition-colors">{service.title}</h3>
                                    <p className="text-slate-600 text-sm mb-8 flex-grow leading-relaxed">{service.desc}</p>
                                    <div className="flex items-center gap-2 text-[#1e3a8a] font-bold text-sm tracking-tight border-t border-slate-100 pt-6">
                                        Exploration Guide <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Methodology */}
                <div className="mb-32 bg-slate-50 rounded-[3rem] p-12 md:p-20 border border-slate-200 relative overflow-hidden">
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl"></div>

                    <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Framework</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] tracking-tight">Our Proof-of-Value Methodology</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
                        {[
                            { step: "01", title: "OSINT & Recon", desc: "Mapping your attack surface just like a real threat actor." },
                            { step: "02", title: "Threat Modeling", desc: "Identifying logic specific to your application's business constraints." },
                            { step: "03", title: "Exploitation", desc: "Manual testing for OWASP Top 10, zero-days, and complex chains." },
                            { step: "04", title: "Strategic Reporting", desc: "Actionable deliverables outlining precise remediation steps." }
                        ].map((phase, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.5 }}
                                className="bg-white p-8 rounded-2xl border border-slate-200 relative overflow-hidden group hover:border-[#1e3a8a]/30 transition-all duration-300"
                            >
                                <div className="text-6xl font-black text-slate-100 absolute -top-2 -right-2 group-hover:text-blue-50 transition-colors pointer-events-none">
                                    {phase.step}
                                </div>
                                <h4 className="text-xl font-bold text-slate-900 mb-4 relative z-10">{phase.title}</h4>
                                <p className="text-slate-600 text-sm relative z-10 leading-relaxed">{phase.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Deliverables & Capabilities */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-white p-12 rounded-[2.5rem] border-2 border-slate-100 shadow-sm relative overflow-hidden group"
                    >
                        <img src="/images/professional/consultant_laptop.png" className="absolute -right-20 -bottom-20 w-64 h-64 object-cover opacity-5 group-hover:opacity-10 transition-opacity" alt="Support" />
                        <h3 className="text-2xl font-black text-[#1e3a8a] mb-10 relative z-10">Enterprise Deliverables</h3>
                        <div className="grid grid-cols-1 gap-6 relative z-10">
                            {["Executive Intelligence Summary", "Deep-Dive Technical Analysis (PDF)", "Full Proof of Concept (PoC)", "Remediation Plan", "Complimentary Retesting"].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-5 group">
                                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-[#1e3a8a] transition-colors duration-300">
                                        <CheckCircle2 className="w-5 h-5 text-[#1e3a8a] group-hover:text-white transition-colors" />
                                    </div>
                                    <span className="text-slate-700 font-bold">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="bg-[#1e3a8a] p-12 rounded-[2.5rem] text-white relative overflow-hidden flex flex-col"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>

                        <h3 className="text-2xl font-black mb-8 relative z-10">Advanced Offensive Capabilities</h3>
                        <div className="flex flex-wrap gap-3 mb-12 relative z-10">
                            {["Red Teaming", "Cloud Perimeter", "Social Engineering", "IoT Ecosystem Audits", "Source Code Review", "Thick Client Testing"].map(tag => (
                                <span key={tag} className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-xs font-bold text-blue-100 tracking-wider">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="mt-auto relative z-10">
                            <p className="text-[#f08a30] font-black text-2xl mb-4 italic">"We don't just find bugs. We prove real business impact."</p>
                            <p className="text-blue-100/80 text-sm leading-relaxed max-w-md">Our elite team focuses on business-centric risk analysis, ensuring that high-impact vulnerabilities are prioritized over minor automated scanner noise.</p>
                        </div>
                    </motion.div>
                </div>

                {/* Final CTA */}
                <div className="text-center bg-blue-50 p-16 md:p-32 rounded-[4rem] border-2 border-blue-100 relative overflow-hidden group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                        {/* Placeholder for security lock bg if desired */}
                    </div>
                    <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 max-w-4xl mx-auto leading-tight">Ready to identify and neutralize your <span className="text-[#f08a30]">Critical Risk?</span></h3>
                    <Link href="/contact" className="inline-flex items-center gap-4 px-12 py-6 bg-[#1e3a8a] text-white font-black rounded-2xl shadow-2xl hover:bg-blue-800 transition-all duration-300 hover:-translate-y-1">
                        Request a VAPT Consultation ⮕
                    </Link>
                </div>
            </div>
        </div>
    );
}
