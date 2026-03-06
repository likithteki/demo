"use client";

import { useRef, useEffect } from "react";
import { CheckCircle2, ShieldCheck, BarChart3, LockKeyhole } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const protocols = [
    {
        title: "11+ Global Clients",
        description: "Trusted by industry leaders worldwide to secure their most critical digital assets and infrastructure.",
    },
    {
        title: "40+ Security Experts",
        description: "Our elite team of certified engineers brings decades of combined experience in offensive and defensive security.",
    },
];

export default function WhyChooseUs() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<HTMLDivElement>(null);
    const listRefs = useRef<(HTMLLIElement | null)[]>([]);
    const barsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(contentRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
            gsap.fromTo(listRefs.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: contentRef.current, start: "top 65%" } });
            gsap.fromTo(chartRef.current, { opacity: 0, x: 50, scale: 0.95 }, { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
            gsap.fromTo(barsRef.current, { scaleY: 0, transformOrigin: "bottom" }, { scaleY: 1, duration: 1.5, stagger: 0.05, ease: "elastic.out(1, 0.7)", scrollTrigger: { trigger: chartRef.current, start: "top 80%" } });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className="py-32 relative bg-white overflow-hidden group" ref={sectionRef}>
            <div className="absolute inset-0 z-0 opacity-[0.03] grayscale pointer-events-none group-hover:scale-105 transition-transform duration-1000">
                <img src="/images/home/modern_server_room.png" className="w-full h-full object-cover" alt="Background" />
            </div>
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div ref={contentRef}>
                        <h2 className="text-sm font-bold tracking-wider text-[#f08a30] uppercase mb-4 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5" /> Why Choose Us
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-slate-900 leading-tight">
                            Build <span className="text-[#1e3a8a]">Resilience</span><br />
                            At Enterprise Scale.
                        </h3>
                        <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">
                            We act as an extension of your IT and security team. Our engineers provide deep technical assessments and strategic guidance to secure your most critical infrastructure.
                        </p>
                        <ul className="space-y-8">
                            {protocols.map((protocol, idx) => (
                                <li key={idx} ref={(el) => { listRefs.current[idx] = el; }} className="flex items-start gap-4 group">
                                    <div className="mt-1 p-1 rounded-full bg-blue-100 text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition-colors duration-300 shrink-0">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="text-slate-900 font-bold text-xl mb-2">{protocol.title}</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">{protocol.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Right: Stats Highlights */}
                    <div ref={chartRef} className="grid grid-cols-1 gap-6 h-full">
                        <div className="relative group overflow-hidden rounded-2xl p-10 border border-slate-200 bg-white shadow-lg hover:shadow-xl hover:border-[#f08a30]/30 transition-all duration-500">
                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                <ShieldCheck className="w-32 h-32 text-[#1e3a8a]" />
                            </div>
                            <div className="relative z-10">
                                <div className="text-sm font-bold text-[#f08a30] uppercase tracking-widest mb-2">Global Presence</div>
                                <div className="text-6xl font-black text-[#1e3a8a] mb-6">11+</div>
                                <p className="text-slate-600 text-base leading-relaxed max-w-[280px]">
                                    Strategic partnerships across major enterprise domains globally.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-[#f08a30] to-[#1e3a8a] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>

                        <div className="relative group overflow-hidden rounded-2xl p-10 border border-slate-200 bg-[#1e3a8a] shadow-lg hover:shadow-xl hover:border-blue-400/30 transition-all duration-500 text-white">
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                                <BarChart3 className="w-32 h-32 text-blue-300" />
                            </div>
                            <div className="relative z-10">
                                <div className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-2">Team Strength</div>
                                <div className="text-6xl font-black text-white mb-6">40+</div>
                                <p className="text-blue-100 text-base leading-relaxed max-w-[280px]">
                                    Certified security specialists and offensive security researchers.
                                </p>
                            </div>
                            <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-blue-400 to-[#f08a30] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
