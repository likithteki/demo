"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Lock,
    ArrowRight,
    UserCheck,
    Mail,
    Database,
    Shield,
    Zap,
    Settings,
    Cloud,
    CheckCircle2,
    ShieldCheck,
    Users,
    Globe,
    Monitor,
    Layout,
    Key,
    Activity,
    AlertCircle
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function M365Page() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Microsoft 365 <br />
                            <span className="text-[#f08a30]">Expert Services</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                            We setup, migrate, and maintain complete Microsoft 365 environments from scratch. Secure your identity, data, and communication with enterprise-grade hardening.
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                Request a M365 Consultation ⮕
                            </Link>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
                        <img
                            src="/images/professional/consultant_laptop.png"
                            alt="M365 Consultant"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* What is M365? */}
                <div className="mb-32">
                    <div className="max-w-4xl mx-auto text-center mb-20">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Ecosystem Overview</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tight">Enterprise Cloud Productivity</h3>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            Microsoft 365 is the world's leading cloud productivity platform, combining best-in-class Office apps with powerful cloud services, device management, and advanced security. It's a complete ecosystem designed to empower modern workforces with seamless collaboration and data protection.
                        </p>
                    </div>

                    {/* Managed Apps Showcase */}
                    <div className="bg-slate-50 rounded-[4rem] p-12 md:p-20 border border-slate-200">
                        <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
                            <div className="flex-1 text-center lg:text-left">
                                <h4 className="text-2xl font-black text-[#1e3a8a] mb-4">Core Application Management</h4>
                                <p className="text-slate-500">We provide deep-level administration for the entire Microsoft stack, ensuring your licenses are optimized and your data is secure.</p>
                            </div>
                            <div className="w-full lg:w-1/3 aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-xl relative group">
                                <img src="/images/services/m365-suite-solid.png" className="w-full h-full object-contain p-8 bg-white transition-transform duration-500 group-hover:scale-110" alt="M365 Suite" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                            {[
                                { name: "Outlook", color: "bg-blue-600", icon: Mail },
                                { name: "Teams", color: "bg-indigo-500", icon: Users },
                                { name: "Word", color: "bg-blue-700", icon: Layout },
                                { name: "Excel", color: "bg-emerald-600", icon: Database },
                                { name: "PPT", color: "bg-orange-600", icon: Monitor },
                                { name: "OneDrive", color: "bg-sky-500", icon: Cloud },
                                { name: "SharePoint", color: "bg-teal-600", icon: Globe },
                                { name: "OneNote", color: "bg-purple-600", icon: Activity }
                            ].map((app, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ y: -5 }}
                                    className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all"
                                >
                                    <div className={`${app.color} w-10 h-10 rounded-xl flex items-center justify-center shadow-lg`}>
                                        <app.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="text-center">
                                        <div className="text-slate-900 font-black text-xs">{app.name}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Setup & Maintenance Section */}
                <div className="mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">End-to-End Solutions</h2>
                            <h3 className="text-4xl md:text-5xl font-black text-[#1e3a8a] mb-8 tracking-tight">Setup & Maintenance <br /> From the Ground Up</h3>
                            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                                Don't let misconfiguration be your downfall. We handle the entire deployment lifecycle—from initial tenant creation to advanced security hardening and continuous administration.
                            </p>
                            <div className="space-y-6">
                                {[
                                    { title: "Initial Tenant Setup", desc: "Domain verification, DNS configuration, and user provisioning." },
                                    { title: "Identity Governance", desc: "Phishing-resistant MFA, Conditional Access, and RBAC implementation." },
                                    { title: "Continuous Maintenance", desc: "User lifecycle mgmt, license optimization, and health monitoring." }
                                ].map((step, i) => (
                                    <div key={i} className="flex gap-6 p-6 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors">
                                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                            <Settings className="w-6 h-6 text-[#1e3a8a]" />
                                        </div>
                                        <div>
                                            <h5 className="text-[#1e3a8a] font-black text-lg mb-1">{step.title}</h5>
                                            <p className="text-slate-600 text-sm">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-[#1e3a8a] p-16 rounded-[4rem] text-white relative overflow-hidden shadow-2xl group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                            <h4 className="text-2xl font-black mb-10 tracking-tight">Implementation Lifecycle</h4>
                            <div className="space-y-8 relative z-10">
                                {["Discovery & Strategic Planning", "Tenant Architecture Design", "Migration & Data Validation", "Advanced Security Hardening", "Go-Live & Ongoing Support"].map((step, idx) => (
                                    <div key={idx} className="flex items-center gap-6 group/step">
                                        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white font-black group-hover/step:bg-[#f08a30] transition-colors">{idx + 1}</div>
                                        <div className="text-blue-100 font-bold group-hover/step:text-white transition-colors">{step}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* M365 Defender Deep Dive */}
                <div className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Elite Defense Stack</h2>
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-6 tracking-tight">Unleashing Microsoft <br /> 365 Defender</h3>
                        <p className="text-slate-600 text-lg">Stopping advanced attacks across your identities, endpoints, applications, and email with the industry's most integrated XDR platform.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="p-12 rounded-[3rem] bg-white border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm"
                        >
                            <Key className="w-14 h-14 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-6 leading-tight">Defender for <br /> Identity</h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-8">Protect against on-prem and cloud identity attacks. We monitor for Pass-the-Hash, Golden Ticket, and other advanced techniques.</p>
                            <span className="px-4 py-1.5 bg-blue-50 text-[#1e3a8a] text-[10px] font-black rounded-lg uppercase tracking-widest">Anti-Theft Shield</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15, duration: 0.5 }}
                            className="p-12 rounded-[3rem] bg-white border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm"
                        >
                            <Mail className="w-14 h-14 text-[#1e3a8a] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-6 leading-tight">Defender for <br /> Office 365</h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-8">Stop phishing and business email compromise (BEC) with Advanced Threat Protection and automated investigation.</p>
                            <span className="px-4 py-1.5 bg-[#f08a30]/10 text-[#f08a30] text-[10px] font-black rounded-lg uppercase tracking-widest">Phishing Defense</span>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                            className="p-12 rounded-[3rem] bg-white border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm"
                        >
                            <Monitor className="w-14 h-14 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-6 leading-tight">Defender for <br /> Endpoint</h3>
                            <p className="text-slate-600 text-sm leading-relaxed mb-8">Enterprise-grade endpoint security (EDR). We harden your entire fleet against zero-day exploits and ransomware.</p>
                            <span className="px-4 py-1.5 bg-blue-50 text-[#1e3a8a] text-[10px] font-black rounded-lg uppercase tracking-widest">Next-Gen EDR</span>
                        </motion.div>
                    </div>
                </div>

                {/* Core Protection Domains */}
                <div className="mb-32 relative">
                    <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-blue-50 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20 relative z-10">
                        <div className="relative aspect-video rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl group">
                            <img src="/images/professional/analyst_tablet.png" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Security Analyst" />
                            <div className="absolute inset-0 bg-[#1e3a8a]/20"></div>
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 tracking-tight italic">Zero-Trust Identity <br /> & Data Governance</h2>
                            <p className="text-slate-600 font-medium leading-relaxed mb-8">
                                We go beyond simple administration. Our engineers implement advanced Zero-Trust protocols, including phishing-resistant MFA, conditional access policies, and automated label-based data protection.
                            </p>
                            <div className="flex gap-4">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                                    <ShieldCheck className="w-6 h-6 text-[#f08a30]" />
                                    <span className="text-xs font-black uppercase text-[#1e3a8a]">E5 Compliance Stack</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <h2 className="text-3xl font-black text-[#1e3a8a] mb-16 text-center tracking-tight italic relative z-10">Core Protection Domains</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: UserCheck, title: "Identity Governance", desc: "Implementing Phishing-Resistant MFA (FIDO2), PIM, and Conditional Access to enforce Zero Trust." },
                            { icon: ShieldCheck, title: "Exchange Security", desc: "Correct SPF/DKIM/DMARC configuration to eliminate brand spoofing and email insecurity." },
                            { icon: Database, title: "Data Loss Prevention", desc: "Sensitivity labels and DLP policies across Teams, SharePoint, and OneDrive to stop data leaks." },
                        ].map(({ icon: Icon, title, desc }, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15, duration: 0.5 }}
                                className="bg-white p-10 rounded-3xl border border-slate-100 hover:shadow-lg transition-all"
                            >
                                <Icon className="w-12 h-12 text-[#1e3a8a] mb-6" />
                                <h4 className="text-xl font-bold text-slate-900 mb-4">{title}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Final CTA */}
                <div className="bg-[#1e3a8a] p-16 md:p-32 rounded-[4.5rem] relative overflow-hidden text-center group shadow-2xl">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                        <DotGrid className="opacity-40" />
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-tight">Secure Your Cloud <br /> <span className="text-[#f08a30]">Workspace Today.</span></h2>
                        <p className="text-blue-100/80 text-xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">Don't leave your M365 tenant to default settings. Deploy Nexacore's expert services to ensure 24/7 compliance and elite security.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-12 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl hover:bg-slate-50 transition-all hover:scale-105 shadow-2xl">
                                Request a M365 Consultation ⮕
                            </Link>
                            <Link href="/services/soc" className="px-12 py-6 bg-transparent border-2 border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-all">
                                Explore SOC Services
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
