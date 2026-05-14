"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, Activity, ShieldAlert, DollarSign, Bed, Stethoscope, Pill,
  Microscope, Ambulance, ArrowUpRight, ArrowDownRight, RefreshCw, 
  Settings, Database, Cpu, CheckCircle2, Search, Calendar, Bell, Server
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

export default function AdminDashboard() {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // Top-level system statistics
  const stats = [
    { label: "Global Patient Count", value: "12,842", diff: "+12.5%", trend: "up", icon: Users, color: "from-blue-500 to-cyan-500", shadow: "shadow-blue-500/20" },
    { label: "Consolidated Revenue", value: "₹45,29,000", diff: "+8.2%", trend: "up", icon: DollarSign, color: "from-emerald-500 to-teal-500", shadow: "shadow-emerald-500/20" },
    { label: "Network Bed Load", value: "88.4%", diff: "-1.4%", trend: "down", icon: Bed, color: "from-amber-500 to-orange-500", shadow: "shadow-amber-500/20" },
    { label: "AI Inference Volume", value: "1,204 / Hr", diff: "+24.1%", trend: "up", icon: Cpu, color: "from-indigo-500 to-violet-500", shadow: "shadow-indigo-500/20" },
  ];

  // System Node statuses
  const systems = [
    { name: "JWT Auth Subsystem", status: "HEALTHY", ping: "12ms", type: "success" },
    { name: "PACS Medical Imaging Node", status: "HEALTHY", ping: "45ms", type: "success" },
    { name: "PG Core EMR Analytics", status: "LOAD_ALERT", ping: "120ms", type: "warning" },
    { name: "Wearable Bio-Telemetry", status: "HEALTHY", ping: "8ms", type: "success" },
    { name: "HL7/FHIR Sync Node", status: "SYNCING", ping: "--", type: "info" },
  ];

  // Interactive mock activities
  const activities = [
    { msg: "Emergency Break-Glass Auth", sub: "Operator: #881 • Reason: Cardiac Inbound", time: "2m ago", icon: ShieldAlert, bg: "bg-rose-500/10 border-rose-500/20 text-rose-400" },
    { msg: "AI Radiology Pass Complete", sub: "Inference set: MRI-091 • Success", time: "12m ago", icon: Microscope, bg: "bg-violet-500/10 border-violet-500/20 text-violet-400" },
    { msg: "Ambulance Vector Reroute", sub: "Unit #4411 -> Zone C Bypass", time: "24m ago", icon: Ambulance, bg: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400" },
    { msg: "Automated SKU Restock PO", sub: "Category: Epinephrine 1mg Vials", time: "1h ago", icon: Pill, bg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
  ];

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full relative overflow-hidden bg-transparent">
      
      {/* Immersive Glowing Mesh Layers */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-600/10 rounded-full blur-[130px] pointer-events-none" />

      {/* --- Global Command Terminal Bar --- */}
      <div className="bg-[#0B0F19]/85 border-b border-slate-800/80 sticky top-0 z-40 px-6 md:px-10 py-5 flex items-center justify-between backdrop-blur-md shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="bg-blue-600/10 border border-blue-500/30 text-blue-400 p-2 rounded-xl shadow-inner animate-pulse">
            <Server className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-lg font-display font-black tracking-wide flex items-center gap-2.5 uppercase text-white">
              CareSync Master Ops
              <span className="text-[8px] font-black tracking-widest uppercase px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded">CONSOLE_V4</span>
            </h1>
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mt-0.5">Enterprise Infra / Node Governance</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
            <input 
              placeholder="Query nodes, audits, user IDs..." 
              className="pl-9 pr-4 py-2 text-[10px] font-black uppercase bg-slate-950 border border-slate-800 text-slate-400 rounded-xl w-64 focus:border-blue-500 focus:text-slate-200 outline-none transition-all"
            />
          </div>
          <button className="relative bg-slate-950 border border-slate-800 p-2.5 rounded-xl hover:border-slate-700 transition-colors">
            <Bell className="w-4 h-4 text-slate-400" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-rose-500 rounded-full animate-ping" />
          </button>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto p-6 lg:p-10 space-y-10 relative z-10">
        
        {/* --- Row A: Global Statistics --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              key={i}
              className="bg-[#0B0F19] rounded-3xl p-6 border border-slate-800/60 shadow-2xl relative overflow-hidden group hover:border-slate-700 transition-all"
            >
              <div className={`absolute -right-10 -top-10 w-24 h-24 rounded-full bg-gradient-to-br ${item.color} opacity-5 group-hover:opacity-10 blur-2xl transition-all`} />
              
              <div className="relative z-10 flex justify-between items-start mb-5">
                <div className={`p-3.5 rounded-2xl text-white bg-gradient-to-tr ${item.color} shadow-lg ${item.shadow} group-hover:scale-105 transition-all`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className={`flex items-center gap-1 text-[9px] font-black uppercase px-2 py-1 rounded-md border ${
                  item.trend === "up" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border-rose-500/20"
                }`}>
                  {item.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {item.diff}
                </span>
              </div>
              
              <p className="text-2xl font-display font-black text-white tracking-tight tracking-tighter">{item.value}</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1.5">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* --- Row B: Split Analytics Matrix --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Triage Load Chart & Access Nodes (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Real-Time Grid Admissions */}
            <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] shadow-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="flex justify-between items-end mb-10 relative z-10">
                <div>
                  <h2 className="text-base font-display font-black text-slate-200 uppercase tracking-wider flex items-center gap-2.5">
                    <Activity className="w-5 h-5 text-blue-400" /> Dynamic Network Admissions
                  </h2>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">Real-time tracking of specialized OPD/ER volume in 2-hour intervals.</p>
                </div>
                
                <button className="px-3.5 py-2 bg-slate-950 border border-slate-800 hover:border-slate-700 text-[9px] font-black uppercase tracking-wider text-slate-400 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer select-none active:scale-95">
                  <RefreshCw className="w-3.5 h-3.5 text-blue-400" /> Synchronize
                </button>
              </div>

              {/* Simulated CSS Bar Chart */}
              <div className="relative h-56 w-full flex items-end pl-4">
                {/* Grid Vectors */}
                <div className="absolute inset-0 flex flex-col justify-between opacity-[0.05] pointer-events-none">
                  <div className="h-[1px] w-full bg-slate-200 border-b border-dashed" />
                  <div className="h-[1px] w-full bg-slate-200 border-b border-dashed" />
                  <div className="h-[1px] w-full bg-slate-200 border-b border-dashed" />
                  <div className="h-[1px] w-full bg-slate-200 border-b border-dashed" />
                </div>

                {/* Render Bars */}
                <div className="w-full h-full flex items-end justify-between gap-2 md:gap-4 px-2 md:px-4 relative z-10">
                  {[45, 68, 52, 90, 85, 115, 72, 61, 88, 95, 110, 130].map((val, idx) => (
                    <div key={idx} className="flex flex-col items-center flex-grow h-full justify-end group relative cursor-pointer">
                      <div className="absolute -top-6 opacity-0 group-hover:opacity-100 transition-all text-[9px] font-black bg-blue-500 text-white px-1.5 rounded font-mono z-20 scale-95 group-hover:scale-100 shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                        {val}
                      </div>
                      
                      <motion.div 
                        initial={{ height: 0 }} animate={{ height: `${(val / 140) * 100}%` }}
                        transition={{ delay: idx * 0.03, type: "spring", stiffness: 100 }}
                        className="w-[50%] md:w-[40%] rounded-t-lg bg-gradient-to-t from-blue-600 via-cyan-500 to-emerald-400 shadow-lg relative group-hover:brightness-125 transition-all"
                      />
                      
                      <span className="text-[9px] font-mono font-black text-slate-600 mt-2 uppercase">{idx * 2}H</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Launch Gateway */}
            <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] shadow-2xl p-8">
              <h3 className="font-display font-black text-sm text-slate-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-slate-500" /> Command Vertical Access Gates
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  { title: "Pharmacy Hub", desc: "Stock controls & dispensing", link: "/pharmacy/dashboard", icon: Pill, color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" },
                  { title: "Diagnostic Labs", desc: "PACS imaging & AI scan", link: "/lab/dashboard", icon: Microscope, color: "bg-violet-500/10 border-violet-500/20 text-violet-400" },
                  { title: "Emergency GPS", desc: "911 radars & ambulances", link: "/emergency/dashboard", icon: Ambulance, color: "bg-rose-500/10 border-rose-500/20 text-rose-400" },
                ].map((mod, i) => (
                  <a 
                    href={mod.link} key={i} 
                    className="group block p-5 bg-slate-950/60 border border-slate-900 hover:border-slate-700 hover:bg-slate-900 rounded-3xl hover:-translate-y-1.5 transition-all duration-300 shadow-xl"
                  >
                    <div className={`p-3 rounded-2xl border w-fit mb-4 transition-all ${mod.color} group-hover:scale-105 shadow-inner`}>
                      <mod.icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-black text-sm text-slate-200 group-hover:text-white">{mod.title}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 font-medium leading-relaxed">{mod.desc}</p>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Microservice Grid & Audits (4 cols) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* System Roster Health Node */}
            <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] p-7 shadow-2xl relative overflow-hidden">
              <div className="absolute top-[-10%] right-[-10%] opacity-10 w-32 h-32 rounded-full bg-cyan-600 blur-3xl" />
              
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800/80">
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2.5">
                  <Database className="w-4.5 h-4.5 text-cyan-400" /> Node Topography
                </h3>
                <span className="text-[8px] font-black tracking-widest px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded animate-pulse">ALL_UP</span>
              </div>
              
              <div className="space-y-4">
                {systems.map((sys, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-slate-950/60 border border-slate-900 p-3.5 rounded-xl hover:border-slate-800 transition-colors">
                    <div>
                      <p className="text-xs font-bold text-slate-200">{sys.name}</p>
                      <p className="text-[9px] font-mono text-slate-600 mt-0.5 uppercase tracking-wide">RTT latency: {sys.ping}</p>
                    </div>
                    
                    <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                      sys.type === "success" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                      sys.type === "warning" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                      "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                    }`}>
                      {sys.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Immutable System Ledger Audits */}
            <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] p-7 shadow-2xl">
              <div className="flex justify-between items-center mb-6 pb-3 border-b border-slate-800/80">
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2.5">
                  <ShieldAlert className="w-4.5 h-4.5 text-rose-500" /> Cluster Mutation Log
                </h3>
                <Calendar className="w-4.5 h-4.5 text-slate-600" />
              </div>
              
              <div className="space-y-5">
                {activities.map((act, i) => (
                  <div key={i} className="flex gap-4 group cursor-pointer relative z-10">
                    <div className={`h-10 w-10 border rounded-xl flex items-center justify-center shadow-inner shrink-0 transition-transform group-hover:scale-105 ${act.bg}`}>
                      <act.icon className="w-4.5 h-4.5" />
                    </div>
                    
                    <div className="space-y-0.5 flex-grow">
                      <div className="flex justify-between items-start">
                        <p className="text-xs font-extrabold text-slate-200 leading-tight group-hover:text-blue-400 transition-colors">{act.msg}</p>
                        <span className="text-[8px] font-mono font-black uppercase text-slate-600 whitespace-nowrap">{act.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 font-bold leading-relaxed">{act.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full bg-slate-950 hover:bg-slate-900 border border-slate-900 hover:border-slate-700 text-slate-400 hover:text-slate-200 py-3 rounded-2xl mt-6 text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                Load Full Hyperledger Audit Ledger
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  </SidebarWrapper>
  );
}
