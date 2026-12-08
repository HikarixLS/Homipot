import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import {
  Leaf,
  Sprout,
  Recycle,
  ArrowDownRight,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { HERO_SHOWCASE_IDS, PRODUCT_IMAGES, assetUrl } from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function HeroSection({ onOpenLightbox }) {
  const showcaseItems = HERO_SHOWCASE_IDS.map((id) =>
    PRODUCT_IMAGES.find((img) => img.id === id)
  ).filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = showcaseItems[activeIndex];

  const heroRef = useRef(null);
  const showcaseFloatRef = useRef(null);
  const showcaseImgRef = useRef(null);
  const hasMountedRef = useRef(false);

  // Staggered entrance + gentle floating showcase on mount
  useEffect(() => {
    const heroEl = heroRef.current;
    const floatEl = showcaseFloatRef.current;
    if (!heroEl || prefersReducedMotion()) return undefined;

    const staggerTargets = Array.from(heroEl.querySelectorAll('[data-hero-stagger]'));
    const entranceAnim = animate(staggerTargets, {
      opacity: [0, 1],
      translateY: [26, 0],
      duration: 680,
      delay: stagger(90),
      ease: 'outCubic',
      onComplete: () => {
        staggerTargets.forEach((el) => {
          el.style.opacity = '';
          el.style.transform = '';
        });
      },
    });

    let floatAnim = null;
    if (floatEl) {
      floatAnim = animate(floatEl, {
        translateY: [-5, 5],
        duration: 2800,
        delay: 650,
        ease: 'inOutSine',
        alternate: true,
        loop: true,
      });
    }

    return () => {
      entranceAnim.revert();
      if (floatAnim) floatAnim.revert();
      staggerTargets.forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
      });
      if (floatEl) floatEl.style.transform = '';
    };
  }, []);

  // Subtle cross-fade when switching hero product angle
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return undefined;
    }
    const imgEl = showcaseImgRef.current;
    if (!imgEl || prefersReducedMotion()) return undefined;

    const switchAnim = animate(imgEl, {
      opacity: [0.45, 1],
      scale: [0.985, 1],
      duration: 320,
      ease: 'outCubic',
    });

    return () => {
      switchAnim.revert();
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? showcaseItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === showcaseItems.length - 1 ? 0 : prev + 1));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      id="gioi-thieu"
      className="paper-texture relative overflow-hidden border-b border-[#E6DACB] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle organic background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#2D5A27]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C79B74]/18 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-6">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2 rounded-full border border-[#CFE0C8] bg-[#EBF3E8] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#2D5A27] sm:text-sm"
          >
            <Leaf className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Sản phẩm tái chế sáng tạo • Thân thiện môi trường</span>
          </div>

          <h1
            data-hero-stagger
            className="mt-5 font-serif text-3xl leading-[1.2] font-bold tracking-tight text-[#231F1B] sm:text-4xl lg:text-[2.75rem]"
          >
            HomiPot – Hộp Đựng Đồ Kết Hợp Chậu Cây Mini
          </h1>

          <p
            data-hero-stagger
            className="mt-4 inline-flex items-start gap-2 rounded-2xl border border-[#E5D5C1] bg-white/80 px-4 py-3 font-serif text-lg font-semibold italic text-[#8C5A3C] shadow-xs sm:text-xl"
          >
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>“Một góc xanh nhỏ – Một cuộc sống thêm tươi mới.”</span>
          </p>

          <p
            data-hero-stagger
            className="mt-5 text-base leading-relaxed text-[#52483F] sm:text-lg"
          >
            HomiPot là sản phẩm sáng tạo đa năng, kết hợp giữa hộp đựng đồ cá nhân và chậu trồng
            cây mini. Thiết kế hình dáng dễ thương, nhỏ gọn, phù hợp đặt trên bàn học, bàn làm
            việc hoặc trong phòng ngủ. Tận dụng bìa carton và đồ dùng tái chế để vừa sắp xếp đồ
            dùng gọn gàng, vừa mang thiên nhiên đến gần hơn với cuộc sống.
          </p>

          {/* Key Actions */}
          <div data-hero-stagger className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('quy-trinh')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#23471E] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] sm:text-base"
            >
              <span>Hướng dẫn tự làm 6 bước</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('cau-tao')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4C3AE] bg-white px-5 py-3 text-sm font-semibold text-[#231F1B] shadow-xs transition-all duration-200 hover:border-[#8C5A3C] hover:bg-[#F3ECE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] sm:text-base"
            >
              <span>Khám phá cấu tạo 4 phần</span>
            </button>
          </div>

          {/* Quick Trust / Craft Ethos Strip */}
          <div
            data-hero-stagger
            className="mt-8 grid grid-cols-3 gap-3 border-t border-[#E6DACB] pt-6"
          >
            <div className="rounded-xl bg-white/75 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D5A27]">
                <Recycle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Tái chế xanh</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">Carton & nhựa cũ</p>
            </div>
            <div className="rounded-xl bg-white/75 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8C5A3C]">
                <Sprout className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>2 trong 1</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">Đựng đồ & trồng cây</p>
            </div>
            <div className="rounded-xl bg-white/75 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                <Leaf className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Độ bền 1–2 năm</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">Dễ sửa & thay mới</p>
            </div>
          </div>
        </div>

        {/* Right Visual Showcase Column */}
        <div data-hero-stagger className="lg:col-span-6">
          <div
            ref={showcaseFloatRef}
            className="rounded-3xl border border-[#DFD2C1] bg-white p-3.5 shadow-[0_18px_45px_-20px_rgba(72,49,29,0.22)] will-change-transform sm:p-4"
          >
            <div className="group relative overflow-hidden rounded-2xl bg-[#F3ECE1]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  ref={showcaseImgRef}
                  src={assetUrl(currentImage.file)}
                  alt={currentImage.title}
                  onClick={() => onOpenLightbox(currentImage)}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Top-left tag & Top-right zoom button */}
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#231F1B]/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                  {currentImage.tag}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(currentImage)}
                  aria-label={`Phóng to ảnh ${currentImage.title}`}
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Prev / Next arrows on main showcase */}
              <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Ảnh sản phẩm trước"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-md transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Ảnh sản phẩm tiếp theo"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-md transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Caption Bar */}
            <div className="mt-3.5 flex flex-col gap-1 px-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-base font-semibold text-[#231F1B] sm:text-lg">
                  {currentImage.title}
                </h2>
                <span className="shrink-0 text-xs font-medium text-[#52483F]">
                  {activeIndex + 1} / {showcaseItems.length}
                </span>
              </div>
              <p className="text-sm text-[#52483F]">{currentImage.caption}</p>
            </div>

            {/* Quick Thumbnail Switcher */}
            <div className="mt-3.5 grid grid-cols-5 gap-2">
              {showcaseItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Xem góc chụp: ${item.title}`}
                    aria-pressed={isActive}
                    className={`group cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                      isActive
                        ? 'border-[#2D5A27] ring-2 ring-[#2D5A27]/20'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1]">
                      <img
                        src={assetUrl(item.file)}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
