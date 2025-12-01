import LayoutShell from "@/components/LayoutShell";
import ProjectCard from "@/components/ProjectCard";

const demoProjects = [
  {
    id: "demo-1",
    name: "STC – Power Upgrade – Riyadh 13",
    description: "Auto-generated schedule from Excel scope with excavation, ducts, cabling and panel works."
  },
  {
    id: "demo-2",
    name: "Data Center – UPS Upgrade",
    description: "Phased shutdown, load transfer, UPS installation and testing."
  }
];

export default function HomePage() {
  return (
    <LayoutShell>
      <section className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
              حول ملف الـ Excel إلى جدول زمني و Dashboard في ثوانٍ
            </h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              ارفع ملف الـ scope الخاص بالمشروع، ودع النظام يحلل الأنشطة، يرتب أولويات التنفيذ،
              ويولّد لك Gantt Chart و Dashboard جاهزين للعرض على العميل أو الإدارة.
            </p>
          </div>
          <a
            href="/projects/new"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium shadow-sm hover:bg-black transition"
          >
            + ابدأ مشروع جديد
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {demoProjects.map(p => (
            <ProjectCard key={p.id} id={p.id} name={p.name} description={p.description} />
          ))}
        </div>
      </section>
    </LayoutShell>
  );
}
