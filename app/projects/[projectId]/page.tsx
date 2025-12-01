import LayoutShell from "@/components/LayoutShell";
import GanttChart from "@/components/GanttChart";
import DashboardCharts from "@/components/DashboardCharts";

export default function ProjectDetailsPage() {
  // في النسخة البسيطة، نعرض بيانات Demo فقط
  return (
    <LayoutShell>
      <section className="max-w-6xl mx-auto space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
              STC – Power Upgrade – Riyadh 13 (Demo)
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              هذا مثال لمشروع يحتوى على Excavation, Ducts, Cable Pulling, Panel Installation.
              لاحقًا سيتم ربط الصفحة ببيانات حقيقية من قاعدة البيانات والـ AI.
            </p>
          </div>
        </div>

        <GanttChart />
        <DashboardCharts />
      </section>
    </LayoutShell>
  );
}
