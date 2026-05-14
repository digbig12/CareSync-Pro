"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, MicOff, Play, Square, RefreshCw, Sparkles, FileText, 
  Download, CheckCircle, Clipboard, Info, ShieldCheck, BrainCircuit
} from "lucide-react";

import SidebarWrapper from "@/components/SidebarWrapper";

export default function DoctorScribePage() {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [soapNotes, setSoapNotes] = useState<null | {
    subjective: string;
    objective: string;
    assessment: string;
    plan: string;
  }>(null);

  const fullMockTranscript = "Good morning, Dr. Singh. I've been having this nagging pain in my upper right abdomen for about three days now. It usually gets worse about 30 minutes after I eat, especially when I have anything fatty or fried. I also feel slightly nauseous, though I haven't actually thrown up. The doctor performs an abdominal exam. Physical exam shows moderate tenderness in the right upper quadrant, negative Murphy sign, no rebounding. Normal bowel sounds. Vital signs checked: Blood pressure is 132 over 84, pulse is 76 bpm, oral temperature is 98.8 degrees. Sclera are anicteric. We suspect early biliary colic or mild cholecystitis. Let's order a complete metabolic panel, liver function tests, and a right upper quadrant abdominal ultrasound to rule out gallstones. Avoid fatty foods, take Tab. Paracetamol 650mg as needed for pain, and return immediately if pain becomes severe or if you develop fever or jaundice.";

  // Soundwave bar configs
  const barCount = 25;

  // Simulated Real-time typing effect of transcript
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      let index = 0;
      const words = fullMockTranscript.split(" ");
      setTranscript("");
      setSoapNotes(null);
      
      interval = setInterval(() => {
        if (index < words.length) {
          setTranscript(prev => prev + (prev ? " " : "") + words[index]);
          index++;
        } else {
          setIsRecording(false);
          clearInterval(interval);
        }
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // NLP Parsing simulation
  const runSoapAnalysis = () => {
    if (!transcript) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setSoapNotes({
        subjective: "32-year-old male complains of persistent right upper quadrant (RUQ) abdominal pain starting 3 days ago. Aggravated postprandially (~30 mins) particularly after fatty meals. Associated mild nausea; denies emesis or chills.",
        objective: "Temp: 98.8°F, BP: 132/84 mmHg, HR: 76 bpm. Physical: Tenderness on deep palpation of RUQ. Murphy's sign negative. Bowel sounds active. Sclera clear without icterus.",
        assessment: "Suspected Biliary Colic (ICD-10: K80.20). Must rule out acute cholecystitis and cholelithiasis.",
        plan: "1. Order RUQ Abdominal Ultrasound ASAP.\n2. Order CMP, CBC, and Liver Function Tests (LFTs).\n3. Dietary education: Low-fat strict compliance.\n4. Rx: Tab. Paracetamol 650mg PO q8h PRN pain.\n5. RTC Instructions given for worsening pain or jaundice."
      });
      setIsAnalyzing(false);
    }, 2500);
  };

  return (
    <SidebarWrapper>
      <div className="min-h-screen bg-[#07090e] text-slate-200 py-12 px-6 md:px-12 relative overflow-hidden w-full">
        {/* Ambient Light Mesh Grid */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-10">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/40 border border-indigo-500/30 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <BrainCircuit className="w-3.5 h-3.5" /> CareSync NLP Engine 4.0
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase">AI Ambient Medical Scribe</h1>
              <p className="text-slate-400 text-sm max-w-xl">Listen to live patient consultations. The NLP core transcribes the conversation and structures absolute SOAP clinical notes in seconds.</p>
            </div>

            {/* Action Switch */}
            <div className="flex gap-3">
              {isRecording ? (
                <button 
                  onClick={() => setIsRecording(false)} 
                  className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-rose-950/30 transition-all active:scale-95 cursor-pointer animate-pulse"
                >
                  <Square className="w-4 h-4 fill-current" /> Stop Scribe
                </button>
              ) : (
                <button 
                  onClick={() => setIsRecording(true)} 
                  className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-xl shadow-indigo-950/30 transition-all active:scale-95 cursor-pointer"
                >
                  <Mic className="w-4 h-4 animate-bounce" /> Start Recording
                </button>
              )}
            </div>
          </div>

          {/* Main Interactive Console Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT WING: TRANSCRIPT WINDOW */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Audio Pulsing soundwave card */}
              <div className="bg-[#0b0f19] border border-slate-800/60 rounded-[2rem] p-6 shadow-2xl flex flex-col justify-between min-h-[180px]">
                <div className="flex justify-between items-center border-b border-slate-800/60 pb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Audio Spectrum Analyzer</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${isRecording ? 'bg-rose-500 animate-ping' : 'bg-slate-600'}`} />
                    <span className="text-[10px] font-mono uppercase text-slate-500">{isRecording ? "CAPTURING LIVE" : "MIC COLD"}</span>
                  </div>
                </div>

                {/* Dynamic SVG Audio Bars */}
                <div className="h-20 flex items-end justify-between px-2 gap-[3px]">
                  {Array.from({ length: barCount }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 8 }}
                      animate={{ 
                        height: isRecording 
                          ? [8, Math.floor(Math.random() * 50) + 10, 8] 
                          : 8
                      }}
                      transition={{ 
                        repeat: Infinity, 
                        duration: 0.5 + Math.random() * 0.4,
                        ease: "easeInOut"
                      }}
                      className={`w-full rounded-t-md ${isRecording ? 'bg-gradient-to-t from-indigo-600 to-cyan-400' : 'bg-slate-800'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Raw Text Live Transcript View */}
              <div className="bg-[#0b0f19] border border-slate-800/60 rounded-[2rem] flex-grow p-6 shadow-2xl flex flex-col gap-4 relative overflow-hidden min-h-[350px]">
                <div className="flex justify-between items-center border-b border-slate-800/60 pb-4">
                  <span className="text-xs font-black uppercase tracking-wider text-indigo-400 flex items-center gap-1.5"><FileText className="w-4 h-4" /> Real-Time Dictation Stream</span>
                  {transcript && !isRecording && (
                    <button onClick={() => setTranscript("")} className="text-slate-500 hover:text-rose-400 text-[10px] font-bold flex items-center gap-1 uppercase tracking-wide transition-colors">
                      <RefreshCw className="w-3 h-3" /> Clear
                    </button>
                  )}
                </div>

                <div className="flex-grow overflow-y-auto custom-scrollbar text-sm leading-relaxed text-slate-300 font-medium whitespace-pre-line">
                  {transcript ? (
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      {transcript}
                      {isRecording && <span className="inline-block w-1.5 h-4 ml-1 bg-indigo-500 animate-pulse align-middle" />}
                    </motion.p>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 gap-3 p-4 border border-dashed border-slate-850 rounded-2xl bg-slate-950/20">
                      <MicOff className="w-8 h-8 opacity-50" />
                      <p className="text-xs">No active telemetry. Click "Start Recording" to begin the consultation listening pipeline.</p>
                    </div>
                  )}
                </div>

                {/* Floating Inference Trigger Button */}
                {transcript && !isRecording && (
                  <button 
                    onClick={runSoapAnalysis}
                    disabled={isAnalyzing}
                    className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:text-slate-500 text-white font-black text-xs uppercase tracking-widest py-3.5 rounded-xl shadow-lg shadow-indigo-950/30 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        Synthesizing NLP Tokens...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 animate-pulse text-amber-400" />
                        Generate Structured SOAP Notes
                      </>
                    )}
                  </button>
                )}
              </div>

            </div>

            {/* RIGHT WING: AI OUTPUT CLINICAL SUITE */}
            <div className="lg:col-span-7">
              <div className="bg-[#0b0f19] border border-slate-800/60 rounded-[2rem] h-full p-6 md:p-8 shadow-2xl flex flex-col gap-6">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800/60 pb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-950/30 border border-emerald-800/30 rounded-xl text-emerald-400">
                      <BrainCircuit className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-display font-black text-white uppercase tracking-wide">Structured SOAP Summary</h2>
                      <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-widest font-mono">NLP Model: AWS SageMaker - BioBERT v4</p>
                    </div>
                  </div>

                  {soapNotes && (
                    <div className="flex gap-2">
                      <button onClick={()=>alert("Copied to Clipboard")} className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"><Clipboard className="w-4 h-4" /></button>
                      <button onClick={()=>alert("PDF Export Triggered")} className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"><Download className="w-4 h-4" /></button>
                    </div>
                  )}
                </div>

                {/* SOAP Deck content */}
                <div className="flex-grow flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {isAnalyzing ? (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center text-center space-y-4 py-20"
                      >
                        <div className="w-16 h-16 border-4 border-t-indigo-500 border-r-cyan-500 border-slate-800 rounded-full animate-spin" />
                        <div className="space-y-1">
                          <p className="text-sm font-black uppercase tracking-wider text-slate-300">Running Clinical Parsing</p>
                          <p className="text-xs text-slate-500 max-w-xs mx-auto">Categorizing subjective findings and verifying physical symptoms against ICD-10 catalogs...</p>
                        </div>
                      </motion.div>
                    ) : soapNotes ? (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 gap-4 overflow-y-auto custom-scrollbar pr-2"
                      >
                        {[
                          { letter: "S", title: "Subjective", desc: "History of present illness & patient complaints", text: soapNotes.subjective, border: "border-cyan-500/20", bg: "bg-cyan-950/5", txtColor: "text-cyan-400" },
                          { letter: "O", title: "Objective", desc: "Vitals, observable signs, & physical metrics", text: soapNotes.objective, border: "border-indigo-500/20", bg: "bg-indigo-950/5", txtColor: "text-indigo-400" },
                          { letter: "A", title: "Assessment", desc: "Differential diagnoses & ICD classifications", text: soapNotes.assessment, border: "border-amber-500/20", bg: "bg-amber-950/5", txtColor: "text-amber-400" },
                          { letter: "P", title: "Plan", desc: "Orders, prescriptions, & educational review", text: soapNotes.plan, border: "border-emerald-500/20", bg: "bg-emerald-950/5", txtColor: "text-emerald-400" },
                        ].map((sect, i) => (
                          <motion.div 
                            key={sect.letter}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.15 }}
                            className={`border ${sect.border} ${sect.bg} rounded-2xl p-4 md:p-5 flex gap-4 items-start group hover:border-slate-700 transition-all`}
                          >
                            <div className={`w-10 h-10 md:w-12 md:h-12 shrink-0 rounded-xl border ${sect.border} bg-slate-950 font-display font-black text-lg md:text-xl flex items-center justify-center ${sect.txtColor} shadow-lg`}>
                              {sect.letter}
                            </div>
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-black text-white uppercase tracking-wide">{sect.title}</h4>
                                <span className="text-[9px] text-slate-500 tracking-wider uppercase font-mono border border-slate-800/60 px-2 rounded">{sect.desc}</span>
                              </div>
                              <p className="text-xs md:text-[13px] text-slate-300 font-medium leading-relaxed whitespace-pre-line">
                                {sect.text}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center py-20 text-slate-600 space-y-4 border border-dashed border-slate-850 bg-slate-950/10 rounded-[2rem]">
                        <BrainCircuit className="w-16 h-16 text-slate-800 animate-pulse" />
                        <div className="space-y-1">
                          <p className="text-sm font-extrabold tracking-wide text-slate-500">Awaiting Scribe Intelligence</p>
                          <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">Record a clinical discussion and click the parse button to view automated outputs populated here.</p>
                        </div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Zero-Trust compliance footing */}
                {soapNotes && (
                  <div className="mt-4 p-4 bg-slate-950 border border-slate-850 rounded-2xl flex gap-3 items-start animate-fade-in">
                    <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-slate-300">ABDM & GDPR Ledger Confirmed</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-medium">Structured outputs have cleared PHI filters and are concept-mapped to SNOMED CT databases. No PII has been permanently logged during this inference.</p>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
      </div>
    </SidebarWrapper>
  );
}
  );
}
