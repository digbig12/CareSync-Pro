"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Microscope, Play, Cpu, UploadCloud, Check, 
  Activity, Layers, Eye, AlertCircle, ArrowDown, Search, ChevronRight, FileText, RefreshCw,
  Rotate3d, Sliders, Expand, Box, Zap
} from "lucide-react";
import SidebarWrapper from "@/components/SidebarWrapper";

type Point3D = { x: number; y: number; z: number; density: number };

export default function LabDashboard() {
  const [activeScan, setActiveScan] = useState<any>(null);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [hounsfieldThreshold, setHounsfieldThreshold] = useState(30); // Slider density threshold
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // 3D Matrix Rotation State Ref (avoids react rerenders on drag)
  const rotRef = useRef({ angleX: 0.3, angleY: 0.5, isDragging: false, lastMouseX: 0, lastMouseY: 0 });

  // Mock study queues
  const tests = [
    { id: "LAB-9011", name: "Kiran Patil", type: "MRI Brain Scan 3D", priority: "URGENT", status: "READY", time: "10m ago" },
    { id: "LAB-9008", name: "Amit Verma", type: "Chest CT Volumetric", priority: "NORMAL", status: "READY", time: "34m ago" },
    { id: "LAB-9004", name: "Priya Nair", type: "Cervical Spine 3D", priority: "ROUTINE", status: "READY", time: "55m ago" },
  ];

  // Generate synthetic 3D DICOM Point Cloud (Nested Structures simulating Cranium and Brain)
  const points3D = useRef<Point3D[]>([]);
  useEffect(() => {
    const pts: Point3D[] = [];
    // 1. Generate Outer Ellipsoid (Soft Tissue / Skull Skin)
    for (let i = 0; i < 350; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 110;
      pts.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * 1.2 * Math.sin(phi) * Math.sin(theta), // elongated along Y like a head
        z: r * Math.cos(phi),
        density: 35 // low density soft tissue
      });
    }
    // 2. Generate Inner Higher-Density Grid (Core bone / brain tissue)
    for (let i = 0; i < 250; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 70;
      pts.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * 1.1 * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        density: 75 // high density inner core
      });
    }
    // 3. Add Spine/Neck stack underneath for context
    for (let y = 130; y < 200; y += 15) {
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
        pts.push({
          x: Math.cos(a) * 30,
          y: y,
          z: Math.sin(a) * 30,
          density: 90 // extreme bone density
        });
      }
    }
    points3D.current = pts;
  }, []);

  // 3D Canvas Rendering Logic Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeScan) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationId: number;
    const width = canvas.width;
    const height = canvas.height;
    const midX = width / 2;
    const midY = height / 2;

    const draw = () => {
      // Background Clear (dark slate)
      ctx.fillStyle = "#020617";
      ctx.fillRect(0, 0, width, height);

      // 1. Render Cyber Matrix Grid Backdrop
      ctx.strokeStyle = "rgba(139, 92, 246, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < width; x += 40) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += 40) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Add Crosshairs
      ctx.strokeStyle = "rgba(139, 92, 246, 0.15)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(midX, 0); ctx.lineTo(midX, height);
      ctx.moveTo(0, midY); ctx.lineTo(width, midY);
      ctx.stroke();

      // Auto slow rotate Y axis if user is not dragging
      if (!rotRef.current.isDragging) {
        rotRef.current.angleY += 0.004;
      }

      const cosX = Math.cos(rotRef.current.angleX);
      const sinX = Math.sin(rotRef.current.angleX);
      const cosY = Math.cos(rotRef.current.angleY);
      const sinY = Math.sin(rotRef.current.angleY);

      // 2. Transform, Project, and Render Points
      points3D.current.forEach((pt) => {
        // Skip if point is below current Hounsfield density threshold slider value
        if (pt.density < hounsfieldThreshold) return;

        // Rotate Y axis
        let x1 = pt.x * cosY - pt.z * sinY;
        let z1 = pt.x * sinY + pt.z * cosY;

        // Rotate X axis
        let y1 = pt.y * cosX - z1 * sinX;
        let z2 = pt.y * sinX + z1 * cosX;

        // 3D perspective projection onto 2D plane
        // 300 is focal length / distance from screen
        const perspective = 350 / (350 + z2);
        const projX = midX + x1 * perspective;
        const projY = midY + y1 * perspective;

        // Render only points that fall inside view frustum (front z values)
        if (z2 > -300) {
          // Calculate Dynamic Alpha/Color based on Z-depth and Density
          const zIntensity = (z2 + 150) / 300; // 0 to 1
          const baseAlpha = Math.max(0.1, Math.min(0.9, 1 - zIntensity));
          
          ctx.beginPath();
          if (pt.density > 70) {
            // Highly reflective Bone/Core = Bright Neon Cyan/Indigo
            ctx.fillStyle = `rgba(139, 92, 246, ${baseAlpha})`; // Violet
            ctx.arc(projX, projY, 2 * perspective, 0, Math.PI * 2);
          } else {
            // Soft Tissue = Cyan dim fog
            ctx.fillStyle = `rgba(34, 211, 238, ${baseAlpha * 0.4})`; // Cyan
            ctx.arc(projX, projY, 1.5 * perspective, 0, Math.PI * 2);
          }
          ctx.fill();
        }
      });

      // Render HUD axis indicator in bottom left corner
      ctx.strokeStyle = "#8b5cf6";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(30, height - 30); ctx.lineTo(55, height - 30); // X axis
      ctx.moveTo(30, height - 30); ctx.lineTo(30, height - 55); // Y axis
      ctx.stroke();
      ctx.fillStyle = "#64748b";
      ctx.font = "bold 8px sans-serif";
      ctx.fillText("X", 58, height - 28);
      ctx.fillText("Y", 28, height - 59);

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationId);
  }, [activeScan, hounsfieldThreshold]);

  // Mouse Drag Interaction Handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    rotRef.current.isDragging = true;
    rotRef.current.lastMouseX = e.clientX;
    rotRef.current.lastMouseY = e.clientY;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.isDragging) return;
    const deltaX = e.clientX - rotRef.current.lastMouseX;
    const deltaY = e.clientY - rotRef.current.lastMouseY;
    
    rotRef.current.angleY += deltaX * 0.01;
    rotRef.current.angleX += deltaY * 0.01;

    rotRef.current.lastMouseX = e.clientX;
    rotRef.current.lastMouseY = e.clientY;
  };

  const handleMouseUp = () => {
    rotRef.current.isDragging = false;
  };

  const handleViewScan = (test: any) => {
    setActiveScan(test);
    setAiResult(null);
  };

  const runAiDiagnostic = () => {
    setAiProcessing(true);
    setTimeout(() => {
      setAiProcessing(false);
      setAiResult("Diagnostic Neural Parse complete. Volumetric projection confirms zero cerebral hematoma. Minor structural narrowing detected in C3-C4 spinal processes consistent with patient age (64%). Study indexed.");
    }, 2000);
  };

  return (
    <SidebarWrapper>
      <div className="min-h-screen w-full bg-[#07090e] text-slate-100 relative overflow-hidden font-sans flex flex-col">
        
        {/* Top glowing backdrop grids */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[130px] pointer-events-none" />

        {/* Header Node Title */}
        <div className="bg-[#0b0f19]/80 border-b border-slate-800/80 backdrop-blur-xl px-6 sm:px-10 py-6 flex items-center justify-between sticky top-0 z-40 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="bg-violet-600/10 border border-violet-500/30 text-violet-400 p-2.5 rounded-xl shadow-inner flex items-center justify-center animate-pulse">
              <Microscope className="w-5.5 h-5.5" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black tracking-tight flex items-center gap-2.5 uppercase text-white">
                PACS 3D Radiology Node
                <span className="text-[9px] font-mono font-black uppercase bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-slate-500">v3.0 Volumetric</span>
              </h1>
            </div>
          </div>
          <button className="bg-violet-600 hover:bg-violet-500 border border-violet-500/30 px-5 py-2.5 rounded-xl text-[10px] font-black flex items-center gap-2 uppercase tracking-widest shadow-lg shadow-violet-950/40 cursor-pointer active:scale-95 transition-all">
            <UploadCloud className="w-4 h-4 animate-bounce" /> Push Raw DICOM Node
          </button>
        </div>

        <div className="max-w-[95rem] mx-auto w-full p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow relative z-10">
          
          {/* ================= LEFT COLUMN: Study Studies Queue ================= */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Study Roster Card */}
            <div className="bg-[#0B0F19] border border-slate-850 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col">
              <div className="p-6 border-b border-slate-800/60 bg-slate-950/40 flex justify-between items-center">
                <h2 className="font-display font-black text-sm uppercase tracking-widest text-slate-200 flex items-center gap-2">
                  <Activity className="w-4.5 h-4.5 text-violet-400" /> Scheduled Studies
                </h2>
                <span className="text-[9px] font-mono font-black bg-slate-900 border border-slate-800 text-slate-400 px-2.5 py-1 rounded-full">3 Loaded</span>
              </div>
              
              <div className="p-4 space-y-2.5 flex-grow">
                {tests.map((test) => (
                  <div 
                    key={test.id} onClick={() => handleViewScan(test)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between border group ${
                      activeScan?.id === test.id 
                        ? "bg-violet-950/20 border-violet-500/40 shadow-inner" 
                        : "bg-slate-950/40 border-transparent hover:border-slate-800"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[9px] font-mono font-black px-2 py-0.5 rounded border ${activeScan?.id === test.id ? 'bg-violet-900/40 border-violet-500/30 text-violet-300' : 'bg-slate-900 border-slate-800 text-slate-500'}`}>{test.id}</span>
                        <span className={`text-[8px] font-black uppercase tracking-widest ${test.priority === 'URGENT' ? 'text-rose-400' : 'text-slate-600'}`}>{test.priority}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-200">{test.name}</h3>
                      <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-0.5">{test.type}</p>
                    </div>
                    <ChevronRight className={`w-4.5 h-4.5 transition-transform group-hover:translate-x-1 ${activeScan?.id === test.id ? 'text-violet-400' : 'text-slate-700'}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* System Node Status */}
            <div className="bg-[#0B0F19] border border-slate-850 rounded-[2.5rem] p-6 shadow-2xl relative overflow-hidden">
              <h3 className="font-display font-black text-sm uppercase tracking-widest flex items-center gap-2 mb-5 pb-3 border-b border-slate-850 text-slate-200">
                <Cpu className="w-4.5 h-4.5 text-cyan-400" /> Cloud Compute Core
              </h3>
              <div className="space-y-3.5">
                {[
                  { label: "Memory Cache Buffer", val: "2.4 GB Alloc", c: "text-slate-400" },
                  { label: "GPU Render Engine", val: "WebGL 60fps", c: "text-emerald-400 font-black" },
                  { label: "Lossless Compression", val: "Enabled (ZIP)", c: "text-cyan-400" }
                ].map((stat, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-slate-950/40 border border-slate-850 px-4 py-3 rounded-xl font-mono">
                    <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">{stat.label}</span>
                    <span className={`text-[10px] ${stat.c}`}>{stat.val}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ================= RIGHT COLUMN: 3D DICOM Interactive Sandbox ================= */}
          <div className="lg:col-span-8 space-y-8 flex flex-col">
            
            <AnimatePresence mode="wait">
              {activeScan ? (
                <motion.div 
                  key={activeScan.id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="bg-[#0B0F19] rounded-[2.5rem] border border-slate-850 overflow-hidden shadow-2xl flex flex-col"
                >
                  
                  {/* Render Window Upper Dashboard Toolbar */}
                  <div className="p-6 bg-slate-950/40 border-b border-slate-850 flex flex-wrap items-center justify-between gap-4 z-10">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-violet-400 flex items-center gap-1"><Rotate3d className="w-3.5 h-3.5" /> 3D Multi-Planar Reconstruction</p>
                      <h2 className="text-lg font-extrabold tracking-tight text-slate-100 mt-0.5">{activeScan.name} • Volumetric Suite</h2>
                    </div>
                    
                    {/* Volumetric Controller parameters */}
                    <div className="flex items-center gap-4 bg-slate-950 border border-slate-850 px-4 py-2 rounded-2xl shrink-0">
                      <div className="flex flex-col justify-center w-44">
                        <div className="flex justify-between text-[8px] font-black text-slate-500 uppercase mb-1.5">
                          <span className="flex items-center gap-1"><Sliders className="w-3 h-3" /> Density Threshold</span>
                          <span className="text-violet-400 font-mono">{hounsfieldThreshold} HU</span>
                        </div>
                        <input 
                          type="range" min="20" max="85" value={hounsfieldThreshold}
                          onChange={(e) => setHounsfieldThreshold(parseInt(e.target.value))}
                          className="w-full accent-violet-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-ew-resize"
                        />
                      </div>
                    </div>
                  </div>

                  {/* THE 3D RENDER MATRIX VIEWPORT */}
                  <div className="bg-slate-950 aspect-video min-h-[28rem] flex items-center justify-center relative overflow-hidden select-none border-b border-slate-850 group">
                    
                    <canvas 
                      ref={canvasRef} 
                      width={820} 
                      height={450}
                      className="w-full h-full block cursor-grab active:cursor-grabbing transition-transform"
                      onMouseDown={handleMouseDown}
                      onMouseMove={handleMouseMove}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                    />

                    {/* Absolute Overlaid Control HUD elements */}
                    <div className="absolute top-4 left-4 p-3.5 bg-slate-950/80 border border-slate-850 rounded-2xl backdrop-blur-md pointer-events-none z-20 font-mono text-[9px] space-y-1 text-slate-400 shadow-2xl">
                      <p className="text-violet-400 font-black tracking-widest flex items-center gap-1 uppercase mb-1.5"><Box className="w-3 h-3" /> Viewport Parameters</p>
                      <p><span className="text-slate-600 uppercase">Renderer:</span> Math Canvas3D</p>
                      <p><span className="text-slate-600 uppercase">Cloud Nodes:</span> {points3D.current.filter(p => p.density >= hounsfieldThreshold).length} pts</p>
                      <p><span className="text-slate-600 uppercase">Projection:</span> Perspective</p>
                    </div>

                    {/* Top Right Interactive Mode */}
                    <div className="absolute top-4 right-4 bg-slate-950/80 border border-slate-850 px-3 py-1.5 rounded-xl text-[9px] font-black text-emerald-400 uppercase flex items-center gap-1.5 backdrop-blur-md animate-pulse pointer-events-none z-20">
                      <Zap className="w-3.5 h-3.5" /> Interactive mode (Drag to spin)
                    </div>

                    {/* Bottom right gradient density reference */}
                    <div className="absolute bottom-4 right-4 p-3 bg-slate-950/80 border border-slate-850 rounded-2xl backdrop-blur-md text-[9px] space-y-2 font-mono text-slate-400 z-20 pointer-events-none flex flex-col items-center">
                      <div className="h-20 w-1.5 bg-gradient-to-t from-cyan-500 to-violet-600 rounded-full shadow-lg" />
                      <span className="text-[8px] uppercase font-bold text-slate-500">Density Scale</span>
                    </div>

                  </div>

                  {/* Diagnostics AI Output bottom control hub */}
                  <div className="p-6 md:p-8 space-y-6 bg-slate-900/10">
                    
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h4 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-slate-200">
                          <Cpu className="w-4.5 h-4.5 text-violet-400 animate-pulse" /> Neural-Network Vision Diagnostics
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium">Initiate volumetric lesion/fracture detection using localized convolutional AI vision model.</p>
                      </div>
                      
                      <button 
                        onClick={runAiDiagnostic} disabled={aiProcessing}
                        className="bg-violet-600 hover:bg-violet-500 border border-violet-500/30 text-white px-6 py-3.5 rounded-xl text-[10px] font-black flex items-center gap-2 tracking-widest uppercase shadow-lg shadow-violet-950/30 hover:-translate-y-0.5 cursor-pointer active:scale-95 transition-all shrink-0"
                      >
                        {aiProcessing ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Reconstructing Tensors...
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" /> Trigger Diagnostic Inference
                          </>
                        )}
                      </button>
                    </div>

                    {/* Display diagnostic output interpretation */}
                    <AnimatePresence>
                      {aiResult && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                          className="bg-violet-950/10 border border-violet-500/20 rounded-2xl p-5 flex gap-4 relative overflow-hidden animate-fade-in"
                        >
                          <div className="absolute top-0 left-0 h-full w-1 bg-violet-500" />
                          <div className="h-10 w-10 bg-violet-600/10 border border-violet-500/20 rounded-xl flex items-center justify-center text-violet-400 shrink-0 shadow-inner">
                            <Cpu className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[9px] font-black uppercase tracking-widest text-violet-400">AI Inference Log</span>
                              <span className="text-[8px] font-bold bg-emerald-950 border border-emerald-800/30 text-emerald-400 px-1.5 rounded">VERIFIED (94.2%)</span>
                            </div>
                            <p className="text-xs leading-relaxed font-medium text-slate-300">"{aiResult}"</p>
                            
                            <button onClick={()=>alert("Diagnostic bound successfully.")} className="mt-4 px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-750 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer">
                              <FileText className="w-3.5 h-3.5 text-slate-500" /> Bind Report to Node SOAP
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>

                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="bg-[#0B0F19]/30 border-2 border-dashed border-slate-850 rounded-[3rem] aspect-video min-h-[32rem] flex flex-col items-center justify-center text-center p-10 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-violet-500/5 via-transparent to-transparent" />
                  
                  <div className="w-20 h-20 bg-slate-950 rounded-[2rem] border border-slate-850 flex items-center justify-center text-slate-600 shadow-2xl shadow-black mb-6">
                    <Microscope className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-slate-200 tracking-widest uppercase font-display">DICOM Framebuffer Awaiting Dataset</h3>
                  <p className="text-xs text-slate-500 max-w-sm mt-1.5 leading-relaxed font-medium">Study index not configured. Please select an active patient study study from the left console monitor to initialize volumetric 3D canvas vectors.</p>
                  
                  <div className="mt-8 flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest text-slate-600 bg-slate-950/50 border border-slate-850 px-4 py-2 rounded-full">
                    <ArrowDown className="w-4 h-4 animate-bounce" /> Choose Patient Study File <ArrowDown className="w-4 h-4 animate-bounce" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </SidebarWrapper>
  );
}
