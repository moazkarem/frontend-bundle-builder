import { Truck } from "lucide-react";

export const ShippingRow = () => (
  <div className="border-t border-slate-300/60 pt-4 mt-4 space-y-2">
    <div className="flex items-center justify-between text-xs ">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-white border border-slate-100 rounded-sm flex items-center justify-center overflow-hidden shrink-0">
          <Truck size={15} className="text-brand-green" />
        </div>
        <span className="text-[16px] text-neutral-title">Fast Shipping</span>
      </div>
      <div className="flex flex-col">
        <span className="text-[14px] text-neutral-muted line-through font-mono mr-1.5">
          $5.99
        </span>
        <span className="text-[16px] font-extrabold text-brand-purple font-mono">
          FREE
        </span>
      </div>
    </div>
  </div>
);