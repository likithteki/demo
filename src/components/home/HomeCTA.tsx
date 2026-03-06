"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import DotGrid from "../global/DotGrid";

export default function HomeCTA() {
    return (
        <section className="py-20 relative overflow-hidden bg-white">
            {/* Background pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.03] grayscale pointer-events-none">
                <img src="/images/home/security_lock_abstract.png" className="w-full h-full object-cover" alt="Background" />
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
                <div className="max-w-5xl mx-auto rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden bg-[#1e3a8a] group transition-all duration-500 hover:shadow-blue-900/20">
                    {/* Background Specialist */}
                    <img src="/images/professional/server_specialist.png" className="absolute inset-0 w-full h-full object-cover opacity-10 group-hover:scale-105 transition-transform duration-1000" alt="Specialist" />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1e3a8a] via-transparent to-transparent opacity-60" />

                    <div className="relative z-10">
                        <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-xl mb-6 border border-white/20 backdrop-blur-sm">
                            <ShieldCheck className="w-8 h-8 text-[#f08a30]" />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-6 italic leading-tight">
                            Ready to Secure Your <br />
                            <span className="text-[#f08a30]">Enterprise?</span>
                        </h2>
                        <p className="text-blue-100 text-lg font-medium mb-10 max-w-2xl mx-auto leading-relaxed opacity-80">
                            Schedule a strategic technical consultation with our security engineers to discuss your unique architecture requirements and compliance goals.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link href="/contact" className="w-full sm:w-auto px-10 py-5 bg-white text-[#1e3a8a] font-black rounded-xl shadow-2xl hover:bg-slate-50 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-3 italic">
                                Book Consultation <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link href="/about" className="w-full sm:w-auto px-10 py-5 text-white font-black rounded-xl border-2 border-white/20 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 italic text-sm">
                                Learn About Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
