"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { HeartPulse, Mail, Lock, User, Briefcase, ArrowRight, CheckCircle, Loader2, AlertCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("PATIENT");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create account.");

      setSuccess(true);
      setTimeout(() => {
        router.push("/auth/login");
      }, 2000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#F8FAFC] flex items-center justify-center px-4 py-16 overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-hospital-100/30 rounded-full blur-[100px] opacity-60 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="glass-card bg-white/80 rounded-[2.5rem] border border-white shadow-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="inline-flex bg-hospital-50 p-3 rounded-2xl border border-hospital-100 text-hospital-600 mb-4">
              <HeartPulse className="w-7 h-7 animate-pulse" />
            </div>
            <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">Create Medical Portfolio</h1>
            <p className="text-xs text-slate-500 font-medium mt-1">Register as a Patient or clinical Healthcare Operator</p>
          </div>

          {success ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center flex flex-col items-center gap-3 text-emerald-800 mb-6"
            >
              <CheckCircle className="w-12 h-12 text-emerald-500 animate-bounce" />
              <div>
                <p className="font-bold text-sm">Account Provisioned Successfully!</p>
                <p className="text-xs text-emerald-600 mt-1 font-medium">Transporting you to login gateway...</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-5">
              {error && (
                <div className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <input
                      type="text" required value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white/60 text-sm font-medium focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all text-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 ml-1">Clearence Role</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                    <select
                      value={role} onChange={(e) => setRole(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white/60 text-sm font-black tracking-tight text-slate-700 focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="PATIENT">Patient Account</option>
                      <option value="DOCTOR">Medical Doctor</option>
                      <option value="PHARMACIST">Pharmacist</option>
                      <option value="LAB_TECH">Lab Technician</option>
                      <option value="BILLING">Financial Officer</option>
                      <option value="EMERGENCY_OPERATOR">911 Operator</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 ml-1">Institutional Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="user@caresync.in"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white/60 text-sm font-medium focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 ml-1">Secure Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                  <input
                    type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 chars"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white/60 text-sm font-medium focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all text-slate-800"
                  />
                </div>
              </div>

              <button
                type="submit" disabled={loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg group flex items-center justify-center gap-2 mt-2 hover:-translate-y-0.5 active:translate-y-0"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Register Profile</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="text-center text-xs text-slate-400 font-medium mt-8 border-t border-slate-100 pt-6">
            Already registered?{" "}
            <Link href="/auth/login" className="text-hospital-600 font-bold hover:underline">
              Sign in instead
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
