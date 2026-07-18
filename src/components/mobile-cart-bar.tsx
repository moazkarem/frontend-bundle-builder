import { ShoppingCart } from "lucide-react";

interface MobileCartBarProps {
  total: number;
  onReviewClick: () => void;
}

export function MobileCartBar({ total, onReviewClick }: MobileCartBarProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-3.5 flex items-center justify-between z-40 shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
      <div>
        <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider leading-none mb-1">
          CURRENT TOTAL
        </span>
        <span className="text-lg font-extrabold text-brand-purple font-mono">
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        id="mobile-review-toggle"
        type="button"
        onClick={onReviewClick}
        className="bg-brand-purple hover:bg-brand-purple-hover active:scale-98 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
      >
        <ShoppingCart size={14} /> Review System
      </button>
    </div>
  );
}