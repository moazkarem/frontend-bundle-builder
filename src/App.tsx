import { MobileCartBar } from "./components/mobile-cart-bar";
import { MobileSummaryDrawer } from "./components/mobile-summary-drawer";
import { ReviewPanel } from "./components/review-panel";
import { Toast } from "./components/Toast";
import { CamerasStep } from "./components/steps/camera-step";
import { PlanStep } from "./components/steps/plan-step";
import { ProtectionStep } from "./components/steps/protection-step";
import { SensorsStep } from "./components/steps/sensor-step";
import { useBundleBuilder } from "./hooks/use-bundle-builder";


export default function App() {
  const {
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
  } = useBundleBuilder();

  return (
    <div className="min-h-screen bg-wyze-bg-light pb-24 md:pb-12 font-sans selection:bg-brand-purple/10 selection:text-brand-purple">
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4-Step Accordion Builder */}
          <div
            id="accordion-builder-panel"
            className="lg:col-span-7 xl:col-span-8 space-y-4"
          >
            <CamerasStep
              isOpen={activeStep === 1}
              onToggle={() => setActiveStep(activeStep === 1 ? 0 : 1)}
              selectedCount={getSelectedCountForStep(1)}
              selectedItems={selectedItems}
              activeVariants={activeVariants}
              onActiveVariantChange={handleActiveVariantChange}
              onUpdateQuantity={handleUpdateQuantity}
              onNext={() => setActiveStep(2)}
            />

            <PlanStep
              isOpen={activeStep === 2}
              onToggle={() => setActiveStep(activeStep === 2 ? 0 : 2)}
              selectedCount={getSelectedCountForStep(2)}
              selectedItems={selectedItems}
              onUpdateQuantity={handleUpdateQuantity}
              onNext={() => setActiveStep(3)}
            />

            <SensorsStep
              isOpen={activeStep === 3}
              onToggle={() => setActiveStep(activeStep === 3 ? 0 : 3)}
              selectedCount={getSelectedCountForStep(3)}
              selectedItems={selectedItems}
              onUpdateQuantity={handleUpdateQuantity}
              onNext={() => setActiveStep(4)}
            />

            <ProtectionStep
              isOpen={activeStep === 4}
              onToggle={() => setActiveStep(activeStep === 4 ? 0 : 4)}
              selectedCount={getSelectedCountForStep(4)}
              selectedItems={selectedItems}
              onUpdateQuantity={handleUpdateQuantity}
            />
          </div>

          {/* Right Column: Live Summary / Review Panel */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
            <ReviewPanel
              selectedItems={selectedItems}
              activeVariants={activeVariants}
              onUpdateQuantity={handleUpdateQuantity}
              onSave={handleSave}
              onReset={handleReset}
            />
          </div>
        </div>
      </main>

      <MobileCartBar
        total={getActiveCartTotal()}
        onReviewClick={() => setIsMobileSummaryOpen(true)}
      />

      <MobileSummaryDrawer
        isOpen={isMobileSummaryOpen}
        onClose={() => setIsMobileSummaryOpen(false)}
        selectedItems={selectedItems}
        activeVariants={activeVariants}
        onUpdateQuantity={handleUpdateQuantity}
        onSave={handleSave}
        onReset={handleReset}
      />

      <Toast toast={toast} />
    </div>
  );
}