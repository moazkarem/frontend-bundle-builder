import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, ChevronUp, LucideIcon } from "lucide-react";

interface AccordionStepProps {
  stepNumber: number;
  totalSteps: number;
  title: string;
  icon: LucideIcon;
  isOpen: boolean;
  onToggle: () => void;
  selectedCount: number;
  nextStepName?: string;
  onNext?: () => void;
  children: React.ReactNode;
}

export const AccordionStep: React.FC<AccordionStepProps> = ({
  stepNumber,
  totalSteps,
  title,
  icon: Icon,
  isOpen,
  onToggle,
  selectedCount,
  nextStepName,
  onNext,
  children,
}) => {
  return (
    <div
      id={`accordion-step-${stepNumber}`}
      className={`
  rounded-[10px]
  p-5
  transition-all
  duration-300
  ${isOpen ? "bg-[#EDF4FF]" : "bg-white border-y border-[#1f1f1f5c]"}
`}
    >
      {/* Header Row */}
      <button
        id={`accordion-header-${stepNumber}`}
        type="button"
        onClick={onToggle}
        className="w-full flex flex-col text-left focus:outline-none cursor-pointer group"
      >
        <span className="block text-[10px] font-extrabold tracking-widest text-slate-400 uppercase leading-none pb-3 mb-3 border-b border-[#1f1f1f1a]">
          Step {stepNumber} of {totalSteps}
        </span>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {/* Step Icon */}
            <div className="flex items-center justify-center">
              <Icon
                size={22}
                className={
                  isOpen
                    ? "text-brand-purple stroke-[2.5]"
                    : "text-slate-400 stroke-[2.5]"
                }
              />
            </div>

            <h3 className="font-sans font-extrabold text-slate-900 text-base md:text-lg leading-tight">
              {title}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            {selectedCount > 0 && (
              <span
                id={`selected-count-badge-${stepNumber}`}
                className="text-[11px] font-extrabold text-brand-purple bg-brand-purple/12 px-3 py-1 rounded-full transition-all"
              >
                {selectedCount} selected
              </span>
            )}
            {isOpen ? (
              <ChevronUp size={18} className="text-brand-purple stroke-[2.5]" />
            ) : (
              <ChevronDown
                size={18}
                className="text-slate-400 group-hover:text-slate-600 stroke-[2.5]"
              />
            )}
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pt-5 pb-1">
              {children}

              {onNext && nextStepName && (
                <div className="mt-6 flex justify-center">
                  <button
                    id={`next-step-button-${stepNumber}`}
                    type="button"
                    onClick={onNext}
                    className="flex items-center gap-2
                     bg-white
                      text-brand-purple
                      border border-brand-purple
                       rounded-[7px]
                       text-[18px]
                       font-medium
                       px-6 py-1
                       hover:border-slate-50
                       transition-colors
                       cursor-pointer"
                  >
                    Next: {nextStepName}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
