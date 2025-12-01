import LayoutShell from "@/components/LayoutShell";

export default function LoginPage() {
  return (
    <LayoutShell>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900 mb-1">Welcome back</h1>
          <p className="text-sm text-slate-500 mb-4">
            Demo only – authentication is not connected yet. You can design real auth later.
          </p>
          <form className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Email</label>
              <input
                type="email"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/80"
                placeholder="you@company.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-600">Password</label>
              <input
                type="password"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/80"
                placeholder="••••••••"
              />
            </div>
            <button
              type="button"
              className="w-full mt-1 rounded-full bg-slate-900 text-white text-sm font-medium py-2.5 hover:bg-black transition"
            >
              Sign in (demo)
            </button>
          </form>
        </div>
      </div>
    </LayoutShell>
  );
}
