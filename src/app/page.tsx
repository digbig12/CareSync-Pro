"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, Activity, ShieldCheck, HeartPulse, Server, Cpu, 
  Pill, Microscope, Ambulance, CreditCard, ArrowUpRight, 
  CheckCircle2, Zap, Radio, RefreshCcw, Play, AlertCircle
} from "lucide-react";
import Image from "next/image";

export default function Home() {
  // Interactive AI Triage Demo Stats
  const [sys, setSys] = useState(120);
  const [spo2, setSpo2] = useState(98);
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  const runAiDemo = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/diagnostics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sys, dia: 80, hr: 75, temp: 37, spo2 })
      });
      const data = await res.json();
      setAiResult(data.evaluation);
    } catch (e) {
      // Fallback simulation in case server builds
      setAiResult({
        clinicalStabilityScore: 92,
        deteriorationRiskScore: 8,
        triageCategory: "GREEN (STABLE)",
        clinicalRecommendations: "Vitals Optimal. Simulated analysis complete."
      });
    } finally {
      setLoading(false);
    }
  };

  const portals = [
    { name: "Master Control", icon: Server, desc: "Central Super-Admin node & microservice monitoring.", link: "/admin/dashboard", color: "from-blue-600 to-cyan-500", shadow: "shadow-blue-500/20" },
    { name: "Emergency GPS", icon: Ambulance, desc: "Real-time ambulance dispatch & vector GPS tracking.", link: "/emergency/dashboard", color: "from-rose-600 to-red-500", shadow: "shadow-rose-500/20" },
    { name: "Smart IoT Hub", icon: Radio, desc: "Live ECG waveform stream & wearable sync gateway.", link: "/iot/dashboard", color: "from-cyan-600 to-teal-500", shadow: "shadow-cyan-500/20" },
    { name: "DICOM Lab Node", icon: Microscope, desc: "Visual medical scans, PACS viewer & neural analysis.", link: "/lab/dashboard", color: "from-violet-600 to-indigo-500", shadow: "shadow-violet-500/20" },
    { name: "Pharmacy Vault", icon: Pill, desc: "Automated digital prescriptions & inventory logging.", link: "/pharmacy/dashboard", color: "from-emerald-600 to-teal-500", shadow: "shadow-emerald-500/20" },
    { name: "Fiscal Ledger", icon: CreditCard, desc: "Relational accounts & automated insurance claims.", link: "/billing/dashboard", color: "from-amber-600 to-orange-500", shadow: "shadow-amber-500/20" }
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-950 relative overflow-hidden">
      
      {/* --- 🌌 EXTREME MESH GRADIENT BACKDROP --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-gradient-to-br from-blue-600/20 to-transparent blur-[160px] rounded-full" />
        <div className="absolute top-[30%] right-[-10%] w-[50%] h-[50%] bg-gradient-to-bl from-cyan-600/20 to-transparent blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[60%] bg-gradient-to-tr from-violet-600/15 to-transparent blur-[170px] rounded-full" />
        
        {/* Dynamic Grid Matrix */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.07] mask-image-grad" />
      </div>

      {/* --- 🚀 MASTER HERO: AI INTEGRATED ORCHESTRATOR --- */}
      <section className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-10 pt-12 md:pt-24 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Hero Copy (7 Cols) */}
          <div className="lg:col-span-7 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-2xl shadow-cyan-950/50 mb-2 border border-slate-800"
            >
              <Image src="/logo.png" alt="CareSync Premium" fill className="object-cover" onError={(e)=>{e.currentTarget.style.display='none';}} />
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-slate-900/80 border border-slate-800 rounded-full text-cyan-400 text-[10px] font-black tracking-widest uppercase backdrop-blur-md shadow-2xl shadow-black"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
              CareSync Pro v2.4 Enterprise Core
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-[5rem] font-display font-black tracking-tighter leading-[1] text-white"
            >
              Autonomous <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500">Healthcare Engine</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-slate-400 text-sm sm:text-lg leading-relaxed max-w-2xl font-medium"
            >
              Harmonize disparate clinical silos under an immutable, highly-available ecosystem. Leverage zero-trust Edge Web-Crypto Auth, real-time IoT biometric wave monitoring, and local neural triage co-pilots.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link 
                href="/auth/login" 
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black rounded-2xl shadow-xl shadow-cyan-600/20 hover:shadow-cyan-600/40 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
              >
                Enter Master Control <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a 
                href="#matrix"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900/80 border border-slate-800 text-slate-300 font-black rounded-2xl hover:bg-slate-800 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 uppercase tracking-wider text-xs"
              >
                Review Sub-Systems
              </a>
            </motion.div>

            {/* Blockchain / Trust specs */}
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="pt-8 border-t border-slate-900/80 flex flex-wrap justify-center lg:justify-start gap-6 text-[10px] font-black tracking-wider text-slate-500 uppercase"
            >
              <div className="flex items-center gap-1.5 bg-slate-900/40 border border-slate-800/50 px-3 py-1 rounded-lg"><ShieldCheck className="w-4 h-4 text-emerald-500" /> HIPAA / ABDM Compliant</div>
              <div className="flex items-center gap-1.5 bg-slate-900/40 border border-slate-800/50 px-3 py-1 rounded-lg"><Cpu className="w-4 h-4 text-cyan-500" /> Local ML Co-Pilot</div>
              <div className="flex items-center gap-1.5 bg-slate-900/40 border border-slate-800/50 px-3 py-1 rounded-lg"><Zap className="w-4 h-4 text-violet-500" /> Zero-Trust RBAC</div>
            </motion.div>

          </div>

          {/* Interactive AI Playground Widget (5 Cols) */}
          <div className="lg:col-span-5 relative z-20">
            <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-500/10 to-blue-500/10 rounded-[2.5rem] blur-2xl opacity-80 pointer-events-none" />
            
            <div className="bg-[#0B0F19]/90 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden backdrop-blur-xl">
              {/* Header Box */}
              <div className="p-6 bg-slate-900/50 border-b border-slate-800/80 flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="bg-cyan-500/10 text-cyan-400 p-1.5 rounded-lg border border-cyan-500/20"><Activity className="w-4.5 h-4.5 animate-pulse" /></div>
                  <div>
                    <p className="text-xs font-black text-slate-200 uppercase tracking-wider">Instant AI Co-Pilot Demo</p>
                    <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest">Triage Inference Gateway</p>
                  </div>
                </div>
                <span className="text-[8px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold px-2 py-0.5 rounded uppercase">Online</span>
              </div>

              {/* Sliders for Demo */}
              <div className="p-7 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                    <span>Systolic BP Packet</span>
                    <span className={sys > 140 ? "text-rose-400" : "text-cyan-400"}>{sys} mmHg</span>
                  </div>
                  <input 
                    type="range" min="80" max="180" value={sys} onChange={(e) => setSys(Number(e.target.value))}
                    className="w-full h-1.5 accent-cyan-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase text-slate-400">
                    <span>SpO2 Saturation</span>
                    <span className={spo2 < 94 ? "text-rose-400" : "text-emerald-400"}>{spo2}%</span>
                  </div>
                  <input 
                    type="range" min="85" max="100" value={spo2} onChange={(e) => setSpo2(Number(e.target.value))}
                    className="w-full h-1.5 accent-emerald-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <button 
                  onClick={runAiDemo} disabled={loading}
                  className="w-full bg-slate-900 hover:bg-slate-800 disabled:opacity-60 border border-slate-700 hover:border-cyan-500 hover:text-cyan-400 transition-all text-white py-3.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-4 h-4 border-2 border-cyan-500 border-t-transparent rounded-full" />
                      Running Inference...
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" /> Run Real-time AI Triage
                    </>
                  )}
                </button>

                {/* Response Output */}
                <AnimatePresence mode="wait">
                  {aiResult ? (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                      className="border border-slate-800 bg-slate-950/80 p-4 rounded-2xl space-y-3 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 h-full w-1 bg-cyan-500" />
                      <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                        <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest">Live Inference Response</span>
                        <span className={`text-[8px] font-black uppercase px-1.5 rounded ${
                          aiResult.triageCategory.includes("RED") ? "bg-rose-500/10 text-rose-400 border border-rose-500/30" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        }`}>{aiResult.triageCategory.split(" ")[0]}</span>
                      </div>
                      <div>
                        <div className="flex justify-between text-[9px] font-bold text-slate-500 mb-1">
                          <span>Predictive Instability Index</span>
                          <span>{aiResult.deteriorationRiskScore}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }} animate={{ width: `${aiResult.deteriorationRiskScore}%` }}
                            className={`h-full ${aiResult.deteriorationRiskScore > 50 ? "bg-rose-500" : "bg-cyan-500"}`} 
                          />
                        </div>
                      </div>
                      <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">"{aiResult.clinicalRecommendations}"</p>
                    </motion.div>
                  ) : (
                    <div className="border border-dashed border-slate-800 rounded-2xl p-6 text-center flex flex-col items-center justify-center text-slate-600">
                      <AlertCircle className="w-6 h-6 mb-1.5 opacity-40" />
                      <p className="text-[10px] font-bold uppercase">Awaiting Vitals Stream</p>
                      <p className="text-[8px] uppercase tracking-widest mt-0.5">Move sliders & press run above</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- 📊 SYSTEM MATRIX BENTO GRID --- */}
      <section id="matrix" className="relative z-10 max-w-[90rem] mx-auto px-6 sm:px-10 py-24 border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500 bg-cyan-500/5 border border-cyan-500/20 px-3.5 py-1.5 rounded-lg">Sub-Systems Matrix</span>
            <h2 className="text-3xl sm:text-5xl font-display font-black mt-4 tracking-tight text-white">Specialist Operation Terminals</h2>
          </div>
          <p className="text-slate-400 text-sm max-w-sm leading-relaxed font-medium">
            CareSync Pro deploys localized command interfaces scoped by high-clearance RBAC privileges.
          </p>
        </div>

        {/* Bento Box Render */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portals.map((portal, idx) => (
            <Link 
              href={portal.link} key={idx}
              className="group relative bg-[#0B0F19]/70 border border-slate-800/60 rounded-[2.5rem] p-7 hover:bg-slate-900/90 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between shadow-xl cursor-pointer overflow-hidden"
            >
              {/* Ambient Glow behind items */}
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${portal.color} opacity-5 group-hover:opacity-10 rounded-full blur-2xl transition-all`} />
              
              <div>
                <div className={`p-4 bg-slate-950 border border-slate-800 text-slate-300 group-hover:text-white rounded-2xl w-fit shadow-lg mb-6 group-hover:shadow-2xl group-hover:${portal.shadow} transition-all`}>
                  <portal.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-black text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors mb-2 flex items-center gap-2">
                  {portal.name}
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </h3>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">{portal.desc}</p>
              </div>

              {/* 🧪 ADVANCED REAL-TIME VISUAL ENGINE (LIVE TELEMETRY HUD - HIGH CONTRAST ENHANCED) */}
              <div className="mt-7 h-32 rounded-3xl bg-slate-950 border border-slate-800/60 flex flex-col items-center justify-center overflow-hidden relative shadow-2xl group-hover:border-cyan-500/30 transition-all duration-300">
                
                {/* Dynamic Background Overlay Grid */}
                <div className="absolute inset-0 opacity-[0.08] pointer-events-none bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:12px_12px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950 opacity-80 pointer-events-none" />

                {portal.name === "Master Control" && (
                  <div className="flex flex-col items-center justify-center w-full relative z-10 h-full px-4">
                    <div className="flex gap-4 items-center mb-2.5">
                      <div className="relative flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-80"></span>
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-blue-500 border border-blue-300 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>
                      </div>
                      <div className="h-[2px] w-12 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-500 animate-pulse" />
                      <div className="relative flex h-3.5 w-3.5">
                        <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40"></span>
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-black uppercase text-slate-300 tracking-widest mt-1 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">NODES SYNCED: ONLINE</span>
                  </div>
                )}

                {portal.name === "Emergency GPS" && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center z-10">
                    <div className="absolute top-3 w-16 h-16 rounded-full border-2 border-dashed border-rose-500/20 animate-spin-slow" />
                    <div className="absolute top-7 w-8 h-8 rounded-full border border-rose-500/40 bg-rose-500/5" />
                    <div className="absolute top-10 w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,1)] animate-ping" />
                    <div className="absolute w-16 h-[2px] bg-gradient-to-r from-rose-500/0 via-rose-500/60 to-rose-500 animate-spin origin-center top-[2.4rem]" />
                    <span className="absolute bottom-3 text-[10px] font-mono font-black uppercase text-rose-400 tracking-widest bg-rose-950/30 border border-rose-900/50 px-2.5 py-1 rounded">TRAUMA GPS: ACTIVE</span>
                  </div>
                )}

                {portal.name === "Smart IoT Hub" && (
                  <div className="w-full px-4 relative flex flex-col items-center justify-center z-10 h-full">
                    <svg viewBox="0 0 100 25" className="w-full h-12 stroke-cyan-400 stroke-[2.5] fill-none filter drop-shadow-[0_0_4px_rgba(34,211,238,0.5)] opacity-90">
                      <path d="M0,12 L20,12 L25,2 L30,22 L35,12 L55,12 L60,2 L65,22 L70,12 L100,12" className="animate-marquee" />
                    </svg>
                    <span className="absolute bottom-3 text-[10px] font-mono font-black uppercase text-cyan-300 tracking-widest mt-1 bg-cyan-950/30 border border-cyan-900/40 px-2.5 py-1 rounded">LIVE WAVE: 84 BPM</span>
                  </div>
                )}

                {portal.name === "DICOM Lab Node" && (
                  <div className="relative w-full h-full overflow-hidden flex flex-col justify-center items-center z-10">
                    <div className="w-12 h-12 border-2 border-violet-500/40 rounded-xl flex items-center justify-center relative animate-spin-slow mb-2">
                      <div className="absolute inset-0 border-t border-dashed border-violet-400 w-full h-1/2" />
                      <div className="w-6 h-6 border-2 border-dashed border-violet-300 rounded-full" />
                    </div>
                    <span className="absolute bottom-3 text-[10px] font-mono font-black uppercase text-violet-300 tracking-widest bg-violet-950/40 border border-violet-900/40 px-2.5 py-1 rounded">PACS 3D SECURED</span>
                  </div>
                )}

                {portal.name === "Pharmacy Vault" && (
                  <div className="w-full px-6 flex flex-col justify-center z-10 h-full pt-2">
                    <div className="flex justify-between text-[10px] font-mono font-black uppercase text-emerald-400 tracking-widest mb-1.5">
                      <span>FILL VOL</span>
                      <span className="bg-emerald-500/10 px-1 rounded">84.2%</span>
                    </div>
                    <div className="h-2 bg-slate-900 rounded-full overflow-hidden border-2 border-slate-800 w-full shadow-inner">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 w-[84.2%] relative animate-pulse">
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent w-1/2 h-full skew-x-12" />
                      </div>
                    </div>
                    <span className="text-center text-[9px] font-mono font-black uppercase text-slate-400 tracking-widest mt-2.5">BLOCKCHAIN VERIFIED</span>
                  </div>
                )}

                {portal.name === "Fiscal Ledger" && (
                  <div className="w-full relative flex flex-col items-center justify-center z-10 h-full">
                    <span className="text-xl font-mono font-black text-amber-400 tracking-widest tabular-nums drop-shadow-[0_0_8px_rgba(251,191,36,0.4)] animate-pulse">$842,914.55</span>
                    <span className="text-[9px] font-mono font-black uppercase text-slate-400 tracking-widest mt-1.5 border border-slate-800 px-2 py-0.5 rounded bg-slate-900/50">LEDGER INGRESS</span>
                  </div>
                )}

              </div>

              <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-600 group-hover:text-cyan-500 mt-10 border-t border-slate-900/80 pt-4 transition-colors">
                <span>Clearance Required</span>
                <div className="flex-grow h-[1px] bg-slate-900" />
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700 group-hover:bg-cyan-500 animate-pulse" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* --- 📡 SCROLLING REAL-TIME CLUSTER STATS TAPE --- */}
      <div className="bg-slate-950 border-y border-slate-900 py-4 relative z-10 overflow-hidden whitespace-nowrap shadow-inner flex items-center">
        <div className="animate-marquee flex gap-16 text-[10px] font-mono font-black uppercase tracking-widest text-slate-500 select-none">
          <span className="flex items-center gap-2"><RefreshCcw className="w-3.5 h-3.5 animate-spin-slow text-cyan-500" /> Cluster Node Sync: Optimal</span>
          <span className="flex items-center gap-2">⚡ Edge API Response: 8ms</span>
          <span className="flex items-center gap-2">🔒 JWT Ledger Encription: HS-256</span>
          <span className="flex items-center gap-2">📡 GPS Precinct Precission: 3M</span>
          <span className="flex items-center gap-2"><RefreshCcw className="w-3.5 h-3.5 animate-spin-slow text-cyan-500" /> Cluster Node Sync: Optimal</span>
          <span className="flex items-center gap-2">⚡ Edge API Response: 8ms</span>
          <span className="flex items-center gap-2">🔒 JWT Ledger Encription: HS-256</span>
        </div>
      </div>

      {/* --- 🚀 ULTIMATE CTA BANNER --- */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-[#0B0F19] border border-slate-800 rounded-[3rem] p-12 text-center shadow-2xl relative overflow-hidden group">
          <div className="absolute -inset-px bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 rounded-[3rem] opacity-50 blur" />
          <div className="absolute inset-0 bg-slate-950 rounded-[3rem]" />

          <div className="relative z-10 max-w-xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-display font-black text-white tracking-tight">Experience the Cloud-Native Future</h2>
            <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-medium">
              CareSync Pro connects microservice clusters, IoT peripheral streams, and local AI inference modules into a unified zero-trust environment.
            </p>
            <div className="pt-4 flex justify-center">
              <Link 
                href="/auth/login"
                className="w-full sm:w-auto px-10 py-4 bg-white text-slate-950 font-black text-xs rounded-xl hover:bg-slate-100 shadow-xl hover:shadow-white/10 hover:-translate-y-0.5 transition-all uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                Authenticate Now <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
