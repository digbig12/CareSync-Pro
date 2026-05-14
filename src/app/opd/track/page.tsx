"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Clock, UserCheck, ArrowRight, MapPin, RefreshCcw, HelpCircle,
  CircleDashed, Users, Calendar, Plus, AlertTriangle, Bell, Trash2, CheckCircle2,
  MonitorPlay, Hourglass, Stethoscope, Activity
} from "lucide-react";
import Link from "next/link";
import SidebarWrapper from "@/components/SidebarWrapper";

type PatientQueueItem = {
  id: string;
  name: string;
  age: number;
  complaint: string;
  timeSlot: string;
  status: "triage" | "consult" | "billing";
  priority: "Routine" | "Urgent" | "Emergency";
};

export default function AppointmentTrack() {
  const [viewMode, setViewMode] = useState<"kanban" | "timeline">("kanban");
  const [isSimulatingDelay, setIsSimulatingDelay] = useState(false);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Initial robust queue database
  const [queue, setQueue] = useState<PatientQueueItem[]>([
    { id: "OPD-2840", name: "Akash Kumar", age: 28, complaint: "Mild Viral Fever", timeSlot: "09:00 AM", status: "triage", priority: "Routine" },
    { id: "OPD-2842", name: "Priya Nair", age: 42, complaint: "Severe Migraine Triggers", timeSlot: "09:30 AM", status: "triage", priority: "Urgent" },
    { id: "OPD-2835", name: "Vikram Rathore", age: 55, complaint: "Chronic Knee Pain Routine", timeSlot: "10:00 AM", status: "consult", priority: "Routine" },
    { id: "OPD-2830", name: "Arjun Mehra", age: 34, complaint: "Chest Congestion & Cough", timeSlot: "10:15 AM", status: "consult", priority: "Emergency" },
    { id: "OPD-2820", name: "Kiran Bala", age: 61, complaint: "Post-Op Stitches Check", timeSlot: "08:30 AM", status: "billing", priority: "Routine" },
    { id: "OPD-2818", name: "Suresh G.", age: 47, complaint: "Hyperthyroidism Review", timeSlot: "08:15 AM", status: "billing", priority: "Routine" },
  ]);

  // Drag/Shift queue mechanism
  const movePatient = (id: string, nextStatus: "triage" | "consult" | "billing") => {
    setQueue(prev => prev.map(p => p.id === id ? { ...p, status: nextStatus } : p));
  };

  // Delay Simulation Trigger
  const triggerDelay = () => {
    setIsSimulatingDelay(true);
    setAlertMsg("SYSTEM ALERT: Critical trauma triage in Wing 3. All general consults delayed by ~15 minutes.");
    setTimeout(() => {
      setIsSimulatingDelay(false);
    }, 6000);
  };

  const getPriorityStyle = (p: string) => {
    switch (p) {
      case "Emergency": return "bg-rose-950/40 border-rose-500/40 text-rose-400";
      case "Urgent": return "bg-amber-950/40 border-amber-500/40 text-amber-400";
      default: return "bg-slate-900/40 border-slate-700/60 text-slate-400";
    }
  };

  // Timeline hours
  const hours = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM"];

  return (
    <SidebarWrapper>
      <div className="min-h-screen bg-[#07090e] text-slate-200 w-full py-10 px-6 md:px-10 relative overflow-hidden">
        {/* Backdrop Glowing Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-8">
          
          {/* Header Panel */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-slate-850 pb-8">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/30 border border-indigo-500/30 text-indigo-400 text-[10px] font-black tracking-widest uppercase">
                <MonitorPlay className="w-3.5 h-3.5 animate-pulse" /> Live Orchestration Matrix
              </div>
              <h1 className="text-4xl font-display font-black text-white tracking-tight uppercase">Clinical Appointment Scheduler</h1>
              <p className="text-slate-400 text-sm max-w-xl">Real-time Kanban intake scheduler allowing rapid dispatch of verified OPD patient nodes across dynamic departments.</p>
            </div>

            {/* Controller Ribbon */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex p-1 bg-[#0b0f19] border border-slate-800 rounded-xl shadow-inner">
                <button 
                  onClick={() => setViewMode("kanban")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${viewMode === 'kanban' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Users className="w-3.5 h-3.5" /> Flow Grid
                </button>
                <button 
                  onClick={() => setViewMode("timeline")}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${viewMode === 'timeline' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  <Calendar className="w-3.5 h-3.5" /> Timeline Grid
                </button>
              </div>

              <button 
                onClick={triggerDelay} 
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg shadow-rose-950/20 active:scale-95 cursor-pointer"
              >
                <AlertTriangle className="w-3.5 h-3.5 animate-bounce" /> Simulate System Delay
              </button>
            </div>
          </div>

          {/* Live Delay Notice Simulator Banner */}
          <AnimatePresence>
            {alertMsg && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -10 }}
                className="bg-rose-950/30 border border-rose-500/30 p-4 rounded-2xl flex items-start sm:items-center justify-between gap-4 shadow-xl relative"
              >
                <div className="flex items-center gap-3 text-rose-400">
                  <div className="p-2 bg-rose-500/10 rounded-xl"><Bell className="w-5 h-5 animate-ring" /></div>
                  <p className="text-xs md:text-sm font-extrabold uppercase tracking-wide">{alertMsg}</p>
                </div>
                <button onClick={() => setAlertMsg(null)} className="text-xs font-black text-slate-400 hover:text-white uppercase cursor-pointer tracking-widest">Dismiss</button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* VIEWPORT CONTENT */}
          <AnimatePresence mode="wait">
            {viewMode === "kanban" ? (
              
              // ================= VIEW 1: KANBAN INTAKE COLUMNS =================
              <motion.div 
                key="kanban" 
                initial={{ opacity: 0, y: 15 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -15 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch"
              >
                
                {/* COLUMN 1: TRIAGE PENDING */}
                <div className="bg-[#0b0f19] border border-slate-850 rounded-[2.5rem] p-6 flex flex-col gap-5 shadow-xl min-h-[500px]">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
                      <h3 className="text-sm font-black text-white uppercase tracking-widest">Triage & Vitals</h3>
                    </div>
                    <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                      {queue.filter(p => p.status === "triage").length} Active
                    </span>
                  </div>

                  <div className="flex-grow flex flex-col gap-4">
                    {queue.filter(p => p.status === "triage").map(patient => (
                      <motion.div 
                        layoutId={patient.id} 
                        key={patient.id} 
                        className="bg-slate-950/40 border border-slate-850 p-4 rounded-2xl space-y-4 group hover:border-indigo-500/30 transition-all"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-mono text-indigo-400 font-black uppercase">{patient.id}</span>
                            <h4 className="text-sm font-extrabold text-slate-100 tracking-tight">{patient.name}, {patient.age}Y</h4>
                          </div>
                          <span className={`text-[8px] font-black tracking-wider uppercase border px-2 py-0.5 rounded-lg ${getPriorityStyle(patient.priority)}`}>
                            {patient.priority}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 leading-relaxed">Reason: <span className="text-slate-300 font-medium">{patient.complaint}</span></div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-900 text-[10px]">
                          <span className="text-slate-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {patient.timeSlot}</span>
                          <button 
                            onClick={() => movePatient(patient.id, "consult")}
                            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold transition-all uppercase text-[9px] tracking-widest cursor-pointer"
                          >
                            Escalate to Consult →
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* COLUMN 2: ACTIVE CONSULTATION */}
                <div className="bg-[#0b0f19] border border-slate-850 rounded-[2.5rem] p-6 flex flex-col gap-5 shadow-xl min-h-[500px]">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                      <h3 className="text-sm font-black text-white uppercase tracking-widest">In Consultation</h3>
                    </div>
                    <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                      {queue.filter(p => p.status === "consult").length} Active
                    </span>
                  </div>

                  <div className="flex-grow flex flex-col gap-4">
                    {queue.filter(p => p.status === "consult").map(patient => (
                      <motion.div 
                        layoutId={patient.id} 
                        key={patient.id} 
                        className="bg-emerald-950/5 border border-emerald-900/10 p-4 rounded-2xl space-y-4 group hover:border-emerald-500/30 transition-all shadow-inner"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-mono text-emerald-400 font-black uppercase">{patient.id}</span>
                            <h4 className="text-sm font-extrabold text-slate-100 tracking-tight">{patient.name}, {patient.age}Y</h4>
                          </div>
                          <span className={`text-[8px] font-black tracking-wider uppercase border px-2 py-0.5 rounded-lg ${getPriorityStyle(patient.priority)}`}>
                            {patient.priority}
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 leading-relaxed">Reason: <span className="text-slate-300 font-medium">{patient.complaint}</span></div>
                        <div className="flex items-center justify-between pt-3 border-t border-emerald-950/20 text-[10px]">
                          <span className="text-slate-500 flex items-center gap-1 font-mono"><Activity className="w-3 h-3 text-emerald-400 animate-pulse" /> {patient.timeSlot}</span>
                          <div className="flex gap-1.5">
                            <button onClick={() => movePatient(patient.id, "triage")} className="p-1 text-slate-500 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors">←</button>
                            <button 
                              onClick={() => movePatient(patient.id, "billing")}
                              className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold transition-all uppercase text-[9px] tracking-widest cursor-pointer"
                            >
                              Release to Rx →
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* COLUMN 3: DISCHARGING / BILLING */}
                <div className="bg-[#0b0f19] border border-slate-850 rounded-[2.5rem] p-6 flex flex-col gap-5 shadow-xl min-h-[500px]">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-violet-500" />
                      <h3 className="text-sm font-black text-white uppercase tracking-widest">Rx & Discharged</h3>
                    </div>
                    <span className="text-[10px] font-mono bg-slate-900 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                      {queue.filter(p => p.status === "billing").length} Dispatched
                    </span>
                  </div>

                  <div className="flex-grow flex flex-col gap-4">
                    {queue.filter(p => p.status === "billing").map(patient => (
                      <motion.div 
                        layoutId={patient.id} 
                        key={patient.id} 
                        className="bg-slate-900/20 border border-slate-850 p-4 rounded-2xl space-y-4 opacity-70 grayscale-[40%] hover:opacity-100 hover:grayscale-0 transition-all"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-mono text-slate-500 font-black uppercase">{patient.id}</span>
                            <h4 className="text-sm font-extrabold text-slate-100 tracking-tight line-through decoration-slate-700">{patient.name}</h4>
                          </div>
                          <CheckCircle2 className="w-4 h-4 text-violet-400" />
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-850 text-[10px]">
                          <span className="text-slate-500 flex items-center gap-1"><Hourglass className="w-3 h-3" /> Finished</span>
                          <div className="flex gap-1">
                            <button onClick={() => movePatient(patient.id, "consult")} className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-bold transition-all text-[8px] uppercase tracking-wider cursor-pointer">Re-evaluate</button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </motion.div>
            ) : (
              
              // ================= VIEW 2: CALENDAR TIMELINE LIST =================
              <motion.div 
                key="timeline" 
                initial={{ opacity: 0, y: 15 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#0b0f19] border border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden p-6 md:p-8 flex flex-col gap-6"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <h3 className="text-lg font-display font-black text-white uppercase tracking-wider">Operational Timeline (Today)</h3>
                  <div className="text-[10px] text-slate-500 flex items-center gap-2 uppercase tracking-widest">
                    <Calendar className="w-4 h-4 text-indigo-400" /> Current UTC Cycle Lock
                  </div>
                </div>

                <div className="relative space-y-6 before:absolute before:left-[45px] before:top-3 before:bottom-3 before:w-px before:bg-slate-800">
                  {hours.map((hr, i) => {
                    const entries = queue.filter(p => p.timeSlot.startsWith(hr.substring(0, 2)));
                    return (
                      <div key={i} className="flex items-start gap-6 relative pl-[40px]">
                        {/* Hour mark point */}
                        <div className="absolute left-[39px] top-2 w-3 h-3 rounded-full bg-[#0b0f19] border-2 border-indigo-500 z-10 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                        
                        {/* Left Hour Label */}
                        <div className="w-16 absolute left-[-50px] text-right font-mono text-[10px] font-bold text-slate-500 py-1">
                          {hr}
                        </div>

                        {/* Right Content entries */}
                        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-6 border-b border-slate-850">
                          {entries.length > 0 ? (
                            entries.map(patient => (
                              <div key={patient.id} className="bg-[#07090e]/60 border border-slate-850 p-4 rounded-2xl shadow-md flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-[9px] font-black text-indigo-400 uppercase font-mono">{patient.id}</p>
                                  <p className="text-xs font-extrabold text-slate-200 mt-0.5">{patient.name}</p>
                                  <p className="text-[10px] text-slate-500 mt-1 italic">{patient.complaint}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1.5 shrink-0">
                                  <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase border ${getPriorityStyle(patient.priority)}`}>{patient.priority}</span>
                                  <span className="text-[8px] text-slate-600 uppercase font-bold tracking-wider">{patient.status} stage</span>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="col-span-full text-slate-650 text-xs py-2 italic flex items-center gap-1.5">
                              <Hourglass className="w-3.5 h-3.5 opacity-50" /> Node slot unallocated / Open for walk-in triage
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

            )}
          </AnimatePresence>

          {/* Facility Resource Counter Frame Footer */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
            {[
              { name: "Cabin Availability", val: "3 / 5 cabins", extra: "Physicians operational", c: "text-cyan-400" },
              { name: "Avg Wait Matrix", val: isSimulatingDelay ? "25.4 mins" : "12.8 mins", extra: "Global load metric", c: isSimulatingDelay ? "text-rose-400 animate-pulse" : "text-emerald-400" },
              { name: "Pharmacy Queues", val: "6 files pending", extra: "Hot path dispatcher", c: "text-indigo-400" },
              { name: "Daily Throughput", val: "42 patients", extra: "Synchronized to DB", c: "text-slate-300" }
            ].map((item, idx) => (
              <div key={idx} className="bg-[#0b0f19] border border-slate-850 p-4 rounded-2xl shadow-lg">
                <p className="text-[9px] font-black uppercase tracking-wider text-slate-500">{item.name}</p>
                <p className={`text-lg md:text-xl font-display font-black tracking-tight mt-2 ${item.c}`}>{item.val}</p>
                <p className="text-[9px] font-medium text-slate-600 mt-1">{item.extra}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </SidebarWrapper>
  );
}
