import "@/styles/globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "AI Project Scheduler",
  description: "Generate schedules and dashboards from your project scope Excel."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        {children}
      </body>
    </html>
  );
}
