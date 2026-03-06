import Link from "next/link";
import { Linkedin, Instagram, Github, Shield, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaYoutube, FaInstagram } from "react-icons/fa6";

export default function Footer() {
    const recentBlogs = [
        { title: "Supply Chain Attack Analysis", date: "Nov 15, 2024", href: "/blog/supply-chain-attack" },
        { title: "SOC2 Compliance Myths", date: "Aug 02, 2025", href: "/blog/soc2-compliance" },
        { title: "GraphQL Security Logic", date: "Jan 24, 2026", href: "/blog/graphql-bypasses" },
    ];

    return (
        <footer className="bg-white border-t border-slate-100 pt-16 pb-12 relative z-10 overflow-hidden">
            {/* Subtle background element */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-50/50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-60"></div>

            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    <div className="flex flex-col">
                        <h2 className="text-xl font-black text-[#1e3a8a] mb-8 tracking-tighter italic">NEXACORE IT SOLUTIONS</h2>
                        <div className="space-y-6 mb-10">
                            <a href="mailto:info@nexacoreitsol.com" className="flex items-center gap-3 text-slate-600 hover:text-[#1e3a8a] transition-colors group">
                                <Mail className="w-5 h-5 text-[#f08a30]" />
                                <span className="text-sm font-bold group-hover:underline">info@nexacoreitsol.com</span>
                            </a>
                            <a href="tel:+18566516488" className="flex items-center gap-3 text-slate-600 hover:text-[#1e3a8a] transition-colors group">
                                <Phone className="w-5 h-5 text-[#f08a30]" />
                                <span className="text-sm font-bold group-hover:underline">+1 856-651-6488</span>
                            </a>
                            <div className="flex items-start gap-3 text-slate-600">
                                <MapPin className="w-5 h-5 text-[#f08a30] shrink-0 mt-0.5" />
                                <span className="text-sm font-bold leading-relaxed">35, South Sivan Koil Street, <br />Vadapalani, Chennai 26</span>
                            </div>
                        </div>
                        <ul className="flex gap-4">
                            {[
                                { icon: <FaFacebookF className="w-5 h-5" />, href: "https://facebook.com/" },
                                { icon: <FaXTwitter className="w-5 h-5" />, href: "https://x.com/" },
                                { icon: <FaInstagram className="w-5 h-5" />, href: "https://instagram.com/" },
                                { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/company/" },
                                { icon: <FaYoutube className="w-5 h-5" />, href: "https://youtube.com/" }
                            ].map((social, i) => (
                                <li key={i}>
                                    <a href={social.href} className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-white hover:bg-[#1e3a8a] hover:border-[#1e3a8a] transition-all shadow-sm">
                                        {social.icon}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links & Commitment */}
                    <div>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link href="/" className="text-slate-500 hover:text-[#1e3a8a] transition-all duration-300 transform hover:translate-x-1 block">Home</Link></li>
                            <li><Link href="/about" className="text-slate-500 hover:text-[#1e3a8a] transition-all duration-300 transform hover:translate-x-1 block">Why Us</Link></li>
                            <li><Link href="/partnership" className="text-slate-500 hover:text-[#1e3a8a] transition-all duration-300 transform hover:translate-x-1 block">Partner Program</Link></li>
                            <li><Link href="/contact" className="text-[#f08a30] hover:text-[#1e3a8a] transition-all duration-300 transform hover:translate-x-1 block">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services (Restored Nested Version) */}
                    <div>
                        <h4 className="text-[#1e3a8a] font-black uppercase tracking-widest mb-6 text-xs italic">Expertise</h4>
                        <div className="space-y-4">
                            <div>
                                <h5 className="text-[#10192e] text-[10px] font-black mb-2 uppercase tracking-tighter italic">IT Support</h5>
                                <ul className="space-y-1.5 pl-2 border-l border-slate-100">
                                    <li><Link href="/services/noc" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">NOC Operations</Link></li>
                                    <li><Link href="/services/website-maintenance" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">Web Maintenance</Link></li>
                                    <li><Link href="/services/backup-management" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">Backup Managementt</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="text-[#10192e] text-[10px] font-black mb-2 uppercase tracking-tighter italic">Cybersecurity Services</h5>
                                <ul className="space-y-1.5 pl-2 border-l border-slate-100">
                                    <li><Link href="/services/vapt" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">VAPT </Link></li>
                                    <li><Link href="/services/soc" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">SOC</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="text-[#10192e] text-[10px] font-black mb-2 uppercase tracking-tighter italic">Cloud Services</h5>
                                <ul className="space-y-1.5 pl-2 border-l border-slate-100">
                                    <li><Link href="/services/azure-consulting" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">Azure Consulting</Link></li>
                                    <li><Link href="/services/m365" className="text-slate-500 hover:text-[#f08a30] text-[11px] font-bold transition-all duration-300 transform hover:translate-x-1 block">Microsoft 365 Services</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Recent Blogs */}
                    <div>
                        <h4 className="text-[#1e3a8a] font-black uppercase tracking-widest mb-6 text-xs italic">Recent Blogs</h4>
                        <div className="space-y-6">
                            {recentBlogs.map((blog, i) => (
                                <Link key={i} href={blog.href} className="block group">
                                    <h5 className="text-slate-800 text-[11px] font-black mb-1 group-hover:text-[#f08a30] transition-all group-hover:translate-x-1 duration-300 italic">{blog.title}</h5>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{blog.date}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.2em]">
                        © 2020-2026 NEXACORE. Website Designed by NEXACORE.
                    </div>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest pr-12 md:pr-24">
                        <Link href="/legal" className="text-[#1e3a8a] hover:text-[#f08a30] transition-colors relative group">
                            Privacy Policy & Terms and conditions
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f08a30] transition-all group-hover:w-full"></span>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
