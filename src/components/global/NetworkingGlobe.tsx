"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const services = [
    { name: "SOC", x: -140, y: -100, delay: 0 },
    { name: "M365", x: 0, y: -160, delay: 0.1 },
    { name: "VAPT", x: 140, y: -100, delay: 0.2 },
    { name: "NOC", x: 160, y: 40, delay: 0.3 },
    { name: "Web Maintenance", x: 0, y: 160, delay: 0.4 },
    { name: "IT Administration", x: -160, y: 40, delay: 0.5 },
];

export default function NetworkingGlobe() {
    return (
        <div className="w-full h-full flex items-center justify-center relative overflow-visible scale-75 lg:scale-100">
            {/* Central Hexagon Core */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-20 flex items-center justify-center"
            >
                {/* 3D Glass Hexagon */}
                <motion.div
                    animate={{
                        rotateZ: [0, 360],
                        filter: [
                            "drop-shadow(0 0 20px rgba(0,183,255,0.4))",
                            "drop-shadow(0 0 40px rgba(0,183,255,0.6))",
                            "drop-shadow(0 0 20px rgba(0,183,255,0.4))"
                        ]
                    }}
                    transition={{
                        rotateZ: { duration: 30, repeat: Infinity, ease: "linear" },
                        filter: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                    className="w-40 h-40 bg-white/5 backdrop-blur-xl border border-white/20 rounded-[2rem] shadow-2xl flex items-center justify-center transform rotate-45"
                    style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
                >
                    <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full blur-2xl animate-pulse" />
                </motion.div>

                {/* Service Nodes & Lines */}
                {services.map((service, i) => (
                    <div key={i} className="absolute inset-0 flex items-center justify-center">
                        {/* Connecting Line */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: Math.sqrt(service.x ** 2 + service.y ** 2) }}
                            transition={{ duration: 1, delay: service.delay + 0.5 }}
                            className="absolute h-[1px] bg-gradient-to-r from-blue-500 to-transparent origin-left opacity-30"
                            style={{
                                transform: `rotate(${Math.atan2(service.y, service.x) * (180 / Math.PI)}deg)`,
                                left: "50%",
                            }}
                        />

                        {/* Node */}
                        <motion.div
                            initial={{ opacity: 0, x: 0, y: 0 }}
                            animate={{ opacity: 1, x: service.x, y: service.y }}
                            transition={{ duration: 0.8, delay: service.delay + 1 }}
                            className="group cursor-pointer"
                        >
                            {/* Pulse Inner Circle */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.8)]" />

                            {/* Label */}
                            <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                                <span className="bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase text-cyan-400 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all shadow-xl">
                                    {service.name}
                                </span>
                            </div>
                        </motion.div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
