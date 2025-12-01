import Link from "next/link";

type Props = {
  id: string;
  name: string;
  description?: string;
};

export default function ProjectCard({ id, name, description }: Props) {
  return (
    <Link
      href={`/projects/${id}`}
      className="group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition flex flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-semibold text-slate-900 group-hover:text-slate-950">
          {name}
        </h3>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
          Active
        </span>
      </div>
      {description && (
        <p className="text-xs text-slate-500 line-clamp-2">{description}</p>
      )}
      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-1">
        <span>View details</span>
        <span>•</span>
        <span>Auto Gantt & Dashboard</span>
      </div>
    </Link>
  );
}
