"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    Calendar,
    Clock,
    Bookmark,
    Twitter,
    Linkedin,
    Facebook,
    CheckCircle2,
    ChevronRight,
    Terminal,
    Shield
} from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import DotGrid from "@/components/global/DotGrid";

export default function BlogPost() {
    const params = useParams();
    const slug = params?.slug as string;
    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center pt-32">
                <h1 className="text-4xl font-black text-[#1e3a8a] mb-4">Post Not Found</h1>
                <Link href="/blog" className="text-[#f08a30] font-bold flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Blog
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen pt-32 pb-24 relative overflow-hidden">
            {/* Background elements to match theme */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Navigation Breadcrumb-style */}
                <div className="flex items-center gap-2 mb-12 text-sm font-bold">
                    <Link href="/blog" className="text-slate-400 hover:text-[#1e3a8a] transition-colors">Research</Link>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                    <span className="text-[#f08a30] italic uppercase tracking-widest">{post.category}</span>
                </div>

                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <header className="mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <h1 className="text-4xl md:text-6xl font-black text-[#1e3a8a] tracking-tighter leading-[1.1] mb-10 italic">
                                {post.title}
                            </h1>
                        </motion.div>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 py-8 border-y border-slate-100 mb-12">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-900/20">
                                    {post.author.initial}
                                </div>
                                <div>
                                    <div className="text-xl font-black text-[#1e3a8a] italic">{post.author.name}</div>
                                    <div className="text-slate-500 font-bold text-sm tracking-wide uppercase">{post.author.role}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-black">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-[#f08a30]" /> {post.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-[#f08a30]" /> {post.readTime}
                                </div>
                                <div className="flex gap-3 ml-4">
                                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-[#1e3a8a] hover:bg-white border border-slate-100 hover:border-slate-200 transition-all shadow-sm">
                                        <Twitter className="w-4 h-4" />
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-400 hover:text-[#1e3a8a] hover:bg-white border border-slate-100 hover:border-slate-200 transition-all shadow-sm">
                                        <Linkedin className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Content Section */}
                    <article className="space-y-10">
                        {post.content.map((item, idx) => {
                            switch (item.type) {
                                case 'paragraph':
                                    return (
                                        <p key={idx} className="text-xl text-slate-600 leading-[1.8] font-medium">
                                            {item.text}
                                        </p>
                                    );
                                case 'heading':
                                    return (
                                        <h2 key={idx} className="text-3xl md:text-4xl font-black text-[#1e3a8a] pt-8 italic tracking-tight">
                                            {item.text}
                                        </h2>
                                    );
                                case 'highlight':
                                    return (
                                        <div key={idx} className="relative p-10 md:p-12 bg-slate-50 rounded-[3rem] border-l-8 border-[#f08a30] overflow-hidden">
                                            <div className="absolute top-0 right-0 p-8 opacity-5 text-[#1e3a8a]">
                                                <Shield className="w-24 h-24" />
                                            </div>
                                            <p className="text-2xl font-black text-[#1e3a8a] italic leading-snug relative z-10">
                                                "{item.text}"
                                            </p>
                                        </div>
                                    );
                                case 'code':
                                    return (
                                        <div key={idx} className="rounded-3xl bg-[#1e3a8a] p-8 md:p-12 shadow-2xl relative group">
                                            <div className="flex items-center justify-between mb-6">
                                                <div className="flex gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                                </div>
                                                <div className="text-[10px] font-black tracking-widest text-[#f08a30] uppercase">Technical Excerpt // {item.language}</div>
                                            </div>
                                            <pre className="font-mono text-blue-100 text-sm md:text-base leading-relaxed overflow-x-auto selection:bg-[#f08a30] selection:text-white">
                                                <code>{item.code}</code>
                                            </pre>
                                            <Terminal className="absolute bottom-6 right-6 w-6 h-6 text-blue-800/50 group-hover:text-[#f08a30] transition-colors" />
                                        </div>
                                    );
                                case 'list':
                                    return (
                                        <ul key={idx} className="space-y-6">
                                            {item.items?.map((listItem, lIdx) => (
                                                <li key={lIdx} className="flex items-start gap-4">
                                                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-1">
                                                        <CheckCircle2 className="w-4 h-4 text-[#f08a30]" />
                                                    </div>
                                                    <span className="text-lg text-slate-600 font-bold leading-relaxed">{listItem}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    );
                                default:
                                    return null;
                            }
                        })}
                    </article>

                    {/* Footer CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-24 p-12 md:p-16 bg-[#1e3a8a] rounded-[4rem] text-center relative overflow-hidden group shadow-2xl shadow-blue-900/20"
                    >
                        <DotGrid className="opacity-20 translate-y-1/4" />
                        <div className="absolute inset-0 opacity-10 grayscale group-hover:scale-110 transition-transform duration-[2000ms]">
                            <img src="/images/home/modern_server_room.png" alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-black text-white mb-6 italic tracking-tight">Securing Your Perimeter?</h3>
                            <p className="text-blue-100 text-lg mb-10 max-w-xl mx-auto font-medium">Get a tactical assessment of your infrastructure's resilience against the latest threat vectors.</p>
                            <Link href="/contact" className="inline-flex px-10 py-5 bg-[#f08a30] text-white font-black rounded-2xl hover:bg-[#e07a20] transition-all hover:scale-105 shadow-xl">
                                Request Assessment ⮕
                            </Link>
                        </div>
                    </motion.div>

                    {/* Navigation Links */}
                    <div className="mt-16 flex items-center justify-between border-t border-slate-100 pt-12">
                        <Link href="/blog" className="flex items-center gap-2 text-[#1e3a8a] font-black hover:text-[#f08a30] transition-colors group italic">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> BACK TO ALL RESEARCH
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

