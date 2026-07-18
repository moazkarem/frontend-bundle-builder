import { Product, SelectedItem } from "../../types";
import { renderProductIllustration } from "./product-illustration";

interface ColorVariantSelectorProps {
  product: Product;
  selectedItems: SelectedItem[];
  activeVariantId: string;
  onActiveVariantChange: (productId: string, variantId: string) => void;
  getVariantQuantity: (variantId: string) => number;
}

export const ColorVariantSelector: React.FC<ColorVariantSelectorProps> = ({
  product,
  activeVariantId,
  onActiveVariantChange,
  getVariantQuantity,
}) => {
  if (!product.variants || product.variants.length === 0) return null;

  return (
    <div className="mb-4">
      <div className="flex flex-wrap gap-2 items-center">
        {product.variants.map((v) => {
          const isActive = activeVariantId === v.id;
          const vQty = getVariantQuantity(v.id);

          return (
            <button
              key={v.id}
              id={`variant-${product.id}-${v.id}`}
              type="button"
              onClick={() => onActiveVariantChange(product.id, v.id)}
              aria-pressed={isActive}
              aria-label={v.name}
              className={[
                "relative flex items-center  px-2  rounded-sm border-2 transition-all cursor-pointer",
                isActive
                  ? "border-[#0AA288] bg-white"
                  : "border-slate-200 bg-white hover:border-slate-300",
              ].join(" ")}
            >
             
              <span className="inline-flex w-7 h-7 shrink-0 items-center justify-center">
                {renderProductIllustration(
                  product,
                  v.colorCode,
                  "w-[28px] h-[28px]",
                )}
              </span>

         
              <span className="text-[10px] text-slate-600 font-bold">
                {v.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
