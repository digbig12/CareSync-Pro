"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Server, Ambulance, Radio, Microscope, Pill, CreditCard, 
  HeartPulse, Menu, X, ChevronRight, Power, Settings, Mic, Sun, Moon
} from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface SidebarWrapperProps {
  children: React.ReactNode;
}

export default function SidebarWrapper({ children }: SidebarWrapperProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("caresync-theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("caresync-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navItems = [
    { name: "Master Control", href: "/admin/dashboard", icon: Server, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/30" },
    { name: "Telehealth Room", href: "/telehealth", icon: HeartPulse, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30" },
    { name: "AI Voice Scribe", href: "/doctor/scribe", icon: Mic, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/30" },
    { name: "Patient Scheduler", href: "/opd/track", icon: ChevronRight, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30" },
    { name: "Emergency GPS", href: "/emergency/dashboard", icon: Ambulance, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/30" },
    { name: "Smart IoT Hub", href: "/iot/dashboard", icon: Radio, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/30" },
    { name: "DICOM Lab Node", href: "/lab/dashboard", icon: Microscope, color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/30" },
    { name: "Pharmacy Vault", href: "/pharmacy/dashboard", icon: Pill, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/30" },
    { name: "Fiscal Ledger", href: "/billing/dashboard", icon: CreditCard, color: "text-slate-400", bg: "bg-slate-500/10 border-slate-500/30" },
  ];

  return (
    <div className="flex min-h-screen bg-[#030712] relative">
      
      {/* --- 🛠️ MOBILE BAR (HIDDEN ON MD+) --- */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-[100] bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-800 px-5 py-4 flex justify-between items-center shadow-2xl">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden flex-shrink-0">
            <Image src="/logo.png" alt="CareSync Logo" fill className="object-cover" onError={(e)=>{e.currentTarget.style.display='none';}} />
          </div>
          <span className="font-display font-black tracking-tighter text-white uppercase text-sm">CareSync Pro</span>
        </Link>
        <div className="flex items-center gap-2">
          <button 
            onClick={toggleTheme}
            className="p-2.5 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl hover:text-white transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-cyan-400" />}
          </button>
          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2.5 bg-slate-950 border border-slate-800 text-slate-400 rounded-xl hover:text-white transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* --- 📱 MOBILE DRAWER OVERLAY --- */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black z-[98] md:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 bottom-0 left-0 w-72 bg-[#0B0F19] border-r border-slate-800 z-[99] flex flex-col justify-between md:hidden pt-24 pb-8 px-5 shadow-2xl shadow-black"
            >
              <div className="space-y-8">
                <p className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-2">Operational Portals</p>
                <nav className="space-y-2">
                  {navItems.map((item, idx) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={idx} href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl border transition-all ${
                          isActive 
                            ? "bg-slate-950 border-slate-700 text-white" 
                            : "border-transparent text-slate-400 hover:bg-slate-950/50 hover:text-slate-200"
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border ${isActive ? item.bg + " " + item.color : "bg-slate-950 border-slate-900 text-slate-500"}`}>
                          <item.icon className="w-4.5 h-4.5" />
                        </div>
                        <span className="text-xs font-extrabold uppercase tracking-wider">{item.name}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <Link 
                href="/auth/login"
                className="flex items-center justify-center gap-2 py-3.5 bg-slate-950 hover:bg-rose-950/20 border border-slate-800 hover:border-rose-900 text-slate-400 hover:text-rose-400 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
              >
                <Power className="w-3.5 h-3.5" /> End Session
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- 🖥️ DESKTOP SIDEBAR (VISIBLE ON MD+) --- */}
      <motion.aside 
        animate={{ width: collapsed ? "88px" : "280px" }}
        transition={{ type: "spring", damping: 24, stiffness: 220 }}
        className="hidden md:flex flex-col shrink-0 bg-[#0B0F19]/90 border-r border-slate-800/80 h-screen sticky top-0 z-50 shadow-2xl backdrop-blur-xl transition-colors group"
      >
        {/* Header Branding */}
        <div className="h-20 flex items-center gap-3.5 px-5 border-b border-slate-800/60 relative overflow-hidden">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 animate-pulse shadow-lg shadow-cyan-950">
            <Image src="/logo.png" alt="CareSync Logo" fill className="object-cover" onError={(e)=>{e.currentTarget.style.display='none';}} />
          </div>
          
          <AnimatePresence mode="wait">
            {!collapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
                className="flex flex-col whitespace-nowrap"
              >
                <span className="font-display font-black text-slate-100 tracking-tight uppercase text-sm">CareSync Pro</span>
                <span className="text-[8px] font-black text-slate-500 tracking-widest uppercase">Security Module v4.0</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Collapser Arrow Button */}
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center text-slate-500 hover:text-white opacity-0 group-hover:opacity-100 shadow-lg transition-all cursor-pointer z-50 hover:scale-110"
          >
            <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${collapsed ? "" : "rotate-180"}`} />
          </button>
        </div>

        {/* Nav Container */}
        <div className="flex-grow flex flex-col justify-between py-8 px-4 overflow-y-auto custom-scrollbar">
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.p 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="text-[9px] font-black tracking-widest text-slate-500 uppercase ml-2"
                >
                  Enterprise Nodes
                </motion.p>
              )}
            </AnimatePresence>

            {/* --- 🌟 MASTER THEME TOGGLE NODE (IMPOSSIBLE TO MISS) --- */}
            <button 
              onClick={toggleTheme}
              className={`flex items-center rounded-2xl transition-all duration-300 border relative w-full text-left ${
                collapsed ? "justify-center py-3 border-slate-800 bg-slate-950" : "px-3.5 py-3 gap-3.5 border-amber-500/20 bg-amber-500/5"
              } ${theme === 'dark' ? 'text-amber-400 hover:bg-amber-500/10' : 'text-cyan-500 border-cyan-500/20 bg-cyan-500/5 hover:bg-cyan-500/10'}`}
            >
              <div className={`p-2.5 rounded-xl border shrink-0 transition-all ${
                theme === 'dark' ? 'bg-amber-500/10 border-amber-500/30' : 'bg-cyan-500/10 border-cyan-500/30'
              }`}>
                {theme === "dark" ? <Sun className="w-4.5 h-4.5 animate-pulse" /> : <Moon className="w-4.5 h-4.5" />}
              </div>
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.div 
                    initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }}
                    className="flex flex-col"
                  >
                    <span className="text-[9px] font-black tracking-widest uppercase opacity-60">System Appearance</span>
                    <span className="text-xs font-extrabold tracking-wide uppercase whitespace-nowrap font-mono">
                      {theme === "dark" ? "Clinical Light" : "Cyber Dark Mode"}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
              {collapsed && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-200 opacity-0 pointer-events-none group-hover/exit:opacity-100 hover:opacity-100 transition-all z-[60] shadow-2xl whitespace-nowrap">
                  Toggle System Theme
                </div>
              )}
            </button>

            <nav className="space-y-2.5">
              {navItems.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={idx} href={item.href}
                    className={`flex items-center rounded-2xl transition-all duration-300 group/link relative border ${
                      collapsed ? "justify-center py-3 border-transparent" : "px-3.5 py-3 gap-3.5"
                    } ${
                      isActive 
                        ? "bg-slate-950/80 border-slate-700/60 text-white shadow-xl" 
                        : "border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-slate-200 hover:border-slate-800/30"
                    }`}
                  >
                    {/* Active Indicator Vertical line */}
                    {isActive && (
                      <motion.div 
                        layoutId="sidebar-indicator"
                        className="absolute left-[-4px] top-3 bottom-3 w-1 bg-cyan-500 rounded-full" 
                      />
                    )}

                    {/* Icon wrapper */}
                    <div className={`p-2.5 rounded-xl border shrink-0 transition-all ${
                      isActive 
                        ? item.bg + " " + item.color 
                        : "bg-slate-950 border-slate-800 text-slate-500 group-hover/link:text-slate-300 group-hover/link:border-slate-700 shadow-sm"
                    }`}>
                      <item.icon className="w-4.5 h-4.5" />
                    </div>

                    {/* Text Display */}
                    <AnimatePresence mode="wait">
                      {!collapsed && (
                        <motion.span 
                          initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }}
                          className="text-xs font-extrabold tracking-wide uppercase whitespace-nowrap font-mono tracking-tight"
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    
                    {/* Tooltip on Hover for collapsed mode */}
                    {collapsed && (
                      <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-200 opacity-0 pointer-events-none group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all z-[60] shadow-2xl whitespace-nowrap">
                        {item.name}
                      </div>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Session Exit */}
          <div className="space-y-2.5 pt-8 border-t border-slate-800/60">

            <Link 
              href="/settings"
              className={`flex items-center rounded-2xl transition-all duration-300 text-slate-500 hover:text-cyan-400 hover:bg-slate-900/40 hover:border-slate-800 border border-transparent group/sett relative ${
                collapsed ? "justify-center py-3" : "px-3.5 py-3 gap-3.5"
              }`}
            >
              <div className="shrink-0">
                <Settings className="w-4.5 h-4.5" />
              </div>
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.span 
                    initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -5 }}
                    className="text-[10px] font-black tracking-widest uppercase whitespace-nowrap"
                  >
                    System Settings
                  </motion.span>
                )}
              </AnimatePresence>
              {collapsed && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-200 opacity-0 pointer-events-none group-hover/sett:opacity-100 group-hover/sett:translate-x-1 transition-all z-[60] shadow-2xl whitespace-nowrap">
                  Settings Config
                </div>
              )}
            </Link>

            <Link 
              href="/auth/login"
              className={`flex items-center rounded-2xl transition-all duration-300 text-slate-500 hover:text-rose-400 hover:bg-rose-950/10 hover:border-rose-900/30 border border-transparent group/exit relative ${
                collapsed ? "justify-center py-3" : "px-3.5 py-3.5 gap-3.5"
              }`}
            >
              <div className="shrink-0">
                <Power className="w-4.5 h-4.5" />
              </div>
              <AnimatePresence>
                {!collapsed && (
                  <motion.span 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-[10px] font-black tracking-widest uppercase whitespace-nowrap"
                  >
                    Sign Out Node
                  </motion.span>
                )}
              </AnimatePresence>
              {collapsed && (
                <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-[10px] font-black uppercase tracking-wider text-slate-200 opacity-0 pointer-events-none group-hover/exit:opacity-100 group-hover/exit:translate-x-1 transition-all z-[60] shadow-2xl whitespace-nowrap">
                  Exit Session
                </div>
              )}
            </Link>
          </div>

        </div>
      </motion.aside>

      {/* --- 🎬 MAIN CONTENT AREA --- */}
      <main className="flex-grow flex flex-col min-w-0 pt-16 md:pt-0">
        {children}
      </main>

    </div>
  );
}
