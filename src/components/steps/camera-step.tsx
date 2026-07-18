import { Camera } from "lucide-react";

import { ProductCard } from "../product-card/ProductCard";
import { products } from "../../data/products";
import { SelectedItem } from "../../types";
import { AccordionStep } from "../AccordionStep";

interface Props {
  isOpen: boolean;
  onToggle: () => void;
  selectedCount: number;
  selectedItems: SelectedItem[];
  activeVariants: Record<string, string>;
  onActiveVariantChange: (productId: string, variantId: string) => void;
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
  onNext: () => void;
}

export function CamerasStep({
  isOpen,
  onToggle,
  selectedCount,
  selectedItems,
  activeVariants,
  onActiveVariantChange,
  onUpdateQuantity,
  onNext,
}: Props) {
  return (
    <AccordionStep
      stepNumber={1}
      totalSteps={4}
      title="Choose your cameras"
      icon={Camera}
      isOpen={isOpen}
      onToggle={onToggle}
      selectedCount={selectedCount}
      nextStepName="Choose your plan"
      onNext={onNext}
    >
      <div className="grid gap-4 mt-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-2">
        {products
          .filter((p) => p.stepId === 1)
          .map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selectedItems={selectedItems}
              activeVariantId={activeVariants[product.id] || "white"}
              onActiveVariantChange={onActiveVariantChange}
              onUpdateQuantity={onUpdateQuantity}
             
            />
          ))}
      </div>
    </AccordionStep>
  );
}
