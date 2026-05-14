"use client";

import { useState } from "react";
import { 
  Users, 
  Stethoscope, 
  ClipboardList, 
  Pill, 
  Mic, 
  Plus, 
  Activity, 
  Heart, 
  Thermometer, 
  Eye, 
  TrendingUp,
  CheckCircle,
  AlertCircle,
  FileImage
} from "lucide-react";

type Patient = {
  id: string;
  token: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  symptoms: string;
  vitals: { bp: string; hr: number; temp: number; spo2: number };
  status: "Waiting" | "Triage Done" | "In Progress" | "Completed";
};

const mockPatients: Patient[] = [
  { 
    id: "pat_1", 
    token: "OPD-1042", 
    name: "Amit Kumar Sharma", 
    age: 42, 
    gender: "Male", 
    bloodGroup: "O+", 
    symptoms: "Persistent chest tightness and shortness of breath for 2 days.",
    vitals: { bp: "145/95", hr: 88, temp: 37.2, spo2: 96 },
    status: "Triage Done"
  },
  { 
    id: "pat_2", 
    token: "OPD-1043", 
    name: "Sarah Connor", 
    age: 29, 
    gender: "Female", 
    bloodGroup: "AB-", 
    symptoms: "Severe migraine and sensitivity to light. History of chronic sinus.",
    vitals: { bp: "118/76", hr: 72, temp: 36.6, spo2: 99 },
    status: "Waiting"
  },
  { 
    id: "pat_3", 
    token: "OPD-1044", 
    name: "Rajesh Patel", 
    age: 65, 
    gender: "Male", 
    bloodGroup: "A+", 
    symptoms: "Post-op checkup for orthopedic fixation. Complaining of mild swelling.",
    vitals: { bp: "130/85", hr: 81, temp: 38.1, spo2: 94 },
    status: "In Progress"
  }
];

