import { useEffect, useState } from "react";

import { products } from "../data/products";
import { SelectedItem } from "../types";


const DEFAULT_SELECTED_ITEMS: SelectedItem[] = [
  { productId: "cam-v4", variantId: "white", quantity: 1 },
  { productId: "cam-pan-v3", variantId: "white", quantity: 2 },
  { productId: "plan-cam-unlimited", quantity: 1 },
  { productId: "sensor-motion", quantity: 2 },
  { productId: "sensor-hub", quantity: 1 },
  { productId: "sd-card-256", quantity: 2 },
];

const DEFAULT_ACTIVE_VARIANTS: Record<string, string> = {
  "cam-v4": "white",
  "cam-pan-v3": "white",
  "cam-floodlight-v2": "white",
  "cam-battery-pro": "white",
};

export interface ToastState {
  message: string;
  type: "success" | "info";
}

export function useBundleBuilder() {
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>(() => {
    const saved = localStorage.getItem("wyze_bundle_selected_items");
    return saved ? JSON.parse(saved) : DEFAULT_SELECTED_ITEMS;
  });

  const [activeVariants, setActiveVariants] = useState<Record<string, string>>(
    () => {
      const saved = localStorage.getItem("wyze_bundle_active_variants");
      return saved ? JSON.parse(saved) : DEFAULT_ACTIVE_VARIANTS;
    },
  );

  // Step state: 1, 2, 3, or 4
  const [activeStep, setActiveStep] = useState<number>(1);

 
  const [toast, setToast] = useState<ToastState | null>(null);

  
  const [isMobileSummaryOpen, setIsMobileSummaryOpen] =
    useState<boolean>(false);


  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [toast]);


  useEffect(() => {
    const otherSensorsCount = selectedItems
      .filter((item) => {
        const prod = products.find((p) => p.id === item.productId);
        return prod?.stepId === 3 && prod.id !== "sensor-hub";
      })
      .reduce((sum, item) => sum + item.quantity, 0);

    const hubItem = selectedItems.find(
      (item) => item.productId === "sensor-hub",
    );
    const hubQty = hubItem?.quantity || 0;

    if (otherSensorsCount > 0 && hubQty === 0) {

      setSelectedItems((prev) => [
        ...prev.filter((item) => item.productId !== "sensor-hub"),
        { productId: "sensor-hub", quantity: 1 },
      ]);
    } else if (otherSensorsCount === 0 && hubQty > 0) {
  
      setSelectedItems((prev) =>
        prev.filter((item) => item.productId !== "sensor-hub"),
      );
    }
  }, [selectedItems]);


  const handleActiveVariantChange = (productId: string, variantId: string) => {
    setActiveVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  };


  const handleUpdateQuantity = (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => {
    const qty = Math.max(0, newQty);
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;

    if (prod.stepId === 2) {
      setToast({
        message:
          qty > 0
            ? `${prod.title} plan selected`
            : `${prod.title} plan removed`,
        type: "info",
      });
    } else {
      setToast({
        message:
          qty === 0
            ? `${prod.title} removed from your system`
            : `${prod.title} quantity updated to ${qty}`,
        type: "info",
      });
    }

    if (prod.stepId === 2) {
      if (qty > 0) {
        setSelectedItems((prev) => {
          const rest = prev.filter((item) => {
            const p = products.find((pr) => pr.id === item.productId);
            return p?.stepId !== 2;
          });
          return [...rest, { productId, quantity: 1 }];
        });
      } else {
        
        setSelectedItems((prev) => {
          const rest = prev.filter((item) => {
            const p = products.find((pr) => pr.id === item.productId);
            return p?.stepId !== 2;
          });
          return [...rest, { productId: "plan-none", quantity: 1 }];
        });
      }
      return;
    }

   
    setSelectedItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === productId && item.variantId === variantId,
      );

      if (existingIdx > -1) {
        const copy = [...prev];
        if (qty === 0) {
          copy.splice(existingIdx, 1);
        } else {
          copy[existingIdx] = { ...copy[existingIdx], quantity: qty };
        }
        return copy;
      } else if (qty > 0) {
        return [...prev, { productId, variantId, quantity: qty }];
      }
      return prev;
    });
  };


  const handleSave = () => {
    localStorage.setItem(
      "wyze_bundle_selected_items",
      JSON.stringify(selectedItems),
    );
    localStorage.setItem(
      "wyze_bundle_active_variants",
      JSON.stringify(activeVariants),
    );
    setToast({
      message: "System saved successfully!",
      type: "success",
    });
  };

  const handleReset = () => {
    localStorage.removeItem("wyze_bundle_selected_items");
    localStorage.removeItem("wyze_bundle_active_variants");
    setSelectedItems(DEFAULT_SELECTED_ITEMS);
    setActiveVariants(DEFAULT_ACTIVE_VARIANTS);
    setActiveStep(1);
    setToast({
      message:
        "System has been restored to the default high-fidelity design specifications.",
      type: "info",
    });
  };

  const getSelectedCountForStep = (stepId: number): number => {
    
    if (stepId === 2) {
      const activePlan = selectedItems.find((item) => {
        const prod = products.find((p) => p.id === item.productId);
        return prod?.stepId === 2;
      });
      return activePlan && activePlan.productId !== "plan-none" ? 1 : 0;
    }

   
    return products
      .filter((p) => p.stepId === stepId)
      .filter((p) =>
        selectedItems.some(
          (item) => item.productId === p.id && item.quantity > 0,
        ),
      ).length;
  };

  
  const getActiveCartTotal = () => {
    return selectedItems
      .filter((item) => item.quantity > 0)
      .reduce((sum, item) => {
      
        if (item.productId === "cam-pan-v3" && item.quantity === 2) {
          return sum + 47.98;
        }
        const p = products.find((pr) => pr.id === item.productId);
        return sum + (p ? p.priceActive * item.quantity : 0);
      }, 0);
  };

  return {
    selectedItems,
    activeVariants,
    activeStep,
    setActiveStep,
    toast,
    isMobileSummaryOpen,
    setIsMobileSummaryOpen,
    handleActiveVariantChange,
    handleUpdateQuantity,
    handleSave,
    handleReset,
    getSelectedCountForStep,
    getActiveCartTotal,
  };
}
