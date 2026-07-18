import { Product, SelectedItem } from "../../types";
import { useProductCard } from "../../hooks/use-product-card";
import { ProductImage } from "./product-img";
import { ColorVariantSelector } from "./color-variant";
import { QuantityStepper } from "./quantity";
import { PriceDisplay } from "./price-display";

interface ProductCardProps {
  product: Product;
  selectedItems: SelectedItem[];
  activeVariantId: string;
  onActiveVariantChange: (productId: string, variantId: string) => void;
  onUpdateQuantity: (
    productId: string,
    variantId: string | undefined,
    newQty: number,
  ) => void;
  className?: string;
}

export const ProductCard = ({
  product,
  selectedItems,
  activeVariantId,
  onActiveVariantChange,
  onUpdateQuantity,
  className = "",
}: ProductCardProps) => {
  const {
    hasVariants,
    currentVariantQuantity,
    isSelected,
    activeVariantColor,
    getVariantQuantity,
  } = useProductCard({ product, selectedItems, activeVariantId });

  return (
    <div
      id={`product-card-${product.id}`}
      className={`relative flex flex-col lg:flex-row bg-white rounded-[10px] border p-3 transition-all duration-300 ${
        isSelected
          ? "border-brand-purple ring-2 ring-brand-purple/10 shadow-md"
          : "border-slate-200 hover:border-slate-300 hover:shadow-xs"
      } ${className}`}
    >
    
      {product.badge && (
        <span
          id={`badge-${product.id}`}
          className="absolute top-4 left-4 bg-brand-purple text-white text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded-full z-10"
        >
          {product.badge}
        </span>
      )}

      <div className="flex items-center justify-center w-full lg:w-20  mb-4 lg:mb-0 lg:mr-3 shrink-0">
        <ProductImage
          product={product}
          activeVariantColor={activeVariantColor}
        />
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <h4 className="font-sans font-extrabold text-slate-900 text-[14px] leading-tight mb-1">
            {product.title}
          </h4>
          <p className="text-[12px] text-slate-500 font-medium leading-relaxed mb-1.5">
            {product.description}
          </p>
          {product.learnMoreUrl && (
            <a
              href={product.learnMoreUrl}
              target="_blank"
              rel="noreferrer"
              className="text-brand-purple font-bold text-xs hover:underline mb-3 inline-block"
            >
              Learn More
            </a>
          )}
        </div>

        {hasVariants && (
          <ColorVariantSelector
            product={product}
            selectedItems={selectedItems}
            activeVariantId={activeVariantId}
            onActiveVariantChange={onActiveVariantChange}
            getVariantQuantity={getVariantQuantity}
          />
        )}

       
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
          <QuantityStepper
            productId={product.id}
            quantity={currentVariantQuantity}
            onDecrement={() =>
              onUpdateQuantity(
                product.id,
                hasVariants ? activeVariantId : undefined,
                currentVariantQuantity - 1,
              )
            }
            onIncrement={() =>
              onUpdateQuantity(
                product.id,
                hasVariants ? activeVariantId : undefined,
                currentVariantQuantity + 1,
              )
            }
          />

          <PriceDisplay
            productId={product.id}
            priceNormal={product.priceNormal}
            priceActive={product.priceActive}
          />
        </div>
      </div>
    </div>
  );
};
