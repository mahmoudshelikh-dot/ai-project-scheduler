import { demoTasks } from "@/lib/dummyData";

export default function DashboardCharts() {
  const totalTasks = demoTasks.length;
  const completed = demoTasks.filter(t => t.progress >= 100).length;
  const inProgress = demoTasks.filter(t => t.progress > 0 && t.progress < 100).length;
  const notStarted = demoTasks.filter(t => t.progress === 0).length;

  const completionPercent =
    Math.round(
      demoTasks.reduce((sum, t) => sum + t.progress, 0) / Math.max(totalTasks, 1)
    ) || 0;

  return (
    <div className="grid md:grid-cols-3 gap-4 mt-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col gap-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Overall Progress
        </p>
        <p className="text-3xl font-semibold text-slate-900">
          {completionPercent}
          <span className="text-base text-slate-400 ml-1">%</span>
        </p>
        <p className="text-xs text-slate-500">
          Calculated as average progress of all activities.
        </p>
        <div className="mt-2 h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-slate-900 rounded-full"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col gap-3">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Activities Status
        </p>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Completed</span>
            <span className="font-semibold text-emerald-700">{completed}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">In progress</span>
            <span className="font-semibold text-amber-700">{inProgress}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600">Not started</span>
            <span className="font-semibold text-slate-700">{notStarted}</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm flex flex-col gap-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          Demo KPI Notes
        </p>
        <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
          <li>Replace demo data with AI-generated activities later.</li>
          <li>Connect to real project dates for SPI / CPI.</li>
          <li>Export this dashboard as PDF for clients.</li>
        </ul>
      </div>
    </div>
  );
}
