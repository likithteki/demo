"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPaperPlane, FaXmark } from "react-icons/fa6";
import { Bot, Headphones, Shield, MessageSquare, Send } from "lucide-react";

import { siteKnowledge, defaultResponses } from "@/data/siteContent";

// Synthesize a soft notification "blip" using Web Audio API (No external dependencies)
const playNotificationSound = () => {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = "sine";
        osc.frequency.setValueAtTime(500, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
    } catch (e) {
        // Silently ignore if audio context is blocked by browser policy
    }
};

// Animated Chat Icon - Professional IT Version
const NexaCoreBotIcon = ({ className = "w-full h-full" }: { className?: string }) => (
    <div className={`relative flex items-center justify-center ${className} bg-[#1e3a8a] rounded-full shadow-[0_10px_20px_rgba(30,58,138,0.2)] border border-white/20`}>
        <MessageSquare className="w-[50%] h-[50%] text-white" />
    </div>
);

type Message = {
    id: number;
    text: string;
    sender: "bot" | "user";
    hasContactButton?: boolean;
};

export default function AIChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: defaultResponses.greeting, sender: "bot" }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage: Message = { id: Date.now(), text: inputValue, sender: "user" };
        setMessages((prev) => [...prev, userMessage]);
        setInputValue("");
        setIsTyping(true);

        // Simulate AI response based on site knowledge
        setTimeout(() => {
            const text = userMessage.text.toLowerCase();
            let botResponse = defaultResponses.fallback;
            let showContactButton = text.includes("contact");

            // Simple priority matching
            if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
                botResponse = defaultResponses.greeting;
            } else if (text.includes("services") || text.includes("what do you do") || text.includes("offer")) {
                botResponse = defaultResponses.services_overview;
            } else {
                // Tactical search in site knowledge
                let bestMatch: string | null = null;
                for (const key in siteKnowledge) {
                    const category = siteKnowledge[key];
                    if (category.keywords.some(kw => text.includes(kw))) {
                        bestMatch = category.response;

                        // Drill down into sub-categories if applicable (e.g., VAPT specific services)
                        if (category.subCategories) {
                            for (const sub of category.subCategories) {
                                if (sub.keywords.some(kw => text.includes(kw))) {
                                    bestMatch = sub.response;
                                    break;
                                }
                            }
                        }
                        break;
                    }
                }
                if (bestMatch) botResponse = bestMatch;
            }

            playNotificationSound();
            setMessages((prev) => [...prev, {
                id: Date.now() + 1,
                text: botResponse,
                sender: "bot",
                hasContactButton: showContactButton
            }]);
            setIsTyping(false);
        }, 1000);
    };

    return (
        <div className="fixed bottom-8 right-8 z-[120] flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="mb-4 w-[350px] sm:w-[400px] h-[550px] bg-white/95 backdrop-blur-2xl border border-slate-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 bg-[#1e3a8a] relative overflow-hidden">
                            {/* Hex pattern background for header */}
                            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/images/dots.png')] bg-repeat"></div>

                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                                    <MessageSquare className="w-6 h-6 text-white" />
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="font-black text-sm text-white uppercase tracking-wider">NexaCore</h3>

                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all relative z-10 border border-white/10"
                            >
                                <FaXmark className="text-base" />
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 bg-slate-50/50 backdrop-blur-sm scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
                            {messages.map((msg) => (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    key={msg.id}
                                    className={`flex gap-3 items-end ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    {msg.sender === "bot" && (
                                        <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                                            <Shield className="w-4 h-4 text-[#1e3a8a]" />
                                        </div>
                                    )}
                                    <div className="flex flex-col gap-2 max-w-[80%]">
                                        <div
                                            className={`p-4 text-[13px] leading-relaxed ${msg.sender === "user"
                                                ? "bg-[#f08a30] text-white font-bold rounded-2xl rounded-br-none shadow-lg"
                                                : "bg-white border border-slate-200 text-slate-700 rounded-2xl rounded-bl-none font-bold shadow-sm"
                                                }`}
                                        >
                                            {msg.text}
                                        </div>
                                        {msg.hasContactButton && (
                                            <a
                                                href="/contact"
                                                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-[#1e3a8a] text-white text-xs font-black uppercase tracking-wider rounded-xl hover:bg-[#2563eb] transition-all shadow-md hover:shadow-lg w-fit"
                                            >
                                                Contact Us
                                                <Send className="w-3 h-3" />
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start gap-3 items-end">
                                    <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                                        <MessageSquare className="w-4 h-4 text-[#1e3a8a] animate-pulse" />
                                    </div>
                                    <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-bl-none flex gap-1.5 shadow-sm">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a8a] animate-bounce" style={{ animationDelay: "0ms" }}></span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a8a] animate-bounce" style={{ animationDelay: "150ms" }}></span>
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#1e3a8a] animate-bounce" style={{ animationDelay: "300ms" }}></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} className="p-4 bg-white/90 backdrop-blur-lg border-t border-slate-200 flex gap-3">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Say hello..."
                                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#6366f1]/50 focus:ring-2 focus:ring-[#6366f1]/20 transition-all shadow-sm placeholder:text-slate-400"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim()}
                                className="w-[44px] h-[44px] rounded-2xl bg-[#1e3a8a] text-white flex items-center justify-center transition-all disabled:opacity-50 shadow-md hover:shadow-lg shrink-0 hover:-translate-y-0.5"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 1 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`group relative w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xl hover:shadow-2xl transition-all pointer-events-auto p-3 hover:-translate-y-1 ${isOpen ? "rotate-180 shadow-sm hover:translate-y-0" : ""
                    }`}
            >
                {/* Pulsing Sonar Effect (Why Choose Us Style) */}
                <span className="absolute -inset-1 bg-[#1e3a8a] rounded-full opacity-25 animate-ping group-hover:opacity-40 transition-opacity"></span>

                {isOpen ? (
                    <FaXmark className="text-2xl text-slate-500 group-hover:text-red-500 transition-colors relative z-10" />
                ) : (
                    <NexaCoreBotIcon className="w-full h-full relative z-10 group-hover:scale-110 transition-transform" />
                )}

                {/* Pulsing notification dot */}
                {!isOpen && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-[#f08a30] border-2 border-white rounded-full animate-pulse shadow-sm"></span>
                )}
            </motion.button>
        </div>
    );
}
