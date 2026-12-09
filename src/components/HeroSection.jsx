import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import {
  Tag,
  Truck,
  ShieldCheck,
  ArrowDownRight,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShoppingBag,
  Star,
} from 'lucide-react';
import {
  HERO_SHOWCASE_IDS,
  PRODUCTS,
  STORE_INFO,
  assetUrl,
  formatVND,
} from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function HeroSection({ onOpenLightbox, onBuyProduct, onNavigateProducts }) {
  const showcaseProducts = HERO_SHOWCASE_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id)
  ).filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);
  const currentProduct = showcaseProducts[activeIndex];
  const allVariantPrices = PRODUCTS.flatMap((product) =>
    product.variants.map((variant) => product.salePrice + variant.priceOffset)
  );
  const minPrice = Math.min(...allVariantPrices);
  const maxPrice = Math.max(...allVariantPrices);
  const discountPercent = Math.round(
    ((currentProduct.originalPrice - currentProduct.salePrice) /
      currentProduct.originalPrice) *
      100
  );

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
      translateY: [24, 0],
      duration: 660,
      delay: stagger(85),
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
    setActiveIndex((prev) => (prev === 0 ? showcaseProducts.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === showcaseProducts.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={heroRef}
      id="gioi-thieu"
      className="paper-texture relative overflow-hidden border-b border-[#E6DACB] pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#2D5A27]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C79B74]/18 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Commercial Copy Column */}
        <div className="lg:col-span-6">
          <div
            data-hero-stagger
            className="inline-flex items-center gap-2 rounded-full border border-[#CFE0C8] bg-[#EBF3E8] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#2D5A27] sm:text-sm"
          >
            <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Giá ưu đãi từ {formatVND(minPrice)} • Freeship từ 300K • Đổi trả 1-1</span>
          </div>

          <h1
            data-hero-stagger
            className="mt-5 font-serif text-3xl leading-[1.18] font-bold tracking-tight text-[#231F1B] sm:text-4xl lg:text-[2.75rem]"
          >
            HomiPot – Hộp Đựng Đồ Kết Hợp Chậu Cây Mini Để Bàn
          </h1>

          <p
            data-hero-stagger
            className="mt-4 inline-flex items-start gap-2 rounded-2xl border border-[#E5D5C1] bg-white/85 px-4 py-3 font-serif text-base font-semibold italic text-[#8C5A3C] shadow-xs sm:text-lg"
          >
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>“{STORE_INFO.tagline}”</span>
          </p>

          <p
            data-hero-stagger
            className="mt-5 text-base leading-relaxed text-[#52483F] sm:text-lg"
          >
            Sản phẩm hoàn thiện cao cấp sẵn sàng sử dụng ngay: vừa sắp xếp bút viết, thước, phụ
            kiện gọn gàng, vừa mang sắc xanh dịu mắt đến bàn học, bàn làm việc và phòng ngủ. Các
            mẫu có giá từ{' '}
            <strong className="font-bold text-[#2D5A27]">{formatVND(minPrice)}</strong> đến{' '}
            <strong className="font-bold text-[#2D5A27]">{formatVND(maxPrice)}</strong>.
          </p>

          {/* 2 Primary Conversion CTAs */}
          <div data-hero-stagger className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onNavigateProducts}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#23471E] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] sm:text-base"
            >
              <span>Khám phá các mẫu</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNavigateProducts}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4C3AE] bg-white px-5 py-3 text-sm font-semibold text-[#231F1B] shadow-xs transition-all duration-200 hover:border-[#8C5A3C] hover:bg-[#F3ECE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] sm:text-base"
            >
              <span>Xem bảng giá ưu đãi</span>
            </button>
          </div>

          {/* Commercial Trust Strip */}
          <div
            data-hero-stagger
            className="mt-8 grid grid-cols-1 gap-3 border-t border-[#E6DACB] pt-6 sm:grid-cols-3"
          >
            <div className="rounded-xl bg-white/80 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D5A27]">
                <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Freeship từ 300K</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">Giao nhanh toàn quốc</p>
            </div>
            <div className="rounded-xl bg-white/80 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#8C5A3C]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Kiểm hàng COD</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">Đổi mới 1-1 trong 7 ngày</p>
            </div>
            <div className="rounded-xl bg-white/80 p-3 ring-1 ring-[#E6DACB]">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                <Star className="h-4 w-4 shrink-0 fill-current" aria-hidden="true" />
                <span>4.9 / 5 Đánh giá</span>
              </div>
              <p className="mt-1 text-xs text-[#52483F]">1.800+ đơn đã giao</p>
            </div>
          </div>
        </div>

        {/* Right Featured Product Showcase Column */}
        <div data-hero-stagger className="lg:col-span-6">
          <div
            ref={showcaseFloatRef}
            className="rounded-3xl border border-[#DFD2C1] bg-white p-3.5 shadow-[0_18px_45px_-20px_rgba(72,49,29,0.22)] will-change-transform sm:p-4"
          >
            <div className="group relative overflow-hidden rounded-2xl bg-[#F3ECE1]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  ref={showcaseImgRef}
                  src={assetUrl(currentProduct.file)}
                  alt={currentProduct.name}
                  onClick={() => onOpenLightbox(currentProduct)}
                  className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Top Badges */}
              <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#2D5A27] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                    {currentProduct.badge}
                  </span>
                  <span className="rounded-full bg-[#B45309] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                    -{discountPercent}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(currentProduct)}
                  aria-label={`Phóng to ảnh ${currentProduct.name}`}
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Prev / Next arrows */}
              <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Mẫu sản phẩm trước"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-md transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Mẫu sản phẩm tiếp theo"
                  className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#231F1B] shadow-md transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Product Info & Quick Buy Bar */}
            <div className="mt-3.5 flex flex-col justify-between gap-3 px-1 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#8C5A3C]">
                  {currentProduct.categoryLabel}
                </p>
                <h2 className="truncate font-serif text-base font-bold text-[#231F1B] sm:text-lg">
                  {currentProduct.name}
                </h2>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-lg font-bold text-[#2D5A27]">
                    {formatVND(currentProduct.salePrice)}
                  </span>
                  <span className="text-xs text-[#75685C] line-through">
                    {formatVND(currentProduct.originalPrice)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onBuyProduct(currentProduct, currentProduct.variants[0])}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#B45309] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#92400E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Đặt mẫu này</span>
              </button>
            </div>

            {/* Quick Thumbnail Switcher */}
            <div className="mt-3.5 grid grid-cols-5 gap-2">
              {showcaseProducts.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Xem mẫu: ${item.name}`}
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
                        alt={item.name}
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
