interface PriceDisplayProps {
  productId: string;
  priceNormal: number;
  priceActive: number;
}


export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  productId,
  priceNormal,
  priceActive,
}) => {
  const hasDiscount = priceNormal !== priceActive;

  return (
    <div className="text-right">
      {hasDiscount && (
        <div
          id={`price-compare-${productId}`}
          className="text-sm text-red-500 line-through font-extrabold font-mono leading-none mb-1"
        >
          ${priceNormal.toFixed(2)}
        </div>
      )}
      <div
        id={`price-active-${productId}`}
        className="text-sm md:text-[12px] md:font-bold font-extrabold text-slate-900 font-mono leading-none"
      >
        ${priceActive.toFixed(2)}
      </div>
    </div>
  );
};