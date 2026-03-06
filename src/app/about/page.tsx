"use client";

import { motion } from "framer-motion";
import { Shield, Target, Zap, Search, Cpu, Globe, BarChart, Rocket, ShieldCheck, Fingerprint, Activity, Users, ZapOff, CheckCircle2, AlertCircle, Flame, GlobeLock, ArrowRight, Briefcase, Handshake } from "lucide-react";
import DotGrid from "@/components/global/DotGrid";
import Link from "next/link";

export default function AboutPage() {
    const sectionPadding = "py-24 md:py-32";

    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* 1. The Enterprise Standard Section */}
                <section className="mb-32">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <h1 className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 leading-[1.1] italic">
                                The Enterprise Standard 
                                <span className="text-[#f08a30]"> in Cyber Resilience</span>
                            </h1>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <p className="text-slate-600 leading-relaxed text-lg font-medium">
                                    NexaCore was founded to address the growing complexity of the global threat landscape. We provide enterprises with the strategic intelligence and technical precision required to maintain operational continuity.
                                </p>
                                <p className="text-slate-600 leading-relaxed text-lg font-medium">
                                    We move beyond traditional compliance. Our team of veteran researchers partners with high-growth organizations to build resilient infrastructures that can withstand sophisticated challenges.
                                </p>
                            </div>
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="lg:w-1/2 relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group"
                        >
                            <img
                                src="/images/professional/team_collaboration.png"
                                alt="Strategic IT Team Collaboration"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                        </motion.div>
                    </div>
                </section>

                {/* Imagery Break Section */}
                <section className="mb-32">
                    <div className="rounded-[4rem] overflow-hidden h-[500px] relative border-8 border-white shadow-2xl">
                        <img
                            src="/images/professional/server_specialist.png"
                            alt="Data Center Excellence"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20"></div>
                        <div className="absolute bottom-12 left-12">
                            <h3 className="text-white text-3xl font-black tracking-tighter">Certified Infrastructure <br /> Experts</h3>
                        </div>
                    </div>
                </section>

                {/* 2. Mission & Vision Cards */}
                <section className="mb-32 relative">
                    <div className="absolute -left-24 top-0 w-96 h-96 bg-blue-50/30 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                        {[
                            {
                                label: "Our Mission",
                                title: "Ensuring Global Resilience.",
                                desc: "We empower organizations with the technical foresight and transparent intelligence necessary to secure the foundations of modern commerce.",
                                icon: <Rocket className="w-8 h-8" />,
                                image: "/images/professional/consultant_laptop.png"
                            },
                            {
                                label: "Our Vision",
                                title: "The Architecture of Trust.",
                                desc: "To be the defining partner for enterprises that demand absolute security posture excellence and technical integrity.",
                                icon: <ShieldCheck className="w-8 h-8" />,
                                image: "/images/professional/analyst_tablet.png"
                            }
                        ].map((box, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="bg-slate-50 border border-slate-100 p-12 md:p-16 rounded-[3.5rem] hover:shadow-xl transition-all duration-500 group relative overflow-hidden flex flex-col md:flex-row gap-8"
                            >
                                <div className="flex-1">
                                    <div className="w-16 h-16 rounded-2xl bg-white text-[#1e3a8a] flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#1e3a8a] group-hover:text-white transition-colors">
                                        {box.icon}
                                    </div>
                                    <h4 className="text-xs font-black text-[#f08a30] mb-4 uppercase tracking-[0.3em]">{box.label}</h4>
                                    <h3 className="text-[#1e3a8a] text-2xl md:text-3xl font-black leading-tight mb-6 tracking-tighter">{box.title}</h3>
                                    <p className="text-slate-600 text-sm leading-relaxed font-medium">{box.desc}</p>
                                </div>
                                <div className="w-full md:w-32 h-48 md:h-auto rounded-3xl overflow-hidden shrink-0 border-4 border-white shadow-sm group-hover:scale-105 transition-transform duration-500">
                                    <img src={box.image} alt={box.title} className="w-full h-full object-cover" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 3. The NexaCore Difference */}
                <section className="mb-32 p-12 md:p-24 rounded-[4rem] bg-slate-50 border border-slate-100 relative overflow-hidden shadow-sm">
                    <div className="max-w-4xl mb-20">
                        <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Strategic Advantage</span>
                        <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter leading-none">The NexaCore Difference</h2>
                        <p className="text-xl text-slate-500 font-medium">Why market leaders choose NexaCore for their most critical security requirements.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Traditional */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-12 rounded-[3.5rem] bg-white border border-slate-100 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500"
                        >
                            <h4 className="text-xl font-black text-slate-400 mb-10 flex items-center gap-3">
                                <ZapOff className="w-5 h-5" /> Traditional Security Firms
                            </h4>
                            <ul className="space-y-6">
                                {[
                                    "Generic compliance checklists without technical depth.",
                                    "Automated scanning tools providing low-impact noise.",
                                    "Junior associates assigned to complex environments.",
                                    "Delayed reporting cycles with lack of guidance."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-slate-400">
                                        <AlertCircle className="w-5 h-5 mt-1 shrink-0" />
                                        <p className="text-base font-bold">{item}</p>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* NexaCore */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-12 rounded-[3.5rem] bg-[#1e3a8a] border border-blue-900 shadow-2xl relative text-white"
                        >
                            <div className="absolute -top-4 -right-4 px-6 py-2 bg-[#f08a30] text-white font-black text-xs uppercase tracking-widest rounded-xl shadow-lg">Elite Standard</div>
                            <h4 className="text-xl font-black text-[#f08a30] mb-10 flex items-center gap-3">
                                <Activity className="w-5 h-5" /> NexaCore Intelligence
                            </h4>
                            <ul className="space-y-6">
                                {[
                                    "Offensive-minded research targeting structural flaws.",
                                    "Executive briefings with high-impact remediation.",
                                    "Strategic access to veteran security engineers.",
                                    "Real-time intelligence and proactive 24/7 support."
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-white">
                                        <CheckCircle2 className="w-5 h-5 mt-1 shrink-0 text-[#f08a30]" />
                                        <p className="text-base font-bold">{item}</p>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>
                </section>

                {/* 4. Strategic Methodology */}
                <section className="mb-32">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Tactical Excellence</span>
                        <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic leading-none">Strategic Methodology</h2>
                        <p className="text-xl text-slate-500 max-w-3xl mx-auto font-medium">Security integrated into the operational DNA of your enterprise.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { step: "01", title: "Offensive Assessment", desc: "Technical evaluations to identify logical flaws and architectural vulnerabilities missed by automated scanners.", icon: <Target className="w-8 h-8" /> },
                            { step: "02", title: "Strategic Briefing", desc: "We transform technical findings into high-fidelity intelligence prioritized by business impact.", icon: <Search className="w-8 h-8" /> },
                            { step: "03", title: "Operational Resilience", desc: "Strategic partnership to implement zero-trust protocols and continuous monitoring systems.", icon: <Zap className="w-8 h-8" /> }
                        ].map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="relative group p-12 bg-white border border-slate-100 rounded-[3.5rem] hover:border-[#f08a30]/30 hover:shadow-xl transition-all duration-700 flex flex-col h-full"
                            >
                                <div className="text-8xl font-black text-slate-100 absolute top-10 right-12 group-hover:text-[#f08a30]/10 transition-colors select-none tracking-tighter">{m.step}</div>
                                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-[#1e3a8a] mb-12 group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-500">
                                    {m.icon}
                                </div>
                                <h4 className="text-2xl font-black text-[#1e3a8a] mb-6 tracking-tight">{m.title}</h4>
                                <p className="text-slate-500 leading-relaxed text-sm font-medium flex-grow">{m.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 5. Core Foundations */}
                <section className="mb-32">
                    <div className="text-center mb-24">
                        <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Operating Principles</span>
                        <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic leading-none">Core Foundations</h2>
                        <p className="text-xl text-slate-500 font-medium">The values that define our approach to enterprise security.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Radical Integrity", icon: <Shield className="w-8 h-8" />, desc: "We report technical facts with complete transparency, ensuring absolute client trust." },
                            { title: "Enterprise-First", icon: <Briefcase className="w-8 h-8" />, desc: "Our solutions are designed for the scale and complexity of global organizations." },
                            { title: "Deep Research", icon: <Search className="w-8 h-8" />, desc: "We invest heavily in proactive research to anticipate the next generation of threats." },
                            { title: "Strategic Defense", icon: <Handshake className="w-8 h-8" />, desc: "We partner with our clients to build sustainable, long-term security resilience." }
                        ].map((val, idx) => (
                            <div key={idx} className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-500 text-center group">
                                <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center text-[#1e3a8a] mx-auto mb-10 shadow-sm transition-transform group-hover:scale-110">{val.icon}</div>
                                <h4 className="text-2xl font-black text-[#1e3a8a] mb-4 tracking-tight">{val.title}</h4>
                                <p className="text-slate-500 text-sm leading-relaxed font-medium">{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. Global Presence & Coverage */}
                <section className="mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center bg-slate-50 p-12 md:p-24 rounded-[4rem] border border-slate-100 overflow-hidden relative">
                        <div className="absolute -right-24 -bottom-24 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl pointer-events-none"></div>
                        <div className="relative z-10">
                            <span className="text-xs font-black text-[#f08a30] uppercase tracking-[0.3em] mb-6 block">Global Presence</span>
                            <h2 className="text-3xl md:text-6xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic leading-none">Strategic Reach</h2>
                            <p className="text-xl text-slate-500 font-medium mb-12">
                                Headquartered in Chennai, India, we support organizations across North America, Europe, and Asia-Pacific.
                            </p>
                            <div className="space-y-8">
                                <div className="flex items-start gap-6 group">
                                    <div className="w-16 h-16 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shrink-0 group-hover:border-[#f08a30]/50 transition-colors shadow-sm">
                                        <Shield className="w-8 h-8 text-[#1e3a8a]" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-black text-[#1e3a8a] mb-2 italic">Corporate Headquarters</h4>
                                        <p className="text-slate-600 font-bold text-sm">35, South Sivan Koil Street, <br />Vadapalani, Chennai 26</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="h-[500px] w-full bg-white rounded-[3rem] border-8 border-white overflow-hidden relative group shadow-2xl">
                            <img
                                src="/images/professional/global_hq.png"
                                alt="NexaCore Global Headquarters"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-[#1e3a8a]/10"></div>
                            <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-sm rounded-2xl border border-white/20 shadow-xl translate-y-2 group-hover:translate-y-0 transition-transform">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#1e3a8a] rounded-xl flex items-center justify-center text-white shrink-0">
                                        <GlobeLock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-[#f08a30] mb-1">Chennai Operations</div>
                                        <div className="text-[#1e3a8a] font-black text-sm uppercase">Regional Intelligence Hub</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 7. B2B CTA Section */}
                <section className="text-center bg-[#1e3a8a] p-16 md:p-32 rounded-[5rem] relative overflow-hidden shadow-2xl group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Pattern" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-transparent"></div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative z-10"
                    >
                        <h2 className="text-3xl md:text-6xl font-black text-white mb-10 tracking-tighter leading-tight italic">
                            Ready to Secure <br />
                            <span className="text-[#f08a30]">Your Enterprise?</span>
                        </h2>
                        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-14 font-medium opacity-80">
                            Join the world's most innovative organizations in building a more resilient digital future with NexaCore.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-8 justify-center">
                            <Link href="/contact" className="px-14 py-6 bg-white text-[#1e3a8a] font-bold rounded-2xl shadow-xl hover:bg-slate-50 hover:shadow-2xl transition-all hover:-translate-y-1 flex items-center justify-center gap-3">
                                Book Consultation <ArrowRight className="w-6 h-6" />
                            </Link>
                            <Link href="/services/vapt" className="px-14 py-6 bg-transparent border-2 border-white/20 text-white font-bold rounded-2xl hover:bg-white/10 hover:-translate-y-1 transition-all">
                                View Solutions
                            </Link>
                        </div>
                    </motion.div>
                </section>
            </div>
        </div>
    );
}
