"use client";

import { useEffect, useRef } from "react";
import { ShieldAlert, Activity, Wifi, Key, Database, Cloud, Globe } from "lucide-react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        title: "Microsoft 365",
        icon: <Key className="w-10 h-10 text-[#f08a30] mb-6" />,
        desc: "Hardening M365 environments through access governance, Defender configuration, and identity protection protocols.",
        action: "Explore Service",
        href: "/services/m365",
        image: "/images/professional/analyst_tablet.png"
    },
    {
        title: "SOC",
        icon: <Activity className="w-10 h-10 text-[#f08a30] mb-6" />,
        desc: "24/7 Security Operations Center providing real-time threat detection, managed SIEM, and rapid incident response.",
        action: "Explore Service",
        href: "/services/soc",
        image: "/images/professional/server_specialist.png"
    },
    {
        title: "NOC",
        icon: <Wifi className="w-10 h-10 text-[#f08a30] mb-6" />,
        desc: "Network Operations Center ensuring maximum uptime, performance telemetry, and proactive infrastructure monitoring.",
        action: "Explore Service",
        href: "/services/noc",
        image: "/images/professional/consultant_laptop.png"
    },
    {
        title: "VAPT",
        icon: <ShieldAlert className="w-10 h-10 text-[#f08a30] mb-6" />,
        desc: "Comprehensive penetration testing across web, mobile, and API perimeters to identify and secure critical vulnerabilities.",
        action: "Explore Service",
        href: "/services/vapt",
        image: "/images/professional/hacker_research.png"
    },
];

export default function ServicesGrid() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".services-header", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
            gsap.fromTo(cardsRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: gridRef.current, start: "top 70%" } });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="services" className="py-24 relative overflow-hidden bg-white">
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="services-header text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-sm font-bold tracking-wider text-[#f08a30] uppercase mb-4">Core Capabilities</h2>
                    <h3 className="text-3xl md:text-5xl font-black text-[#1e3a8a] tracking-tight mb-6">Enterprise Security Services</h3>
                    <p className="text-slate-600 text-lg leading-relaxed">Comprehensive protection strategies designed for modern, high-velocity organizations.</p>
                </div>

                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            ref={(el) => { cardsRef.current[idx] = el; }}
                            className="bg-white rounded-2xl transition-all duration-300 border border-slate-100 hover:border-slate-300 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2 group flex flex-col h-full relative overflow-hidden shadow-sm"
                        >
                            {/* Service Card Image Header */}
                            <div className="relative h-48 w-full overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                            </div>

                            <div className="p-8 flex-grow relative z-10 flex flex-col">
                                {service.icon}
                                <h4 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-[#1e3a8a] transition-colors">{service.title}</h4>
                                <p className="text-slate-600 mb-8 leading-relaxed text-sm">{service.desc}</p>

                                <div className="mt-auto pt-6 flex justify-between items-center">
                                    <Link href={service.href} className="inline-flex items-center text-sm font-bold text-[#1e3a8a] group-hover:text-[#f08a30] transition-colors duration-200">
                                        {service.action} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Link href="/services" className="inline-block px-8 py-4 bg-[#1e3a8a] text-white font-bold rounded-lg shadow-lg hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300">
                        Explore All Services
                    </Link>
                </div>
            </div>
        </section>
    );
}
