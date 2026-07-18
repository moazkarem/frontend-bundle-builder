import { Sparkles } from "lucide-react";

export const EmptyState = () => (
  <div className="py-8 text-center bg-white border border-dashed border-slate-200 mb-6">
    <Sparkles className="mx-auto text-slate-400 mb-2" size={24} />
    <p className="text-xs text-slate-500 font-medium">
      Your system is empty.
    </p>
    <p className="text-[11px] text-slate-400 mt-0.5">
      Choose cameras or plans to get started.
    </p>
  </div>
);