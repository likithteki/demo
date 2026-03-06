"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Cloud,
    ArrowRight,
    CheckCircle2,
    Shield,
    Users,
    Zap,
    Lock,
    BarChart3,
    Activity,
    Server,
    Database,
    Settings,
    Layout
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function AzurePage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl translate-y-[-20%] translate-x-[20%] opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1e3a8a] text-xs font-black mb-8 uppercase tracking-widest">
                            Azure Cloud Excellence
                        </div>
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Azure Consulting & <br />
                            <span className="text-[#f08a30]">Managed Services</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                            Architect, migrate, secure, and optimize Microsoft Azure environments with precision-driven cloud strategy and certified engineering.
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                Book Strategy Consultation
                            </Link>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                        <img
                            src="/images/professional/team_collaboration.png"
                            alt="Azure Consulting Team"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* Core Azure Capabilities */}
                <div className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Core Competencies</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tight italic">Azure Capabilities</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {[
                            { title: "Migration", icon: <Zap className="w-6 h-6" />, color: "bg-blue-600" },
                            { title: "Architecture", icon: <Layout className="w-6 h-6" />, color: "bg-[#1e3a8a]" },
                            { title: "Cost Ops", icon: <BarChart3 className="w-6 h-6" />, color: "bg-[#f08a30]" },
                            { title: "Security", icon: <Shield className="w-6 h-6" />, color: "bg-blue-700" },
                            { title: "24/7 Support", icon: <Activity className="w-6 h-6" />, color: "bg-slate-800" }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -5 }}
                                className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 text-center group hover:bg-white hover:shadow-xl transition-all"
                            >
                                <div className={`${item.color} w-12 h-12 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                                    {item.icon}
                                </div>
                                <div className="text-[#1e3a8a] font-black text-sm uppercase tracking-widest">{item.title}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Why Choose Nexacore for Azure */}
                <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 p-12 md:p-20 rounded-[4rem] bg-[#1e3a8a] text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                        <DotGrid className="opacity-40" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-6">Strategic Partnership</h2>
                        <h3 className="text-4xl font-black mb-10 tracking-tight">Why Choose Nexacore <br /> For Azure</h3>
                        <div className="space-y-8">
                            {[
                                { title: "Certified Azure Expertise", desc: "Deep experience in cloud modernization, AI integration, and enterprise analytics." },
                                { title: "Architecture-First Approach", desc: "Scalable, secure designs covering software-defined networking and identity management." },
                                { title: "Security Built-In", desc: "Entra ID configuration, Defender for Cloud integration, and workload protection." },
                                { title: "Outcome-Focused Optimization", desc: "Aligning performance, availability, and cost with your specific business goals." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-6 group">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-[#f08a30] transition-colors">
                                        <CheckCircle2 className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-black text-lg mb-2">{item.title}</h4>
                                        <p className="text-blue-100/70 text-sm leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative z-10 flex flex-col justify-center bg-white/5 p-12 rounded-[3rem] border border-white/10 backdrop-blur-sm">
                        <div className="mb-10 text-center">
                            <h3 className="text-2xl md:text-3xl font-black mb-4 italic text-[#f08a30]">"Security Built-In, <br /> Not Bolted On."</h3>
                            <p className="text-blue-100/60 font-medium">We ensure Azure adoption is secure, compliant, and strategically aligned.</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {["Azure Compute", "Blob Storage", "SDN Networking", "Entra ID"].map(tag => (
                                <div key={tag} className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] text-white font-black text-center uppercase tracking-widest hover:bg-white/10 transition-colors cursor-default">{tag}</div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* End-to-End Consulting */}
                <div className="mb-32">
                    <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tight">Enterprise Azure Consulting</h3>

                    <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group">
                            <img src="/images/professional/consultant_laptop.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Cloud Architecture" />
                            <div className="absolute inset-0 bg-[#1e3a8a]/20"></div>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-2xl font-black text-[#1e3a8a] italic">Precision Cloud Architecture</h4>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                Our consultants don't just move workloads; we re-architect them for the cloud. Utilizing Azure Landing Zones and Well-Architected Framework principles, we ensure every workload is resilient, secure, and cost-efficient.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="px-4 py-2 bg-blue-50 text-[#1e3a8a] text-[10px] font-black uppercase rounded-lg">Landing Zones</span>
                                <span className="px-4 py-2 bg-slate-50 text-slate-800 text-[10px] font-black uppercase rounded-lg">Policy as Code</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Architecture", items: ["VMs & Scale Sets", "Microsoft Entra ID", "Containers (AKS)", "Azure SQL", "Hybrid Cloud"] },
                            { title: "Migration", items: ["Readiness Eval", "Dependency Mapping", "Secure Migration", "Hybrid Config", "BCP Planning"] },
                            { title: "Managed Ops", items: ["24/7 Monitoring", "Patch Management", "Cost Governance", "Backup & DR", "Incident Response"] },
                            { title: "Strategy", items: ["Infrastructure Audit", "Compliance Review", "Zero-Trust Roadmap", "Cloud Economics"] }
                        ].map((service, i) => (
                            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 hover:border-[#f08a30]/50 transition-all shadow-sm flex flex-col">
                                <h4 className="text-xl font-black text-[#1e3a8a] mb-8 pb-4 border-b border-slate-100 italic">{service.title}</h4>
                                <ul className="space-y-4 flex-grow">
                                    {service.items.map((item, j) => (
                                        <li key={j} className="text-sm text-slate-600 flex items-center gap-3">
                                            <div className="w-1.5 h-1.5 bg-[#f08a30] rounded-full" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Consulting Process */}
                <div className="mb-32 relative">
                    <div className="absolute -right-24 top-0 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none"></div>
                    <h2 className="text-3xl font-black text-[#1e3a8a] mb-12 italic border-l-4 border-[#f08a30] pl-6">Implementation Roadmap</h2>

                    <div className="mb-16 rounded-[4rem] overflow-hidden h-[300px] relative border-8 border-white shadow-xl">
                        <img src="/images/professional/server_specialist.png" className="w-full h-full object-cover" alt="Expert Integration" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/80 to-transparent flex items-center p-12">
                            <h4 className="text-white text-3xl font-black italic">Seamless Integration <br /> Strategic Excellence</h4>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        {[
                            { title: "Discovery", desc: "Workload and posture review." },
                            { title: "Design", desc: "Structured strategy roadmap." },
                            { title: "Deploy", desc: "Native best-practice implementation." },
                            { title: "Harden", desc: "Cost and security optimization." },
                            { title: "Support", desc: "Stability & continuous improvement." }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-lg transition-all group"
                            >
                                <div className="text-4xl font-black text-[#1e3a8a]/10 group-hover:text-[#f08a30]/20 mb-4 transition-colors tracking-tighter">{i + 1}</div>
                                <div className="text-[#1e3a8a] font-black mb-2">{step.title}</div>
                                <div className="text-slate-500 text-xs leading-relaxed">{step.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Benefits */}
                <div className="mb-32 bg-slate-50 rounded-[3rem] p-12 border border-slate-100">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                        {["Enterprise Security", "Cost Efficiency", "Hybrid Scale", "Cloud Innovation", "Global Reach"].map((benefit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.4 }}
                                className="flex flex-col items-center gap-4 text-center"
                            >
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100">
                                    <CheckCircle2 className="w-6 h-6 text-[#1e3a8a]" />
                                </div>
                                <div className="text-[#1e3a8a] font-black text-[10px] uppercase tracking-widest">{benefit}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center bg-white p-16 md:p-32 rounded-[5rem] border border-[#1e3a8a]/10 relative overflow-hidden shadow-2xl group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-5 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent"></div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black text-[#1e3a8a] mb-12 tracking-tighter leading-tight italic">
                            Transform Your Cloud <br />
                            <span className="text-[#f08a30]">Infrastructure Today.</span>
                        </h2>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-14 py-6 bg-[#1e3a8a] text-white font-black rounded-2xl shadow-2xl hover:bg-blue-800 transition-all hover:scale-105 active:scale-95">
                                Book Azure Consultation
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
