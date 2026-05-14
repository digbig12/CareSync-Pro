"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Video, Mic, MicOff, VideoOff, PhoneOff, MessageCircle, FileText, 
  Share, Users, Settings, CheckCircle2, Activity, ShieldCheck, Clock, 
  Download, Send, Wifi, Zap, Edit3, PlusCircle, UserCheck, RefreshCw, Trash2
} from "lucide-react";
import Link from "next/link";

export default function TelehealthPage() {
  const [isLobby, setIsLobby] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isVideoActive, setIsVideoActive] = useState(true);
  const [isAudioActive, setIsAudioActive] = useState(true);
  const [activeTab, setActiveTab] = useState<"chat" | "rx" | "emr">("chat");
  const [seconds, setSeconds] = useState(0);
  const [networkPing, setNetworkPing] = useState(12);
  const [packetLoss, setPacketLoss] = useState(0);
  const [drawing, setDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Call Join handler
  const handleJoinCall = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsLobby(false);
      setIsConnecting(false);
    }, 2000);
  };

  // Global clock / Network metrics loop
  useEffect(() => {
    if (isLobby) return;
    const clockInterval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    const pingInterval = setInterval(() => {
      setNetworkPing(Math.floor(Math.random() * 15) + 8);
      if (Math.random() > 0.9) setPacketLoss(0.1);
      else setPacketLoss(0.0);
    }, 3000);

    return () => {
      clearInterval(clockInterval);
      clearInterval(pingInterval);
    };
  }, [isLobby]);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Digital Whiteboard Signature/Pad logic
  useEffect(() => {
    if (activeTab === "rx" && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#06b6d4";
        ctx.lineCap = "round";
      }
    }
  }, [activeTab, isLobby]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setDrawing(false);
    if (canvasRef.current) {
      canvasRef.current.getContext("2d")?.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!drawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // Rx State
  const [prescriptions, setPrescriptions] = useState<{med: string, dose: string, id: number}[]>([
    { med: "Tab. Pantocid 40mg", dose: "1-0-0 (Before Breakfast)", id: 1 },
    { med: "Syp. Cospin DX 10ml", dose: "1-1-1 (Post Meals)", id: 2 }
  ]);
  const [newMed, setNewMed] = useState("");
  const [newDose, setNewDose] = useState("");

  const addPrescription = () => {
    if (!newMed || !newDose) return;
    setPrescriptions([...prescriptions, { med: newMed, dose: newDose, id: Date.now() }]);
    setNewMed("");
    setNewDose("");
  };

  const removePrescription = (id: number) => {
    setPrescriptions(prescriptions.filter(p => p.id !== id));
  };

  // Chat State
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<{sender: string; text: string; time: string}[]>([
    { sender: "Secure Gate", text: "WebRTC Handshake authorized. Edge nodes locked.", time: "Now" },
    { sender: "Patient", text: "Hello Doctor, I am experiencing slight chest congestion since morning.", time: "Now" }
  ]);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { sender: "You (MD)", text: chatInput, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }]);
    setChatInput("");
  };

  // ================= Lobby Rendering =================
  if (isLobby) {
    return (
      <div className="min-h-screen bg-[#07090e] text-white flex flex-col items-center justify-center relative overflow-hidden p-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,145,178,0.05)_0%,transparent_70%)] pointer-events-none" />
        
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-4xl w-full flex flex-col items-center space-y-8 relative z-10">
          <div className="text-center space-y-3">
            <span className="inline-flex items-center gap-2 bg-cyan-950/30 border border-cyan-800/30 text-cyan-400 px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
              <Zap className="w-3.5 h-3.5" /> Advanced Telehealth WebRTC Station
            </span>
            <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight">HD Virtual Consultation</h1>
            <p className="text-slate-500 font-medium text-sm sm:text-base max-w-lg mx-auto">Zero-latency, end-to-end encrypted telemetry links optimized for critical care diagnosis.</p>
          </div>

          {/* Dynamic Camera Mesh Grid Frame */}
          <div className="w-full aspect-video max-w-2xl bg-[#0B0F19] rounded-[2.5rem] border border-slate-800 shadow-2xl relative flex items-center justify-center overflow-hidden ring-1 ring-slate-800 group">
            {isVideoActive ? (
              <div className="absolute inset-0 flex items-center justify-center bg-[#090C15]">
                {/* Mock video signal grid overlay */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(transparent_2px,#0e1420_2px),linear-gradient(90deg,transparent_2px,#0e1420_2px)] bg-[size:30px_30px] animate-pulse" />
                <motion.div animate={{ scale: [0.98, 1.02, 0.98] }} transition={{ repeat: Infinity, duration: 4 }} className="text-center z-10 space-y-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-hospital-600 mx-auto flex items-center justify-center text-white font-display font-black text-3xl shadow-2xl shadow-cyan-500/20">
                    MD
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-xs text-cyan-400 uppercase tracking-[0.3em]">Stream: Ready</p>
                    <p className="text-[10px] text-slate-500">FPS: 60.0 | ISO: Auto | Audio: High</p>
                  </div>
                </motion.div>
              </div>
            ) : (
              <div className="text-slate-600 flex flex-col items-center gap-2 relative z-10">
                <VideoOff className="w-14 h-14" />
                <p className="text-xs font-black uppercase tracking-widest">Camera Stream Inactive</p>
              </div>
            )}

            {/* Dynamic Float HUD for Pre-config */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 p-2 bg-slate-950/80 border border-slate-800/80 rounded-2xl backdrop-blur-md z-20">
              <button onClick={() => setIsAudioActive(!isAudioActive)} className={`p-3 rounded-xl transition-all ${isAudioActive ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-rose-600 text-white animate-pulse'}`}>
                {isAudioActive ? <Mic className="w-5 h-5"/> : <MicOff className="w-5 h-5"/>}
              </button>
              <button onClick={() => setIsVideoActive(!isVideoActive)} className={`p-3 rounded-xl transition-all ${isVideoActive ? 'bg-slate-900 text-white hover:bg-slate-800' : 'bg-rose-600 text-white animate-pulse'}`}>
                {isVideoActive ? <Video className="w-5 h-5"/> : <VideoOff className="w-5 h-5"/>}
              </button>
            </div>
          </div>

          <div className="w-full max-w-sm">
            {isConnecting ? (
              <div className="flex flex-col items-center gap-3 animate-pulse py-4">
                <div className="w-12 h-12 border-4 border-t-cyan-500 border-slate-800 rounded-full animate-spin" />
                <p className="text-[10px] font-black uppercase tracking-widest text-cyan-400">Allocating WebRTC TURN Server...</p>
              </div>
            ) : (
              <button onClick={handleJoinCall} className="w-full py-4 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white font-black rounded-2xl tracking-wide uppercase text-sm shadow-2xl shadow-cyan-600/20 hover:shadow-cyan-600/40 transform hover:-translate-y-1 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 animate-spin-slow" /> Establish Secure Uplink
              </button>
            )}
            <p className="text-center text-[10px] text-slate-600 mt-4 flex items-center justify-center gap-2 uppercase font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> HIPPA & ABDM Phase-3 Cryptography Certified
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // ================= Active Call Console Rendering =================
  return (
    <div className="h-[calc(100vh-64px)] md:h-screen bg-[#06080c] text-white flex overflow-hidden">
      
      {/* LEFT VIEWPORT AREA (Split Screen Multi-grid) */}
      <div className="flex-grow flex flex-col relative min-w-0 h-full">
        
        {/* Top Navigation HUD */}
        <div className="absolute top-0 left-0 w-full z-30 p-6 flex justify-between items-start pointer-events-none">
          {/* Patient / Doctor identifier */}
          <div className="flex flex-col gap-2 pointer-events-auto">
            <div className="bg-[#0B0F19]/90 border border-slate-800/80 rounded-2xl p-3.5 flex items-center gap-3 shadow-2xl backdrop-blur-md">
              <div className="relative">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center font-black text-sm">
                  RS
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-950 animate-pulse" />
              </div>
              <div>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Active Patient</p>
                <p className="text-sm font-black text-slate-100">Rohan Sharma, 32M</p>
              </div>
            </div>
          </div>

          {/* Advanced Network Metrics Box */}
          <div className="bg-[#0B0F19]/90 border border-slate-800/80 rounded-2xl px-4 py-2.5 flex items-center gap-5 pointer-events-auto shadow-2xl backdrop-blur-md font-mono text-[10px]">
            <div className="flex items-center gap-1.5 text-cyan-400">
              <Wifi className="w-3.5 h-3.5" /> 
              <span>RTT: {networkPing}ms</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 border-l border-slate-800 pl-5">
              <Clock className="w-3.5 h-3.5" />
              <span>DURATION: {formatTime(seconds)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400 border-l border-slate-800 pl-5">
              <span>LOSS: {packetLoss}%</span>
            </div>
          </div>
        </div>

        {/* Video Engine Window */}
        <div className="flex-grow bg-[#090b11] flex items-center justify-center relative p-6 overflow-hidden">
          {/* Fake Patient Video Stream Simulator */}
          <div className="absolute inset-0 overflow-hidden flex items-center justify-center bg-gradient-to-b from-[#080c14] to-[#05080e]">
            {/* Noise mesh simulating dynamic video feeds */}
            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            
            <motion.div 
              animate={{ scale: [1, 1.01, 1] }} 
              transition={{ repeat: Infinity, duration: 6 }}
              className="text-center relative space-y-5 z-10"
            >
              <div className="w-36 h-36 rounded-[2.5rem] bg-gradient-to-tr from-cyan-950 to-hospital-950 border-2 border-cyan-500/40 flex items-center justify-center relative shadow-2xl shadow-cyan-500/10 group overflow-hidden">
                <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
                <Users className="w-16 h-16 text-cyan-500" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black tracking-wide uppercase">Rohan Sharma (Remote)</h3>
                <p className="text-[10px] text-emerald-400 font-bold bg-emerald-950/30 border border-emerald-800/30 px-3 py-1 rounded-full inline-block tracking-widest uppercase">
                  UPLINK: SECURE HD
                </p>
              </div>
            </motion.div>
          </div>

          {/* Doctor Self PIP Floating Box */}
          <AnimatePresence>
            <motion.div 
              drag 
              dragConstraints={{ left: -400, right: 0, top: -200, bottom: 200 }} 
              className="absolute bottom-28 right-8 w-48 sm:w-64 aspect-[4/3] bg-slate-950 rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden z-20 cursor-move overflow-hidden select-none"
            >
              {isVideoActive ? (
                <div className="w-full h-full flex items-center justify-center bg-[#0f172a] relative">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
                  <div className="text-center relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-hospital-600 to-cyan-500 mx-auto flex items-center justify-center text-white text-xs font-black border-2 border-slate-950">
                      MD
                    </div>
                    <span className="text-[9px] font-mono tracking-[0.2em] text-cyan-400 block mt-2 uppercase">Camera Active</span>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800/50 text-[9px] font-black uppercase text-slate-300">Dr. Satendra (You)</div>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 bg-slate-900">
                  <VideoOff className="w-8 h-8" />
                  <span className="text-[9px] tracking-widest font-black uppercase mt-1">Lens Muted</span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Absolute Bottom Control Dock Ribbon */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#06080c] via-[#06080c]/90 to-transparent flex justify-center items-center z-30">
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="bg-[#0B0F19]/95 border border-slate-800/60 rounded-[2rem] p-4 shadow-2xl flex gap-4 items-center backdrop-blur-xl">
            <button onClick={() => setIsAudioActive(!isAudioActive)} className={`p-3.5 rounded-2xl transition-all active:scale-90 cursor-pointer ${isAudioActive ? 'bg-slate-900 hover:bg-slate-800 text-slate-300' : 'bg-rose-600 text-white shadow-lg shadow-rose-500/20'}`}>
              {isAudioActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            <button onClick={() => setIsVideoActive(!isVideoActive)} className={`p-3.5 rounded-2xl transition-all active:scale-90 cursor-pointer ${isVideoActive ? 'bg-slate-900 hover:bg-slate-800 text-slate-300' : 'bg-rose-600 text-white shadow-lg shadow-rose-500/20'}`}>
              {isVideoActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>
            <button className="p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 transition-all active:scale-90 cursor-pointer">
              <Share className="w-5 h-5" />
            </button>
            <div className="w-[1px] h-8 bg-slate-800 mx-1" />
            <button onClick={() => setIsLobby(true)} className="p-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-black shadow-xl shadow-rose-600/20 transition-all hover:scale-105 cursor-pointer flex items-center justify-center">
              <PhoneOff className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* RIGHT MULTI-TAB CONSULTATION HUB */}
      <div className="hidden lg:flex w-[420px] flex-shrink-0 border-l border-slate-850 bg-[#090c14] flex-col z-20 relative">
        
        {/* Tab Navigation Selectors */}
        <div className="flex border-b border-slate-800/80 font-mono">
          {[
            { id: "chat", label: "Live Chat", icon: MessageCircle },
            { id: "rx", label: "Advanced Rx", icon: Edit3 },
            { id: "emr", label: "EMR Vitals", icon: Activity }
          ].map((t) => (
            <button 
              key={t.id} 
              onClick={() => setActiveTab(t.id as any)} 
              className={`flex-1 py-4 text-xs font-black uppercase tracking-wider flex flex-col items-center gap-1 transition-all border-b-2 ${
                activeTab === t.id 
                  ? 'border-cyan-500 text-cyan-400 bg-[#0d111d]' 
                  : 'border-transparent text-slate-500 hover:text-slate-300 bg-slate-950/20'
              }`}
            >
              <t.icon className="w-4 h-4" />
              <span className="text-[9px]">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Real-Time Viewports Content */}
        <div className="flex-grow overflow-hidden relative flex flex-col">
          
          {/* ============ TAB 1: LIVE CHAT ============ */}
          {activeTab === "chat" && (
            <div className="flex-grow flex flex-col overflow-hidden">
              <div className="flex-grow overflow-y-auto p-5 space-y-4 custom-scrollbar">
                {chatMessages.map((msg, i) => {
                  const isYou = msg.sender.includes("You");
                  const isGate = msg.sender.includes("Gate");
                  return (
                    <div key={i} className={`flex flex-col ${isYou ? 'items-end' : 'items-start'}`}>
                      <span className="text-[9px] text-slate-500 mb-1 font-bold uppercase tracking-wider px-1">{msg.sender} • {msg.time}</span>
                      <div className={`max-w-[85%] rounded-2xl p-3.5 text-[12px] leading-relaxed shadow-xl font-medium ${
                        isYou 
                          ? 'bg-cyan-600 text-white rounded-tr-none' 
                          : isGate 
                            ? 'bg-[#0B0F19] text-cyan-500/80 border border-cyan-900/20 italic text-[10px] rounded-xl' 
                            : 'bg-slate-900 text-slate-300 border border-slate-800 rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={sendChat} className="p-4 border-t border-slate-800 bg-[#0B0F19] flex gap-2 items-center">
                <input 
                  type="text" 
                  value={chatInput} 
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Direct message connection..."
                  className="flex-grow text-xs bg-[#07090e] border border-slate-800 focus:border-cyan-800 outline-none rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 transition-all"
                />
                <button type="submit" className="p-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer shadow-lg active:scale-95">
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>
            </div>
          )}

          {/* ============ TAB 2: DIGITAL PRESCRIPTION BUILDER ============ */}
          {activeTab === "rx" && (
            <div className="flex-grow flex flex-col overflow-y-auto p-5 space-y-6 custom-scrollbar">
              
              {/* Medicine Queue Grid */}
              <div className="space-y-3">
                <h4 className="text-xs font-black tracking-widest uppercase text-cyan-400 flex items-center gap-1.5"><Edit3 className="w-3.5 h-3.5" /> Formulation Queues</h4>
                
                <div className="space-y-2">
                  {prescriptions.map((rx) => (
                    <div key={rx.id} className="bg-[#0B0F19] border border-slate-850 p-3 rounded-xl flex justify-between items-center group">
                      <div>
                        <p className="text-xs font-black text-slate-200">{rx.med}</p>
                        <p className="text-[10px] text-cyan-500 font-mono mt-0.5">{rx.dose}</p>
                      </div>
                      <button onClick={() => removePrescription(rx.id)} className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-slate-800/50 opacity-0 group-hover:opacity-100 transition-all cursor-pointer">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Quick Add inputs */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <input type="text" placeholder="Medicine Name" value={newMed} onChange={e=>setNewMed(e.target.value)} className="text-[11px] bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 outline-none" />
                  <input type="text" placeholder="Dose Frequency" value={newDose} onChange={e=>setNewDose(e.target.value)} className="text-[11px] bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-white placeholder-slate-600 outline-none" />
                </div>
                <button onClick={addPrescription} className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] font-black uppercase tracking-widest text-cyan-400 py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer">
                  <PlusCircle className="w-3.5 h-3.5" /> Buffer Formulation
                </button>
              </div>

              {/* Interactive Sign Board Canvas */}
              <div className="space-y-3 pt-3 border-t border-slate-850">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-black tracking-widest uppercase text-cyan-400 flex items-center gap-1.5"><UserCheck className="w-3.5 h-3.5" /> Digital Seal / Sign Pad</h4>
                  <button onClick={clearCanvas} className="text-[9px] font-bold tracking-wider text-slate-500 hover:text-rose-400 uppercase flex items-center gap-1 cursor-pointer">
                    <RefreshCw className="w-3 h-3" /> Reset
                  </button>
                </div>
                <div className="bg-slate-950 border border-slate-850 rounded-2xl aspect-[5/2] relative overflow-hidden">
                  <canvas 
                    ref={canvasRef} 
                    width={380} 
                    height={152} 
                    className="w-full h-full cursor-crosshair" 
                    onMouseDown={startDrawing} 
                    onMouseUp={stopDrawing} 
                    onMouseOut={stopDrawing} 
                    onMouseMove={draw}
                  />
                  <div className="absolute bottom-2 right-3 text-[8px] font-mono text-slate-700 uppercase pointer-events-none">Draw cryptographic signature</div>
                </div>
              </div>

              {/* Export Frame */}
              <button onClick={() => alert("Prescription signed & pushed to Pharmacy API queue successfully.")} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-widest py-4 rounded-2xl shadow-xl shadow-cyan-900/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer">
                <Download className="w-4 h-4 animate-bounce" /> Authorize & Push To Nodes
              </button>
            </div>
          )}

          {/* ============ TAB 3: ACTIVE EMR SIDEBAR ============ */}
          {activeTab === "emr" && (
            <div className="flex-grow flex flex-col overflow-y-auto p-5 space-y-6 custom-scrollbar bg-[#07090f]">
              <div>
                <h4 className="text-xs font-black tracking-widest uppercase text-cyan-400 mb-3 flex items-center gap-1.5"><Activity className="w-3.5 h-3.5" /> Real-Time Biometrics</h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "BPM Core", val: "74 bpm", st: "Normal", c: "text-cyan-400", bg: "bg-cyan-950/20" },
                    { title: "SYS / DIA BP", val: "118 / 79", st: "Optimal", c: "text-emerald-400", bg: "bg-emerald-950/20" },
                    { title: "Oxygen SAT (SpO2)", val: "98%", st: "Excellent", c: "text-cyan-400", bg: "bg-cyan-950/20" },
                    { title: "Temp Trace", val: "98.4 °F", st: "Steady", c: "text-amber-400", bg: "bg-amber-950/20" }
                  ].map((stat, i) => (
                    <div key={i} className={`p-4 border border-slate-850 rounded-2xl flex flex-col justify-between ${stat.bg}`}>
                      <span className="text-[9px] font-black uppercase tracking-wider text-slate-500">{stat.title}</span>
                      <span className={`text-xl font-display font-black tracking-tight mt-2 ${stat.c}`}>{stat.val}</span>
                      <span className="text-[8px] font-bold text-slate-500 tracking-wide mt-1 uppercase">{stat.st}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* History Timeline */}
              <div className="pt-4 border-t border-slate-850 space-y-3">
                <h4 className="text-xs font-black tracking-widest uppercase text-cyan-400">Clinical Encounters Profile</h4>
                <div className="space-y-3 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-slate-800">
                  {[
                    { date: "Mar 12, 2026", ev: "Chronic Sinusitis Diagnostic", dr: "Dr. Amit K." },
                    { date: "Jan 05, 2026", ev: "Complete Annual Lab Profile", dr: "Pathology Main" }
                  ].map((evt, i) => (
                    <div key={i} className="pl-6 relative">
                      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-slate-950 border border-cyan-500" />
                      <p className="text-[9px] font-mono text-cyan-500 uppercase font-black">{evt.date}</p>
                      <p className="text-xs font-bold text-slate-300 mt-0.5">{evt.ev}</p>
                      <p className="text-[9px] text-slate-500 mt-0.5">Authorized by {evt.dr}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 bg-[#0B0F19] border border-cyan-950/50 rounded-2xl flex gap-3 items-start">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-[9px] leading-relaxed text-slate-500 font-medium">This telemetry profile is synchronized direct from the AWS DynamoDB hot cache. Writes made during this consultation will trigger HL7 queue updates automatically.</p>
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
