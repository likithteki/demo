"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn, FaYoutube, FaEnvelope, FaPhone } from "react-icons/fa6";
import clsx from "clsx";
import Logo from "@/components/global/Logo";

const navLinks = [
    { name: "Home", href: "/" },
];

const dropdownMenus = {
    itSupport: {
        name: "IT Support",
        href: "/services/it-support",
        items: [
            { title: "NOC Services", href: "/services/noc" },
            { title: "Website Maintenance", href: "/services/website-maintenance" },
            { title: "Backup Management", href: "/services/backup-management" },
        ]
    },
    cybersecurity: {
        name: "Cybersecurity Services",
        href: "/services/cybersecurity",
        items: [
            { title: "SOC", href: "/services/soc" },
            { title: "VAPT", href: "/services/vapt" },
        ]
    },
    itCompliance: {
        name: "Cloud Services",
        href: "/services/compliance",
        items: [
            { title: "Microsoft 365", href: "/services/m365" },
            { title: "Azure Consulting", href: "/services/azure" },
        ]
    }
};

const endLinks = [
    { name: "Blog", href: "/blog" },
    { name: "Why Us", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Body scroll lock
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMenuOpen]);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            {/* Top Bar - Blue Contact/Socials */}
            <div className="bg-[#1e3a8a] text-white py-2 hidden md:block w-full z-50">
                <div className="container mx-auto pl-8 pr-6 md:pl-12 md:pr-12 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-6">
                        <a href="mailto:info@nexacoreitsol.com" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                            <FaEnvelope /> info@nexacoreitsol.com
                        </a>
                        <span className="text-white/50">|</span>
                        <a href="tel:+18566516488" className="flex items-center gap-2 hover:text-white/80 transition-colors">
                            <FaPhone className="rotate-90" /> +1 856-651-6488
                        </a>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors"><FaFacebookF /></a>
                        <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors"><FaXTwitter /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors"><FaInstagram /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors"><FaLinkedinIn /></a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors"><FaYoutube /></a>
                    </div>
                </div>
            </div>

            <nav
                className={clsx(
                    "w-full transition-all duration-500 ease-in-out border-b shadow-lg bg-white/95 backdrop-blur-xl border-black/5"
                )}
            >
                <div className="container mx-auto pl-8 pr-6 md:pl-12 md:pr-12 flex items-center justify-between h-20">
                    {/* Logo Section */}
                    <div className="flex items-center h-full">
                        <Logo variant="navbar" />
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 font-sans">
                        {navLinks.map((link) => (
                            <NavLink key={link.href} href={link.href} active={pathname === link.href}>
                                {link.name}
                            </NavLink>
                        ))}

                        {/* Dropdowns */}
                        <NavDropdown menu={dropdownMenus.itSupport} activeDropdown={activeDropdown} setActiveDropdown={setActiveDropdown} />
                        <NavDropdown menu={dropdownMenus.cybersecurity} activeDropdown={activeDropdown} setActiveDropdown={setActiveDropdown} />
                        <NavDropdown menu={dropdownMenus.itCompliance} activeDropdown={activeDropdown} setActiveDropdown={setActiveDropdown} />

                        {endLinks.map((link) => (
                            <NavLink key={link.href} href={link.href} active={pathname === link.href}>
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Right Side (Hamburger) */}
                    <div className="flex items-center gap-4">
                        <button
                            className="bg-slate-100 p-2 md:p-3 rounded-full hover:bg-slate-200 transition-colors text-[#1e3a8a] shadow-sm active:scale-95"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Menu className="w-5 h-5 md:w-6 md:h-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Premium Menu Overlay - Responsive Full Screen */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 200 }}
                        className="fixed inset-0 bg-white z-[60] flex flex-col pt-0"
                    >
                        {/* Header Section */}
                        <div className="flex items-center justify-between h-20 px-8 md:px-12 border-b border-slate-50">
                            <Logo variant="navbar" />
                            <div className="flex items-center gap-6">
                                <div className="hidden md:flex items-center gap-6 text-slate-400 font-bold text-sm">
                                    <span className="uppercase tracking-widest italic opacity-50">The Future of IT Excellence</span>
                                </div>
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-[#1e3a8a] active:scale-90"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Content Area - Scrollable */}
                        <div className="flex-1 overflow-y-auto px-8 md:px-24 py-12 md:py-20 bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.02),transparent)]">
                            <div className="container mx-auto">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                                    {/* Left Side: Navigation Links */}
                                    <div className="flex flex-col gap-12">
                                        <div>
                                            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#f08a30] mb-8 block">Navigation</span>
                                            <div className="flex flex-col gap-6">
                                                {[...navLinks, ...endLinks].map((link, i) => (
                                                    <motion.div
                                                        key={link.href}
                                                        initial={{ opacity: 0, x: 20 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: i * 0.05 }}
                                                    >
                                                        <Link
                                                            href={link.href}
                                                            onClick={() => setIsMenuOpen(false)}
                                                            className="text-4xl md:text-6xl font-black italic tracking-tighter text-[#1e3a8a] hover:text-[#f08a30] transition-colors inline-block"
                                                        >
                                                            {link.name}
                                                        </Link>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="md:mt-10">
                                            <span className="text-xs font-black uppercase tracking-[0.3em] text-[#f08a30] mb-8 block">Connect with our team</span>
                                            <div className="flex flex-col gap-6">
                                                <a href="mailto:info@nexacoreitsol.com" className="flex items-center gap-4 text-xl md:text-2xl font-bold text-slate-600 hover:text-[#1e3a8a] transition-colors group">
                                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition-all shadow-sm">
                                                        <FaEnvelope />
                                                    </div>
                                                    info@nexacoreitsol.com
                                                </a>
                                                <a href="tel:+18566516488" className="flex items-center gap-4 text-xl md:text-2xl font-bold text-slate-600 hover:text-[#1e3a8a] transition-colors group">
                                                    <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition-all shadow-sm">
                                                        <FaPhone className="rotate-90" />
                                                    </div>
                                                    +1 856-651-6488
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Side: Services Grid (Desktop Only) */}
                                    <div className="hidden lg:block">
                                        <span className="text-xs font-black uppercase tracking-[0.3em] text-[#f08a30] mb-8 block">Specialized Services</span>
                                        <div className="grid grid-cols-1 gap-10">
                                            {Object.entries(dropdownMenus).map(([key, menu], idx) => (
                                                <motion.div
                                                    key={key}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.3 + (idx * 0.1) }}
                                                >
                                                    <h3 className="text-2xl font-black text-[#1e3a8a] italic tracking-tight mb-6 flex items-center gap-3">
                                                        {menu.name}
                                                        <div className="h-[1px] flex-1 bg-slate-100"></div>
                                                    </h3>
                                                    <div className="grid grid-cols-1 gap-4">
                                                        {menu.items.map((item: any) => (
                                                            <Link
                                                                key={item.href}
                                                                href={item.href}
                                                                onClick={() => setIsMenuOpen(false)}
                                                                className="text-lg font-bold text-slate-500 hover:text-[#1e3a8a] transition-colors flex items-center justify-between group/link"
                                                            >
                                                                {item.title}
                                                                <span className="opacity-0 group-hover/link:opacity-100 -translate-x-2 group-hover/link:translate-x-0 transition-all text-[#f08a30]">→</span>
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Mobile Only: Expandable Categories (Existing logic) */}
                                    <div className="lg:hidden flex flex-col gap-6">
                                        {Object.entries(dropdownMenus).map(([key, menu], idx) => (
                                            <div key={key} className="border-t border-slate-50 pt-6">
                                                <button
                                                    onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}
                                                    className="flex items-center justify-between w-full py-2 group"
                                                >
                                                    <span className="text-4xl font-black italic tracking-tighter text-[#1e3a8a] group-hover:text-[#f08a30] transition-colors">
                                                        {menu.name}
                                                    </span>
                                                    <ChevronDown className={clsx("w-8 h-8 text-[#1e3a8a] transition-transform duration-300", activeDropdown === key && "rotate-180")} />
                                                </button>
                                                <AnimatePresence>
                                                    {activeDropdown === key && (
                                                        <motion.div
                                                            initial={{ height: 0, opacity: 0 }}
                                                            animate={{ height: "auto", opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }}
                                                            className="overflow-hidden flex flex-col gap-4 mt-4 pl-4"
                                                        >
                                                            {menu.items.map((item: any) => (
                                                                <Link
                                                                    key={item.href}
                                                                    href={item.href}
                                                                    onClick={() => setIsMenuOpen(false)}
                                                                    className="text-xl font-bold text-slate-500 hover:text-[#1e3a8a] transition-colors py-1 flex items-center justify-between"
                                                                >
                                                                    {item.title}
                                                                    <span className="text-[#f08a30]">→</span>
                                                                </Link>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Section */}
                        <div className="p-8 md:px-24 bg-slate-50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
                            <div className="flex items-center gap-4">
                                {[
                                    { icon: <FaFacebookF />, href: "https://facebook.com" },
                                    { icon: <FaXTwitter />, href: "https://x.com" },
                                    { icon: <FaInstagram />, href: "https://instagram.com" },
                                    { icon: <FaLinkedinIn />, href: "https://linkedin.com" },
                                    { icon: <FaYoutube />, href: "https://youtube.com" }
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white transition-all hover:-translate-y-1"
                                    >
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                            <div className="flex flex-col md:items-end">
                                <span className="text-slate-400 text-sm font-bold">© 2026 NexaCore IT Solutions LLP</span>
                                <span className="text-[#f08a30] text-xs font-black uppercase tracking-widest mt-1">Certified Enterprise Security Partner</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header >
    );
}

function NavLink({ href, children, active }: { href: string; children: React.ReactNode; active: boolean }) {
    return (
        <Link
            href={href}
            className={clsx(
                "relative text-[12px] xl:text-[13px] font-black uppercase transition-all duration-300 py-4 group",
                active ? "text-[#1e3a8a]" : "text-[#1e3a8a] hover:text-[#f08a30]"
            )}
        >
            {children}
            <span
                className={clsx(
                    "absolute bottom-2 left-0 w-1/2 h-[2px] bg-[#1e3a8a] transition-all duration-300",
                    active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-50 group-hover:scale-x-100"
                )}
            />
        </Link>
    );
}

function NavDropdown({ menu, activeDropdown, setActiveDropdown }: { menu: any, activeDropdown: string | null, setActiveDropdown: any }) {
    return (
        <div
            className="relative group cursor-pointer"
            onMouseEnter={() => setActiveDropdown(menu.name)}
            onMouseLeave={() => setActiveDropdown(null)}
        >
            <div className={clsx(
                "flex items-center gap-1 text-[12px] xl:text-[13px] font-black uppercase transition-all duration-300 py-4 group-hover:text-[#f08a30]",
                activeDropdown === menu.name ? "text-[#f08a30]" : "text-[#1e3a8a]"
            )}>
                {menu.name} <ChevronDown className={clsx("w-4 h-4 transition-transform duration-300", activeDropdown === menu.name && "rotate-180")} />
            </div>

            <AnimatePresence>
                {activeDropdown === menu.name && (
                    <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 5, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 w-56 rounded-xl shadow-2xl p-2 z-50 bg-white border border-slate-100"
                    >
                        <div className="grid gap-1">
                            {menu.items.map((item: any) => (
                                <Link
                                    key={item.title}
                                    href={item.href}
                                    className="px-4 py-3 text-sm font-bold rounded-lg transition-all flex items-center justify-between group/item text-slate-700 hover:text-white hover:bg-[#f08a30]"
                                >
                                    {item.title}
                                    <span className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all">→</span>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
