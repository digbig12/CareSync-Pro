"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Ambulance, ShieldAlert, MapPin, PhoneIncoming, Radio, Navigation, 
  Clock, CheckCircle2, ChevronRight, PlusCircle, AlertOctagon, Power
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

export default function EmergencyDashboard() {
  const [time, setTime] = useState("");
  const [activeIncident, setActiveIncident] = useState<any>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toTimeString().split(" ")[0]);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Critical Live Dispatch Queue
  const incidents = [
    { id: "INC-8091", type: "Cardiac Distress", loc: "Sector 22, MG Road Crossing", time: "2m ago", severity: "CRITICAL", caller: "+91 98982 11221" },
    { id: "INC-8087", type: "Trauma - Motorway Collison", loc: "NH-8 Bypass, Km 14", time: "12m ago", severity: "HIGH", caller: "+91 88001 33441" },
    { id: "INC-8082", type: "Pediatric High Burn", loc: "Flat 4B, Omaxe Heights", time: "22m ago", severity: "CRITICAL", caller: "+91 77229 55001" },
  ];

  // Ambulance fleet metrics
  const ambulances = [
    { unit: "AMB-01 (ALS)", status: "AVAILABLE", zone: "North Hub", type: "Advanced Support" },
    { unit: "AMB-04 (BLS)", status: "EN-ROUTE", zone: "NH-8 Bypass", type: "Basic Support" },
    { unit: "AMB-09 (ALS)", status: "AT SCENE", zone: "Sector 22", type: "Advanced Support" },
    { unit: "AMB-12 (BLS)", status: "AVAILABLE", zone: "South Hub", type: "Basic Support" },
  ];

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full bg-[#0F172A] text-slate-100 selection:bg-rose-950 flex flex-col relative">
      
      {/* Top Emergency Bar */}
      <div className="bg-rose-950/30 border-b border-rose-900/50 px-6 md:px-8 py-4 flex items-center justify-between backdrop-blur-md z-40 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="bg-rose-600 text-white p-2 rounded-xl animate-pulse shadow-lg shadow-rose-600/30">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-display font-black tracking-tight flex items-center gap-3 text-rose-100">
              CareSync 911 Redline
              <span className="h-2 w-2 bg-rose-500 rounded-full animate-ping" />
            </h1>
            <p className="text-[10px] text-rose-300/70 font-extrabold uppercase tracking-widest mt-0.5 font-mono">Node Status: Level 1 Trauma Active</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Terminal Time (Local)</p>
            <p className="text-lg font-mono font-black tracking-widest text-white">{time}</p>
          </div>
          <button className="bg-rose-950 border border-rose-500/30 hover:bg-rose-900 text-rose-200 px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition-all">
            <AlertOctagon className="w-4 h-4 animate-spin-slow" /> Trigger Break Glass Protocol
          </button>
        </div>
      </div>

      {/* Dashboard Layout */}
      <div className="flex-grow p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[100rem] mx-auto w-full">
        
        {/* Left Board: GPS Tactical Grid Visualizer (8 cols) */}
        <div className="lg:col-span-8 bg-slate-900/70 border border-slate-800 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col min-h-[35rem]">
          
          {/* Header tool bar */}
          <div className="p-5 bg-slate-950/50 border-b border-slate-800/80 flex items-center justify-between">
            <h3 className="font-display font-black text-sm flex items-center gap-2"><Radio className="w-4 h-4 text-rose-500" /> Live Fleet GPS Tactical Map</h3>
            <span className="text-[9px] font-mono font-bold bg-slate-800 border border-slate-700 text-slate-400 px-2 py-1 rounded-lg uppercase">Precision: 3 Meters</span>
          </div>

          {/* Simulated Vector GPS Map */}
          <div className="flex-grow bg-[#0B0F19] relative overflow-hidden flex items-center justify-center select-none group">
            
            {/* Static Matrix Grid Styling for GPS look */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E293B_1px,transparent_1px),linear-gradient(to_bottom,#1E293B_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />
            
            {/* Dynamic Vector Streets Simulation */}
            <svg className="absolute inset-0 w-full h-full opacity-30" preserveAspectRatio="none">
              <path d="M 0,200 L 1200,200 M 400,0 L 400,800 M 100,0 L 900,800 M 0,600 L 1200,400" stroke="#475569" strokeWidth="2" strokeDasharray="6 4" fill="none" />
            </svg>

            {/* Map Markers representing active Units and Incidents */}
            
            {/* Central Hospital Marker */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 pointer-events-none">
              <div className="w-20 h-20 rounded-full bg-teal-500/10 border border-teal-500/40 animate-ping duration-3000 absolute inset-0" />
              <div className="relative bg-slate-950 border-2 border-teal-400 text-teal-400 px-3 py-1.5 rounded-xl text-[9px] font-black shadow-lg shadow-teal-400/20 uppercase tracking-wider">
                CareSync Main HQ
              </div>
            </div>

            {/* Simulated Ambulance Marker 1 */}
            <motion.div 
              animate={{ y: [0, -30, 0], x: [0, 20, 0] }} 
              transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
              className="absolute left-[25%] top-[30%] cursor-pointer group/amb"
            >
              <div className="bg-emerald-500 text-slate-950 p-1.5 rounded-lg shadow-md shadow-emerald-400/30"><Ambulance className="w-4 h-4" /></div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 opacity-0 group-hover/amb:opacity-100 bg-slate-950 border border-slate-800 px-2 py-1 rounded text-[9px] font-mono font-black uppercase tracking-wider text-emerald-400 transition-opacity whitespace-nowrap">AMB-01 : IDLE</div>
            </motion.div>

            {/* Simulated Active Incident Marker */}
            <div className="absolute right-[20%] bottom-[30%] cursor-pointer group/inc">
              <div className="w-10 h-10 bg-rose-500/20 rounded-full animate-ping absolute -inset-3" />
              <div className="bg-rose-600 text-white p-2 rounded-full shadow-lg shadow-rose-600/50 ring-4 ring-slate-950 relative z-10">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-100 bg-slate-950 border border-rose-500/40 px-2 py-1 rounded text-[9px] font-black tracking-wider text-rose-400 whitespace-nowrap">CRITICAL: INC-8091</div>
            </div>

            {/* GPS Coordinates overlay */}
            <div className="absolute bottom-4 left-4 bg-slate-950/80 border border-slate-800 p-3 rounded-xl backdrop-blur-md text-slate-400 font-mono text-[9px] space-y-0.5">
              <p>LAT: <span className="text-slate-200">28.7041° N</span></p>
              <p>LNG: <span className="text-slate-200">77.1025° E</span></p>
              <p>ALT: <span className="text-slate-200">216 M</span></p>
            </div>

            <div className="absolute bottom-4 right-4 bg-slate-950/80 border border-slate-800 p-2 rounded-xl text-slate-400 flex flex-col gap-2 select-none font-black text-xs">
              <button className="w-8 h-8 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white flex items-center justify-center rounded-lg">+</button>
              <button className="w-8 h-8 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white flex items-center justify-center rounded-lg">-</button>
            </div>

          </div>
        </div>

        {/* Right Board: Distress Queue & Fleet Dashboard (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Ingress Call Dispatch Container */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/30">
              <h3 className="font-display font-black text-sm flex items-center gap-2 text-slate-200">
                <PhoneIncoming className="w-4 h-4 text-emerald-400 animate-bounce" /> Ingress Emergencies
              </h3>
              <span className="text-[9px] font-mono font-extrabold px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/30 text-rose-400 animate-pulse">3 Active</span>
            </div>

            <div className="p-2 divide-y divide-slate-800/60">
              {incidents.map((inc) => (
                <div 
                  key={inc.id}
                  onClick={() => setActiveIncident(inc)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all border flex flex-col gap-2 group ${
                    activeIncident?.id === inc.id 
                      ? "bg-rose-950/30 border-rose-500/40 shadow-lg shadow-rose-950/20" 
                      : "border-transparent hover:bg-slate-800/50"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-mono font-black px-1.5 py-0.5 rounded ${
                      inc.severity === "CRITICAL" ? "bg-rose-500 text-white" : "bg-amber-500 text-slate-950"
                    }`}>{inc.severity}</span>
                    <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1"><Clock className="w-3 h-3" /> {inc.time}</span>
                  </div>
                  <div>
                    <h4 className="font-display font-black text-sm tracking-tight text-slate-100 group-hover:text-rose-400 transition-colors">{inc.type}</h4>
                    <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1"><MapPin className="w-3 h-3 text-rose-500 shrink-0" /> {inc.loc}</p>
                  </div>
                  {activeIncident?.id === inc.id && (
                    <motion.button 
                      initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-black py-2 rounded-xl mt-1 transition-colors flex items-center justify-center gap-2 shadow-md shadow-rose-600/20"
                    >
                      <Navigation className="w-3.5 h-3.5 animate-pulse" /> Initiate Dispatch Node
                    </motion.button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Fleet Roster Overview */}
          <div className="bg-slate-900/70 border border-slate-800 rounded-[2.5rem] shadow-2xl p-6">
            <h3 className="font-display font-black text-sm flex items-center gap-2 text-slate-200 mb-5 border-b border-slate-800 pb-4">
              <Ambulance className="w-4.5 h-4.5 text-teal-400" /> Roster Units (Trauma Ops)
            </h3>
            <div className="space-y-3.5">
              {ambulances.map((amb, i) => (
                <div key={i} className="flex justify-between items-center border-b border-slate-800/40 pb-3 last:border-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="text-xs font-extrabold text-slate-200">{amb.unit}</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{amb.type} • {amb.zone}</p>
                  </div>
                  <span className={`text-[8.5px] font-black uppercase px-2 py-0.5 rounded ${
                    amb.status === "AVAILABLE" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" :
                    amb.status === "EN-ROUTE" ? "bg-rose-500/10 text-rose-400 border border-rose-500/30 animate-pulse" :
                    "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                  }`}>
                    {amb.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  </SidebarWrapper>
  );
}
