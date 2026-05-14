"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Receipt, DollarSign, CreditCard, ShieldCheck, ArrowUpRight, 
  TrendingUp, FileText, Search, PlusCircle, AlertCircle, CheckCircle, Download
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

export default function BillingDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  // Mock Financial Invoices
  const initialInvoices = [
    { id: "INV-2026-01", patient: "Siddharth Rai", amount: 1240.00, tax: 62.00, type: "In-Patient (Surgery)", status: "PAID", insurance: "CLAIM_APPROVED", claimId: "CLM-9901" },
    { id: "INV-2026-02", patient: "Aditi Joshi", amount: 180.00, tax: 9.00, type: "Out-Patient (Consult)", status: "PENDING", insurance: "NOT_SUBMITTED", claimId: null },
    { id: "INV-2026-03", patient: "Rohan Verma", amount: 4500.00, tax: 225.00, type: "ICU Critical", status: "OVERDUE", insurance: "PENDING_CLAIM", claimId: "CLM-9925" },
    { id: "INV-2026-04", patient: "Meera Kapoor", amount: 350.00, tax: 17.50, type: "MRI Imaging Fee", status: "PAID", insurance: "NONE", claimId: null },
  ];

  const [invoices, setInvoices] = useState(initialInvoices);

  const handleProcessClaim = (id: string) => {
    setInvoices(prev => prev.map(inv => 
      inv.id === id ? { ...inv, insurance: "CLAIM_APPROVED", status: "PAID" } : inv
    ));
    setSelectedInvoice(null);
  };

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full bg-[#030712] text-slate-100 relative overflow-hidden font-sans flex flex-col">
        
        {/* Deep Ambient Glows */}
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Top Console Bar */}
        <div className="bg-[#0B0F19]/85 border-b border-slate-800/80 sticky top-0 z-40 px-6 sm:px-10 py-5 flex items-center justify-between backdrop-blur-md shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-amber-600/10 border border-amber-500/30 text-amber-400 p-2 rounded-xl shadow-inner animate-pulse">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-display font-black tracking-wide uppercase flex items-center gap-2 text-white">
                Fiscal Ledger Node
                <span className="text-[9px] font-black uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded">FIN-OPS</span>
              </h1>
            </div>
          </div>

          <div className="flex gap-3">
            <button className="bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all active:scale-95">
              <Download className="w-3.5 h-3.5" /> Export XML
            </button>
            <button className="bg-amber-600 hover:bg-amber-700 hover:-translate-y-0.5 text-white px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-lg shadow-amber-600/20 flex items-center gap-2 cursor-pointer transition-all active:scale-95">
              <PlusCircle className="w-4 h-4" /> Draft Invoice
            </button>
          </div>
        </div>

        <div className="max-w-[90rem] mx-auto w-full p-6 lg:p-10 space-y-10 relative z-10 flex-grow">
          
          {/* Row A: Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-[#0B0F19] border border-slate-800/60 p-6 rounded-3xl shadow-2xl flex items-center justify-between group hover:border-slate-700 transition-all">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Net Ingress Cache</p>
                <p className="text-3xl font-display font-black text-white tracking-tight mt-1">₹4,28,900</p>
                <span className="text-[8px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1 mt-3 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded w-fit"><ArrowUpRight className="w-3 h-3" /> +12.4%</span>
              </div>
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-all">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-[#0B0F19] border border-slate-800/60 p-6 rounded-3xl shadow-2xl flex items-center justify-between group hover:border-slate-700 transition-all">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">EDI Insurance Stack</p>
                <p className="text-3xl font-display font-black text-white tracking-tight mt-1">₹8,94,000</p>
                <span className="text-[8px] font-black uppercase tracking-wider text-slate-500 flex items-center mt-3">ANSI-837 GATEWAY</span>
              </div>
              <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-all">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-[#0B0F19] border border-slate-800/60 p-6 rounded-3xl shadow-2xl flex items-center justify-between group hover:border-slate-700 transition-all">
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Outstanding Deficits</p>
                <p className="text-3xl font-display font-black text-rose-400 tracking-tight mt-1">₹52,200</p>
                <span className="text-[8px] font-black uppercase tracking-wider text-rose-400 flex items-center gap-1 mt-3 bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded w-fit"><AlertCircle className="w-3 h-3" /> 3 CRITICAL</span>
              </div>
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 shadow-lg shadow-rose-500/10 group-hover:scale-105 transition-all">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* Row B: Ledger Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Table Matrix (8 cols) */}
            <div className="lg:col-span-8 bg-[#0B0F19] rounded-[2.5rem] border border-slate-800/60 shadow-2xl overflow-hidden flex flex-col">
              <div className="p-7 border-b border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-950/30">
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2.5">
                  <TrendingUp className="w-5 h-5 text-amber-400" /> Relational Core Ledger
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input 
                    type="text" placeholder="Filter Patient..."
                    className="pl-9 pr-4 py-2 border border-slate-800 bg-slate-950 text-slate-200 rounded-xl text-[10px] font-black uppercase tracking-wider focus:border-amber-500 outline-none w-full sm:w-56 transition-colors"
                    value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="overflow-x-auto custom-scrollbar flex-grow">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800/80 bg-slate-950/60 text-[9px] font-black uppercase tracking-widest text-slate-500">
                      <th className="px-6 py-4">Invoice Index</th>
                      <th className="px-6 py-4">Debtor Profile</th>
                      <th className="px-6 py-4">Total Dues (INR)</th>
                      <th className="px-6 py-4">Workflow Stage</th>
                      <th className="px-6 py-4">Reconcile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-xs">
                    {invoices.filter(i => i.patient.toLowerCase().includes(searchTerm.toLowerCase())).map(inv => (
                      <tr key={inv.id} className="hover:bg-slate-950/50 transition-colors">
                        <td className="px-6 py-5">
                          <span className="font-mono font-black text-[10px] text-amber-400 bg-slate-950 border border-slate-800 px-2 py-1 rounded">{inv.id}</span>
                        </td>
                        <td className="px-6 py-5">
                          <p className="font-display font-black text-slate-200">{inv.patient}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase mt-0.5">{inv.type}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="font-black text-slate-100 font-mono">₹{(inv.amount + inv.tax).toFixed(2)}</p>
                          <p className="text-[9px] text-slate-600 font-bold mt-0.5">BASE: ₹{inv.amount}</p>
                        </td>
                        <td className="px-6 py-5">
                          <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${
                            inv.status === "PAID" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                            inv.status === "PENDING" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                            "bg-rose-500/10 text-rose-400 border-rose-500/20"
                          }`}>
                            {inv.status}
                          </span>
                          {inv.claimId && (
                            <p className="text-[8px] text-slate-500 mt-1.5 font-black flex items-center gap-1 uppercase tracking-widest"><ShieldCheck className="w-3 h-3 text-cyan-500" /> CLAIM_ID: {inv.claimId}</p>
                          )}
                        </td>
                        <td className="px-6 py-5">
                          <button 
                            onClick={() => setSelectedInvoice(inv)}
                            className="bg-slate-950 border border-slate-800 hover:border-amber-500 hover:text-amber-400 text-slate-400 px-3.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer active:scale-95 shadow-lg"
                          >
                            Query
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Actions Panel (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="bg-[#0B0F19] border border-slate-800/60 rounded-[2.5rem] p-7 shadow-2xl relative overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-28 h-28 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-300 flex items-center gap-2.5 border-b border-slate-800 pb-4 mb-5">
                  <ShieldCheck className="w-4.5 h-4.5 text-blue-400" /> Claims Validator
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center bg-slate-950/60 border border-slate-900 p-3.5 rounded-xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Sync Driver</span>
                    <span className="text-[8px] font-black uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded animate-pulse">ONLINE</span>
                  </div>
                  <div className="flex justify-between items-center bg-slate-950/60 border border-slate-900 p-3.5 rounded-xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Validation Errors</span>
                    <span className="font-mono text-xs font-black text-slate-300">0 PACKETS</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Simulator Box */}
              <AnimatePresence mode="wait">
                {selectedInvoice ? (
                  <motion.div 
                    key={selectedInvoice.id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                    className="bg-[#0B0F19] border border-amber-500/30 rounded-[2.5rem] p-7 shadow-2xl space-y-6 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 h-full w-1 bg-amber-500 shadow-[0_0_10px_#D97706]" />
                    
                    <h4 className="font-display font-black text-sm uppercase tracking-wider flex items-center gap-2 text-amber-400">
                      <FileText className="w-4.5 h-4.5" /> Account Lock
                    </h4>
                    
                    <div>
                      <label className="text-[8px] font-black uppercase tracking-widest text-slate-500">Target Account</label>
                      <p className="font-display font-black text-base text-slate-200 leading-tight mt-0.5">{selectedInvoice.patient}</p>
                      <p className="text-[9px] font-mono font-black text-slate-500 tracking-wider mt-0.5">{selectedInvoice.id}</p>
                    </div>

                    <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                      <div className="flex justify-between text-[10px] font-black uppercase text-slate-500">
                        <span>NET CHARGES</span>
                        <span className="text-slate-200 font-mono">₹{selectedInvoice.amount.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-black uppercase text-slate-500 border-b border-slate-800 pb-2">
                        <span>TAX SLAB</span>
                        <span className="text-slate-200 font-mono">₹{selectedInvoice.tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xs font-black uppercase text-slate-100 pt-1">
                        <span>CONSOLIDATED</span>
                        <span className="text-amber-400 font-mono">₹{(selectedInvoice.amount + selectedInvoice.tax).toFixed(2)}</span>
                      </div>
                    </div>

                    {selectedInvoice.insurance === "PENDING_CLAIM" ? (
                      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3.5">
                        <p className="text-[9px] font-black uppercase tracking-wider text-amber-400 leading-relaxed">EDI packet awaiting direct clearinghouse release.</p>
                        <button 
                          onClick={() => handleProcessClaim(selectedInvoice.id)}
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white border border-amber-500/30 text-[10px] font-black uppercase tracking-widest py-3 rounded-xl shadow-lg shadow-amber-950/40 transition-all active:scale-95 cursor-pointer"
                        >
                          Release EDI Routing
                        </button>
                      </div>
                    ) : (
                      <div className="bg-emerald-950/10 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-emerald-400 animate-pulse" />
                        <p className="text-[9px] font-black uppercase tracking-widest text-emerald-400">Secured Ledger Anchor</p>
                      </div>
                    )}

                    <button 
                      onClick={() => setSelectedInvoice(null)}
                      className="w-full bg-slate-950 border border-slate-800 hover:text-white hover:border-slate-600 text-slate-500 py-2.5 text-[9px] font-black uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
                    >
                      Dismiss Profile
                    </button>
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="bg-[#0B0F19]/50 border-2 border-dashed border-slate-800 rounded-[2.5rem] aspect-square md:aspect-auto min-h-[12rem] flex flex-col items-center justify-center text-center p-7 shadow-2xl relative overflow-hidden"
                  >
                    <Receipt className="w-6 h-6 text-slate-700 mb-3" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ledger Locked</p>
                    <p className="text-[9px] text-slate-600 font-medium mt-1.5 max-w-xs leading-relaxed">Select an outstanding invoice row from the relational registry to unlock routing actions.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </SidebarWrapper>
  );
}
