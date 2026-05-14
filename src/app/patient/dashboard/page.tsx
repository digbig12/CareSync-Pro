"use client";

import { useState, useEffect, useRef } from "react";
import { 
  User, 
  Activity, 
  Pill, 
  MessageSquare, 
  CreditCard, 
  TrendingUp, 
  Heart, 
  FileText, 
  SlidersHorizontal, 
  RotateCcw, 
  ShieldAlert, 
  CheckCircle2, 
  Send, 
  Maximize2,
  Download,
  Calendar
} from "lucide-react";

// Type Definitions
type Message = { id: number; sender: "Patient" | "Doctor"; text: string; time: string };

export default function PatientDashboard() {
  // --- SECTION 1: VITALS / ANALYTICS ---
  const [vitals] = useState({
    bp: "120/80",
    pulse: "72 bpm",
    weight: "68 kg",
    spo2: "98%"
  });

  // --- SECTION 2: IMAGING / DICOM SIMULATOR ---
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [isInverted, setIsInverted] = useState(false);
  const [scanFilter, setScanFilter] = useState<"none" | "sepia" | "hue-rotate">("none");

  const handleResetScan = () => {
    setBrightness(100);
    setContrast(100);
    setIsInverted(false);
    setScanFilter("none");
  };

  // --- SECTION 3: SECURE CHAT SYSTEM ---
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: "Doctor", text: "Namaste, Rohan. Your recent vitals look stable. Let me know if you experienced any chest tightness yesterday.", time: "09:15 AM" }
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    
    const newMsg: Message = { id: Date.now(), sender: "Patient", text: inputMsg, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setMessages(prev => [...prev, newMsg]);
    setInputMsg("");

    // Simulate automatic Doctor/AI triage response after 1.5s
    setTimeout(() => {
      const replies = [
        "Thank you for the update. Continue taking the prescribed Dosage.",
        "Noted. If symptoms persist, I recommend coming into the clinic for an advanced ECG.",
        "Your vitals are currently synchronized with my clinical monitoring hub. You are looking good."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: "Doctor",
        text: randomReply,
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
      }]);
    }, 1500);
  };

  // --- SECTION 4: BILLING / INSURANCE CLAIMS SIMULATOR ---
  const [claimState, setClaimState] = useState<"idle" | "processing" | "approved">("idle");
  const [insuranceProvider, setInsuranceProvider] = useState("");

  const handleProcessClaim = () => {
    if (!insuranceProvider) return;
    setClaimState("processing");
    setTimeout(() => {
      setClaimState("approved");
    }, 3000);
  };

  // --- SECTION 5: MEDICATION REMINDER ADHERENCE ---
  const [meds, setMeds] = useState([
    { id: 1, name: "Aspirin 75mg", schedule: "After Breakfast", taken: true },
    { id: 2, name: "Atorvastatin 10mg", schedule: "Before Bedtime", taken: false },
    { id: 3, name: "Lisinopril 5mg", schedule: "Once Daily (Morning)", taken: false }
  ]);

  const toggleMed = (id: number) => {
    setMeds(prev => prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const calculatedAdherence = Math.round((meds.filter(m => m.taken).length / meds.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-20">
      
      {/* Global Patient Dashboard Navbar Info */}
      <div className="bg-white border-b border-slate-100 py-6 px-6 sm:px-10 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-hospital-600 to-hospital-400 p-0.5 flex items-center justify-center shadow-lg text-white font-display font-bold text-xl">
              RS
            </div>
            <div>
              <h1 className="text-2xl font-display font-black text-slate-800 flex items-center gap-2">
                Rohan Sharma <span className="text-xs bg-emerald-50 text-emerald-600 border border-emerald-200 font-bold px-2.5 py-0.5 rounded-full">ABHA ID: 91-3829-4829-4028</span>
              </h1>
              <p className="text-sm text-slate-500">DOB: 12 Jan 1990 • Blood Group: O Positive</p>
            </div>
          </div>
          
          <div className="flex gap-3 text-xs font-extrabold uppercase">
            <div className="flex items-center gap-1.5 bg-hospital-50 text-hospital-600 px-3.5 py-2 rounded-xl border border-hospital-100 shadow-sm">
              <TrendingUp className="w-4 h-4" /> Last Visit: Yesterday
            </div>
            <div className="flex items-center gap-1.5 bg-slate-100 text-slate-600 px-3.5 py-2 rounded-xl border border-slate-200">
              <Calendar className="w-4 h-4" /> Next Checkup: TBD
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* ========================================== */}
        {/* COLUMN LEFT: VITALS, MEDS, AND BILLING (8 COLS) */}
        {/* ========================================== */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Row A: High-End Vitals Grid & Animated Line Chart */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-md space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-display font-black text-slate-800 text-lg flex items-center gap-2">
                <Activity className="w-5 h-5 text-hospital-600" /> Health Vital Trends & History
              </h3>
              <span className="text-[10px] bg-emerald-50 text-emerald-600 font-black border border-emerald-200 px-2 py-0.5 rounded-full animate-pulse">SYNCED LIVE</span>
            </div>

            {/* 4 Mini Stats Box */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                <Heart className="w-5 h-5 text-rose-500 mx-auto mb-1.5 animate-pulse" />
                <p className="text-slate-400 text-[10px] font-extrabold uppercase">Heart Rate</p>
                <p className="text-lg font-display font-black text-slate-800 mt-0.5">{vitals.pulse}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                <TrendingUp className="w-5 h-5 text-blue-500 mx-auto mb-1.5" />
                <p className="text-slate-400 text-[10px] font-extrabold uppercase">Blood Press.</p>
                <p className="text-lg font-display font-black text-slate-800 mt-0.5">{vitals.bp}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                <Activity className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
                <p className="text-slate-400 text-[10px] font-extrabold uppercase">Blood Oxygen</p>
                <p className="text-lg font-display font-black text-slate-800 mt-0.5">{vitals.spo2}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl text-center border border-slate-100">
                <User className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
                <p className="text-slate-400 text-[10px] font-extrabold uppercase">Weight Tracking</p>
                <p className="text-lg font-display font-black text-slate-800 mt-0.5">{vitals.weight}</p>
              </div>
            </div>

            {/* Stylized SVG Vitals Chart Simulator (Elegant Gradient Layout) */}
            <div className="bg-slate-900/95 rounded-2xl p-4 border border-slate-800 relative overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                <p className="text-xs font-bold text-slate-400">Simulated Weekly Vitals Metrics</p>
                <div className="flex gap-3 text-[10px] font-bold">
                  <span className="flex items-center gap-1 text-emerald-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Systolic BP</span>
                  <span className="flex items-center gap-1 text-cyan-400"><span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Pulse</span>
                </div>
              </div>

              <div className="h-[150px] w-full relative">
                {/* Custom CSS/SVG Vector Trendlines */}
                <svg viewBox="0 0 100 25" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                  {/* Gradient defs */}
                  <defs>
                    <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Line 1: Systolic BP */}
                  <path 
                    d="M 0 10 L 20 8 L 40 12 L 60 7 L 80 9 L 100 6 L 100 25 L 0 25 Z" 
                    fill="url(#greenGrad)" 
                  />
                  <path 
                    d="M 0 10 L 20 8 L 40 12 L 60 7 L 80 9 L 100 6" 
                    fill="none" 
                    stroke="#10b981" 
                    strokeWidth="0.7" 
                    strokeLinecap="round"
                  />
                  {/* Line 2: Pulse Rate */}
                  <path 
                    d="M 0 18 L 20 17 L 40 19 L 60 15 L 80 16 L 100 18" 
                    fill="none" 
                    stroke="#06b6d4" 
                    strokeWidth="0.7" 
                    strokeDasharray="1.5 1" 
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              
              <div className="flex justify-between text-[9px] text-slate-500 font-mono pt-2 border-t border-slate-800/50 mt-2">
                <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT (LIVE)</span>
              </div>
            </div>
          </div>

          {/* Row B: DICOM MEDICAL SCAN VIEWER WIDGET (CANVAS FILTERS) */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-md space-y-6">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display font-black text-slate-800 text-lg flex items-center gap-2">
                  <Maximize2 className="w-5 h-5 text-hospital-600" /> Specialized DICOM Imaging Viewer
                </h3>
                <p className="text-xs text-slate-400 mt-1">View active clinical scans & manipulate filters directly in your web browser.</p>
              </div>
              <button className="p-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-xl" title="Download scan"><Download className="w-4 h-4"/></button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Interactive X-Ray Screen (7 cols) */}
              <div className="md:col-span-7 bg-slate-950 rounded-2xl border border-slate-800 relative overflow-hidden flex items-center justify-center p-6 aspect-[4/3] group">
                {/* Visual Scan Graphics using advanced Tailwind Style Manipulation */}
                <div 
                  className="w-full h-full relative transition-all duration-200 border border-slate-900 bg-[#020617] flex items-center justify-center"
                  style={{
                    filter: `
                      brightness(${brightness}%) 
                      contrast(${contrast}%) 
                      ${isInverted ? 'invert(1)' : ''} 
                      ${scanFilter === 'sepia' ? 'sepia(1)' : ''}
                      ${scanFilter === 'hue-rotate' ? 'hue-rotate(90deg)' : ''}
                    `
                  }}
                >
                  {/* SVG Render simulating a realistic Chest Ribcage scan */}
                  <svg viewBox="0 0 200 200" className="w-[85%] h-[85%] text-slate-400/60 fill-none stroke-current">
                    {/* Spine */}
                    <path d="M100 20 V180" strokeWidth="6" strokeLinecap="round" opacity="0.5" />
                    {/* Ribs Left */}
                    <path d="M95 40 C 70 35, 30 50, 35 80" strokeWidth="3" />
                    <path d="M95 60 C 60 55, 20 75, 25 105" strokeWidth="3.5" />
                    <path d="M95 80 C 55 75, 15 100, 20 135" strokeWidth="3.5" />
                    <path d="M95 100 C 55 100, 20 120, 25 160" strokeWidth="4" />
                    {/* Ribs Right */}
                    <path d="M105 40 C 130 35, 170 50, 165 80" strokeWidth="3" />
                    <path d="M105 60 C 140 55, 180 75, 175 105" strokeWidth="3.5" />
                    <path d="M105 80 C 145 75, 185 100, 180 135" strokeWidth="3.5" />
                    <path d="M105 100 C 145 100, 180 120, 175 160" strokeWidth="4" />
                    {/* Lungs silhouette */}
                    <path d="M45 50 Q70 40 90 60 T90 130 Q60 150 40 120 Z" fill="currentColor" opacity="0.15" />
                    <path d="M155 50 Q130 40 110 60 T110 130 Q140 150 160 120 Z" fill="currentColor" opacity="0.15" />
                    {/* Simulated Heart outline */}
                    <ellipse cx="95" cy="110" rx="18" ry="22" fill="currentColor" opacity="0.25" />
                  </svg>

                  {/* Scan Corner Data Overlay */}
                  <div className="absolute inset-4 pointer-events-none text-[9px] font-mono text-slate-500 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <div>ACC: #AX-9291<br/>DATE: 14-MAY-2026</div>
                      <div>STUDY: CHEST AP<br/>PAT: SHARMA^ROHAN</div>
                    </div>
                    <div className="flex justify-between items-end">
                      <div>W: 400 L: 40</div>
                      <div className="text-emerald-500 font-bold">DIGITAL RENDERING OK</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Sidebar Controllers (5 cols) */}
              <div className="md:col-span-5 space-y-5 flex flex-col justify-center">
                <h4 className="text-xs font-bold text-slate-700 uppercase flex items-center gap-1.5">
                  <SlidersHorizontal className="w-4 h-4 text-hospital-500" /> Render Controls
                </h4>
                
                {/* Range sliders */}
                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between mb-1">
                      <span>Brightness</span>
                      <span>{brightness}%</span>
                    </label>
                    <input 
                      type="range" min="50" max="200" 
                      value={brightness} 
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      className="w-full accent-hospital-600 bg-slate-200 rounded-lg h-1.5 appearance-none cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between mb-1">
                      <span>Contrast</span>
                      <span>{contrast}%</span>
                    </label>
                    <input 
                      type="range" min="50" max="250" 
                      value={contrast} 
                      onChange={(e) => setContrast(Number(e.target.value))}
                      className="w-full accent-hospital-600 bg-slate-200 rounded-lg h-1.5 appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                {/* Toggle buttons */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button 
                    onClick={() => setIsInverted(!isInverted)}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${isInverted ? 'bg-slate-800 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
                  >
                    Invert Colors
                  </button>
                  <button 
                    onClick={() => setScanFilter(scanFilter === "hue-rotate" ? "none" : "hue-rotate")}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all ${scanFilter === "hue-rotate" ? 'bg-purple-600 text-white border-purple-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
                  >
                    Thermal LUT
                  </button>
                </div>

                <button 
                  onClick={handleResetScan}
                  className="w-full py-2.5 border border-dashed border-slate-300 hover:border-hospital-400 text-slate-500 hover:text-hospital-600 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Scan Viewport
                </button>
              </div>
            </div>
          </div>

          {/* Row C: DYNAMIC BILLING & INSURANCE CLAIM SUBMISSION */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-md space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-hospital-500 to-emerald-500" />
            
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2.5 bg-slate-100 rounded-xl text-slate-700"><CreditCard className="w-5 h-5" /></div>
              <div>
                <h3 className="font-display font-black text-slate-800 text-lg">Outstanding Invoice & Smart Billing</h3>
                <p className="text-xs text-slate-400">Submit real-time insurance payouts for immediate processing.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Bill Overview */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] bg-amber-50 text-amber-600 border border-amber-200 font-bold px-2 py-0.5 rounded-full uppercase">Pending Payout</span>
                  <p className="text-slate-400 text-xs mt-4">Consultation & Imaging Net Cost</p>
                  <h4 className="text-3xl font-display font-black text-slate-800 mt-1">₹1,500.00</h4>
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-4">INV-2026-9281 • ID: TX81A</div>
              </div>

              {/* Action Panel (2 cols) */}
              <div className="md:col-span-2 space-y-4">
                {claimState === "idle" && (
                  <>
                    <h4 className="text-sm font-bold text-slate-700 mb-1">Step 1: Choose Integrated Insurance Plan</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => setInsuranceProvider("Star Health Insurance")}
                        className={`p-3 border text-left rounded-xl transition-all ${insuranceProvider === 'Star Health Insurance' ? 'border-hospital-500 bg-hospital-50/50 ring-1 ring-hospital-500' : 'border-slate-200 hover:bg-slate-50'}`}
                      >
                        <p className="text-xs font-black text-slate-700">Star Health Ins.</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Coverage ~ 80%</p>
                      </button>
                      <button 
                        onClick={() => setInsuranceProvider("HDFC ERGO Health")}
                        className={`p-3 border text-left rounded-xl transition-all ${insuranceProvider === 'HDFC ERGO Health' ? 'border-hospital-500 bg-hospital-50/50 ring-1 ring-hospital-500' : 'border-slate-200 hover:bg-slate-50'}`}
                      >
                        <p className="text-xs font-black text-slate-700">HDFC ERGO</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">Coverage ~ 90%</p>
                      </button>
                    </div>

                    <button 
                      onClick={handleProcessClaim}
                      disabled={!insuranceProvider}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" /> Process Smart Claim
                    </button>
                  </>
                )}

                {claimState === "processing" && (
                  <div className="h-full flex flex-col items-center justify-center py-6 text-center space-y-3 animate-pulse">
                    <div className="w-12 h-12 rounded-full border-4 border-t-hospital-500 border-slate-100 animate-spin" />
                    <div>
                      <p className="text-sm font-bold text-slate-800">Submitting to {insuranceProvider} Gateway</p>
                      <p className="text-xs text-slate-500 mt-1">Validating diagnosis code Conceptual-HL7-FHIR...</p>
                    </div>
                  </div>
                )}

                {claimState === "approved" && (
                  <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl text-center flex flex-col items-center justify-center h-full transition-all">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mb-2 animate-bounce" />
                    <h4 className="text-base font-display font-black text-emerald-800">Claim Approved Automatically!</h4>
                    <p className="text-xs text-emerald-600 mt-1 max-w-sm">
                      Insurance covered <strong>₹1,200.00</strong> (80%). Your final patient co-pay is reduced to only <strong>₹300.00</strong>.
                    </p>
                    <button className="mt-4 text-xs font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-xl transition-all shadow-md flex items-center gap-1">
                      Pay Remainder (₹300) <CreditCard className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* COLUMN RIGHT: SECURE CHAT & MED REMINDERS (4 COLS) */}
        {/* ========================================== */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Card 1: HIPAA SECURE MESSAGING INTERACTION */}
          <div className="glass-card rounded-[2rem] border border-white shadow-xl overflow-hidden h-[450px] flex flex-col">
            {/* Header bar */}
            <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-hospital-500 flex items-center justify-center font-bold text-xs uppercase">DR</div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 bg-emerald-500 border-2 border-slate-900 rounded-full animate-ping" />
                </div>
                <div>
                  <p className="text-xs font-bold">Dr. Amira Varma</p>
                  <p className="text-[9px] text-slate-400 flex items-center gap-0.5"><ShieldAlert className="w-2.5 h-2.5 text-emerald-400"/> Secure Channel</p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-50/50">
              {messages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'Patient' ? 'items-end' : 'items-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-xs shadow-sm leading-relaxed ${
                    msg.sender === 'Patient' 
                      ? 'bg-hospital-600 text-white rounded-tr-none' 
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-slate-400 mt-1 font-medium px-1">{msg.time}</span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input bar */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
              <input 
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type secure message..."
                className="flex-grow text-xs border border-slate-200 rounded-xl px-3.5 outline-none focus:border-hospital-500"
              />
              <button 
                type="submit"
                className="bg-hospital-600 hover:bg-hospital-700 text-white p-2.5 rounded-xl transition-all shadow-md shadow-hospital-500/20"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Card 2: MEDICATION ADHERENCE COMPLIANCE WIDGET */}
          <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-md space-y-5">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-display font-bold text-slate-800 text-base flex items-center gap-2">
                  <Pill className="w-5 h-5 text-hospital-600" /> Pill Reminders
                </h3>
                <p className="text-[10px] text-slate-400 uppercase font-bold mt-0.5 tracking-wider">Today's Adherence</p>
              </div>
              
              {/* Smart adherence percentage bubble */}
              <div className="h-12 w-12 rounded-full border-4 border-slate-100 border-t-emerald-500 flex items-center justify-center font-display font-black text-xs text-slate-700">
                {calculatedAdherence}%
              </div>
            </div>

            <div className="space-y-3">
              {meds.map(med => (
                <div 
                  key={med.id}
                  onClick={() => toggleMed(med.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    med.taken 
                      ? 'bg-emerald-50/50 border-emerald-200' 
                      : 'bg-white border-slate-200 hover:border-hospital-200 hover:bg-slate-50/50'
                  }`}
                >
                  <div>
                    <p className={`text-xs font-bold transition-all ${med.taken ? 'text-emerald-800 line-through opacity-75' : 'text-slate-800'}`}>
                      {med.name}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{med.schedule}</p>
                  </div>
                  
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                    med.taken ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 group-hover:border-hospital-400 bg-white'
                  }`}>
                    {med.taken && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-hospital-50 p-3 rounded-xl text-[10px] text-hospital-600 font-bold text-center">
              ✨ Consistently taking medications boosts health scores.
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
