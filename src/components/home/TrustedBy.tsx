"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function TrustedBy() {
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!scrollRef.current) return;

        // Duplicate content for seamless loop
        const content = scrollRef.current.innerHTML;
        scrollRef.current.innerHTML += content;

        gsap.to(scrollRef.current, {
            xPercent: -50,
            ease: "none",
            duration: 40,
            repeat: -1,
        });
    }, []);

    return (
        <section className="py-20 bg-white border-t border-slate-100 overflow-hidden relative z-10">
            <div className="container mx-auto px-6 md:px-12 text-center relative z-10 mb-10">
                <h3 className="text-sm font-bold text-slate-500 tracking-widest uppercase">
                    Trusted by innovative teams at
                </h3>
            </div>

            <div className="relative flex overflow-hidden">
                {/* Gradients to fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

                <div ref={scrollRef} className="flex gap-16 md:gap-32 px-4 items-center whitespace-nowrap opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 15a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10zm15 0a5 5 0 100-10 5 5 0 000 10z" /><text x="50" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Acme Corp</text></svg>
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="5" width="20" height="20" rx="4" /><text x="28" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Globex</text></svg>
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="15" r="10" /><text x="28" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Initech</text></svg>
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M0 25L10 5l10 20H0z" /><text x="28" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Soylent</text></svg>
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 120 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M10 5l10 20H0z" /><text x="28" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Massive Dynamic</text></svg>
                    <svg className="h-8 w-auto flex-shrink-0" viewBox="0 0 100 30" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="15" r="10" fill="none" stroke="currentColor" strokeWidth="4" /><text x="28" y="22" fontFamily="sans-serif" fontSize="20" fontWeight="bold">Umbrella</text></svg>
                </div>
            </div>
        </section>
    );
}
