"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  Cpu, Watch, Activity, Heart, Thermometer, TrendingDown, 
  Zap, Wifi, AlertCircle, ShieldCheck, Link, Radio, RefreshCcw,
  Gauge, Settings, Bell, ZapOff, CheckCircle2
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

export default function IoTDashboard() {
  const [liveBpm, setLiveBpm] = useState(72);
  const [isArrhythmiaActive, setIsArrhythmiaActive] = useState(false);
  const [instabilityRisk, setInstabilityRisk] = useState(4);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Ref for tracking current time position in animation across renders
  const animationRef = useRef<{x: number, lastTime: number}>({x: 0, lastTime: 0});

  // Canvas 60FPS Low-Latency EKG Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationId: number;
    const width = canvas.width;
    const height = canvas.height;
    const midY = height / 2;
    
    // EKG Phase Tracking
    let scanX = 0;
    const points: {x: number, y: number}[] = [];
    const scanSpeed = 3.0; // pixels per frame

    const draw = (time: number) => {
      // Background Clear
      ctx.fillStyle = "#020617"; // deep slate 950
      ctx.fillRect(0, 0, width, height);

      // 1. Draw Oscilloscope grid (cyan matrix)
      ctx.strokeStyle = "rgba(6, 182, 212, 0.08)";
      ctx.lineWidth = 1;
      const gridSize = 30;
      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Calculate Mathematical EKG Waveform
      // Calculate how many frames per beat cycle based on Live BPM
      // 60 FPS means 3600 frames per min. Beats per frame = BPM / 3600
      const framesPerBeat = 3600 / liveBpm;
      
      // Calculate position in current cycle (0 to 1)
      const cyclePos = (animationRef.current.x % framesPerBeat) / framesPerBeat;
      let ekgOffset = 0;

      if (isArrhythmiaActive) {
        // chaotic noise simulation for arrhythmia
        const chaoticPhase = Math.sin(animationRef.current.x * 0.3) * Math.cos(animationRef.current.x * 0.7);
        ekgOffset = chaoticPhase * 35;
        // add random spikes
        if (Math.random() > 0.93) ekgOffset += (Math.random() > 0.5 ? 65 : -65);
      } else {
        // Standard medically accurate P-Q-R-S-T waveform synthesis
        if (cyclePos < 0.1) {
          // P-wave: slight smooth bump
          ekgOffset = Math.sin((cyclePos / 0.1) * Math.PI) * 8;
        } else if (cyclePos >= 0.15 && cyclePos < 0.18) {
          // Q-wave: slight dip
          ekgOffset = -Math.sin(((cyclePos - 0.15) / 0.03) * Math.PI) * 10;
        } else if (cyclePos >= 0.18 && cyclePos < 0.22) {
          // R-wave: The massive spike
          ekgOffset = Math.sin(((cyclePos - 0.18) / 0.04) * Math.PI) * 90;
        } else if (cyclePos >= 0.22 && cyclePos < 0.26) {
          // S-wave: Deep rebound dip
          ekgOffset = -Math.sin(((cyclePos - 0.22) / 0.04) * Math.PI) * 25;
        } else if (cyclePos >= 0.35 && cyclePos < 0.5) {
          // T-wave: Broad ventricular repolarization bump
          ekgOffset = Math.sin(((cyclePos - 0.35) / 0.15) * Math.PI) * 18;
        } else {
          // Flat baseline (isoelectric line) with micro noise
          ekgOffset = (Math.random() - 0.5) * 1.5;
        }
      }

      // Apply Y offset to get target canvas Y coordinate
      const targetY = midY - ekgOffset;

      // 3. Add point to scan history
      points.push({x: scanX, y: targetY});
      if (points.length > width / scanSpeed) {
        points.shift(); // remove oldest to avoid mem leak
      }

      // Draw standard continuous glowing waveform line
      ctx.strokeStyle = isArrhythmiaActive ? "#f43f5e" : "#22d3ee"; // Rose or Cyan
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowBlur = 8;
      ctx.shadowColor = isArrhythmiaActive ? "rgba(244, 63, 94, 0.6)" : "rgba(34, 211, 238, 0.6)";

      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
      
      // Reset shadow for rest of drawing
      ctx.shadowBlur = 0;

      // 4. Scanner line at the front
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(scanX, targetY, 4, 0, Math.PI * 2);
      ctx.fill();

      // 5. Scanning sweeping bar effect
      const gradient = ctx.createLinearGradient(scanX - 80, 0, scanX + 5, 0);
      gradient.addColorStop(0, "rgba(2,6,23,0)");
      gradient.addColorStop(0.8, isArrhythmiaActive ? "rgba(244,63,94,0.08)" : "rgba(34,211,238,0.08)");
      gradient.addColorStop(1, isArrhythmiaActive ? "rgba(244,63,94,0.4)" : "rgba(34,211,238,0.4)");
      ctx.fillStyle = gradient;
      ctx.fillRect(scanX - 80, 0, 85, height);

      // Advance Phase trackers
      scanX += scanSpeed;
      if (scanX > width) {
        scanX = 0;
        // Optional: clear points to allow fresh continuous wrap sweep!
        // Instead of clearing, we just reset points for cleaner sweep
        points.length = 0;
      }
      animationRef.current.x += 1.0;

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [liveBpm, isArrhythmiaActive]);

  // AI Risk calculation logic based on telemetry inputs
  useEffect(() => {
    if (isArrhythmiaActive) {
      setInstabilityRisk(74);
    } else {
      // Standard dynamic slight fluctuation
      const interval = setInterval(() => {
        setInstabilityRisk(prev => Math.max(2, Math.min(8, prev + (Math.random() > 0.5 ? 1 : -1))));
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isArrhythmiaActive]);

  const handleInjectArrhythmia = () => {
    setIsArrhythmiaActive(!isArrhythmiaActive);
  };

  const devices = [
    { name: "Apple Watch Ultra 2", battery: "84%", status: "STREAMING", lastSync: "Live" },
    { name: "Dexcom G7 CGM", battery: "91%", status: "CONNECTED", lastSync: "2m ago" },
    { name: "Withings Smart Scale", battery: "12%", status: "LOW_BATTERY", lastSync: "1d ago" },
  ];

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full bg-[#07090e] text-slate-100 flex flex-col relative overflow-hidden">
        
        {/* Grid header top panel */}
        <div className="bg-[#0b0f19]/80 border-b border-slate-800/80 backdrop-blur-xl px-6 sm:px-10 py-6 flex items-center justify-between sticky top-0 z-40 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 p-2.5 rounded-xl shadow-inner flex items-center justify-center animate-pulse">
              <Cpu className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black tracking-wide flex items-center gap-2.5 uppercase">
                IoT Bio-Telemetry Console
                <span className={`h-2 w-2 rounded-full animate-ping ${isArrhythmiaActive ? 'bg-rose-500' : 'bg-emerald-400'}`} />
              </h1>
              <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mt-0.5">Gateway: EDGE-CLUSTER-X7A // Low-Latency DMA Channel Active</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={handleInjectArrhythmia}
              className={`px-5 py-2.5 rounded-xl text-[11px] font-black flex items-center gap-1.5 uppercase tracking-wider transition-all shadow-xl cursor-pointer ${isArrhythmiaActive ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse' : 'bg-rose-950/40 border border-rose-500/30 text-rose-400 hover:bg-rose-900/50'}`}
            >
              {isArrhythmiaActive ? <ZapOff className="w-4 h-4" /> : <AlertCircle className="w-4 h-4 animate-bounce" />}
              {isArrhythmiaActive ? "Kill Arrhythmia Inject" : "Inject Ventricular Fibrillation"}
            </button>
          </div>
        </div>

        <div className="max-w-[95rem] mx-auto w-full p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow relative z-10">
          
          {/* Ambient background Glow */}
          <div className={`absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none transition-colors duration-1000 ${isArrhythmiaActive ? 'bg-rose-500/5' : 'bg-cyan-500/5'}`} />

          {/* ============= LEFT SECTION: Waveform Engine & Metrics ============= */}
          <div className="lg:col-span-8 space-y-8 flex flex-col">
            
            {/* Interactive Canvas Oscilloscope */}
            <div className="bg-[#0B0F19] border border-slate-850 rounded-[2.5rem] p-7 shadow-2xl flex flex-col gap-6 relative overflow-hidden">
              
              {/* Upper Header Controls info */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 z-10 relative">
                <div>
                  <h3 className={`font-display font-black text-base uppercase tracking-wider flex items-center gap-2 ${isArrhythmiaActive ? 'text-rose-400' : 'text-cyan-400'}`}>
                    <Activity className="w-5 h-5" /> 60Hz Real-Time EKG Canvas Engine
                  </h3>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">High-fidelity continuous stream tracking ventricular repolarization vector.</p>
                </div>

                {/* Interactive Real-Time Pulse Counter */}
                <div className="flex items-center gap-6 bg-slate-950/60 border border-slate-850 px-5 py-2 rounded-2xl">
                  <div className="flex flex-col justify-center">
                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-wider">Core Clock Pulse</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Heart className={`w-5 h-5 text-rose-500 fill-rose-500 ${isArrhythmiaActive ? 'animate-ping' : 'animate-pulse'}`} />
                      <span className={`text-2xl font-mono font-black tracking-tighter transition-colors ${isArrhythmiaActive ? 'text-rose-400' : 'text-white'}`}>
                        {liveBpm}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold font-mono">BPM</span>
                    </div>
                  </div>
                  
                  {/* Dynamic Slider adjusting live BPM math in real-time */}
                  <div className="flex flex-col justify-center border-l border-slate-800 pl-6 w-36">
                    <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase mb-1">
                      <span>Frequency Dial</span>
                      <span className="text-cyan-400 font-mono">{liveBpm}</span>
                    </div>
                    <input 
                      type="range" min="40" max="180" value={liveBpm}
                      onChange={(e) => setLiveBpm(parseInt(e.target.value))}
                      className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-ew-resize"
                    />
                  </div>
                </div>
              </div>

              {/* THE VIEWPORT CANVAS */}
              <div className={`bg-slate-950 border-2 rounded-2xl overflow-hidden aspect-[21/9] w-full relative transition-colors duration-500 shadow-inner ${isArrhythmiaActive ? 'border-rose-900' : 'border-slate-900'}`}>
                
                <canvas 
                  ref={canvasRef} 
                  width={900} 
                  height={320} 
                  className="w-full h-full block opacity-95" 
                />
                
                <div className="absolute top-3 right-4 flex items-center gap-3">
                  <span className="bg-slate-900/80 border border-slate-800 px-2.5 py-1 rounded text-[9px] font-mono text-slate-400">SCALE: 25mm/s</span>
                  <span className={`px-2 py-1 rounded text-[9px] font-black uppercase tracking-widest font-mono ${isArrhythmiaActive ? 'bg-rose-950/80 text-rose-400 border border-rose-500/30' : 'bg-cyan-950/80 text-cyan-400 border border-cyan-500/30'}`}>
                    {isArrhythmiaActive ? "Arrhythmia Trigger" : "Sinus Rhythm"}
                  </span>
                </div>

                {/* Ambient red strobe overlay during inject */}
                {isArrhythmiaActive && (
                  <div className="absolute inset-0 bg-rose-500/5 pointer-events-none animate-pulse" />
                )}
              </div>
            </div>

            {/* Metric stream secondary grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { title: "Blood Oxygen SpO2", val: isArrhythmiaActive ? "94.2%" : "98.6%", icon: Zap, c: "text-cyan-400", state: isArrhythmiaActive ? "Hypoxic Trend" : "Optimal", sc: isArrhythmiaActive ? "text-rose-400 animate-pulse" : "text-emerald-400" },
                { title: "Vessel Temp Core", val: "36.7 °C", icon: Thermometer, c: "text-amber-400", state: "Synchronized", sc: "text-slate-500" },
                { title: "Systolic BP Trace", val: isArrhythmiaActive ? "164 mmHg" : "121 mmHg", icon: Gauge, c: isArrhythmiaActive ? "text-rose-400" : "text-white", state: isArrhythmiaActive ? "HYPERTENSION" : "Steady", sc: isArrhythmiaActive ? "text-rose-400 font-black" : "text-slate-500" }
              ].map((item, i) => (
                <div key={i} className="bg-[#0B0F19] border border-slate-850 rounded-3xl p-6 space-y-4 relative overflow-hidden shadow-lg">
                  <div className="flex justify-between items-center">
                    <span className={`p-2 rounded-xl border border-slate-800/80 bg-slate-950 ${item.c}`}><item.icon className="w-4.5 h-4.5" /></span>
                    <span className={`text-[9px] font-mono uppercase font-black ${item.sc}`}>{item.state}</span>
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">{item.title}</p>
                    <p className="text-3xl font-display font-black mt-1 tracking-tight">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Edge Hash Blockchain block footer */}
            <div className="bg-gradient-to-r from-[#090c14] to-[#0b0f19] border border-slate-850 rounded-[2rem] p-6 flex items-center gap-5 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(transparent_1px,#fff_1px),linear-gradient(90deg,transparent_1px,#fff_1px)] [background-size:16px_16px]" />
              <div className="p-4 bg-emerald-950/40 border border-emerald-800/30 text-emerald-400 rounded-2xl shrink-0 animate-spin-slow shadow-md">
                <Link className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h4 className="font-display font-black text-sm uppercase tracking-widest text-white">HIPAA Blockchain Integrity Vault</h4>
                  <span className="text-[8px] font-mono font-black text-emerald-400 bg-emerald-950 border border-emerald-800/50 px-2 py-0.5 rounded">LEDGER LOCKED</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5 font-medium">
                  Live telemetry digests committed via AWS Nitro Enclaves every 15s. Current Anchor Hash: <span className="font-mono text-[10px] text-cyan-400 font-black">0x7F3D...AE4C99</span>
                </p>
              </div>
            </div>

          </div>

          {/* ============= RIGHT SECTION: Devices roster & Risk Dial ============= */}
          <div className="lg:col-span-4 space-y-8 flex flex-col">
            
            {/* Biometrics register roster */}
            <div className="bg-[#0B0F19] border border-slate-850 rounded-[2.5rem] p-6 shadow-2xl flex flex-col flex-grow justify-between min-h-[380px]">
              <div>
                <div className="flex justify-between items-center border-b border-slate-850 pb-4 mb-5">
                  <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2">
                    <Watch className="w-4.5 h-4.5 text-cyan-400" /> Peripheral Hub
                  </h3>
                  <span className="text-[9px] font-bold font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-500">3 Paired</span>
                </div>

                <div className="space-y-3.5">
                  {devices.map((dev, idx) => (
                    <div key={idx} className="bg-slate-950/40 border border-slate-850 p-4 rounded-2xl flex justify-between items-center hover:border-indigo-500/20 transition-all group cursor-pointer">
                      <div className="space-y-0.5">
                        <p className="text-[13px] font-extrabold text-slate-200 group-hover:text-white transition-colors">{dev.name}</p>
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5"><Wifi className="w-3 h-3 text-cyan-500" /> Bat: {dev.battery} • {dev.lastSync}</p>
                      </div>
                      <span className={`text-[8px] font-black uppercase tracking-widest border px-2.5 py-1 rounded ${
                        dev.status === 'STREAMING' ? 'bg-emerald-950 border-emerald-500/30 text-emerald-400 animate-pulse' : 
                        dev.status === 'CONNECTED' ? 'bg-slate-900 border-slate-800 text-slate-400' :
                        'bg-rose-950 border-rose-500/30 text-rose-400'
                      }`}>
                        {dev.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-3.5 mt-6 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98">
                <Radio className="w-4 h-4" /> Bind Peripheral (BLE Mesh)
              </button>
            </div>

            {/* AI Risk Predictor widget */}
            <div className="bg-[#0B0F19] border border-slate-850 rounded-[2.5rem] p-6 shadow-2xl flex flex-col justify-between relative overflow-hidden">
              
              <div>
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-200 flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-4.5 h-4.5 text-emerald-400" /> Predictive AI Cortex
                </h3>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">Computes likelihood of clinical decompensation based on recent telemetry trajectories.</p>
              </div>

              <div className="py-10 text-center flex items-center justify-center">
                <div className="relative w-36 h-36 flex items-center justify-center bg-slate-950 rounded-full shadow-xl border border-slate-850 overflow-hidden">
                  {/* Interactive dynamic border spinner ring */}
                  <div className={`absolute inset-0 rounded-full border-[10px] border-slate-900 transition-colors duration-700`} />
                  
                  {/* Actual ring color spinner */}
                  <svg className="w-full h-full transform -rotate-90 absolute" viewBox="0 0 144 144">
                    <circle 
                      cx="72" cy="72" r="62" 
                      fill="transparent" 
                      stroke={isArrhythmiaActive ? "#ef4444" : "#06b6d4"} 
                      strokeWidth="10" 
                      strokeDasharray="389" 
                      strokeDashoffset={389 - (389 * instabilityRisk) / 100}
                      strokeLinecap="round"
                      className="transition-all duration-700"
                    />
                  </svg>

                  <div className="text-center relative z-10">
                    <span className={`text-4xl font-mono font-black tracking-tighter transition-colors ${isArrhythmiaActive ? 'text-rose-400' : 'text-white'}`}>{instabilityRisk}%</span>
                    <span className="block text-[8px] font-black text-slate-500 uppercase mt-0.5">Inflow Risk</span>
                  </div>
                </div>
              </div>

              <div className={`p-4 rounded-2xl border text-center text-[10px] font-black uppercase tracking-wider transition-colors duration-500 flex items-center justify-center gap-2 ${isArrhythmiaActive ? 'bg-rose-950/40 border-rose-500/30 text-rose-400 animate-pulse' : 'bg-slate-950 border-slate-850 text-emerald-400'}`}>
                {isArrhythmiaActive ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                {isArrhythmiaActive ? "⚠️ DECOMPENSATION INSTABILITY WARNING" : "✓ BIOMETRIC TRAJECTORY NOMINAL"}
              </div>

            </div>

          </div>

        </div>
      </div>
    </SidebarWrapper>
  );
}
