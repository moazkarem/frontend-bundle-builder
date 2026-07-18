import { Activity } from "lucide-react";

import { ProductCard } from "../product-card/ProductCard";
import { products } from "../../data/products";
import { SelectedItem } from "../../types";
import { AccordionStep } from "../AccordionStep";

interface SensorsStepProps {
  isOpen: boolean;
  onToggle: () => void;
  selectedCount: number;
  selectedItems: SelectedItem[];
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
  onNext: () => void;
}

export function SensorsStep({
  isOpen,
  onToggle,
  selectedCount,
  selectedItems,
  onUpdateQuantity,
  onNext,
}: SensorsStepProps) {
  return (
    <AccordionStep
      stepNumber={3}
      totalSteps={4}
      title="Choose your sensors"
      icon={Activity}
      isOpen={isOpen}
      onToggle={onToggle}
      selectedCount={selectedCount}
      nextStepName="Add extra protection"
      onNext={onNext}
    >
      <div className="flex flex-wrap gap-4 mt-3 justify-center">
        {products
          .filter((p) => p.stepId === 3)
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