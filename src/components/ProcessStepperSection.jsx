import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  ZoomIn,
  CheckCircle2,
  Hammer,
} from 'lucide-react';
import { DIY_STEPS, PRODUCT_IMAGES, assetUrl } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { prefersReducedMotion } from '../utils/motion';

export default function ProcessStepperSection({ onOpenLightbox }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const sectionRef = useScrollReveal({ staggerDelay: 85 });
  const stepPanelRef = useRef(null);
  const stepImgRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const currentStep = DIY_STEPS[currentStepIndex];

  // Smooth directional slide + fade transition when switching steps
  useEffect(() => {
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      return undefined;
    }
    if (prefersReducedMotion()) return undefined;

    const anims = [];
    if (stepPanelRef.current) {
      anims.push(
        animate(stepPanelRef.current, {
          opacity: [0.4, 1],
          translateX: [direction * 18, 0],
          duration: 320,
          ease: 'outCubic',
        })
      );
    }
    if (stepImgRef.current) {
      anims.push(
        animate(stepImgRef.current, {
          opacity: [0.45, 1],
          scale: [0.975, 1],
          duration: 340,
          ease: 'outCubic',
        })
      );
    }

    return () => {
      anims.forEach((a) => a.revert());
    };
  }, [currentStepIndex, direction]);

  const handleSelectStep = (idx) => {
    if (idx === currentStepIndex) return;
    setDirection(idx > currentStepIndex ? 1 : -1);
    setCurrentStepIndex(idx);
  };

  const handlePrev = () => {
    if (currentStepIndex === 0) return;
    setDirection(-1);
    setCurrentStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    if (currentStepIndex === DIY_STEPS.length - 1) return;
    setDirection(1);
    setCurrentStepIndex((prev) => Math.min(DIY_STEPS.length - 1, prev + 1));
  };

  const openStepImage = () => {
    const matched = PRODUCT_IMAGES.find((img) => img.file === currentStep.imageFile);
    onOpenLightbox(
      matched || {
        file: currentStep.imageFile,
        title: `Bước ${currentStep.step} – ${currentStep.title}`,
        caption: currentStep.description,
      }
    );
  };

  return (
    <section
      ref={sectionRef}
      id="quy-trinh"
      className="border-y border-[#E6DACB] bg-[#F3ECE1]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase ring-1 ring-[#CFE0C8]">
            Hướng dẫn từng bước
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
            Quy Trình Thực Hiện 6 Bước
          </h2>
          <p className="mt-3 text-base text-[#52483F] sm:text-lg">
            Theo dõi hướng dẫn chi tiết từng công đoạn từ cắt ghép carton, làm chậu thoát nước đến
            trang trí hoàn thiện sản phẩm.
          </p>
        </div>

        {/* Step Navigation Pills */}
        <div
          role="tablist"
          aria-label="Các bước thực hiện HomiPot"
          data-reveal
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {DIY_STEPS.map((item, idx) => {
            const isActive = idx === currentStepIndex;
            const isCompleted = idx < currentStepIndex;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectStep(idx)}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                  isActive
                    ? 'border-[#2D5A27] bg-[#2D5A27] text-white shadow-md'
                    : isCompleted
                      ? 'border-[#CFE0C8] bg-[#EBF3E8] text-[#231F1B] hover:border-[#2D5A27]'
                      : 'border-[#DFD2C1] bg-white text-[#231F1B] hover:border-[#8C5A3C]/50'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase ${
                      isActive
                        ? 'text-[#CFE0C8]'
                        : isCompleted
                          ? 'text-[#2D5A27]'
                          : 'text-[#8C5A3C]'
                    }`}
                  >
                    Bước {item.step}
                  </span>
                  {isCompleted && (
                    <CheckCircle2 className="h-4 w-4 text-[#2D5A27]" aria-hidden="true" />
                  )}
                </div>
                <span className="mt-1 line-clamp-2 text-sm font-semibold">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Content Card */}
        <div
          data-reveal
          className="mt-6 rounded-3xl border border-[#DFD2C1] bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Step Visual */}
            <div className="lg:col-span-5">
              <div className="group relative overflow-hidden rounded-2xl border border-[#E6DACB] bg-[#FAF6F0]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    ref={stepImgRef}
                    src={assetUrl(currentStep.imageFile)}
                    alt={currentStep.imageAlt}
                    onClick={openStepImage}
                    className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                  <span className="rounded-full bg-[#231F1B]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    Minh họa Bước {currentStep.step}/6
                  </span>
                  <button
                    type="button"
                    onClick={openStepImage}
                    aria-label={`Phóng to ảnh minh họa Bước ${currentStep.step}`}
                    className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-sm transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                  >
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Step Explanation & Controls */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div ref={stepPanelRef}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#F5E8DA] px-3 py-1 text-xs font-bold text-[#7A492D]">
                  <Hammer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Công đoạn {currentStep.step} / 6</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl">
                  Bước {currentStep.step} – {currentStep.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#52483F] sm:text-lg">
                  {currentStep.description}
                </p>

                <div className="mt-6 rounded-2xl border border-[#F0D9BE] bg-[#FDF6ED] p-4">
                  <div className="flex items-start gap-3">
                    <Lightbulb
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold tracking-wide text-[#92400E] uppercase">
                        Mẹo thực hiện đẹp & bền hơn
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#52483F]">
                        {currentStep.tip}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stepper Progress + Prev/Next Buttons */}
              <div className="mt-8 border-t border-[#EFE6D8] pt-5">
                <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE6D8]">
                  <div
                    className="h-full rounded-full bg-[#2D5A27] transition-all duration-300"
                    style={{ width: `${((currentStepIndex + 1) / DIY_STEPS.length) * 100}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentStepIndex === 0}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4C3AE] bg-white px-4 py-2.5 text-sm font-semibold text-[#231F1B] transition-colors duration-200 hover:bg-[#F3ECE1] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Bước trước</span>
                  </button>

                  <span className="text-xs font-medium text-[#52483F]">
                    {currentStepIndex + 1} / {DIY_STEPS.length} bước
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={currentStepIndex === DIY_STEPS.length - 1}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#23471E] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                  >
                    <span>Bước tiếp theo</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
