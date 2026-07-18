import { products } from "../../data/products";
import { SelectedItem } from "../../types";
import { ReviewItemRow } from "./product-row";

interface CategorySectionProps {
  stepId: number;
  name: string;
  items: SelectedItem[];
  getItemPrice: (
    productId: string,
    quantity: number,
  ) => { normal: number; active: number };
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
}

export const CategorySection = ({
  stepId,
  name,
  items,
  getItemPrice,
  onUpdateQuantity,
}: CategorySectionProps) => {
  const isPlanCategory = stepId === 2;

  return (
    <div id={`review-category-${stepId}`} className="space-y-2">
      <h4 className="text-[10px] tracking-[2px] text-neutral-muted uppercase">
        {name}
      </h4>

      <div className="space-y-2.5">
        {items.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          if (!product) return null;

          if (isPlanCategory) {
            const { normal, active } = getItemPrice(item.productId, 1);
            return (
              <ReviewItemRow
                key={`${item.productId}-${item.variantId ?? "default"}`}
                type="plan"
                product={product}
                normal={normal}
                active={active}
              />
            );
          }

          const { normal, active } = getItemPrice(
            item.productId,
            item.quantity,
          );

          return (
            <ReviewItemRow
              key={`${item.productId}-${item.variantId ?? "default"}`}
              type="product"
              product={product}
              item={item}
              normal={normal}
              active={active}
              onUpdateQuantity={onUpdateQuantity}
            />
          );
        })}
      </div>
    </div>
  );
};
