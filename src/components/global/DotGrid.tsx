"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

interface DotGridProps {
    className?: string;
    dotColor?: string;
    gridSize?: number;
    dotSize?: number;
}

export default function DotGrid({
    className = "",
    dotColor = "white",
    gridSize = 32,
    dotSize = 1.2,
}: DotGridProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const mixRef = useRef<HTMLDivElement>(null);

    const [mounted, setMounted] = React.useState(false);

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;

            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            // Calculate normalized coordinates (-1 to 1)
            const x = (clientX / innerWidth - 0.5) * 2;
            const y = (clientY / innerHeight - 0.5) * 2;

            // Apply parallax effect with different intensities
            gsap.to(gridRef.current, {
                x: x * 15,
                y: y * 15,
                duration: 1,
                ease: "power2.out"
            });

            gsap.to(mixRef.current, {
                x: x * 25,
                y: y * 25,
                duration: 1.2,
                ease: "power2.out"
            });
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    if (!mounted) return null;

    return (
        <div ref={containerRef} className={`absolute inset-0 pointer-events-none overflow-hidden z-0 ${className}`}>
            {/* Base Grid */}
            <div
                ref={gridRef}
                className="absolute inset-[-50px]" // Larger than parent to prevent edge clipping during parallax
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.22) ${dotSize}px, transparent ${dotSize}px)`,
                    backgroundSize: `${gridSize}px ${gridSize}px`,
                    maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
                }}
            />

            {/* "Mix" Layer - Randomized dots with more movement */}
            <div
                ref={mixRef}
                className="absolute inset-[-100px] opacity-50"
                style={{
                    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) ${dotSize * 1.5}px, transparent ${dotSize * 1.5}px)`,
                    backgroundSize: `${gridSize * 2}px ${gridSize * 2}px`,
                    backgroundPosition: `${gridSize / 2}px ${gridSize / 2}px`,
                    maskImage: "radial-gradient(circle at 50% 50%, black 20%, transparent 80%)",
                    WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 20%, transparent 80%)",
                }}
            />

            {/* Floating accent dots for "Next Level" feel */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full bg-cyan-400/20 blur-[1px]"
                    style={{
                        width: dotSize * 3,
                        height: dotSize * 3,
                        left: `${10 + Math.random() * 80}%`,
                        top: `${10 + Math.random() * 80}%`,
                    }}
                    animate={{
                        opacity: [0.1, 0.4, 0.1],
                        scale: [1, 1.5, 1],
                        x: [0, Math.random() * 50 - 25, 0],
                        y: [0, Math.random() * 50 - 25, 0],
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 2,
                    }}
                />
            ))}
        </div>
    );
}
