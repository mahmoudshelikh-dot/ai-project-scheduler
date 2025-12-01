"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/projects/new", label: "New Project" }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:flex-col w-56 border-r bg-white/70 backdrop-blur">
      <div className="px-4 py-3 border-b">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Workspace</p>
        <p className="text-sm text-slate-800 mt-1">Demo Company</p>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-1 text-sm">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600",
              pathname === link.href && "bg-slate-900 text-white hover:bg-slate-900"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="px-4 py-3 border-t text-xs text-slate-400">
        © {new Date().getFullYear()} AI PM Demo
      </div>
    </aside>
  );
}
