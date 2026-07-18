import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Info } from "lucide-react";
import type { ToastState } from "../hooks/use-bundle-builder";

interface ToastProps {
  toast: ToastState | null;
}

export const Toast = ({ toast }: ToastProps) => {
  return (
    <div className="fixed z-50 bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 px-4 md:px-0 w-full md:w-auto flex justify-center md:justify-end pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            id="toast-notification"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto flex items-start gap-3 bg-white border border-slate-200 shadow-xs rounded-[10px] px-4 py-3.5 w-full max-w-sm"
          >
            <div
              className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                toast.type === "success"
                  ? "bg-brand-green-light text-brand-green-dark"
                  : "bg-brand-purple-light text-brand-purple"
              }`}
            >
              {toast.type === "success" ? (
                <CheckCircle2 size={18} />
              ) : (
                <Info size={18} />
              )}
            </div>

            <p className="text-[13px] leading-snug text-neutral-body font-medium pt-1">
              {toast.message}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
