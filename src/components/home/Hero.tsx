"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#0f172a] pt-40 pb-20 group">
            {/* Professional Background Depth: Radial Glow & Texture */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-blue-900/10 rounded-full blur-[180px] opacity-40"></div>
                {/* Subtle texture match to site-wide patterns */}
                <div className="absolute inset-0 bg-[url('/images/dots.png')] bg-repeat opacity-[0.03] grayscale pointer-events-none"></div>
            </div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left content: Clean Typography (Intensified Entrance) */}
                    <motion.div
                        initial={{ opacity: 0, x: -100, filter: "blur(10px)" }}
                        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="flex flex-col items-start text-left max-w-2xl"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center gap-4 mb-10"
                        >
                            <div className="flex items-center gap-3">
                                <div className="h-[2px] w-6 bg-[#f08a30]"></div>
                                <div className="w-1.5 h-1.5 rounded-full bg-[#f08a30]"></div>
                            </div>
                            <span className="text-white font-black tracking-[0.4em] uppercase text-xs md:text-sm">
                                NEXACORE IT SOLUTIONS
                            </span>
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#f08a30]"></div>
                                <div className="h-[2px] w-6 bg-[#f08a30]"></div>
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-tighter text-white mb-8 leading-[0.9] italic overflow-visible"
                        >
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-400 pr-12 inline-block">
                                Digital Defence <br className="hidden md:block" />
                                <span className="text-slate-300">for your </span>
                                <span className="text-[#f08a30]">Business</span>
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="text-xl md:text-2xl font-medium text-slate-300 mb-12 leading-relaxed max-w-xl"
                        >
                            Enterprise-Grade Cybersecurity, <br className="hidden sm:block" />
                            IT Compliance & Manage Services for MSPs
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
                        >
                            <button
                                onClick={() => {
                                    const nextSection = document.getElementById("services");
                                    nextSection?.scrollIntoView({ behavior: "smooth" });
                                }}
                                className="w-full sm:w-auto group flex items-center justify-center gap-3 px-10 py-5 bg-[#1e3a8a] text-white font-bold rounded-lg shadow-xl shadow-blue-900/10 hover:shadow-blue-900/20 hover:bg-blue-800 hover:-translate-y-1 transition-all duration-300 text-lg"
                            >
                                Get Started
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </motion.div>
                    </motion.div>

                    {/* Right content: 3D Image Perspective & Float (Increased Depth) */}
                    <motion.div
                        initial={{ opacity: 0, x: 120, scale: 0.8, rotateY: 25, rotateX: 5 }}
                        animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0, rotateX: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="relative w-full max-w-[600px] mx-auto lg:ml-auto"
                        style={{ perspective: "1500px" }}
                    >
                        {/* Dynamic Floating Container */}
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            whileHover={{ rotateY: 10, rotateX: -5, scale: 1.05, z: 50 }}
                            transition={{
                                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                                rotateY: { duration: 1, type: "spring", stiffness: 100 },
                                rotateX: { duration: 1, type: "spring", stiffness: 100 },
                                scale: { duration: 0.5 }
                            }}
                            className="relative rounded-[2.5rem] overflow-hidden shadow-[0_60px_130px_-20px_rgba(0,0,0,1)] aspect-square group border-8 border-white/90 backdrop-blur-sm shadow-[#1e3a8a]/20 cursor-crosshair transform-gpu"
                        >
                            <img
                                src="/images/home/cabinet_meeting.png"
                                alt="NexaCore Strategic Meeting"
                                className="w-full h-full object-cover transition-transform duration-[2.5s] group-hover:scale-110"
                            />
                            {/* Gradient Overlay for Depth */}
                            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-tr from-[#0f172a]/95 via-[#1e3a8a]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-700"></div>
                        </motion.div>

                        {/* Floating Badge - Added Depth Shadow */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.2 }}
                            className="absolute -right-4 md:-right-8 bottom-12 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border border-white z-20 hidden md:block"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#1e3a8a] shadow-inner">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-0.5">Global Enterprise</div>
                                    <div className="text-base font-black text-[#1e3a8a] italic tracking-tight">Secured & Certified</div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