export default function DoctorDashboard() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(mockPatients[0]);
  const [prescriptionList, setPrescriptionList] = useState<Array<{med: string; dose: string; dur: string}>>([
    { med: "Amlodipine 5mg", dose: "Once Daily", dur: "30 Days" }
  ]);
  const [newMed, setNewMed] = useState({ med: "", dose: "", dur: "" });
  const [notes, setNotes] = useState("");
  const [isDictating, setIsDictating] = useState(false);

  const handleAddMedication = () => {
    if (!newMed.med) return;
    setPrescriptionList(prev => [...prev, newMed]);
    setNewMed({ med: "", dose: "", dur: "" });
  };

  const handleSimulateDictation = () => {
    setIsDictating(true);
    setNotes(prev => prev + "[Listening...] ");
    
    setTimeout(() => {
      const transcription = "Patient reports worsening hypertension symptoms over last 48 hrs. Heart sounds normal on auscultation, S1/S2 clear. Suggesting continuation of calcium channel blockers and restricting sodium intake.";
      setNotes(prev => prev.replace("[Listening...] ", "") + transcription);
      setIsDictating(false);
    }, 2000);
  };

  const updateStatus = (id: string, next: "In Progress" | "Completed") => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, status: next } : p));
    if (selectedPatient && selectedPatient.id === id) {
      setSelectedPatient(prev => prev ? { ...prev, status: next } : null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20">
      {/* Top Mini Ribbon */}
      <div className="bg-slate-900 text-white py-4 px-8 shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-hospital-500 flex items-center justify-center shadow-inner text-lg font-bold">
              Dr
            </div>
            <div>
              <h1 className="text-base font-bold font-display">Doctor Clinical Hub</h1>
              <p className="text-xs text-slate-400">Main Clinic • General Medicine Department</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold uppercase tracking-wider animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live Syncing
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT: Patient Queue (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card rounded-2xl p-5 shadow-md">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
              <h3 className="font-display font-extrabold text-slate-800 flex items-center gap-2 text-base">
                <Users className="w-5 h-5 text-hospital-500" /> OPD Active Queue
              </h3>
              <span className="text-xs bg-hospital-50 text-hospital-600 font-black px-2.5 py-0.5 rounded-full border border-hospital-200">
                {patients.length} Patients
              </span>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {patients.map(p => (
                <div 
                  key={p.id}
                  onClick={() => setSelectedPatient(p)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col gap-2.5 ${
                    selectedPatient?.id === p.id 
                      ? 'border-hospital-500 bg-white shadow-md ring-1 ring-hospital-100' 
                      : 'border-slate-100 bg-white/60 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {p.token}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase ${
                      p.status === 'Waiting' ? 'bg-slate-50 text-slate-600 border-slate-200' :
                      p.status === 'Triage Done' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                      p.status === 'In Progress' ? 'bg-amber-50 text-amber-600 border-amber-200 animate-pulse' :
                      'bg-emerald-50 text-emerald-600 border-emerald-200'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{p.name}</h4>
                    <p className="text-xs text-slate-500">{p.gender} • {p.age} Yrs • Blood: {p.bloodGroup}</p>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-1 italic bg-slate-50 p-1.5 rounded">
                    "{p.symptoms}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Clinical EHR Portal (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          {selectedPatient ? (
            <>
              {/* Patient Stats Header */}
              <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-md flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative overflow-hidden">
                <div className="absolute left-0 top-0 h-full w-1.5 bg-hospital-500" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-hospital-50 text-hospital-600 px-2 py-0.5 rounded font-mono font-bold border border-hospital-200 uppercase">{selectedPatient.token}</span>
                    <h2 className="text-2xl font-display font-black text-slate-800 tracking-tight">{selectedPatient.name}</h2>
                  </div>
                  <p className="text-sm text-slate-500 mt-1">
                    Age: <strong className="text-slate-700">{selectedPatient.age}</strong> | 
                    Gender: <strong className="text-slate-700">{selectedPatient.gender}</strong> | 
                    Blood Group: <strong className="text-slate-700">{selectedPatient.bloodGroup}</strong>
                  </p>
                </div>

                <div className="flex gap-2.5">
                  {selectedPatient.status !== 'Completed' && (
                    <>
                      {selectedPatient.status !== 'In Progress' && (
                        <button 
                          onClick={() => updateStatus(selectedPatient.id, 'In Progress')}
                          className="bg-hospital-600 hover:bg-hospital-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-md shadow-hospital-600/20"
                        >
                          <Stethoscope className="w-3.5 h-3.5" /> Begin Consult
                        </button>
                      )}
                      <button 
                        onClick={() => updateStatus(selectedPatient.id, 'Completed')}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors shadow-md shadow-emerald-600/20"
                      >
                        <CheckCircle className="w-3.5 h-3.5" /> Complete & Checkout
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Vitals Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* BP */}
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-rose-500 text-xs font-bold uppercase mb-1">
                    <Heart className="w-4 h-4" /> Blood Pressure
                  </div>
                  <p className="text-xl font-display font-black text-slate-800">{selectedPatient.vitals.bp}</p>
                  <span className="text-[10px] font-semibold text-slate-400">mmHg</span>
                  {parseInt(selectedPatient.vitals.bp.split("/")[0]) > 130 && (
                    <div className="mt-1 flex items-center gap-1 text-[9px] font-bold text-red-600 bg-red-50 px-1.5 py-0.5 rounded-full w-fit border border-red-100">
                      <AlertCircle className="w-2.5 h-2.5" /> Elevated
                    </div>
                  )}
                </div>
                {/* Heart Rate */}
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-blue-500 text-xs font-bold uppercase mb-1">
                    <Activity className="w-4 h-4" /> Heart Rate
                  </div>
                  <p className="text-xl font-display font-black text-slate-800">{selectedPatient.vitals.hr}</p>
                  <span className="text-[10px] font-semibold text-slate-400">BPM</span>
                </div>
                {/* Temperature */}
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-amber-600 text-xs font-bold uppercase mb-1">
                    <Thermometer className="w-4 h-4" /> Temp (Body)
                  </div>
                  <p className="text-xl font-display font-black text-slate-800">{selectedPatient.vitals.temp}°C</p>
                  <span className="text-[10px] font-semibold text-slate-400">Normal: 37°</span>
                  {selectedPatient.vitals.temp > 37.8 && (
                    <div className="mt-1 flex items-center gap-1 text-[9px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full w-fit border border-amber-100">
                      <AlertCircle className="w-2.5 h-2.5" /> Low Fever
                    </div>
                  )}
                </div>
                {/* SpO2 */}
                <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase mb-1">
                    <TrendingUp className="w-4 h-4" /> Oxygen (SpO2)
                  </div>
                  <p className="text-xl font-display font-black text-slate-800">{selectedPatient.vitals.spo2}%</p>
                  <span className="text-[10px] font-semibold text-slate-400">Saturation</span>
                </div>
              </div>

              {/* Split: Clinical Notes & Digital Prescription Hub */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Clinical Copilot (AI Dictation + Notes) */}
                <div className="glass-card p-6 rounded-2xl border border-slate-100 shadow-md space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                    <h3 className="font-display font-bold text-slate-800 text-sm flex items-center gap-2">
                      <ClipboardList className="w-4 h-4 text-hospital-600" /> AI Clinical Copilot Notes
                    </h3>
                    <button 
                      onClick={handleSimulateDictation}
                      disabled={isDictating}
                      className={`p-1.5 rounded-lg transition-all border flex items-center gap-1 text-xs font-extrabold ${
                        isDictating 
                          ? 'bg-red-500 text-white border-red-600 shadow-inner animate-pulse' 
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-hospital-50 hover:text-hospital-600 hover:border-hospital-200'
                      }`}
                      title="Record Speech-to-Text Notes"
                    >
                      <Mic className="w-3.5 h-3.5" /> {isDictating ? "Dictating..." : "Dictate"}
                    </button>
                  </div>

                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Type clinical symptoms, differential diagnosis, and medical plans... Or click 'Dictate' to simulate speech-to-text integration."
                    className="w-full h-[240px] p-4 bg-white border border-slate-200 focus:border-hospital-500 focus:ring-2 focus:ring-hospital-100 rounded-xl text-xs outline-none resize-none leading-relaxed"
                  />
                </div>

                {/* Digital Prescription Pad */}
                <div className="glass-card p-6 rounded-2xl border border-slate-100 shadow-md space-y-4 flex flex-col">
                  <h3 className="font-display font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Pill className="w-4 h-4 text-hospital-600" /> Digital Prescription Pad (e-Rx)
                  </h3>

                  {/* Prescriptions List */}
                  <div className="flex-grow overflow-y-auto space-y-2.5 max-h-[160px] pr-1">
                    {prescriptionList.length === 0 ? (
                      <p className="text-slate-400 text-xs italic text-center py-6">No medications added yet.</p>
                    ) : (
                      prescriptionList.map((item, idx) => (
                        <div key={idx} className="bg-emerald-50/40 border border-emerald-100/50 rounded-xl p-2.5 flex justify-between items-center">
                          <div>
                            <p className="text-xs font-bold text-slate-800 flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {item.med}
                            </p>
                            <p className="text-[10px] text-slate-500 pl-2.5">{item.dose} • {item.dur}</p>
                          </div>
                          <button 
                            onClick={() => setPrescriptionList(prev => prev.filter((_, i) => i !== idx))}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <span className="text-xs">✕</span>
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Prescription Creator Inputs */}
                  <div className="bg-slate-50 p-3 rounded-xl space-y-2">
                    <input 
                      type="text"
                      value={newMed.med}
                      onChange={(e) => setNewMed(prev => ({ ...prev, med: e.target.value }))}
                      placeholder="Medication Name (e.g., Amoxicillin)"
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 outline-none focus:border-hospital-500 text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input 
                        type="text"
                        value={newMed.dose}
                        onChange={(e) => setNewMed(prev => ({ ...prev, dose: e.target.value }))}
                        placeholder="Dosage (e.g., 2x Daily)"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 outline-none focus:border-hospital-500 text-xs"
                      />
                      <input 
                        type="text"
                        value={newMed.dur}
                        onChange={(e) => setNewMed(prev => ({ ...prev, dur: e.target.value }))}
                        placeholder="Duration (e.g., 7 Days)"
                        className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 outline-none focus:border-hospital-500 text-xs"
                      />
                    </div>
                    <button 
                      onClick={handleAddMedication}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 text-xs shadow-md shadow-emerald-600/10"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Medication
                    </button>
                  </div>
                </div>
              </div>

              {/* Lab Imaging Simulator Hub */}
              <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-md">
                <h3 className="font-display font-bold text-slate-800 text-sm flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                  <FileImage className="w-4 h-4 text-hospital-600" /> DICOM / Imaging Simulation Hub
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="relative aspect-[4/3] rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
                    <div className="text-center p-4 relative z-10">
                      <FileImage className="w-8 h-8 text-slate-600 mx-auto mb-2 group-hover:text-hospital-400 transition-colors" />
                      <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">No Scan Active</p>
                      <p className="text-[9px] text-slate-600 mt-1">Awaiting radiologist upload</p>
                    </div>
                  </div>
                  
                  <div className="sm:col-span-2 flex flex-col justify-center">
                    <h4 className="text-xs font-bold text-slate-700 uppercase mb-1">Scan Simulator Status</h4>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">
                      Connect direct DICOM nodes to enable real-time chest CT, MRIs, and skeletal X-ray overlays directly onto the active patient viewport.
                    </p>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 font-extrabold text-[10px] rounded-lg flex items-center gap-1 uppercase tracking-wider transition-colors">
                        <Eye className="w-3.5 h-3.5" /> View Past Records
                      </button>
                      <button className="px-3 py-2 bg-hospital-50 text-hospital-600 font-extrabold text-[10px] border border-hospital-100 hover:bg-hospital-100 rounded-lg flex items-center gap-1 uppercase tracking-wider transition-colors">
                        Request Radiology Upload
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full min-h-[400px] bg-white border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
              <Users className="w-12 h-12 text-slate-300 mb-3" />
              <h3 className="font-display font-extrabold text-slate-700 text-lg">No Patient Selected</h3>
              <p className="text-slate-400 text-xs max-w-xs mt-1">
                Select an OPD candidate from the left-hand active queue sidebar to initiate documentation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
