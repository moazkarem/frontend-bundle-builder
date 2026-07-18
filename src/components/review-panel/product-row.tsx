import { Wifi } from "lucide-react";
import { getProductImage } from "../../hooks/use-review-panel";
import { Product, SelectedItem } from "../../types";

interface ReviewItemRowProps {
  product: Product;
  item?: SelectedItem;
  normal: number;
  active: number;
  type: "product" | "plan";
  onUpdateQuantity?: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
}

export const ReviewItemRow = ({
  product,
  item,
  normal,
  active,
  type,
  onUpdateQuantity,
}: ReviewItemRowProps) => {
  const isPlan = type === "plan";

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white border border-slate-100 rounded-sm flex items-center justify-center overflow-hidden shrink-0">
          {isPlan ? (
            <Wifi size={18} className="text-brand-purple" />
          ) : (
            <img
              src={getProductImage(product.imageType)}
              alt={product.title}
              className="w-full h-full object-contain"
              draggable={false}
            />
          )}
        </div>

        <div>
          <h5 className="text-[14px] text-neutral-title leading-tight">
            {product.title}
          </h5>
        </div>
      </div>

      {isPlan ? (
        <div className="text-right min-w-16">
          {normal !== active && (
            <div className="text-[14px] text-neutral-muted line-through">
              ${normal.toFixed(2)}/mo
            </div>
          )}

          <div className="text-[16px] font-bold text-brand-purple mt-0.5">
            ${active.toFixed(2)}/mo
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onUpdateQuantity?.(
                  product.id,
                  item?.variantId,
                  (item?.quantity ?? 0) - 1,
                )
              }
              className="w-5 h-5 flex items-center justify-center rounded-sm bg-white hover:bg-brand-purple hover:text-white text-neutral-muted font-extrabold text-xs transition-colors"
            >
              -
            </button>

            <span className="text-md font-bold text-neutral-title text-center">
              {item?.quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                onUpdateQuantity?.(
                  product.id,
                  item?.variantId,
                  (item?.quantity ?? 0) + 1,
                )
              }
              className="w-5 h-5 flex items-center justify-center rounded-sm bg-white hover:bg-brand-purple hover:text-white text-neutral-muted font-extrabold text-xs transition-colors"
            >
              +
            </button>
          </div>

          <div className="text-right min-w-16">
            {normal !== active && (
              <div className="text-[14px] text-neutral-muted line-through">
                ${normal.toFixed(2)}
              </div>
            )}

            <div className="text-[16px] font-bold text-brand-purple mt-0.5">
              {active === 0 ? "FREE" : `$${active.toFixed(2)}`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
