import { AnimatePresence, motion } from "motion/react";

import { SelectedItem } from "../types";
import { ReviewPanel } from "./review-panel";

interface MobileSummaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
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

export function MobileSummaryDrawer({
  isOpen,
  onClose,
  selectedItems,
  activeVariants,
  onUpdateQuantity,
  onSave,
  onReset,
}: MobileSummaryDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Bottom sheet drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="absolute bottom-0 left-0 right-0 bg-[#F8FAFC] rounded-t-3xl border-t border-slate-200 max-h-[85vh] overflow-y-auto p-4 flex flex-col justify-between shadow-2xl"
          >
            {/* Drawer handle indicator */}
            <div className="w-12 h-1 bg-slate-300 rounded-full mx-auto mb-4 shrink-0" />

            <ReviewPanel
              selectedItems={selectedItems}
              activeVariants={activeVariants}
              onUpdateQuantity={onUpdateQuantity}
              onSave={() => {
                onSave();
                onClose();
              }}
              onReset={() => {
                onReset();
                onClose();
              }}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
