import { Product, SelectedItem } from '../types';

interface UseProductCardParams {
  product: Product;
  selectedItems: SelectedItem[];
  activeVariantId: string;
}

interface UseProductCardResult {
  hasVariants: boolean;
  currentVariantQuantity: number;
  totalQuantity: number;
  isSelected: boolean;
  activeVariantColor: string | undefined;
  getVariantQuantity: (variantId: string) => number;
}


export function useProductCard({
  product,
  selectedItems,
  activeVariantId,
}: UseProductCardParams): UseProductCardResult {
  const hasVariants = Boolean(product.variants && product.variants.length > 0);


  const currentVariantQuantity =
    selectedItems.find(
      (item) => item.productId === product.id && (!hasVariants || item.variantId === activeVariantId)
    )?.quantity || 0;

  const totalQuantity = selectedItems
    .filter((item) => item.productId === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  const isSelected = totalQuantity > 0;

  const activeVariantColor = hasVariants
    ? product.variants?.find((v) => v.id === activeVariantId)?.colorCode || '#FFFFFF'
    : undefined;

  const getVariantQuantity = (variantId: string): number =>
    selectedItems.find((item) => item.productId === product.id && item.variantId === variantId)
      ?.quantity || 0;

  return {
    hasVariants,
    currentVariantQuantity,
    totalQuantity,
    isSelected,
    activeVariantColor,
    getVariantQuantity,
  };
}