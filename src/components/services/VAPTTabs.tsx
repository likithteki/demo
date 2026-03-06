"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Globe, Smartphone, Server } from "lucide-react";

const tabs = [
    {
        name: "Web App Pentesting",
        href: "/services/vapt/webapp-pentesting",
        icon: Globe,
        color: "from-blue-400 to-cyan-400"
    },
    {
        name: "Mobile App Pentesting",
        href: "/services/vapt/mobile-pentesting",
        icon: Smartphone,
        color: "from-purple-400 to-pink-400"
    },
    {
        name: "API Pentesting",
        href: "/services/vapt/api-pentesting",
        icon: Server,
        color: "from-emerald-400 to-teal-400"
    }
];

export default function VAPTTabs() {
    const pathname = usePathname();

    return (
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {tabs.map((tab) => {
                const isActive = pathname === tab.href;
                const Icon = tab.icon;

                return (
                    <Link key={tab.href} href={tab.href}>
                        <motion.div
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className={`relative px-6 py-3 rounded-2xl border transition-all duration-300 flex items-center gap-3 overflow-hidden group ${isActive
                                ? "bg-[#1e3a8a] border-[#1e3a8a] shadow-lg"
                                : "bg-white border-slate-200 hover:border-[#1e3a8a]/30 shadow-sm hover:bg-slate-50"
                                }`}
                        >
                            <Icon className={`w-5 h-5 transition-colors ${isActive ? "text-white" : "text-slate-500 group-hover:text-[#1e3a8a]"}`} />
                            <span className={`text-sm font-bold transition-colors ${isActive ? "text-white" : "text-slate-500 group-hover:text-[#1e3a8a]"}`}>
                                {tab.name}
                            </span>
                        </motion.div>
                    </Link>
                );
            })}

            {/* Main VAPT Link */}
            <Link href="/services/vapt">
                <motion.div
                    whileHover={{ y: -2 }}
                    className={`px-6 py-3 rounded-2xl border transition-all duration-300 flex items-center gap-3 shadow-sm ${pathname === "/services/vapt"
                        ? "bg-[#1e3a8a] border-[#1e3a8a] shadow-lg"
                        : "bg-white border-slate-200 hover:border-[#1e3a8a]/30 hover:bg-slate-50 text-slate-500 group-hover:text-[#1e3a8a]"
                        }`}
                >
                    <span className={`text-sm font-bold ${pathname === "/services/vapt" ? "text-white" : "text-slate-500 group-hover:text-[#1e3a8a]"}`}>Overview</span>
                </motion.div>
            </Link>
        </div>
    );
}
