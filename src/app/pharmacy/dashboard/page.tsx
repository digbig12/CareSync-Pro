"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Pill, ClipboardList, AlertTriangle, PackageCheck, Search, 
  QrCode, CheckCircle, ArrowRight, PlusCircle, TrendingUp, SlidersHorizontal, RefreshCw
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

export default function PharmacyDashboard() {
  const [selectedPrescription, setSelectedPrescription] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Stock metrics
  const metrics = [
    { label: "Total SKU Volume", value: "1,402 Items", icon: Pill, color: "from-emerald-500 to-teal-500", shadow: "shadow-emerald-500/20" },
    { label: "Pending Queue", value: "18 Orders", icon: ClipboardList, color: "from-blue-500 to-cyan-500", shadow: "shadow-blue-500/20" },
    { label: "Depletion Warning", value: "4 SKUs", icon: AlertTriangle, color: "from-rose-500 to-amber-500", shadow: "shadow-rose-500/20" },
    { label: "Dispatches Today", value: "328 Units", icon: PackageCheck, color: "from-teal-500 to-cyan-500", shadow: "shadow-teal-500/20" },
  ];

  // Mock Active Digital prescriptions queue
  const initialPrescriptions = [
    { id: "RX-4901", patient: "Karan Mehta", doctor: "Dr. Shweta Roy", meds: "Atorvastatin 10mg x30, Aspirin 75mg", date: "10m ago", status: "NEW" },
    { id: "RX-4895", patient: "Lisa Fernandes", doctor: "Dr. Rajesh Pillai", meds: "Amoxicillin Susp. 250mg x1", date: "24m ago", status: "PREPPED" },
    { id: "RX-4888", patient: "Rahul Sharma", doctor: "Dr. Anil Duggal", meds: "Ibuprofen 400mg, Omeprazole 20mg", date: "45m ago", status: "NEW" },
  ];

  const [prescriptions, setPrescriptions] = useState(initialPrescriptions);

  // Mock critical/low inventory
  const lowStock = [
    { name: "Insulin Glargine Pen", stock: 12, threshold: 50, loc: "Fridge C-3" },
    { name: "Meropenem 1g Inj.", stock: 8, threshold: 25, loc: "Cab B-12" },
    { name: "Salbutamol Inhaler", stock: 18, threshold: 40, loc: "Aisle A-2" },
  ];

  const handleDispense = (id: string) => {
    setPrescriptions(prev => prev.filter(rx => rx.id !== id));
    setSelectedPrescription(null);
  };

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full bg-[#030712] text-slate-100 relative overflow-hidden font-sans">
        
        {/* Deep Background Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

        {/* --- Command Bar --- */}
        <div className="bg-[#0B0F19]/85 border-b border-slate-800/80 sticky top-0 z-40 px-6 md:px-10 py-5 flex items-center justify-between backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 p-2 rounded-xl shadow-inner animate-pulse">
              <Pill className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-display font-black tracking-wide uppercase flex items-center gap-2 text-white">
                Pharmacy Vault
                <span className="text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded">SECURE</span>
              </h1>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 active:scale-95 cursor-pointer transition-all">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-400" /> Refresh Queue
            </button>
            <button className="bg-emerald-600 hover:bg-emerald-700 hover:-translate-y-0.5 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-emerald-600/20 flex items-center gap-2 active:scale-95 cursor-pointer transition-all">
              <PlusCircle className="w-4 h-4" /> Ingest Batch
            </button>
          </div>
        </div>

        <div className="max-w-[90rem] mx-auto p-6 lg:p-10 space-y-10 relative z-10">
          
          {/* Stat Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((item, idx) => (
              <div key={idx} className="bg-[#0B0F19] border border-slate-800/60 rounded-3xl p-6 flex items-center gap-5 shadow-2xl group hover:border-slate-700 transition-all">
                <div className={`p-3.5 rounded-2xl text-white bg-gradient-to-tr ${item.color} shadow-lg ${item.shadow} group-hover:scale-105 transition-all`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl font-display font-black text-white tracking-tight">{item.value}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-0.5">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Queue (8 cols) */}
            <div className="lg:col-span-8 bg-[#0B0F19] rounded-[2.5rem] border border-slate-800/60 shadow-2xl overflow-hidden">
              <div className="p-7 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-950/40">
                <h2 className="font-display font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2.5">
                  <ClipboardList className="w-5 h-5 text-emerald-400" /> Inbound Digital E-Prescriptions
                </h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input
                    type="text" placeholder="Filter RX ID..."
                    className="pl-9 pr-4 py-2 border border-slate-800 bg-slate-950 text-slate-200 rounded-xl text-[10px] font-black uppercase tracking-wider focus:border-emerald-500 outline-none w-full sm:w-56 transition-colors"
                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="divide-y divide-slate-900 p-3">
                {prescriptions.length === 0 ? (
                  <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-4 shadow-inner">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <p className="text-xs font-black uppercase tracking-widest text-slate-300">Queue Empty</p>
                    <p className="text-[10px] text-slate-600 mt-1">All prescriptions successfully verified.</p>
                  </div>
                ) : (
                  prescriptions.map((rx) => (
                    <div key={rx.id} className="p-5 hover:bg-slate-950/50 transition-all rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group border border-transparent hover:border-slate-900 mb-2">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-mono font-black bg-slate-950 border border-slate-800 text-emerald-400 px-2.5 py-1 rounded-lg">{rx.id}</span>
                          <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                            rx.status === "PREPPED" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                          }`}>
                            {rx.status}
                          </span>
                          <span className="text-[9px] font-mono font-black text-slate-600">{rx.date}</span>
                        </div>
                        <h3 className="font-display font-black text-sm text-slate-200 pt-1">{rx.patient}</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{rx.doctor}</p>
                        <p className="text-xs text-slate-400 font-medium mt-1 border-l-2 border-slate-800 pl-3 italic">"{rx.meds}"</p>
                      </div>

                      <button
                        onClick={() => setSelectedPrescription(rx)}
                        className="bg-slate-950 border border-slate-800 hover:border-emerald-500 hover:text-emerald-400 text-slate-300 font-black px-5 py-3 rounded-xl text-[10px] uppercase tracking-widest shadow-lg flex items-center gap-2 transition-all active:scale-95 cursor-pointer shrink-0"
                      >
                        Log Verifier <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Depletion / Alerts (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] p-7 shadow-2xl relative overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-24 h-24 bg-rose-600/5 rounded-full blur-2xl pointer-events-none" />
                
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2.5 mb-6 pb-3 border-b border-slate-800">
                  <AlertTriangle className="w-4.5 h-4.5 text-rose-400 animate-pulse" /> SKU Depletions
                </h3>
                
                <div className="space-y-4">
                  {lowStock.map((item, i) => (
                    <div key={i} className="bg-slate-950/50 border border-slate-900 rounded-2xl p-4 space-y-3 relative hover:border-slate-800 transition-colors">
                      <div className="absolute top-0 right-0 h-full w-1 bg-rose-500 shadow-[0_0_10px_#F43F5E]" />
                      <div className="flex justify-between items-start">
                        <p className="text-xs font-extrabold text-slate-200 pr-4">{item.name}</p>
                        <span className="text-[9px] font-mono font-black text-slate-600">{item.loc}</span>
                      </div>
                      <div>
                        <div className="flex justify-between text-[9px] font-black mb-1.5 uppercase tracking-wider">
                          <span className="text-rose-400">Stock: {item.stock}</span>
                          <span className="text-slate-500">MIN: {item.threshold}</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }} animate={{ width: `${(item.stock / item.threshold) * 100}%` }}
                            className="h-full bg-rose-500" 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 py-3 text-[10px] font-black uppercase tracking-widest rounded-2xl transition-colors cursor-pointer select-none">
                  Deploy Auto-Procure Protocol
                </button>
              </div>

              {/* Callout */}
              <div className="bg-gradient-to-br from-emerald-600/10 via-slate-950 to-slate-950 border border-emerald-500/20 text-slate-300 rounded-[2.5rem] p-7 shadow-2xl relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                <TrendingUp className="w-8 h-8 text-emerald-400 mb-5 opacity-80" />
                <h4 className="font-display font-black text-sm uppercase tracking-wider mb-1 text-slate-100">Predictive Buffer</h4>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">Neural analysis reports potential demand spikes for respiratory treatments in this grid quadrant next week. Safe Buffer target set to +15%.</p>
              </div>

            </div>
          </div>

        </div>

        {/* MODAL */}
        <AnimatePresence>
          {selectedPrescription && (
            <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0B0F19] border border-slate-800 rounded-[2.5rem] max-w-md w-full overflow-hidden shadow-2xl"
              >
                <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-emerald-400">
                    <QrCode className="w-5 h-5 animate-pulse" />
                    <span className="font-display font-black text-sm uppercase tracking-wider">Verifier Lock</span>
                  </div>
                  <span className="text-[9px] font-mono font-black bg-slate-900 border border-slate-800 text-slate-500 px-2.5 py-1 rounded-lg">{selectedPrescription.id}</span>
                </div>

                <div className="p-6 space-y-5">
                  <div>
                    <label className="text-[8px] font-black uppercase tracking-widest text-slate-500">Authorized Recipient</label>
                    <p className="font-display font-black text-base text-slate-100 mt-0.5">{selectedPrescription.patient}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wide">{selectedPrescription.doctor}</p>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 relative">
                    <div className="absolute top-0 right-0 h-1.5 w-1.5 bg-emerald-500 rounded-full m-3 animate-ping" />
                    <label className="text-[8px] font-black uppercase tracking-widest text-slate-500">Dose Matrix</label>
                    <p className="text-xs font-bold text-slate-200 mt-1.5 leading-relaxed font-mono">{selectedPrescription.meds}</p>
                  </div>

                  <div className="flex items-center gap-3 p-4 border border-emerald-500/20 rounded-2xl bg-emerald-950/10">
                    <div className="bg-emerald-600/10 text-emerald-400 border border-emerald-500/30 p-2 rounded-xl shadow-inner"><CheckCircle className="w-4.5 h-4.5" /></div>
                    <p className="text-[10px] text-emerald-400 font-black uppercase tracking-wider">Drug Interaction Sync: Safe</p>
                  </div>
                </div>

                <div className="p-6 bg-slate-950/50 border-t border-slate-800 grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setSelectedPrescription(null)}
                    className="py-3.5 text-[10px] font-black uppercase tracking-widest border border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-white rounded-xl transition-all cursor-pointer active:scale-95"
                  >
                    Halt Access
                  </button>
                  <button 
                    onClick={() => handleDispense(selectedPrescription.id)}
                    className="py-3.5 text-[10px] font-black uppercase tracking-widest bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-500/30 shadow-lg shadow-emerald-950/40 rounded-xl transition-all cursor-pointer active:scale-95"
                  >
                    Release Stock
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </SidebarWrapper>
  );
}
