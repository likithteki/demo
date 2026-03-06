"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Mail, ShieldCheck, AlertCircle, CheckCircle2 } from "lucide-react";


import DotGrid from "@/components/global/DotGrid";

// ─── API endpoints ──────────────────────────────────────────────
const CONTACT_API_URL = "/api/contact";
// ────────────────────────────────────────────────────────────────────

const TABS = [
    { id: "form", label: "Send a Message", sub: "Fill out our form", icon: Mail },
] as const;

type Tab = typeof TABS[number]["id"];

function InputField({ id, name, type = "text", label, placeholder, required = true, autoComplete }: {
    id: string; name: string; type?: string; label: string;
    placeholder: string; required?: boolean; autoComplete?: string;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-semibold text-slate-200 tracking-wide">
                {label}
            </label>
            <input
                id={id} name={name} type={type} required={required}
                autoComplete={autoComplete ?? "off"}
                placeholder={placeholder}
                className="w-full bg-[#071525] border border-white/15 rounded-xl px-4 py-3 text-white text-sm
                           placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/60
                           focus:ring-1 focus:ring-cyan-400/30 transition-all duration-200"
            />
        </div>
    );
}

export default function ContactPage() {
    const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error" | "rate-limited">("idle");
    const formRef = useRef<HTMLFormElement>(null);

    const sanitize = (str: string) => {
        return str
            .trim()
            .replace(/[&<>"']/g, (m) => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[m] || m));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        // Rate limiting check (1 minute)
        const lastSubmission = localStorage.getItem("contact_last_submission");
        const now = Date.now();
        if (lastSubmission && now - parseInt(lastSubmission) < 60000) {
            setFormStatus("rate-limited");
            return;
        }

        const formData = new FormData(formRef.current);
        const name = sanitize(formData.get("from_name") as string);
        const company = sanitize(formData.get("company") as string);
        const email = sanitize(formData.get("from_email") as string);
        const message = sanitize(formData.get("message") as string);

        // Basic validation after sanitization
        if (!name || !email || !message) {
            setFormStatus("error");
            return;
        }

        setFormStatus("submitting");
        try {
            // Send to our server-side proxy
            const response = await fetch(CONTACT_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    from_name: name,
                    company: company,
                    from_email: email,
                    message: message
                }),
            });

            if (!response.ok) throw new Error("API response error");

            localStorage.setItem("contact_last_submission", Date.now().toString());
            setFormStatus("success");
            formRef.current.reset(); // Clear form on success
        } catch (err) {
            console.error("Submission error:", err);
            setFormStatus("error");
        }
    };

    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden group">
            {/* Subtle background element */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 opacity-40"></div>
            <div className="absolute inset-0 z-0 opacity-[0.04] grayscale pointer-events-none group-hover:scale-105 transition-transform duration-1000">
                <img src="/images/home/security_lock_abstract.png" className="w-full h-full object-cover" alt="Background" />
            </div>

            <div className="container mx-auto px-6 md:px-12 max-w-7xl relative z-10">
                {/* Page Header */}
                <div className="text-center mb-20">
                    <h1 className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 italic">
                        Secure Your <span className="text-[#f08a30]">Infrastructure.</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
                        Speak directly with a security engineer. No sales pitches — just technical scoping and strategic defense planning.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
                    {/* Left Column: Info & Imagery */}
                    <div className="lg:col-span-5 flex flex-col gap-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white group"
                        >
                            <img
                                src="/images/contact/support_team.png"
                                alt="NexaCore Support Team"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/60 to-transparent"></div>
                            <div className="absolute bottom-10 left-10 right-10 text-white">
                                <h4 className="text-2xl font-black mb-2 italic">A Partnership of Trust</h4>
                                <p className="text-blue-50 text-sm font-medium opacity-90">Our engineers are ready to architect your defense.</p>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                            {/* Trust Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1, duration: 0.5 }}
                                className="bg-slate-50 rounded-3xl border border-slate-100 p-8 shadow-sm"
                            >
                                <div className="w-12 h-12 mb-6 rounded-2xl bg-[#1e3a8a] flex items-center justify-center">
                                    <ShieldCheck className="w-6 h-6 text-[#f08a30]" />
                                </div>
                                <h4 className="text-[#1e3a8a] font-black text-lg mb-3">Secure Communications</h4>
                                <p className="text-sm text-slate-500 leading-relaxed">
                                    All submissions are encrypted in transit and at rest. We adhere strictly to GDPR and CCPA privacy standards.
                                </p>
                            </motion.div>

                            {/* Direct Contact */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2, duration: 0.5 }}
                                className="bg-[#1e3a8a] rounded-3xl p-8 text-white shadow-xl relative overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:rotate-12 transition-transform">
                                    <Mail className="w-24 h-24" />
                                </div>
                                <p className="text-xs font-black text-[#f08a30] uppercase tracking-widest mb-6">Direct Channel</p>
                                <a href="mailto:info@nexacoreitsol.com" className="flex items-center gap-4 text-lg font-bold hover:text-[#f08a30] transition-colors">
                                    info@nexacoreitsol.com
                                </a>
                            </motion.div>

                            {/* Location Box */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                className="bg-slate-50 rounded-3xl border border-slate-100 p-8 shadow-sm group"
                            >
                                <div className="w-12 h-12 mb-6 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#1e3a8a] group-hover:border-[#f08a30]/50 transition-colors">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <h4 className="text-[#1e3a8a] font-black text-lg mb-3 italic">Headquarters</h4>
                                <p className="text-sm text-slate-600 font-bold leading-relaxed">
                                    35, South Sivan Koil Street, <br />Vadapalani, Chennai 26
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-7 bg-white border border-slate-100 rounded-[3.5rem] p-8 md:p-16 shadow-2xl flex flex-col relative z-20"
                    >
                        <div className="mb-10">
                            <h3 className="text-3xl font-black text-[#1e3a8a] mb-2 tracking-tight">Initiate Consultation</h3>
                            <p className="text-slate-500 font-medium italic">Our response time average is under 4 hours.</p>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key="contact-form"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                className="flex-1"
                            >
                                {formStatus === "success" ? (
                                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                                        <div className="w-24 h-24 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center mx-auto mb-8 animate-bounce">
                                            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                                        </div>
                                        <h3 className="text-3xl font-black text-[#1e3a8a] mb-4 tracking-tighter italic">Message Delivered.</h3>
                                        <p className="text-slate-600 max-w-xs mx-auto font-medium">A security specialist has been notified of your inquiry.</p>
                                        <button onClick={() => setFormStatus("idle")} className="mt-10 px-8 py-3 bg-[#1e3a8a] text-white font-bold rounded-xl hover:bg-blue-800 transition-all">
                                            Send Another Request
                                        </button>
                                    </div>
                                ) : (
                                    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 h-full">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest">Full Name</label>
                                                <input id="name" name="from_name" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-[#1e3a8a] font-bold placeholder:text-slate-400 focus:outline-none focus:border-[#f08a30] transition-colors shadow-sm" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest">Company Name</label>
                                                <input id="company" name="company" placeholder="Enterprise" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-[#1e3a8a] font-bold placeholder:text-slate-400 focus:outline-none focus:border-[#f08a30] transition-colors shadow-sm" />
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <label className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest">Work Email</label>
                                            <input id="email" name="from_email" type="email" required placeholder="john@company.com" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-[#1e3a8a] font-bold placeholder:text-slate-400 focus:outline-none focus:border-[#f08a30] transition-colors shadow-sm" />
                                        </div>

                                        <div className="flex flex-col gap-2 flex-1">
                                            <label className="text-xs font-black text-[#1e3a8a] uppercase tracking-widest">Description</label>
                                            <textarea id="message" name="message" required rows={5} placeholder="Describe your security goals..." className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-[#1e3a8a] font-bold placeholder:text-slate-400 focus:outline-none focus:border-[#f08a30] transition-colors shadow-sm resize-none" />
                                        </div>

                                        <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                            <input id="gdpr" type="checkbox" required className="mt-1 w-5 h-5 rounded-lg border-slate-300 bg-white accent-[#1e3a8a] cursor-pointer" />
                                            <label htmlFor="gdpr" className="text-xs text-slate-500 leading-relaxed font-medium">
                                                I consent to the processing of my data in accordance with the <Link href="/privacy" className="text-[#1e3a8a] font-black underline">Privacy Policy</Link>. All communications are technical-first.
                                            </label>
                                        </div>

                                        {formStatus === "error" && (
                                            <div className="flex items-center gap-3 p-5 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold">
                                                <AlertCircle className="w-5 h-5 shrink-0" />
                                                <span>A transmission error occurred. Please retry or email directly.</span>
                                            </div>
                                        )}

                                        <button
                                            type="submit"
                                            disabled={formStatus === "submitting"}
                                            className="w-full py-5 bg-[#1e3a8a] text-white font-black rounded-2xl shadow-xl hover:bg-blue-800 disabled:opacity-50 transition-all active:scale-95 italic text-lg"
                                        >
                                            {formStatus === "submitting" ? "TRANSITIONING..." : "SEND SECURE MESSAGE →"}
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
