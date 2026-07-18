interface QuantityStepperProps {
  productId: string;
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  productId,
  quantity,
  onDecrement,
  onIncrement,
}) => {
  return (
    <div className="flex items-center gap-2">
      <button
        id={`stepper-dec-${productId}`}
        type="button"
        disabled={quantity === 0}
        onClick={onDecrement}
        className="w-7 h-7 flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 active:bg-slate-100 font-extrabold transition disabled:opacity-30 disabled:pointer-events-none text-xs cursor-pointer"
      >
        &minus;
      </button>

      <span
        id={`stepper-qty-${productId}`}
        className="min-w-5 text-center text-xs font-extrabold font-mono text-slate-800"
      >
        {quantity}
      </span>

      <button
        id={`stepper-inc-${productId}`}
        type="button"
        onClick={onIncrement}
        className="w-5 h-5 flex items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 active:bg-slate-100 font-extrabold transition text-xs cursor-pointer"
      >
        &#43;
      </button>
    </div>
  );
};