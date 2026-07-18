import { useState } from "react";

import { SelectedItem } from "../types";
import { products } from "../data/products";

import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img3.png";
import img4 from "../assets/images/img4.png";
import img5 from "../assets/images/img5.png";

const PRODUCT_IMAGES: Record<string, string> = {
  v4: img1,
  pan: img2,
  floodlight: img3,
  doorbell: img4,
  battery: img5,
};

// Step IDs: 1: Cameras, 2: Plan, 3: Sensors, 4: Accessories
const CATEGORY_ORDER = [1, 3, 4, 2] as const;

const CATEGORY_NAMES: Record<number, string> = {
  1: "CAMERAS",
  2: "PLAN",
  3: "SENSORS",
  4: "ACCESSORIES",
};

interface CategoryGroup {
  stepId: number;
  name: string;
  items: SelectedItem[];
}

export function getProductImage(imageType: string): string {
  return PRODUCT_IMAGES[imageType] ?? img1;
}

export function useReviewPanel(selectedItems: SelectedItem[]) {
  const [checkoutStatus, setCheckoutStatus] = useState<"idle" | "success">(
    "idle",
  );

  const getItemPrice = (
    productId: string,
    quantity: number,
  ): { normal: number; active: number } => {
    if (productId === "cam-pan-v3" && quantity === 2) {
      return { normal: 57.98, active: 47.98 };
    }

    const p = products.find((prod) => prod.id === productId);
    if (!p) return { normal: 0, active: 0 };

    return {
      normal: p.priceNormal * quantity,
      active: p.priceActive * quantity,
    };
  };

  const activeSelectedItems = selectedItems.filter(
    (item) => item.quantity > 0,
  );

  let totalNormal = 0;
  let totalActive = 0;

  activeSelectedItems.forEach((item) => {
    const { normal, active } = getItemPrice(item.productId, item.quantity);
    totalNormal += normal;
    totalActive += active;
  });

  const totalSavings = totalNormal - totalActive;

  const planItem = activeSelectedItems.find((item) => {
    const prod = products.find((p) => p.id === item.productId);
    return prod?.stepId === 2 && item.productId !== "plan-none";
  });
  const planMonthly = planItem
    ? getItemPrice(planItem.productId, 1).active
    : null;

  const categoryGroups: CategoryGroup[] = CATEGORY_ORDER.map((stepId) => {
    const items = activeSelectedItems.filter((item) => {
      const prod = products.find((p) => p.id === item.productId);
      return prod?.stepId === stepId;
    });
    return { stepId, name: CATEGORY_NAMES[stepId], items };
  }).filter((group) => group.items.length > 0);

  const handleCheckout = () => {
    setCheckoutStatus("success");
    setTimeout(() => setCheckoutStatus("idle"), 4000);
  };

  return {
    checkoutStatus,
    activeSelectedItems,
    categoryGroups,
    totalNormal,
    totalActive,
    totalSavings,
    planMonthly,
    getItemPrice,
    handleCheckout,
  };
}