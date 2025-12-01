"use client";

import { useState } from "react";
import LayoutShell from "@/components/LayoutShell";

export default function NewProjectPage() {
  const [projectName, setProjectName] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <LayoutShell>
      <section className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-slate-900">
            مشروع جديد من ملف Excel
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            اكتب اسم المشروع، ثم ارفع ملف الـ scope (BoQ / Activities) بصيغة Excel.
            في النسخة الحالية، لن نرسل الملف فعليًا للـ AI لكنها واجهة جاهزة للتوصيل لاحقًا.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-600">اسم المشروع</label>
            <input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/80"
              placeholder="مثال: STC – Power Upgrade – Riyadh 13"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600">ملف الـ Scope (Excel)</label>
            <div className="border border-dashed border-slate-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 bg-slate-50">
              <p className="text-xs text-slate-500">
                اسحب الملف هنا أو اضغط للاختيار من الجهاز
              </p>
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={e => {
                  const file = e.target.files?.[0];
                  setFileName(file ? file.name : null);
                }}
                className="mt-2 text-xs"
              />
              {fileName && (
                <p className="text-xs text-slate-600 mt-1">
                  الملف المختار: <span className="font-medium">{fileName}</span>
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium shadow-sm hover:bg-black transition"
          >
            توليد الأنشطة والجدول الزمني (Demo)
          </button>

          <p className="text-[11px] text-slate-400">
            في النسخة النهائية سيتم إرسال الملف إلى API لتحليل السكوب، توليد الأنشطة، تحديد
            العلاقات، ثم إنشاء Gantt و Dashboard تلقائيًا.
          </p>
        </div>
      </section>
    </LayoutShell>
  );
}
