"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    Server,
    ArrowRight,
    BarChart3,
    Cloud,
    Shield,
    Zap,
    Activity,
    Clock,
    CheckCircle2,
    ShieldAlert,
    Settings,
    Users,
    HardDrive,
    Database,
    Binary
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

export default function NOCPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl translate-y-[-20%] translate-x-[20%] opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-32">
                    <div className="max-w-2xl">
                    
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tight mb-8 leading-[1.1]">
                            Managed NOC <br />
                             Services <span className="text-[#f08a30]">for MSPs</span>
                        </motion.h1>
                        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed mb-10">
                            Monitor, Manage, and Optimize Your IT Infrastructure
Proactively  24/7, Without Downtime
                        </motion.p>
                        <div className="flex flex-wrap gap-4">
                            <Link href="/contact" className="px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-xl shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                                Request a Free NOC Assessment ⮕
                            </Link>
                        </div>
                    </div>

                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="relative w-full lg:w-1/2 aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                        <img
                            src="/images/services/enterprise_datacenter.png"
                            alt="Data Center Operations"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/40 to-transparent"></div>
                    </motion.div>
                </div>

                {/* What is NOC? */}
                <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 p-12 md:p-20 rounded-[4rem] bg-slate-50 border border-slate-200 relative overflow-hidden">
                    <img src="/images/home/modern_server_room.png" className="absolute inset-0 w-full h-full object-cover opacity-5 grayscale" alt="Server Room Background" />
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/30 blur-[100px] pointer-events-none" />
                    <div>
                        <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-6">Operational Continuity</h2>
                        <h3 className="text-3xl md:text-4xl font-black text-[#1e3a8a] mb-8 leading-tight">What is NOC?</h3>
                        <p className="text-slate-600 text-lg leading-relaxed mb-10">
                            Think of it as the mission control of your IT environment. Instead of reacting when systems crash, a NOC detects, analyzes, and resolves issues before they impact business operations.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "Continuous Server Monitoring",
                                "Network Health Tracking",
                                "Security Anomaly Identification",
                                "Service Disruption Response",
                                "Patch & Lifecycle Management",
                                "Disaster Recovery Orchestration"
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                                    <div className="w-2 h-2 rounded-full bg-[#f08a30]" />
                                    <span className="text-slate-700 font-bold text-sm">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col justify-center bg-[#1e3a8a] p-12 rounded-[3rem] text-white relative overflow-hidden group">
                        <img src="/images/services/backup_operations_center.png" className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform duration-1000 group-hover:scale-110" alt="Backup Center" />
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                        <h3 className="text-2xl font-black mb-8 italic relative z-10 leading-tight">"Operational stability is not just about uptime; it's about business predictability."</h3>
                        <div className="grid grid-cols-2 gap-6 relative z-10">
                            <div className="p-6 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                <div className="text-3xl font-black text-[#f08a30] mb-1">99.99%</div>
                                <div className="text-[10px] text-blue-100 uppercase tracking-widest font-black">Target Uptime SLA</div>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-sm">
                                <div className="text-3xl font-black text-[#f08a30] mb-1">&lt; 15m</div>
                                <div className="text-[10px] text-blue-100 uppercase tracking-widest font-black">Average Triage Time</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why Important */}
                <div className="mb-32">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] mb-6 leading-tight">Why NOC is Crucial <br /> for Your Growth</h3>
                        <p className="text-slate-600 text-lg">Without structured monitoring, downtime goes unnoticed and teams end up issues. NOC replaces chaos with proactive monitoring and rapid resolution.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Maximum Uptime", desc: "Predictable system performance ensures your clients never lose trust during peak hours." },
                            { title: "Predictable Ops", desc: "Controlled operating costs by eliminating emergency firefighting and weekend outages." },
                            { title: "Risk Mitigation", desc: "Proactive identification of bottlenecks before they escalate into catastrophic failures." }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="p-10 rounded-3xl bg-white border border-slate-200 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <Activity className="w-12 h-12 text-[#f08a30] mx-auto mb-8" />
                                <h4 className="text-xl font-black text-[#1e3a8a] mb-4">{item.title}</h4>
                                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Detailed Services */}
                <div className="mb-32">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
                        <div className="max-w-2xl text-left">
                            <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Service Capabilities</h2>
                            <h3 className="text-4xl font-black text-[#1e3a8a] mb-6">All – Inclusive NOC Services</h3>
                            <p className="text-xl text-slate-600 font-medium">Monitor. Remediate. Optimize. Scale.</p>
                        </div>
                        <Link href="/contact" className="px-8 py-4 bg-slate-50 border border-slate-200 rounded-xl text-[#1e3a8a] font-bold hover:bg-slate-100 transition-all flex items-center gap-2">
                            Download Service Brief <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* 1. Monitoring */}
                        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm">
                            <Clock className="w-14 h-14 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-8 leading-tight">1. 24/7 Infrastructure <br /> Monitoring</h3>
                            <ul className="space-y-4">
                                {["Server monitoring (Win/Linux)", "Switches, Routers, Firewalls", "Cloud Infrastructure (AWS/Azure)", "Performance health tracking"].map((li, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> {li}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 2. Management */}
                        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm">
                            <ShieldAlert className="w-14 h-14 text-[#1e3a8a] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-8 leading-tight">2. Incident & Alert <br /> Management</h3>
                            <ul className="space-y-4">
                                {["Alert classification", "Signal-to-noise optimization", "Root cause analysis", "Remediation execution"].map((li, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-[#f08a30] shrink-0" /> {li}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 3. Patching */}
                        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 hover:border-[#f08a30]/50 transition-all group shadow-sm">
                            <Settings className="w-14 h-14 text-[#f08a30] mb-8 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-8 leading-tight">3. Patch & Lifecycle <br /> Management</h3>
                            <ul className="space-y-4">
                                {["OS patch deployment", "Security hotfixes", "Firmware upgrades", "Compliance remediation"].map((li, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                                        <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" /> {li}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 4. Help Desk Extension */}
                        <div className="lg:col-span-2 bg-[#1e3a8a] p-12 md:p-16 rounded-[4rem] text-white relative overflow-hidden group">
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none"></div>
                            <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
                                <div className="flex-1 text-center lg:text-left">
                                    <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight">4. Enterprise Support <br /> Extension</h3>
                                    <p className="text-blue-100/80 text-lg mb-12 leading-relaxed max-w-xl">Our NOC extends to user lifecycle management, AD assistance, hardware onboarding, and complex network configurations.</p>
                                    <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                        {["User Lifecycle", "Active Directory", "Hardware Onboarding", "Network Migration"].map(item => (
                                            <div key={item} className="px-6 py-3 bg-white/10 rounded-2xl border border-white/20 text-white text-xs font-black tracking-widest uppercase">
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="w-56 h-56 bg-[#f08a30] rounded-full border-8 border-[#1e3a8a] shadow-2xl flex items-center justify-center shrink-0 relative hover:scale-110 transition-transform duration-500">
                                    <Users className="w-24 h-24 text-white" />
                                    <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/40 animate-[spin_15s_linear_infinite]"></div>
                                </div>
                            </div>
                        </div>

                        {/* 5. Endpoint Admin */}
                        <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-200 flex flex-col justify-between group">
                            <div>
                                <HardDrive className="w-14 h-14 text-[#1e3a8a] mb-8 group-hover:rotate-12 transition-transform duration-300" />
                                <h3 className="text-2xl font-black text-[#1e3a8a] mb-6 leading-tight">5. Endpoint & Server Administration</h3>
                                <p className="text-slate-600 text-sm mb-12 leading-relaxed">We provide real-time monitoring and management of client endpoints and mission-critical servers. We treat every node as critical infrastructure.</p>
                            </div>
                            <div className="space-y-3">
                                <div className="flex justify-between text-[10px] font-black uppercase text-[#1e3a8a] tracking-widest">
                                    <span>Deployment Health</span>
                                    <span>99.9% Reliable</span>
                                </div>
                                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "98%" }}
                                        transition={{ duration: 2.5, delay: 0.5 }}
                                        className="h-full bg-[#f08a30]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Why MSPs choose us */}
                <div className="mb-32">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-sm font-black tracking-wider text-[#f08a30] uppercase mb-4">Strategic Advantage</h2>
                            <h2 className="text-4xl md:text-5xl font-black text-[#1e3a8a] mb-12 tracking-tight">Why Enterprises Choose <br /> Nexacore NOC</h2>
                            <div className="space-y-6">
                                {[
                                    { title: "Scale Without Overhead", desc: "Expand your IT operations globally without the overhead of massive full-time staff recruitment." },
                                    { title: "Reduce Ops Costs by 60%", desc: "Convert unpredictable capital expenses into a predictable, transparent operational model." },
                                    { title: "L3 Certified Engineers", desc: "Access to elite infrastructure engineers even during holidays, peak loads, and weekends." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 p-8 rounded-[2rem] bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                                        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-7 h-7 text-[#1e3a8a]" />
                                        </div>
                                        <div>
                                            <h5 className="text-[#1e3a8a] font-black text-lg mb-2">{item.title}</h5>
                                            <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-900 p-16 rounded-[4rem] text-white relative overflow-hidden group shadow-2xl">
                            <img
                                src="/images/services/strategic_team.png"
                                alt="NOC Team"
                                className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a] to-transparent opacity-80" />
                            <div className="relative z-10">
                                <h4 className="text-3xl font-black mb-12 tracking-tight">Our Operational <br /> Workflow</h4>
                                <div className="space-y-10">
                                    {[
                                        { step: "24/7 Continuous Surveillance", color: "blue" },
                                        { step: "Automated Alert Segregation", color: "orange" },
                                        { step: "Live Incident Remediation", color: "blue" },
                                        { step: "Business-Centric Reporting", color: "orange" }
                                    ].map((step, i) => (
                                        <div key={i} className="flex items-center gap-6 group/step">
                                            <div className="w-12 h-12 rounded-2xl bg-white text-[#1e3a8a] flex items-center justify-center text-xl font-black group-hover/step:bg-[#f08a30] transition-colors duration-300">{i + 1}</div>
                                            <div className="text-xl font-bold text-white tracking-tight">{step.step}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Final CTA */}
                <div className="bg-[#f08a30] rounded-[4.5rem] p-16 md:p-32 relative overflow-hidden text-center group">
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 bg-black/5 flex items-center justify-center pointer-events-none">
                        <div className="w-full h-full border-[40px] border-white/5 rounded-full scale-150 animate-pulse"></div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-tight">NOC <span className="text-[#1e3a8a]">as a Service</span></h2>
                        <p className="text-white/90 text-xl max-w-3xl mx-auto mb-16 font-medium leading-relaxed">Stop firefighting and start scaling. Let our elite NOC engineers watch your infrastructure while you build your business future.</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
                            <Link href="/contact" className="px-12 py-6 bg-white text-[#f08a30] font-black rounded-2xl hover:bg-slate-50 transition-all hover:scale-105 shadow-2xl">
                                Request a Free NOC Assessment ⮕
                            </Link>
                            <Link href="/services/soc" className="px-12 py-6 bg-transparent border-2 border-white/20 text-white font-black rounded-2xl hover:bg-white/10 transition-all">
                                Explore SOC Service ⮕
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
