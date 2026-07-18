import { PlusCircle } from "lucide-react";

import { ProductCard } from "../product-card/ProductCard";
import { products } from "../../data/products";
import { SelectedItem } from "../../types";
import { AccordionStep } from "../AccordionStep";

interface ProtectionStepProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedCount: number;
  selectedItems: SelectedItem[];
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
}

export function ProtectionStep({
  isOpen,
  onToggle,
  selectedCount,
  selectedItems,
  onUpdateQuantity,
}: ProtectionStepProps) {
  return (
    <AccordionStep
      stepNumber={4}
      totalSteps={4}
      title="Add extra protection"
      icon={PlusCircle}
      isOpen={isOpen}
      onToggle={onToggle}
      selectedCount={selectedCount}
    >
      <div className="flex flex-wrap gap-4 mt-3 justify-center">
        {products
          .filter((p) => p.stepId === 4)
          .map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              selectedItems={selectedItems}
              activeVariantId="none"
              onActiveVariantChange={() => {}}
              onUpdateQuantity={onUpdateQuantity}
              className="w-full sm:w-[calc(50%-8px)] md:w-[calc(33.33%-11px)] lg:w-[calc(50%-8px)] xl:w-[calc(50%-8px)]"
            />
          ))}
      </div>
    </AccordionStep>
  );
}
