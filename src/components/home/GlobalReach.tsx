"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import DotGrid from "../global/DotGrid";

gsap.registerPlugin(ScrollTrigger);

const clientLocations = [
    { name: "USA", coords: { top: "35%", left: "22%" } },
    { name: "UK", coords: { top: "27%", left: "47%" } },
    { name: "Australia", coords: { top: "75%", left: "82%" } },
];

export default function GlobalReach() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const markersRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".global-header", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 75%" } });
            gsap.fromTo(markersRef.current, { scale: 0, opacity: 0, y: 20 }, { scale: 1, opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.5)", scrollTrigger: { trigger: ".map-container", start: "top 60%" } });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-32 bg-white relative overflow-hidden border-t border-slate-100 group">
            {/* Background Accents */}
            <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] grayscale pointer-events-none group-hover:scale-105 transition-transform duration-1000">
                <img src="/images/home/security_lock_abstract.png" className="w-full h-full object-cover" alt="Background" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-50 rounded-full blur-[160px] pointer-events-none opacity-40" />

            <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
                <div className="global-header max-w-3xl mx-auto mb-20">
                    <span className="text-xs font-black text-[#f08a30] tracking-[0.3em] uppercase mb-6 block font-mono">Global Intelligence</span>
                    <h3 className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 italic leading-none">
                        Securing Organizations <br />
                        <span className="text-[#f08a30]">Worldwide</span>
                    </h3>
                    <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed italic">
                        Distributed security operations centers providing 24x7 coverage across all major compliance jurisdictions.
                    </p>
                </div>

                <div className="map-container relative w-full xl:max-w-6xl mx-auto h-[400px] md:h-[650px] bg-slate-50 rounded-[4rem] shadow-2xl flex items-center justify-center overflow-hidden border-8 border-white">
                    {/* World Map Overlay */}
                    <div className="absolute inset-0 opacity-[0.15] bg-[#1e3a8a] mix-blend-multiply pointer-events-none" style={{
                        WebkitMaskImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
                        WebkitMaskPosition: "center", WebkitMaskRepeat: "no-repeat", WebkitMaskSize: "contain",
                        maskImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')",
                        maskPosition: "center", maskRepeat: "no-repeat", maskSize: "contain",
                    }} />

                    {/* Global Hub Points */}
                    {clientLocations.map((loc, idx) => (
                        <div key={loc.name} ref={(el) => { if (el) markersRef.current[idx] = el; }} className="absolute z-20 group" style={{ top: loc.coords.top, left: loc.coords.left }}>
                            <div className="relative">
                                <div className="absolute -inset-4 bg-[#f08a30] rounded-full opacity-20 animate-ping" />
                                <div className="w-4 h-4 bg-[#f08a30] rounded-full shadow-[0_0_20px_rgba(240,138,48,0.6)] relative z-10 border-2 border-white" />

                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 transition-all duration-300">
                                    <div className="bg-[#1e3a8a] text-white px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap shadow-xl flex items-center gap-2 italic">
                                        <div className="w-1.5 h-1.5 bg-[#f08a30] rounded-full animate-pulse" />
                                        {loc.name}
                                    </div>
                                    <div className="w-2 h-2 bg-[#1e3a8a] rotate-45 mx-auto -mt-1" />
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Legend/Info */}
                    <div className="absolute bottom-10 left-10 text-left bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-slate-100 shadow-sm hidden md:block">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-2 h-2 bg-[#f08a30] rounded-full animate-pulse" />
                            <span className="text-[#1e3a8a] font-black text-xs uppercase tracking-widest italic">Live Operations</span>
                        </div>
                        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tighter">Unified Threat Intelligence Network</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
