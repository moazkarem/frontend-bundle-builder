import { Product } from "../../types";

interface PlanOptionCardProps {
  product: Product;
  isSelected: boolean;
  onSelect: () => void;
}

export function PlanOptionCard({
  product,
  isSelected,
  onSelect,
}: PlanOptionCardProps) {
  return (
    <div
      id={`plan-card-${product.id}`}
      onClick={onSelect}
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
        isSelected
          ? "border-brand-purple bg-brand-purple-light/40 shadow-xs ring-1 ring-brand-purple/15"
          : "border-slate-200 hover:border-slate-300 hover:shadow-xs bg-white"
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
            isSelected
              ? "border-brand-purple bg-brand-purple"
              : "border-slate-300 bg-white"
          }`}
        >
          {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-sans font-bold text-slate-900 text-sm md:text-base leading-tight">
              {product.title}
            </h4>
            {product.badge && (
              <span className="bg-brand-green-light text-brand-green-dark text-[9px] font-extrabold px-2 py-0.5 rounded-full tracking-wide uppercase">
                {product.badge}
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 leading-normal mt-0.5 max-w-lg">
            {product.description}
          </p>
        </div>
      </div>

      <div className="mt-3 sm:mt-0 text-left sm:text-right w-full sm:w-auto border-t sm:border-t-0 pt-2 sm:pt-0 shrink-0">
        {product.priceNormal !== product.priceActive && (
          <span className="text-xs text-slate-400 line-through font-mono mr-2">
            ${product.priceNormal.toFixed(2)}/mo
          </span>
        )}
        <span className="text-sm font-extrabold text-brand-purple font-mono">
          {product.priceActive === 0
            ? "FREE"
            : `$${product.priceActive.toFixed(2)}/mo`}
        </span>
      </div>
    </div>
  );
}
