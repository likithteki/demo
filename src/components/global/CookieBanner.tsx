"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check local storage after mount
        const hasConsent = localStorage.getItem("cookie_consent");
        if (!hasConsent) {
            // Delay showing banner slightly for better UX
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie_consent", "accepted");
        setIsVisible(false);
    };

    const handleReject = () => {
        localStorage.setItem("cookie_consent", "rejected");
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-[400px] z-[100] bg-card/95 backdrop-blur-md border border-border rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.8)] overflow-hidden"
                >
                    <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 brand-gradient text-slate-900 !important/10 rounded-full brand-text">
                                    <Cookie className="w-5 h-5" />
                                </div>
                                <h4 className="text-foreground font-bold">Privacy Controls</h4>
                            </div>
                            <button
                                onClick={handleReject}
                                className="text-muted hover:text-foreground transition-colors"
                                aria-label="Close"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-sm text-muted mb-6 leading-relaxed">
                            We use essential cookies to make our site work. With your consent, we may also use non-essential cookies to improve user experience and analyze website traffic.
                        </p>

                        <div className="flex gap-3">
                            <button
                                onClick={handleAccept}
                                className="flex-1 py-2.5 brand-gradient text-slate-900 !important transition hover:opacity-90 text-slate-900 border-0 text-sm font-bold rounded-full transition-colors"
                            >
                                Accept All
                            </button>
                            <button
                                onClick={handleReject}
                                className="flex-1 py-2.5 bg-background border border-border hover:border-white/30 text-foreground text-sm font-medium rounded-full transition-colors"
                            >
                                Reject Non-Essential
                            </button>
                        </div>
                    </div>
                    {/* Progress bar effect to signify automated disappearance or just aesthetics */}
                    <div className="h-1 w-full bg-background">
                        <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 15, ease: "linear" }}
                            className="h-full bg-gradient-to-r from-transparent to-[#3b82f6]"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
