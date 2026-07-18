import badgImage from "../../assets/images/satification-badge.png";

interface FooterTotalsProps {
  planMonthly: number | null;
  totalNormal: number;
  totalActive: number;
  totalSavings: number;
  checkoutStatus: "idle" | "success";
  saveStatus: "idle" | "saved";
  onCheckout: () => void;
  onSaveForLater: () => void;
}

export const FooterTotals = ({
  planMonthly,
  totalNormal,
  totalActive,
  totalSavings,
  checkoutStatus,
  saveStatus,
  onCheckout,
  onSaveForLater,
}: FooterTotalsProps) => {
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between gap-3 mb-5">
        <img src={badgImage} className="w-20 object-contain" />

        <div className="text-right">
          {planMonthly !== null && planMonthly > 0 && (
            <span className="inline-block text-[12px] py-.5 text-white bg-brand-purple px-2 rounded-sm mb-2">
              as low as ${planMonthly.toFixed(2)}/mo
            </span>
          )}

          <div className="flex items-center justify-end gap-2">
            {totalNormal !== totalActive && (
              <span className="text-[18px] text-neutral-muted line-through">
                ${totalNormal.toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-extrabold text-brand-purple">
              ${totalActive.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {totalSavings > 0 && (
        <p className="text-xs font-bold text-brand-green-dark text-center mb-4">
          Congrats! You're saving ${totalSavings.toFixed(2)} on your security
          bundle!
        </p>
      )}

      <button
        id="checkout-button"
        type="button"
        onClick={onCheckout}
        className="w-full bg-brand-purple hover:bg-brand-purple-hover active:scale-98 text-white h-12 text-lg flex items-center justify-center gap-2 cursor-pointer rounded-sm"
      >
        {checkoutStatus === "success" ? "Order Completed!" : "Checkout"}
      </button>

      <button
        id="save-for-later-button"
        type="button"
        onClick={onSaveForLater}
        className="w-full text-center text-[11px] font-semibold text-neutral-muted hover:text-slate-600 cursor-pointer transition-colors underline"
      >
        {saveStatus === "saved" ? "Saved ✓" : "Save my system for later"}
      </button>
    </div>
  );
};