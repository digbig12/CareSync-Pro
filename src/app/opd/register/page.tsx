"use client";

import { useState } from "react";
import { 
  User, 
  Phone, 
  Calendar, 
  Activity, 
  FileText, 
  CheckCircle2, 
  Printer, 
  Clock, 
  Building2, 
  Share2,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function OPDRegister() {
  // Step 1: Form Data State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    department: "",
    history: ""
  });

  // Simulation State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticket, setTicket] = useState<{
    tokenId: string;
    patientName: string;
    department: string;
    timestamp: string;
    queuePosition: number;
    estimatedTime: string;
  } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate backend delay (e.g., Prisma create)
    setTimeout(() => {
      const generatedToken = "OPD-" + Math.floor(1000 + Math.random() * 9000);
      
      const newTicket = {
        tokenId: generatedToken,
        patientName: formData.name,
        department: formData.department || "General OPD",
        timestamp: new Date().toLocaleString(),
        queuePosition: Math.floor(3 + Math.random() * 8),
        estimatedTime: `${Math.floor(25 + Math.random() * 40)} Mins`
      };

      // Optional: Persist to localstorage so the tracking page can read it!
      localStorage.setItem("currentAppointment", JSON.stringify(newTicket));
      
      setTicket(newTicket);
      setIsSubmitting(false);
    }, 1500);
  };

  if (ticket) {
    // TICKET DISPLAY MODE (WOW FACTOR)
    return (
      <div className="max-w-md mx-auto px-4 pt-12 pb-24">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl overflow-hidden relative transition-all scale-in">
          {/* Header Ribbon */}
          <div className="bg-emerald-600 text-white p-6 text-center relative">
            <div className="absolute top-0 right-0 opacity-10 -mr-4 -mt-4">
              <Activity className="w-32 h-32" />
            </div>
            <div className="bg-white/20 inline-flex p-2 rounded-full mb-3 backdrop-blur-sm">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-display font-extrabold">Registration Success</h2>
            <p className="text-emerald-100 text-xs mt-1">Please save your digital intake token</p>
          </div>

          {/* Ticket Body */}
          <div className="p-6 space-y-6 relative bg-gradient-to-b from-white to-slate-50">
            {/* Large Token Number */}
            <div className="text-center border-2 border-dashed border-slate-200 rounded-2xl p-4 bg-white relative">
              <p className="text-xs uppercase tracking-wider font-bold text-slate-400">Active Token</p>
              <h3 className="text-4xl font-display font-black text-slate-800 tracking-tight my-1">{ticket.tokenId}</h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Status: Active in Queue
              </span>
              
              {/* Perforated Ticket Edges */}
              <div className="absolute -left-[13px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 border border-slate-200 shadow-inner" />
              <div className="absolute -right-[13px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-100 border border-slate-200 shadow-inner" />
            </div>

            {/* Info Table */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-slate-400 text-xs block font-medium">Patient</span>
                <span className="text-slate-800 font-bold block truncate">{ticket.patientName}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block font-medium">Department</span>
                <span className="text-slate-800 font-bold block truncate">{ticket.department}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block font-medium">Position in Queue</span>
                <span className="text-emerald-600 font-extrabold text-base block">#{ticket.queuePosition}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block font-medium">Est. Wait Time</span>
                <span className="text-slate-800 font-bold flex items-center gap-1 block">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> {ticket.estimatedTime}
                </span>
              </div>
            </div>

            <hr className="border-slate-200" />

            <div className="flex justify-between items-center text-[10px] text-slate-400">
              <span>Timestamp: {ticket.timestamp}</span>
              <span className="font-mono">UUID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
            </div>
          </div>

          {/* Ticket Actions */}
          <div className="bg-slate-100 p-4 flex gap-3 border-t border-slate-200">
            <button onClick={() => window.print()} className="flex-1 bg-white hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-xl border border-slate-200 text-sm flex items-center justify-center gap-1.5 shadow-sm transition-colors">
              <Printer className="w-4 h-4" /> Print / PDF
            </button>
            <Link href="/opd/track" className="flex-1 bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-3 px-4 rounded-xl text-sm flex items-center justify-center gap-1.5 shadow-lg shadow-hospital-600/20 hover:shadow-hospital-600/30 transition-all">
              Live Trace <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 pt-12 pb-20">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-hospital-600 uppercase tracking-wider bg-hospital-50 px-3 py-1 rounded-full border border-hospital-200">
          OPD Intake Portal
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-800 mt-2">Self-Registration</h1>
        <p className="text-slate-500 text-sm mt-2">Avoid crowded desks. Register from your device and claim your digital token instantly.</p>
      </div>

      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-hospital-500" /> Full Patient Name *
              </label>
              <input 
                required
                type="text" 
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Rajesh Kumar"
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm"
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-hospital-500" /> Mobile Number *
              </label>
              <input 
                required
                type="tel" 
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +91 98765 43210"
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm"
              />
            </div>

            {/* DOB */}
            <div className="space-y-1.5">
              <label htmlFor="dob" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-hospital-500" /> Date of Birth *
              </label>
              <input 
                required
                type="date" 
                id="dob"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm text-slate-700"
              />
            </div>

            {/* Gender Selection */}
            <div className="space-y-1.5">
              <label htmlFor="gender" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                Gender *
              </label>
              <select 
                required
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm text-slate-700"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other / Decline to State</option>
              </select>
            </div>

            {/* Department Directory Selector */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="department" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-hospital-500" /> Desired Specialist / OPD Department *
              </label>
              <select 
                required
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm font-medium text-slate-800"
              >
                <option value="">-- Select Clinic/Specialty --</option>
                <option value="General OPD">General / Family Medicine OPD</option>
                <option value="Cardiology Clinic">Cardiology & Heart Clinic (Floor 2)</option>
                <option value="Pediatric OPD">Pediatric Care (Floor 1)</option>
                <option value="Orthopedics Unit">Orthopedics & Bone Care (Floor 3)</option>
                <option value="Neurology OPD">Neurology Specialist Unit (Floor 4)</option>
              </select>
            </div>

            {/* Blood Group (Optional) */}
            <div className="space-y-1.5">
              <label htmlFor="bloodGroup" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                Blood Group
              </label>
              <select 
                id="bloodGroup"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm text-slate-700"
              >
                <option value="">Unknown / Not Sure</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

            {/* Brief Symptoms / History */}
            <div className="space-y-1.5 sm:col-span-2">
              <label htmlFor="history" className="text-xs font-bold text-slate-600 uppercase flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-hospital-500" /> Reason for Visit / Brief Symptoms
              </label>
              <textarea 
                id="history"
                name="history"
                rows={3}
                value={formData.history}
                onChange={handleChange}
                placeholder="e.g., Coughing for 3 days, fever spikes in evenings"
                className="w-full bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl px-4 py-3 outline-none transition-all text-sm resize-none"
              />
            </div>
          </div>

          {/* Privacy Disclaimer */}
          <div className="p-4 bg-slate-50 rounded-xl text-[11px] text-slate-500 flex items-start gap-2.5 border border-slate-100">
            <input type="checkbox" required className="mt-0.5 accent-hospital-600" />
            <span>
              I consent to clinical processing under the ABDM and IT Act rules. I understand that self-registration creates a provisional queue token and linkable to my ABHA ID, and I must still present myself to triage upon arrival to verify vitals.
            </span>
          </div>

          {/* Submit */}
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="btn-premium w-full bg-hospital-600 hover:bg-hospital-700 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-xl shadow-hospital-600/25 flex items-center justify-center gap-2 text-base disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating Token...
              </>
            ) : (
              <>Register & Get Token</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
