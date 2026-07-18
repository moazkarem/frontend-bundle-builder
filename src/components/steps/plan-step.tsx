import { Shield } from "lucide-react";

import { products } from "../../data/products";
import { SelectedItem } from "../../types";
import { AccordionStep } from "../AccordionStep";
import { PlanOptionCard } from "./plan-card";

interface PlanStepProps {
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

export function PlanStep({
  isOpen,
  onToggle,
  selectedCount,
  selectedItems,
  onUpdateQuantity,
  onNext,
}: PlanStepProps) {
  return (
    <AccordionStep
      stepNumber={2}
      totalSteps={4}
      title="Choose your plan"
      icon={Shield}
      isOpen={isOpen}
      onToggle={onToggle}
      selectedCount={selectedCount}
      nextStepName="Choose your sensors"
      onNext={onNext}
    >
      <div className="grid grid-cols-1 gap-3.5 mt-2">
        {products
          .filter((p) => p.stepId === 2)
          .map((product) => {
            const isSelected = selectedItems.some(
              (item) => item.productId === product.id && item.quantity > 0,
            );

            return (
              <PlanOptionCard
                key={product.id}
                product={product}
                isSelected={isSelected}
                onSelect={() => onUpdateQuantity(product.id, undefined, 1)}
              />
            );
          })}
      </div>
    </AccordionStep>
  );
}