import { demoTasks } from "@/lib/dummyData";

export default function GanttChart() {
  // Simple visual Gantt-like bars using CSS only (no external library)
  const minDate = new Date("2025-01-01").getTime();
  const maxDate = new Date("2025-01-31").getTime();
  const totalRange = maxDate - minDate;

  const getLeft = (start: string) => {
    const s = new Date(start).getTime();
    return ((s - minDate) / totalRange) * 100;
  };

  const getWidth = (start: string, end: string) => {
    const s = new Date(start).getTime();
    const e = new Date(end).getTime();
    return ((e - s) / totalRange) * 100;
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-sm font-semibold text-slate-900">Gantt (Demo)</h2>
        <p className="text-xs text-slate-500">Time scale: Jan 2025</p>
      </div>
      <div className="space-y-3">
        {demoTasks.map(task => (
          <div key={task.id}>
            <p className="text-xs text-slate-600 mb-1">{task.name}</p>
            <div className="relative w-full h-6 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="absolute top-0 bottom-0 rounded-full bg-slate-900/80"
                style={{
                  left: `${getLeft(task.start)}%`,
                  width: `${getWidth(task.start, task.end)}%`
                }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {task.start} → {task.end} • Progress: {task.progress}%
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
