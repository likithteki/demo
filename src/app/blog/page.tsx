"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Bookmark } from "lucide-react";
import DotGrid from "@/components/global/DotGrid";

import { blogPosts } from "@/data/blog-posts";

const featuredPost = blogPosts[0];
const posts = blogPosts.slice(1);


const categories = ["All", "SOC", "Cloud Security", "Zero-Day Analysis", "Compliance", "VAPT"];

export default function BlogPage() {
    return (
        <div className="bg-white pt-32 pb-24 min-h-screen relative overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-40"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                {/* Header */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#1e3a8a] text-xs font-black mb-8 uppercase tracking-widest">
                        NexaCore Research & Case Studies
                    </div>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-7xl font-black text-[#1e3a8a] tracking-tighter mb-8 italic leading-tight">
                        Research &
                        <span className="text-[#f08a30]"> Intelligence</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-slate-600 leading-relaxed font-medium">
                        Technical write-ups, vulnerability disclosures, and strategic defensive methodologies straight from our engineering team.
                    </motion.p>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {categories.map((cat, idx) => (
                        <button key={cat} className={`px-8 py-3 rounded-2xl text-sm font-black transition-all ${idx === 0 ? "bg-[#1e3a8a] text-white shadow-lg" : "bg-white text-slate-500 border border-slate-100 hover:border-[#f08a30] hover:text-[#f08a30]"}`}>
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Featured Post */}
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-24 rounded-[4rem] border border-slate-100 overflow-hidden group bg-slate-50 hover:shadow-2xl transition-all duration-500 shadow-sm">
                    <div className="flex flex-col lg:flex-row min-h-[500px]">
                        <div className="w-full lg:w-1/2 bg-white relative overflow-hidden flex items-center justify-center p-12">
                            <img
                                src="/images/services/consultant_tablet.png"
                                alt="Featured Research"
                                className="w-full h-full object-cover rounded-[3rem] transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-[#1e3a8a]/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        <div className="w-full lg:w-1/2 p-12 md:p-20 flex flex-col justify-center">
                            <span className="text-[#f08a30] font-black text-xs tracking-widest uppercase mb-6 block">{featuredPost.category}</span>
                            <h2 className="text-3xl lg:text-5xl font-black text-[#1e3a8a] mb-8 leading-tight tracking-tighter italic">
                                <Link href={`/blog/${featuredPost.slug}`} className="hover:text-[#f08a30] transition-colors">{featuredPost.title}</Link>
                            </h2>
                            <p className="text-slate-600 text-lg mb-10 leading-relaxed font-medium">{featuredPost.excerpt}</p>
                            <div className="mt-auto border-t border-slate-200 pt-8">
                                <div className="flex items-center gap-8 text-sm text-slate-500 font-bold">
                                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#f08a30]" /> {featuredPost.date}</div>
                                    <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#f08a30]" /> {featuredPost.readTime}</div>
                                </div>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="text-[#1e3a8a] font-black italic">By {featuredPost.author.name}</div>
                                    <Link href={`/blog/${featuredPost.slug}`} className="text-[#f08a30] font-black flex items-center gap-2 group-hover:translate-x-2 transition-transform self-start md:self-auto">READ ARTICLE <ArrowRight className="w-4 h-4" /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
                    {posts.map((post, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                            className="bg-white rounded-[3.5rem] p-12 border border-slate-100 hover:border-[#f08a30]/30 hover:shadow-2xl transition-all duration-500 group flex flex-col">
                            <div className="flex justify-between items-start mb-8">
                                <span className="text-[#f08a30] font-black text-xs tracking-widest uppercase bg-blue-50 px-4 py-1.5 rounded-full">{post.category}</span>
                            </div>
                            <h3 className="text-2xl font-black text-[#1e3a8a] mb-6 leading-tight tracking-tight italic">
                                <Link href={`/blog/${post.slug}`} className="hover:text-[#f08a30] transition-colors">{post.title}</Link>
                            </h3>
                            <p className="text-slate-600 mb-10 line-clamp-3 leading-relaxed font-medium">{post.excerpt}</p>
                            <div className="mt-auto border-t border-slate-100 pt-8">
                                <div className="flex items-center justify-between text-xs text-slate-500 font-bold mb-4">
                                    <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-[#f08a30]" /> {post.date}</div>
                                    <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#f08a30]" /> {post.readTime}</div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#1e3a8a] font-black text-sm italic">By {post.author.name}</span>
                                    <Link href={`/blog/${post.slug}`} className="text-[#f08a30] font-black flex items-center gap-2 group-hover:translate-x-2 transition-transform">READ ARTICLE <ArrowRight className="w-4 h-4" /></Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
