import { useState } from "react";
import { useReviewPanel } from "../../hooks/use-review-panel";
import { SelectedItem } from "../../types";
import { PanelHeader } from "./panel-header";
import { EmptyState } from "./empty-state";
import { CategorySection } from "./category-section";
import { ShippingRow } from "./shipping-row";
import { FooterTotals } from "./footer";


interface ReviewPanelProps {
  selectedItems: SelectedItem[];
  activeVariants: Record<string, string>;
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
  onSave: () => void;
  onReset: () => void;
}

export const ReviewPanel = ({
  selectedItems,
  onUpdateQuantity,
  onSave,
}: ReviewPanelProps) => {
  const {
    checkoutStatus,
    activeSelectedItems,
    categoryGroups,
    totalNormal,
    totalActive,
    totalSavings,
    planMonthly,
    getItemPrice,
    handleCheckout,
  } = useReviewPanel(selectedItems);

  
  const [saveStatus, setSaveStatus] = useState<"idle" | "saved">("idle");
  const handleSaveForLater = () => {
    onSave();
    setSaveStatus("saved");
    setTimeout(() => setSaveStatus("idle"), 2000);
  };

  return (
    <div
      id="review-panel-container"
      className="bg-wyze-panel-bg border border-slate-200 rounded-[10px] p-5  flex flex-col justify-between shadow-sm sticky top-6"
    >
      <div>
        <PanelHeader />

        {activeSelectedItems.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-6 mb-6">
            {categoryGroups.map((group) => (
              <CategorySection
                key={group.stepId}
                stepId={group.stepId}
                name={group.name}
                items={group.items}
                getItemPrice={getItemPrice}
                onUpdateQuantity={onUpdateQuantity}
              />
            ))}
          </div>
        )}

        <ShippingRow />
      </div>

      <FooterTotals
        planMonthly={planMonthly}
        totalNormal={totalNormal}
        totalActive={totalActive}
        totalSavings={totalSavings}
        checkoutStatus={checkoutStatus}
        saveStatus={saveStatus}
        onCheckout={handleCheckout}
        onSaveForLater={handleSaveForLater}
      />
    </div>
  );
};