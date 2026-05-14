"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { HeartPulse, Lock, Mail, AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const unauthorizedError = searchParams.get("error") === "unauthorized";
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(unauthorizedError ? "Access denied. Insufficient clearance level." : "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication Failure");
      }

      // Successful redirect based on role
      const targetDashboard = 
        data.role === "SUPER_ADMIN" ? "/admin/dashboard" :
        data.role === "PHARMACIST" ? "/pharmacy/dashboard" :
        data.role === "LAB_TECH" ? "/lab/dashboard" :
        data.role === "EMERGENCY_OPERATOR" ? "/emergency/dashboard" :
        data.role === "DOCTOR" ? "/doctor/dashboard" :
        "/patient/dashboard";

      router.push(targetDashboard);
      router.refresh();

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-[#F8FAFC] overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Ambient background styling */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-hospital-200/30 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card rounded-3xl border border-white shadow-2xl shadow-slate-200/50 overflow-hidden bg-white/80">
          <div className="p-8">
            
            {/* Logo area */}
            <div className="flex flex-col items-center text-center mb-8">
              <div className="bg-gradient-to-tr from-hospital-600 to-hospital-400 text-white p-3.5 rounded-2xl shadow-xl shadow-hospital-600/20 mb-4">
                <HeartPulse className="w-8 h-8" />
              </div>
              <h1 className="font-display font-black text-2xl text-slate-800 tracking-tight">Welcome back to CareSync</h1>
              <p className="text-slate-500 text-xs font-medium mt-1">Sign in using your authorized medical credentials</p>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-rose-50 border border-rose-100 text-rose-700 p-3.5 rounded-2xl text-xs font-bold flex items-center gap-2.5 mb-6"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 ml-1">Institutional Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@caresync.in"
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all font-medium text-slate-800 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400">System Password</label>
                  <Link href="#" className="text-[10px] font-black text-hospital-600 hover:underline">Forgot Password?</Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-hospital-500 focus:ring-4 focus:ring-hospital-500/10 outline-none transition-all font-medium text-slate-800 text-sm"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-4 bg-hospital-600 hover:bg-hospital-700 text-white font-extrabold rounded-2xl transition-all shadow-lg shadow-hospital-600/30 group relative disabled:opacity-80"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Access Control Terminal</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] text-slate-500 font-medium leading-relaxed text-center">
              <span className="font-bold text-slate-700">Evaluation Credentials:</span><br />
              User: <code className="bg-slate-200/60 px-1 py-0.5 rounded font-bold">admin@caresync.in</code> | Pass: <code className="bg-slate-200/60 px-1 py-0.5 rounded font-bold">admin123</code>
            </div>

          </div>

          <div className="p-5 bg-slate-50 border-t border-slate-100 text-center text-xs font-medium text-slate-500">
            Don't have an account?{" "}
            <Link href="/auth/register" className="text-hospital-600 font-bold hover:underline">
              Register profile now
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
