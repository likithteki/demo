"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Globe,
    ArrowRight,
    CheckCircle2,
    Settings,
    Shield,
    RefreshCw,
    Activity,
    Lock,
    Zap,
    Users,
    Search,
    Clock
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function WebsiteMaintenancePage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-50/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
                        
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            WordPress Maintenance <br />
                            <span className="text-[#f08a30]">& Security Services</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                            Secure. Optimized. Always Available. We handle platform stability, updates, protection, and performance 
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                Request a Free Consultation ⮕
                            </Link>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                        <img
                            src="/images/services/website_maintenance_specialist.png"
                            alt="Website Maintenance Team"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* Performance Stats */}
                <div className="mb-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { label: "Uptime Commitment", value: "99.9%", icon: <Activity className="w-8 h-8" />, color: "text-blue-600" },
                        { label: "Monitoring Active", value: "24×7", icon: <Search className="w-8 h-8" />, color: "text-[#f08a30]" },
                        { label: "Response Time", value: "Rapid", icon: <Zap className="w-8 h-8" />, color: "text-emerald-600" }
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.15, duration: 0.5 }}
                            className="p-12 rounded-[3rem] bg-slate-50 border border-slate-100 text-center shadow-sm"
                        >
                            <div className={`${stat.color} mb-6 flex justify-center`}>{stat.icon}</div>
                            <div className="text-4xl font-black text-[#1e3a8a] mb-2">{stat.value}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-widest font-black">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Enterprise-Grade Care */}
                <div className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tight italic">Enterprise WordPress Care</h3>
                    </div>

                    <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group">
                            <img src="/images/professional/consultant_laptop.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Platform Management" />
                            <div className="absolute inset-0 bg-[#f08a30]/10"></div>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-2xl font-black text-[#1e3a8a] italic">Proactive Architecture <br /> Stewardship</h4>
                            <p className="text-slate-600 font-medium leading-relaxed">
                                We don't just update plugins. We manage the structural integrity of your platform, ensuring that every update is vetted for security compatibility and performance impact across your hosting infrastructure.
                            </p>
                            <div className="flex gap-4">
                                <span className="px-4 py-2 bg-emerald-50 text-emerald-800 text-[10px] font-black uppercase rounded-lg">Staging Verification</span>
                                <span className="px-4 py-2 bg-slate-50 text-slate-800 text-[10px] font-black uppercase rounded-lg">Version Control</span>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { title: "Core & Plugin Mgmt", items: ["WordPress core updates", "Plugin & theme mgmt", "Compatibility testing", "Rollback protection"] },
                            { title: "Performance Optimization", items: ["Cache configuration", "Image compression", "Database cleanup", "Core Web Vitals"] },
                            { title: "Security Monitoring", items: ["Malware scanning", "Firewall implementation", "Vulnerability patching", "Security hardening"] },
                            { title: "Backup & Recovery", items: ["Daily automated backups", "30-day retention", "Secure off-site storage", "One-click restore"] }
                        ].map((service, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="bg-white p-10 rounded-[2.5rem] border border-slate-200 hover:border-[#f08a30]/50 transition-all shadow-sm"
                            >
                                <h4 className="text-xl font-black text-[#1e3a8a] mb-10 pb-4 border-b border-slate-100">{service.title}</h4>
                                <ul className="space-y-4">
                                    {service.items.map((item, j) => (
                                        <li key={j} className="text-sm text-slate-600 flex items-center gap-3">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Capabilities */}
                <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 p-12 md:p-20 rounded-[4rem] bg-[#1e3a8a] text-white relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                        <DotGrid className="opacity-40" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-6">Technical Expertise</h2>
                        <h3 className="text-4xl font-black mb-10 tracking-tight">Technical Support & <br /> Platform Maintenance</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                            {[
                                "Website migration", "Hosting architecture audit", "Database administration", "PHP version updates",
                                "DNS/SSL management", "Security certificates", "Malware remediation", "Server error resolution"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="w-2 h-2 rounded-full bg-[#f08a30] group-hover:scale-150 transition-transform"></div>
                                    <span className="text-blue-100 font-bold text-sm tracking-wide">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative z-10 flex flex-col justify-center bg-white/5 p-12 rounded-[3.5rem] border border-white/10 backdrop-blur-sm group overflow-hidden">
                        <img src="/images/professional/server_specialist.png" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-1000" alt="Specialist" />
                        <div className="relative z-10">
                            <h3 className="text-2xl font-black text-[#f08a30] mb-8 italic">"Security is continuous — not reactive."</h3>
                            <p className="text-blue-100 font-medium text-lg leading-relaxed">We don't just maintain your platform. We continuously improve security posture, performance efficiency, and operational stability to prevent downtime before it occurs.</p>
                        </div>
                    </div>
                </div>

                {/* Maintenance Process */}
                <div className="mb-32">
                    <h2 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-20 text-center tracking-tighter">Our Maintenance <span className="text-[#f08a30]">Roadmap</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                        {[
                            { title: "Initial Audit", desc: "Security, performance, and risk review." },
                            { title: "Stabilization", desc: "Fixing vulnerabilities & misconfigurations." },
                            { title: "Optimization", desc: "Speed and reliability improvements." },
                            { title: "Monitoring", desc: "Real-time incident response." },
                            { title: "Evolution", desc: "Scaling and operational stability." }
                        ].map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="text-center group"
                            >
                                <div className="w-20 h-20 rounded-[2rem] bg-slate-50 border border-slate-100 flex items-center justify-center text-[#1e3a8a] text-2xl font-black mx-auto mb-8 group-hover:bg-[#1e3a8a] group-hover:text-white group-hover:shadow-2xl transition-all duration-300">
                                    {i + 1}
                                </div>
                                <h4 className="text-[#1e3a8a] font-black mb-3">{step.title}</h4>
                                <p className="text-slate-500 text-xs leading-relaxed px-4">{step.desc}</p>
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
                            Secure, Update & Optimize <br />
                            <span className="text-[#f08a30]">Your Platform.</span>
                        </h2>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-14 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-105">
                                Request a Free Consultation ⮕
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
