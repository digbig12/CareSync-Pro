"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggleIcon() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("caresync-theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("caresync-theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <button 
      onClick={toggleTheme}
      className={`flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl border transition-all duration-300 active:scale-95 ${
        theme === 'dark' 
          ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20' 
          : 'bg-cyan-500/10 border-cyan-500/20 text-cyan-500 hover:bg-cyan-500/20'
      }`}
    >
      {theme === "dark" ? (
        <>
          <Sun className="w-4 h-4 animate-pulse" />
          <span className="text-[10px] font-black tracking-widest uppercase">Clinical Light</span>
        </>
      ) : (
        <>
          <Moon className="w-4 h-4" />
          <span className="text-[10px] font-black tracking-widest uppercase">Cyber Dark</span>
        </>
      )}
    </button>
  );
}
