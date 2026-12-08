import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { Layers, ZoomIn, CheckCircle2 } from 'lucide-react';
import { ANATOMY_PARTS, PRODUCT_IMAGES, assetUrl } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { prefersReducedMotion } from '../utils/motion';

export default function AnatomySection({ onOpenLightbox }) {
  const [selectedId, setSelectedId] = useState(ANATOMY_PARTS[0].id);
  const sectionRef = useScrollReveal({ staggerDelay: 90 });
  const diagramContainerRef = useRef(null);
  const diagramImgRef = useRef(null);
  const summaryBarRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const activePart = ANATOMY_PARTS.find((p) => p.id === selectedId) || ANATOMY_PARTS[0];

  // Gentle breathing pulse on all anatomy hotspot pins
  useEffect(() => {
    const container = diagramContainerRef.current;
    if (!container || prefersReducedMotion()) return undefined;

    const pinBadges = Array.from(container.querySelectorAll('[data-hotspot-badge]'));
    if (pinBadges.length === 0) return undefined;

    const pulseAnim = animate(pinBadges, {
      scale: [1, 1.1],
      duration: 1350,
      delay: stagger(180),
      ease: 'inOutSine',
      alternate: true,
      loop: true,
    });

    return () => {
      pulseAnim.revert();
    };
  }, []);

  // Smooth transition when switching between the 4 parts
  useEffect(() => {
    if (!hasInteractedRef.current) {
      hasInteractedRef.current = true;
      return undefined;
    }
    if (prefersReducedMotion()) return undefined;

    const anims = [];
    if (diagramImgRef.current) {
      anims.push(
        animate(diagramImgRef.current, {
          opacity: [0.55, 1],
          scale: [0.985, 1],
          duration: 300,
          ease: 'outCubic',
        })
      );
    }
    if (summaryBarRef.current) {
      anims.push(
        animate(summaryBarRef.current, {
          opacity: [0.5, 1],
          translateY: [8, 0],
          duration: 280,
          ease: 'outCubic',
        })
      );
    }

    return () => {
      anims.forEach((a) => a.revert());
    };
  }, [selectedId]);

  const handleZoomCurrent = () => {
    const matched = PRODUCT_IMAGES.find((img) => img.file === activePart.imageFile);
    onOpenLightbox(
      matched || {
        file: activePart.imageFile,
        title: activePart.title,
        caption: activePart.description,
      }
    );
  };

  return (
    <section
      ref={sectionRef}
      id="cau-tao"
      className="border-y border-[#E6DACB] bg-[#F3ECE1]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8C5A3C] uppercase ring-1 ring-[#DFD2C1]">
            Chi tiết cấu tạo
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
            Khám Phá 4 Bộ Phận Của HomiPot
          </h2>
          <p className="mt-3 text-base text-[#52483F] sm:text-lg">
            Bấm vào từng điểm đánh dấu trên ảnh hoặc chọn thẻ bộ phận bên cạnh để xem chi tiết vai
            trò và vật liệu cấu thành.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Interactive Visual Diagram with Hotspots */}
          <div data-reveal className="lg:col-span-6">
            <div
              ref={diagramContainerRef}
              className="rounded-3xl border border-[#DFD2C1] bg-white p-3.5 shadow-sm sm:p-4"
            >
              <div className="relative overflow-hidden rounded-2xl bg-[#FAF6F0]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    ref={diagramImgRef}
                    src={assetUrl(activePart.imageFile)}
                    alt={`${activePart.title} trên mô hình HomiPot`}
                    className="h-full w-full object-cover transition-all duration-300"
                  />
                </div>

                {/* Interactive Hotspot Pins */}
                {ANATOMY_PARTS.map((part) => {
                  const isActive = part.id === activePart.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setSelectedId(part.id)}
                      style={{
                        left: `${part.hotspot.x}%`,
                        top: `${part.hotspot.y}%`,
                      }}
                      aria-label={`Bộ phận ${part.number}: ${part.title}`}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isActive ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 animate-ping rounded-full bg-[#2D5A27]/40"
                        />
                      )}
                      <span
                        data-hotspot-badge
                        className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold shadow-md transition-colors duration-200 ${
                          isActive
                            ? 'border-white bg-[#2D5A27] text-white'
                            : 'border-[#2D5A27] bg-white/95 text-[#231F1B] hover:bg-[#EBF3E8]'
                        }`}
                      >
                        {part.number}
                      </span>
                    </button>
                  );
                })}

                {/* Zoom Action */}
                <button
                  type="button"
                  onClick={handleZoomCurrent}
                  aria-label="Phóng to ảnh cấu tạo"
                  className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#231F1B] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Phóng to</span>
                </button>
              </div>

              {/* Active Hotspot Summary Bar */}
              <div
                ref={summaryBarRef}
                className="mt-4 rounded-2xl border border-[#CFE0C8] bg-[#EBF3E8]/70 p-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2D5A27] uppercase">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Đang chọn: Bộ phận {activePart.number}</span>
                </div>
                <p className="mt-1 font-serif text-lg font-bold text-[#231F1B]">
                  {activePart.title}
                </p>
                <p className="mt-1 text-sm text-[#52483F]">{activePart.material}</p>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Interactive Part Cards */}
          <div className="space-y-3.5 lg:col-span-6">
            {ANATOMY_PARTS.map((part) => {
              const isSelected = part.id === activePart.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  data-reveal
                  onClick={() => setSelectedId(part.id)}
                  aria-pressed={isSelected}
                  className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                    isSelected
                      ? 'border-[#2D5A27] bg-white shadow-md ring-2 ring-[#2D5A27]/15'
                      : 'border-[#E2D5C5] bg-white/80 hover:border-[#8C5A3C]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-200 ${
                        isSelected
                          ? 'bg-[#2D5A27] text-white'
                          : 'bg-[#F3ECE1] text-[#8C5A3C]'
                      }`}
                    >
                      {part.number}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif text-lg font-bold text-[#231F1B]">
                          {part.title}
                        </h3>
                        {isSelected && (
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-[#2D5A27]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-[#8C5A3C]">
                        {part.shortLabel}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#52483F]">
                        {part.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
