"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b bg-white/80 backdrop-blur">
      <Link href="/" className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-xl bg-slate-900 flex items-center justify-center text-white text-xs font-bold">
          AI
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-semibold text-slate-900">AI Project Scheduler</span>
          <span className="text-xs text-slate-500">Scope → Schedule → Dashboard</span>
        </div>
      </Link>
      <nav className="flex items-center gap-4 text-sm">
        <Link href="/projects/new" className="text-slate-600 hover:text-slate-900">
          New Project
        </Link>
        <Link
          href="/login"
          className="px-3 py-1.5 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white transition"
        >
          Login
        </Link>
      </nav>
    </header>
  );
}
