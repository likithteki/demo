"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ShieldAlert,
    Activity,
    Wifi,
    Key,
    Database,
    Cloud,
    Globe,
    ArrowRight
} from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

const allServices = [
    { title: "VAPT", icon: <ShieldAlert className="w-8 h-8" />, desc: "Comprehensive penetration testing across web, mobile, and API perimeters.", href: "/services/vapt" },
    { title: "SOC", icon: <Activity className="w-8 h-8" />, desc: "24/7 Monitoring, Managed SIEM, and Rapid Incident Response.", href: "/services/soc" },
    { title: "NOC", icon: <Wifi className="w-8 h-8" />, desc: "Network Operations, Uptime Management, and Performance Monitoring.", href: "/services/noc" },
    { title: "Microsoft 365 Security", icon: <Key className="w-8 h-8" />, desc: "Hardening M365 ecosystems and access governance.", href: "/services/m365" },
    { title: "Backup Management", icon: <Database className="w-8 h-8" />, desc: "Reliable Backup Management Services with Zero Failures.", href: "/services/backup-management" },
    { title: "Azure Consulting", icon: <Cloud className="w-8 h-8" />, desc: "Architecting, migrating, and optimizing Azure environments.", href: "/services/azure" },
    { title: "Website Maintenance", icon: <Globe className="w-8 h-8" />, desc: "Security-driven WordPress maintenance and optimization.", href: "/services/website-maintenance" },
];

export default function ServicesPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden group">
            {/* Subtle background abstract */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>
            <div className="absolute inset-0 z-0 opacity-[0.03] grayscale pointer-events-none group-hover:scale-105 transition-transform duration-1000">
                <img src="/images/home/security_lock_abstract.png" className="w-full h-full object-cover" alt="Background" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1e3a8a] text-xs font-black mb-8 uppercase tracking-widest"
                    >
                        Enterprise Solutions
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 leading-[1.1] italic"
                    >
                        Our <span className="text-[#f08a30]">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-slate-500 text-xl font-medium mb-10"
                    >
                        Comprehensive enterprise security and managed IT solutions tailored for growth.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Link href="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-[#1e3a8a] text-white font-black rounded-2xl shadow-xl hover:bg-blue-800 transition-all hover:scale-105 active:scale-95">
                            Book a Consultation <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                    {allServices.map((service, i) => (
                        <Link href={service.href} key={i}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                whileHover={{ y: -5 }}
                                className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:border-[#f08a30]/30 hover:shadow-xl transition-all h-full flex flex-col group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="mb-8 w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition-all duration-300 relative z-10">
                                    {service.icon}
                                </div>
                                <h2 className="text-2xl font-black text-[#1e3a8a] mb-4 italic tracking-tight relative z-10">{service.title}</h2>
                                <p className="text-slate-500 font-medium leading-relaxed mb-8 flex-grow relative z-10">{service.desc}</p>
                                <div className="flex items-center gap-2 text-[#f08a30] font-black text-sm uppercase tracking-widest group-hover:gap-4 transition-all relative z-10">
                                    Learn More <ArrowRight className="w-4 h-4" />
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center bg-[#1e3a8a] p-16 md:p-32 rounded-[5rem] relative overflow-hidden shadow-2xl group"
                >
                    <img src="/images/home/security_lock_abstract.png" className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale group-hover:scale-110 transition-transform duration-1000" alt="Security Lock" />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-6xl font-black text-white mb-10 tracking-tighter leading-tight italic">
                            Build a Secure Future <br />
                            <span className="text-[#f08a30]">with Nexacore</span>
                        </h2>
                        <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-14 font-medium opacity-80 leading-relaxed">
                            Our experts are ready to architect your security transformation. Let's design a roadmap tailored to your business infrastructure.
                        </p>
                        <Link href="/contact" className="inline-block px-14 py-6 bg-white text-[#1e3a8a] font-black rounded-2xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-105 active:scale-95">
                            Start Your Consultation
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
