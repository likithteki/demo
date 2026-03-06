"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Shield,
    ArrowRight,
    Eye,
    Zap,
    Lock,
    Target,
    Activity,
    ShieldCheck,
    BarChart3,
    Globe,
    Cpu,
    Search,
    Fingerprint,
    Terminal,
    PieChart,
    AlertTriangle
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function SOCPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="lg:w-1/2">
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Security Operations <br />
                            <span className="text-[#f08a30]">Center (SOC)</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10 font-medium">
                            Proactive Managed Detection and Response (MDR). We identify and neutralize adversaries before they cause material impact to your business.
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 transition-all duration-300">
                            Request a Free SOC Assessment ⮕
                            </Link>
                            <Link href="#capabilities" className="px-8 py-4 text-[#1e3a8a] font-bold hover:text-[#f08a30] transition-colors flex items-center gap-2">
                                Explore SOC <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:w-1/2 relative aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group"
                    >
                        <img
                            src="/images/professional/analyst_tablet.png"
                            alt="SOC Analyst Intelligence"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* Tactical Capabilities */}
                <div id="capabilities" className="mb-32 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50/20 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] tracking-tight mb-6 leading-tight italic">Beyond Prevention: Active Hunting</h3>
                        <p className="text-slate-600 text-lg font-medium">Our SOC doesn't just block it hunts. We use global threat intelligence and behavioral analytics to stay ahead of zero-day exploits and advanced persistent threats (APTs).</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20 relative z-10">
                        <div className="order-2 lg:order-1 relative aspect-video rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group">
                            <img
                                src="/images/professional/hacker_research.png"
                                alt="Ethical Hacking Research"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-[#1e3a8a]/10"></div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-8">
                            <h4 className="text-2xl font-black text-[#1e3a8a] italic">Offensive Mindset, <br /> Defensive Results</h4>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                By simulating high-fidelity attack vectors in our isolated research labs, we develop custom detection rules that identify latent threats before they manifest as operational incidents.
                            </p>
                            <div className="flex gap-4">
                                <div className="px-6 py-3 bg-blue-50 border border-blue-100 rounded-xl text-blue-900 text-xs font-black uppercase tracking-widest">Live Threat Intel</div>
                                <div className="px-6 py-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-900 text-xs font-black uppercase tracking-widest">Custom SIEM Rules</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: Target, title: "Threat Hunting", desc: "Proactive searching for indicators of compromise that bypass traditional defenses." },
                            { icon: Activity, title: "Behavioral Analysis", desc: "Identifying anomalous user and entity behavior to detect insider threats or hijacked accounts." },
                            { icon: Search, title: "Forensic Audit", desc: "Deep-dive analysis of security incidents to understand the 'how' and 'why' of an attack." },
                            { icon: Zap, title: "Rapid Response", desc: "Coordinated incident response to isolate, contain, and remediate threats in real-time." }
                        ].map((cap, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white p-10 rounded-3xl border border-slate-200 hover:border-[#f08a30]/50 hover:shadow-[0_20px_40px_rgba(30,58,138,0.1)] transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -z-10 group-hover:bg-blue-50 transition-colors"></div>
                                <cap.icon className="w-12 h-12 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[#1e3a8a] transition-colors italic">{cap.title}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed font-medium">{cap.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* The MDR Flow */}
                <div className="mb-32 bg-slate-50 rounded-[4rem] p-12 md:p-24 border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-full lg:w-3/4 h-full bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.05)_0,transparent_50%)]" />

                    <div className="relative z-10 flex flex-col lg:flex-row gap-20">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="flex-1"
                        >
                            <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-6">Strategic Framework</h2>
                            <h3 className="text-4xl md:text-5xl font-black text-[#1e3a8a] mb-8 leading-tight italic">The Predictive <br />Defense Cycle</h3>
                            <p className="text-slate-600 mb-12 text-lg leading-relaxed font-medium">We transform millions of raw logs into high-fidelity, actionable security signals through a continuous process of ingestion, enrichment, and validation.</p>

                            <div className="space-y-6">
                                {[
                                    { label: "Data Ingestion", val: "Logs, Telemetry, Cloud APIs" },
                                    { label: "AI Enrichment", val: "Global Threat Intelligence Feeds" },
                                    { label: "Deep Analysis", val: "Behavioral Analytics & AI Models" },
                                    { label: "Guided Remediation", val: "Containment & Eradication Strategy" }
                                ].map((step, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1, duration: 0.4 }}
                                        className="flex items-center gap-6 group"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-[#1e3a8a] text-xl font-black group-hover:bg-[#1e3a8a] group-hover:text-white group-hover:border-[#1e3a8a] transition-all duration-300">{i + 1}</div>
                                        <div>
                                            <div className="text-slate-900 font-bold text-lg">{step.label}</div>
                                            <div className="text-xs text-[#f08a30] uppercase font-black tracking-widest">{step.val}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <div className="w-full lg:w-[450px] shrink-0 bg-white rounded-3xl border-4 border-white shadow-2xl p-4 overflow-hidden group">
                            <div className="h-full w-full rounded-2xl overflow-hidden relative aspect-square">
                                <img
                                    src="/images/professional/server_specialist.png"
                                    alt="Expert Analysis"
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/60 flex flex-col justify-end p-8">
                                    <p className="text-[#f08a30] font-black text-xs uppercase tracking-[0.2em] mb-2">Active Surveillance</p>
                                    <h4 className="text-white font-bold text-xl leading-tight italic">Expert Analysts On-Guard 24/7/365</h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="bg-[#1e3a8a] rounded-[4.5rem] p-16 md:p-32 relative overflow-hidden text-center group">
                    <img src="/images/home/modern_server_room.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Server Room" />
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <DotGrid className="opacity-40" />
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-tight italic">Your Global Security <br /> <span className="text-[#f08a30]">Shield is Here.</span></h2>
                        <p className="text-blue-100/90 text-xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">Don't wait for your perimeter to show signs of breach. Deploy Nexacore's Managed SOC today and neutralize threats at the point of origin.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-12 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl hover:bg-blue-50 transition-all hover:scale-105 shadow-2xl">
                                Request a SOC Consultation ⮕
                            </Link>
                            <Link href="/services/vapt" className="px-12 py-6 bg-transparent border-2 border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-all">
                                Explore VAPT Services
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
