"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Database,
    ArrowRight,
    CheckCircle2,
    Clock,
    Shield,
    Cloud,
    Server,
    HardDrive,
    Zap,
    Lock,
    Search,
    RefreshCw,
    Layers,
    Laptop,
    Mail,
    AppWindow
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function BackupManagementPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
            
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Reliable Backup <br />
                            <span className="text-[#f08a30]">Management for MSPs</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                            Ensure business continuity with 24/7 backup monitoring, real-time alerts, and expert support across cloud, on-premise, and hybrid environments
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                Request a Free Backup Assessment ⮕
                            </Link>
                            <div className="flex items-center gap-2 px-4 py-4 text-[#1e3a8a] font-bold text-sm italic">
                            </div>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                        <img
                            src="/images/services/backup_operations_center.png"
                            alt="Backup Operations Center"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* Main Content Sections */}
                <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 p-12 md:p-20 rounded-[4rem] bg-slate-50 border border-slate-100 relative overflow-hidden shadow-sm group">
                    <img src="/images/professional/server_specialist.png" className="absolute inset-0 w-full h-full object-cover opacity-5 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Server Specialist" />
                    <div className="relative z-10">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-6 text-center lg:text-left">Strategic Protection</h2>
                        <h3 className="text-3xl md:text-4xl font-black text-[#1e3a8a] mb-8 tracking-tight italic text-center lg:text-left">Backup Management for MSPs</h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-10 text-center lg:text-left">
                            We don't just monitor backups. We validate them. Optimize them. And ensure they restore when it actually matters. Nexacore acts as your backend backup operations team.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                            {[
                                "24×7 real-time monitoring", "Failure alerts & remediation", "Routine restore validation",
                                "Ransomware protection", "White-label reporting", "Policy-driven retention"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-2 h-2 rounded-full bg-[#f08a30] group-hover:scale-150 transition-transform"></div>
                                    <span className="text-slate-700 font-bold text-sm tracking-wide">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative z-10 flex flex-col justify-center bg-[#1e3a8a] p-12 rounded-[3.5rem] text-white shadow-xl">
                        <h3 className="text-2xl font-black text-[#f08a30] mb-10 italic">"Your reputation depends on recovery. We make sure it works."</h3>
                        <div className="grid grid-cols-2 gap-8">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                                <div className="text-4xl font-black text-white mb-2 tracking-tighter">100%</div>
                                <div className="text-xs text-blue-200 uppercase tracking-widest font-black">Restore Validation</div>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                                <div className="text-4xl font-black text-white mb-2 tracking-tighter">&lt; 10m</div>
                                <div className="text-xs text-blue-200 uppercase tracking-widest font-black">Response </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Platforms & Support */}
                <div className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic"> What We Offer in Backup Management Services</h3>
                        <p className="text-slate-500 text-lg font-medium">At NEXACORE, we deliver comprehensive Backup Management Services tailored for MSPs</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { name: "Infrastructure", icon: <Server className="w-5 h-5" /> },
                            { name: "Server Backup", icon: <Database className="w-5 h-5" /> },
                            { name: "VM backup", icon: <Layers className="w-5 h-5" /> },
                            { name: "Endpoint Backup", icon: <Laptop className="w-5 h-5" /> },
                            { name: "NAS / SAN Backup", icon: <HardDrive className="w-5 h-5" /> },
                            { name: "Cloud-to-Cloud Backup", icon: <Cloud className="w-5 h-5" /> },
                            { name: "Microsoft 365 Backup", icon: <Mail className="w-5 h-5" /> },
                            { name: "Application-Specific Backup", icon: <AppWindow className="w-5 h-5" /> }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.4 }}
                                className="p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:border-[#f08a30]/50 transition-all text-center shadow-sm group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1e3a8a] flex items-center justify-center mx-auto mb-6 group-hover:bg-[#1e3a8a] group-hover:text-white transition-colors">
                                    {item.icon || <HardDrive className="w-6 h-6" />}
                                </div>
                                <div className="text-[#1e3a8a] font-black text-sm tracking-wide">{item.name}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Integration Process */}
                <div className="mb-32 relative">
                    <div className="absolute -left-24 top-0 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="mb-16 rounded-[4rem] overflow-hidden h-[300px] relative border-8 border-white shadow-xl">
                        <img src="/images/professional/analyst_tablet.png" className="w-full h-full object-cover" alt="Optimization Analyst" />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a]/60 to-transparent flex items-center p-12">
                            <h4 className="text-white text-3xl font-black italic">Precision <br /> Data Governance</h4>
                        </div>
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-20 text-center tracking-tighter italic relative z-10">Our Backup Implementation <span className="text-[#f08a30]">Process</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {[
                            { title: "Initial Evaluation", desc: "Review current architecture to identify gaps." },
                            { title: "Optimization", desc: "Refine schedules, retention, and encryption." },
                            { title: "24×7 Monitoring", desc: "Real-time alert response and issue resolution." },
                            { title: "Recovery Validation", desc: "Routine restore testing for continuity." },
                            { title: "Scaling Support", desc: "Continuous improvement as your MSP grows." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="flex flex-col p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 relative group transition-all duration-300"
                            >
                                <div className="text-6xl font-black text-blue-100 absolute top-4 right-6 group-hover:text-[#f08a30]/10 transition-colors">{i + 1}</div>
                                <h4 className="text-lg font-black text-[#1e3a8a] mb-6 relative z-10 leading-tight">{item.title}</h4>
                                <p className="text-slate-500 text-xs leading-relaxed relative z-10 font-medium">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final CTA */}
                <div className="text-center bg-[#1e3a8a] p-16 md:p-32 rounded-[5rem] relative overflow-hidden shadow-2xl group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-transparent"></div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-tight italic">
                            Backup Management That <br />
                            <span className="text-[#f08a30]">Protects Your Reputation.</span>
                        </h2>
                        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-14 font-medium opacity-80">Nexacore eliminates uncertainty by ensuring every backup is monitored, verified, recoverable, and compliant.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-14 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-105">
                                Request a Free Backup Assessment ⮕
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
