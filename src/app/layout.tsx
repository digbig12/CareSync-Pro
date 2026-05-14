import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Activity, PhoneCall, CalendarDays, HeartPulse, Search, ShieldCheck, UserCheck, Video, Settings } from "lucide-react";
import ThemeToggleIcon from "@/components/ThemeToggleIcon";

export const metadata: Metadata = {
  title: "CareSync | Advanced Healthcare & Patient Analytics",
  description: "Next-generation, highly secure, and feature-rich Electronic Medical Record (EMR) and Healthcare Management Platform.",
  keywords: ["Healthcare", "Patient Tracking", "OPD Registration", "EMR", "Appointment Tracker", "Hospital System"]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex bg-slate-50 text-slate-900 selection:bg-hospital-200">
        
        {/* --- 🖥️ DESKTOP ROOT SIDEBAR (Permanent Left Dock) --- */}
        <nav className="hidden md:flex fixed top-0 left-0 h-screen w-64 flex-col bg-[#0B0F19] border-r border-slate-800/80 z-50 shadow-2xl">
          {/* Top Header & Brand Logo */}
          <div className="p-6 border-b border-slate-800/60">
            <Link href="/" className="flex items-center gap-2.5 group shrink-0">
              <div className="bg-gradient-to-tr from-hospital-600 to-hospital-400 text-white p-2 rounded-xl shadow-md shadow-hospital-900/50 group-hover:scale-105 transition-transform">
                <HeartPulse className="h-6 w-6 animate-pulse" />
              </div>
              <span className="text-xl font-display font-extrabold tracking-tight text-white flex items-center">
                CareSync
                <span className="text-xs font-bold uppercase text-hospital-400 bg-hospital-500/10 border border-hospital-500/20 px-1.5 py-0.5 rounded-md ml-1.5">Pro</span>
              </span>
            </Link>
          </div>

          {/* Vertical Links Container */}
          <div className="flex-grow p-4 flex flex-col space-y-2 overflow-y-auto custom-scrollbar">
            {/* 🌟 MASTER THEME CONTROLLER NODE */}
            <div className="mb-4 px-1">
              <ThemeToggleIcon />
            </div>

            <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase px-3 mb-2 mt-2">Global Hubs</p>
            
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-xl border border-transparent hover:border-slate-800/50 transition-all">
              <div className="p-1.5 rounded-lg bg-slate-900 text-slate-500 border border-slate-800"><HeartPulse className="w-4 h-4" /></div>
              Home Dashboard
            </Link>

            <Link href="/#enquiry" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-xl border border-transparent hover:border-slate-800/50 transition-all">
              <div className="p-1.5 rounded-lg bg-slate-900 text-slate-500 border border-slate-800"><PhoneCall className="w-4 h-4" /></div>
              Enquiry Desk
            </Link>

            <Link href="/opd/register" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-xl border border-transparent hover:border-slate-800/50 transition-all">
              <div className="p-1.5 rounded-lg bg-slate-900 text-slate-500 border border-slate-800"><Activity className="w-4 h-4" /></div>
              OPD Self-Register
            </Link>

            <Link href="/opd/track" className="flex items-center gap-3 px-3 py-2.5 text-sm font-bold text-slate-400 hover:text-white hover:bg-slate-900/50 rounded-xl border border-transparent hover:border-slate-800/50 transition-all">
              <div className="p-1.5 rounded-lg bg-slate-900 text-slate-500 border border-slate-800"><CalendarDays className="w-4 h-4" /></div>
              Track Appointment
            </Link>

            <div className="h-px bg-slate-800/50 my-4 mx-3" />
            <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase px-3 mb-2">Portals</p>

            <Link href="/doctor/dashboard" className="flex items-center gap-3 px-3 py-2.5 text-sm font-extrabold text-hospital-400 hover:text-white hover:bg-hospital-950/20 border border-transparent hover:border-hospital-900/30 rounded-xl transition-all">
              <div className="p-1.5 rounded-lg bg-hospital-950/50 border border-hospital-900/30 text-hospital-400"><ShieldCheck className="w-4 h-4" /></div>
              Doctor Hub
            </Link>

            <Link href="/patient/dashboard" className="flex items-center gap-3 px-3 py-2.5 text-sm font-extrabold text-emerald-400 hover:text-white hover:bg-emerald-950/20 border border-transparent hover:border-emerald-900/30 rounded-xl transition-all">
              <div className="p-1.5 rounded-lg bg-emerald-950/50 border border-emerald-900/30 text-emerald-400"><UserCheck className="w-4 h-4" /></div>
              Patient Portal
            </Link>

            <Link href="/telehealth" className="flex items-center gap-3 px-3 py-2.5 text-sm font-extrabold text-rose-400 hover:text-white hover:bg-rose-950/20 border border-transparent hover:border-rose-900/30 rounded-xl transition-all">
              <div className="p-1.5 rounded-lg bg-rose-950/50 border border-rose-900/30 text-rose-400"><Video className="w-4 h-4" /></div>
              Telehealth
            </Link>

            <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 text-sm font-extrabold text-cyan-400 hover:text-white hover:bg-cyan-950/20 border border-transparent hover:border-cyan-900/30 rounded-xl transition-all">
              <div className="p-1.5 rounded-lg bg-cyan-950/50 border border-cyan-900/30 text-cyan-400"><Settings className="w-4 h-4" /></div>
              System Settings
            </Link>
          </div>

          {/* Bottom Footer Register Button */}
          <div className="p-4 border-t border-slate-800/60 bg-slate-950/30">
            <Link href="/opd/register" className="flex justify-center items-center gap-2 w-full py-3 px-4 bg-hospital-600 hover:bg-hospital-700 text-white text-sm font-black uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-hospital-600/20 hover:shadow-hospital-600/30 hover:-translate-y-0.5 transform active:scale-95 cursor-pointer">
              Quick Register
            </Link>
          </div>
        </nav>

        {/* --- 📱 MOBILE TOP NAV BAR (Hidden on MD+) --- */}
        <nav className="md:hidden fixed top-0 left-0 w-full h-16 bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 z-50 shadow-lg">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-hospital-600 text-white p-1.5 rounded-lg">
              <HeartPulse className="h-5 w-5 animate-pulse" />
            </div>
            <span className="text-md font-display font-bold text-white">CareSync</span>
          </Link>

          {/* Quick Access Horizontal scroll buttons */}
          <div className="flex gap-2 items-center">
            <Link href="/opd/register" className="px-3 py-1.5 bg-hospital-600 text-white text-xs font-bold rounded-lg shadow-sm">
              Register
            </Link>
            <Link href="/auth/login" className="px-3 py-1.5 bg-slate-900 text-slate-300 border border-slate-800 text-xs font-bold rounded-lg shadow-sm">
              Log In
            </Link>
          </div>
        </nav>

        {/* App Content Container */}
        <div className="flex-grow flex flex-col md:pl-64 min-h-screen w-full bg-slate-50 overflow-x-hidden">
          <main className="flex-grow pt-16 md:pt-0">
            {children}
          </main>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-hospital-600 text-white p-1.5 rounded-lg">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <span className="text-lg font-display font-bold text-white">CareSync</span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                Delivering intelligent, real-time healthcare technology that empowers patients and assists medical professionals worldwide.
              </p>
              <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-500" /> ABDM & NHA Digital Health Integrated
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Hospital Services</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/opd/register" className="hover:text-white transition-colors">OPD Self-Registration</Link></li>
                <li><Link href="/opd/track" className="hover:text-white transition-colors">Queue Tracing & Token</Link></li>
                <li><Link href="/#enquiry" className="hover:text-white transition-colors">Emergency Helplines (108)</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact & Support</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-1.5 text-hospital-400 font-semibold"><PhoneCall className="w-4 h-4" /> 24/7 Hotline: 1800-11-4477</li>
                <li>Email: help@caresync.in</li>
                <li>Locate Facility: AIIMS Campus, Wing B</li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between text-xs text-slate-500">
            <p>© {new Date().getFullYear()} CareSync Advanced Healthcare. All rights reserved.</p>
            <div className="flex gap-4 mt-2 sm:mt-0">
              <Link href="#" className="hover:text-slate-400">Privacy Policy</Link>
              <Link href="#" className="hover:text-slate-400">Terms of Service</Link>
            </div>
          </div>
        </footer>
      </div>
    </body>
  </html>
  );
}
