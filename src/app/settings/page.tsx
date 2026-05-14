"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Settings, User, Shield, Bell, Database, Sliders, 
  Save, Eye, Lock, Activity, CheckCircle, AlertTriangle, RefreshCw
} from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const tabs = [
    { id: "general", name: "Profile Info", icon: User },
    { id: "security", name: "Security & Cryptography", icon: Shield },
    { id: "system", name: "Clinical Analytics Config", icon: Sliders },
    { id: "notifications", name: "Alert Routing", icon: Bell },
    { id: "infra", name: "Database & Storage", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
      {/* Floating Save Indicator */}
      <AnimatePresence>
        {isSaved && (
          <motion.div 
            initial={{ opacity: 0, y: -50, x: "-50%" }} 
            animate={{ opacity: 1, y: 20, x: "-50%" }} 
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className="fixed top-0 left-1/2 z-[100] flex items-center gap-3 bg-emerald-600 text-white px-6 py-3 rounded-2xl shadow-2xl shadow-emerald-900/20 font-bold text-sm border border-emerald-500"
          >
            <CheckCircle className="w-5 h-5 animate-bounce" /> Configurations Saved & Synchronized to EMR Clusters
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Strip */}
      <div className="bg-[#0B0F19] border-b border-slate-800 py-10 px-6 md:px-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-hospital-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="p-2 rounded-xl bg-hospital-500/10 border border-hospital-500/30 text-hospital-400">
                <Settings className="w-6 h-6 animate-spin-slow" />
              </div>
              <h1 className="text-3xl font-display font-black tracking-tight uppercase flex items-center gap-2">
                Core System Node Settings
              </h1>
            </div>
            <p className="text-slate-500 text-sm font-medium ml-1">Govern clearinghouses, encryption weights, system clearances, and PHI ledger configs.</p>
          </div>
          
          <button 
            onClick={handleSave}
            className="bg-hospital-600 hover:bg-hospital-700 text-white font-extrabold uppercase tracking-wider text-xs px-6 py-3.5 rounded-xl flex items-center gap-2 shadow-lg shadow-hospital-900/30 transition-all active:scale-95 shrink-0 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Synchronize Nodes
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Nav Cards */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-left text-sm font-black transition-all duration-200 ${
                  isActive 
                    ? "bg-[#0B0F19] text-white shadow-xl scale-[1.02] border border-slate-800" 
                    : "text-slate-500 hover:bg-slate-200/50 hover:text-slate-800 border border-transparent"
                }`}
              >
                <tab.icon className={`w-4.5 h-4.5 ${isActive ? "text-hospital-400" : "text-slate-400"}`} />
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Right Configurations Deck */}
        <div className="lg:col-span-9 bg-white border border-slate-200 rounded-[2rem] p-6 sm:p-10 shadow-xl shadow-slate-200/40">
          
          <AnimatePresence mode="wait">
            {activeTab === "general" && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-8">
                <div>
                  <h3 className="text-lg font-display font-black text-slate-800 uppercase tracking-wide">Administrative Profile Info</h3>
                  <p className="text-slate-500 text-xs mt-0.5 font-medium">Configure user identification mappings for logging and PHI audits.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wider">Full Name</label>
                    <input type="text" defaultValue="Dr. Satendra Singh" className="w-full bg-slate-50 border border-slate-200 focus:border-hospital-500 focus:ring-1 focus:ring-hospital-500 text-slate-800 rounded-xl px-4 py-3 font-semibold text-sm outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wider">Designation Code</label>
                    <input type="text" defaultValue="Lead Medical Director" className="w-full bg-slate-50 border border-slate-200 focus:border-hospital-500 focus:ring-1 focus:ring-hospital-500 text-slate-800 rounded-xl px-4 py-3 font-semibold text-sm outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wider">Access Email (SMTP)</label>
                    <input type="email" defaultValue="satendra.s@caresync.in" className="w-full bg-slate-50 border border-slate-200 focus:border-hospital-500 focus:ring-1 focus:ring-hospital-500 text-slate-800 rounded-xl px-4 py-3 font-semibold text-sm outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-600 uppercase tracking-wider">Hospital Authority Cluster ID</label>
                    <input type="text" readOnly defaultValue="FAC-AIIMS-NHA-901" className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-xl px-4 py-3 font-mono font-bold text-sm cursor-not-allowed" />
                  </div>
                </div>

                <div className="bg-hospital-50 border border-hospital-100 rounded-2xl p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-hospital-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-black text-hospital-900 uppercase">Active Clearance Level: L-4 Administrator</p>
                    <p className="text-[11px] text-hospital-700 mt-0.5 leading-relaxed">Your cryptographic key binds you directly to operational system logs. Access elevation requires authorized token resets via the AWS Identity stack.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-8">
                <div>
                  <h3 className="text-lg font-display font-black text-slate-800 uppercase tracking-wide">Security & Zero-Trust Keyrings</h3>
                  <p className="text-slate-500 text-xs mt-0.5 font-medium">Establish data-at-rest crypto standards and multi-factor thresholds.</p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150 hover:border-slate-300 transition-colors">
                    <div>
                      <p className="text-sm font-extrabold text-slate-800">WebCrypto Subtle SHA-512 Hashing</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Enforce edge-compatible hash validations for administrative routing tokens.</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-hospital-600"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150 hover:border-slate-300 transition-colors">
                    <div>
                      <p className="text-sm font-extrabold text-slate-800">JSON Web Token (JWT) Expiry Timeout</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Automatic forced de-authentication frequency for absolute session security.</p>
                    </div>
                    <select className="bg-white border border-slate-200 text-xs font-black uppercase tracking-wider text-slate-700 rounded-xl px-3 py-2 outline-none shadow-sm">
                      <option>15 Minutes</option>
                      <option defaultValue="selected">1 Hour</option>
                      <option>12 Hours</option>
                      <option>Never (Unsafe)</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-rose-50/50 rounded-2xl border border-rose-100">
                    <div className="flex gap-3 items-start">
                      <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-extrabold text-slate-800">Force Global Session Logout</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">Invalidate all Redis-backed JWT caches and disconnect every clinical node immediately.</p>
                      </div>
                    </div>
                    <button className="bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all shadow-md shadow-rose-950/10 cursor-pointer active:scale-95">
                      Purge Redis
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "system" && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-8">
                <div>
                  <h3 className="text-lg font-display font-black text-slate-800 uppercase tracking-wide">Clinical & AI Settings</h3>
                  <p className="text-slate-500 text-xs mt-0.5 font-medium">Scale automated NLP summary limits and DICOM viewport framesets.</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <label className="text-xs font-black text-slate-600 uppercase tracking-wider flex items-center gap-1"><Activity className="w-3.5 h-3.5 text-indigo-500" /> AI Diagnostics Stability Threshold</label>
                      <span className="text-xs font-mono font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">85% Confidence</span>
                    </div>
                    <input type="range" min="50" max="99" defaultValue="85" className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-hospital-600" />
                    <p className="text-[10px] text-slate-400">Inference values mapping below this percentage trigger immediate red-channel emergency dispatch protocols.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-600 uppercase tracking-wider">HL7/FHIR Auto-Sync (Minutes)</label>
                      <input type="number" defaultValue="5" className="w-full bg-slate-50 border border-slate-200 focus:border-hospital-500 rounded-xl px-4 py-3 font-semibold text-sm outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-600 uppercase tracking-wider">PACS Stream Frame Delay (ms)</label>
                      <input type="number" defaultValue="150" className="w-full bg-slate-50 border border-slate-200 focus:border-hospital-500 rounded-xl px-4 py-3 font-semibold text-sm outline-none" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "notifications" && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-8">
                <div>
                  <h3 className="text-lg font-display font-black text-slate-800 uppercase tracking-wide">Alert Channels & SMS Dispatch</h3>
                  <p className="text-slate-500 text-xs mt-0.5 font-medium">Map how critical IoT wearable signals and triage triggers reach specialists.</p>
                </div>

                <div className="space-y-5">
                  {[
                    { title: "Emergency SOS Pings", desc: "Deploy browser, SMS, and audio overlays for incoming 911 dispatches.", state: true },
                    { title: "IoT Vital Fluctuations", desc: "Alert when patient smartwatch readings deviate from defined safe-baselines.", state: true },
                    { title: "Stock SKU Depletion", desc: "Weekly inventory dispatch email indicating low medicine/specimen metrics.", state: false },
                    { title: "Clearinghouse Payment Ingress", desc: "Financial ledger dashboard pings upon successful ANSI-837 clearing.", state: true }
                  ].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                      <div>
                        <p className="text-sm font-extrabold text-slate-800">{notif.title}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{notif.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={notif.state} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-hospital-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "infra" && (
              <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-8">
                <div>
                  <h3 className="text-lg font-display font-black text-slate-800 uppercase tracking-wide">Database Topography & Backups</h3>
                  <p className="text-slate-500 text-xs mt-0.5 font-medium">Analyze telemetry load, PostgreSQL caches, and cold Glacier storage archives.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500">Primary Storage Used</span>
                    <span className="text-2xl font-display font-black text-slate-800 tracking-tight mt-2">4.28 TB</span>
                    <span className="text-[9px] font-bold text-slate-400 mt-1">AWS RDS Cluster #1</span>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500">Daily Backup Routine</span>
                    <span className="text-2xl font-display font-black text-slate-800 tracking-tight mt-2">02:00 AM</span>
                    <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 w-fit mt-2">SUCCESSFUL</span>
                  </div>
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between">
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500">Read Replica Load</span>
                    <span className="text-2xl font-display font-black text-hospital-600 tracking-tight mt-2">12% Avg</span>
                    <span className="text-[9px] font-bold text-slate-400 mt-1">2 Standby Nodes</span>
                  </div>
                </div>

                <div className="pt-4 flex justify-end border-t border-slate-200">
                  <button className="bg-slate-950 hover:bg-slate-900 text-slate-300 border border-slate-800 px-5 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 shadow-xl transition-all active:scale-95 cursor-pointer">
                    <RefreshCw className="w-4 h-4" /> Trigger Cold Snapshot
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </div>
  );
}
