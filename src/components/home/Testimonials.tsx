"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import DotGrid from "../global/DotGrid";

const testimonials = [
    { quote: "Nexacore completely overhauled our SOC. Their capability to detect elusive threat patterns is unmatched.", author: "CISO, SaaS Startup", avatar: "/images/avatars/ciso.png" },
    { quote: "The Red Team engagement opened our eyes to logical flaws that automated scanners completely missed.", author: "Security Head, AI Startup", avatar: "/images/avatars/security-head.png" },
    { quote: "Their reporting is executive-ready, yet technically profound for our development teams.", author: "CTO, HealthTech Platform", avatar: "/images/avatars/cto.png" },
    { quote: "The most transparent and proactive VAPT security partner we've ever worked with. A true extension of our team.", author: "Director of Security, Cloud Infrastructure Provider", avatar: "/images/avatars/director-security.png" },
];

export default function Testimonials() {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollRef.current) return;
        scrollRef.current.innerHTML += scrollRef.current.innerHTML;
        gsap.to(scrollRef.current, { xPercent: -50, ease: "none", duration: 90, repeat: -1 });
    }, []);

    return (
        <section className="py-20 overflow-hidden relative bg-white group">
            {/* Subtle background abstract */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 mb-16 text-center relative z-10">
                <span className="text-xs font-black text-[#f08a30] tracking-[0.3em] uppercase mb-4 block font-mono italic">Industry Feedback</span>
                <h3 className="text-3xl md:text-6xl font-black text-[#1e3a8a] tracking-tighter italic leading-tight">
                    Validated by <span className="text-[#f08a30]">Market Leaders</span>
                </h3>
            </div>

            <div className="relative flex overflow-hidden">
                {/* Edge fades */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                <div ref={scrollRef} className="flex gap-8 px-6 items-center whitespace-nowrap pb-12">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="w-[350px] md:w-[480px] flex-shrink-0 p-8 md:p-12 rounded-[2.5rem] whitespace-normal relative bg-slate-50/50 border border-slate-100 shadow-sm hover:border-[#1e3a8a]/20 hover:bg-white hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group cursor-pointer">
                            <div className="text-[#f08a30] mb-6 text-5xl font-serif font-black opacity-10 group-hover:opacity-30 transition-opacity italic">"</div>
                            <p className="text-slate-600 italic mb-8 text-lg font-medium leading-[1.6] relative z-10 group-hover:text-[#1e3a8a] transition-colors">&ldquo;{t.quote}&rdquo;</p>
                            <div className="flex items-center gap-6 border-t border-slate-200/50 pt-8 mt-auto">
                                <div className="w-14 h-14 rounded-2xl overflow-hidden flex items-center justify-center bg-white border border-slate-100 shadow-sm transition-transform group-hover:scale-110">
                                    <img src={t.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <div className="font-black text-[#1e3a8a] text-xs tracking-widest uppercase italic">{t.author.split(',')[0]}</div>
                                    <div className="text-[#f08a30] text-[9px] font-bold uppercase tracking-widest mt-1 opacity-80 italic">{t.author.split(',').slice(1).join(',')}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
