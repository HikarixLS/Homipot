import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { X, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { LOOKBOOK_ITEMS, PRODUCTS, assetUrl, formatVND } from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function LightboxModal({ activeItem, onSelectItem, onClose, onOrderProduct }) {
  const modalCardRef = useRef(null);

  useEffect(() => {
    if (!activeItem || !modalCardRef.current || prefersReducedMotion()) return undefined;
    const modalAnim = animate(modalCardRef.current, {
      opacity: [0, 1],
      scale: [0.96, 1],
      duration: 240,
      ease: 'outCubic',
    });
    return () => {
      modalAnim.revert();
    };
  }, [activeItem]);

  useEffect(() => {
    if (!activeItem) return undefined;

    const currentIndex = LOOKBOOK_ITEMS.findIndex((item) => item.file === activeItem.file);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        const prevIdx = currentIndex === 0 ? LOOKBOOK_ITEMS.length - 1 : currentIndex - 1;
        const prevLook = LOOKBOOK_ITEMS[prevIdx];
        onSelectItem({
          ...prevLook,
          product: PRODUCTS.find((p) => p.id === prevLook.productId) || null,
        });
      } else if (e.key === 'ArrowRight' && currentIndex !== -1) {
        const nextIdx = currentIndex === LOOKBOOK_ITEMS.length - 1 ? 0 : currentIndex + 1;
        const nextLook = LOOKBOOK_ITEMS[nextIdx];
        onSelectItem({
          ...nextLook,
          product: PRODUCTS.find((p) => p.id === nextLook.productId) || null,
        });
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, onClose, onSelectItem]);

  if (!activeItem) return null;

  const matchedProduct =
    activeItem.product ||
    PRODUCTS.find((p) => p.id === activeItem.productId) ||
    PRODUCTS.find((p) => p.file === activeItem.file) ||
    null;

  const displayTitle = matchedProduct ? matchedProduct.name : activeItem.title || activeItem.name;
  const displayCaption = activeItem.caption || activeItem.shortDesc || '';

  const currentIndex = LOOKBOOK_ITEMS.findIndex((item) => item.file === activeItem.file);
  const hasGalleryNav = currentIndex !== -1;

  const showPrev = () => {
    if (!hasGalleryNav) return;
    const prevIdx = currentIndex === 0 ? LOOKBOOK_ITEMS.length - 1 : currentIndex - 1;
    const prevLook = LOOKBOOK_ITEMS[prevIdx];
    onSelectItem({
      ...prevLook,
      product: PRODUCTS.find((p) => p.id === prevLook.productId) || null,
    });
  };

  const showNext = () => {
    if (!hasGalleryNav) return;
    const nextIdx = currentIndex === LOOKBOOK_ITEMS.length - 1 ? 0 : currentIndex + 1;
    const nextLook = LOOKBOOK_ITEMS[nextIdx];
    onSelectItem({
      ...nextLook,
      product: PRODUCTS.find((p) => p.id === nextLook.productId) || null,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={modalCardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#FAF6F0] shadow-2xl"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E6DACB] bg-white px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-base font-bold text-[#231F1B] sm:text-lg">
              {displayTitle}
            </h3>
            {hasGalleryNav && (
              <p className="text-xs font-medium text-[#52483F]">
                Không gian {currentIndex + 1} / {LOOKBOOK_ITEMS.length}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ xem ảnh"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] text-[#231F1B] transition-colors duration-200 hover:bg-[#EFE6D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#231F1B]/5 p-3 sm:p-5">
          <img
            src={assetUrl(activeItem.file)}
            alt={displayTitle}
            className="max-h-[60vh] w-auto max-w-full rounded-2xl object-contain shadow-md"
          />

          {hasGalleryNav && (
            <>
              <button
                type="button"
                onClick={showPrev}
                aria-label="Xem ảnh trước"
                className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#231F1B] shadow-md transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Xem ảnh tiếp theo"
                className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#231F1B] shadow-md transition-transform duration-200 hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Commercial Caption & Order Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#E6DACB] bg-white px-5 py-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            {displayCaption && (
              <p className="text-sm text-[#52483F]">{displayCaption}</p>
            )}
            {matchedProduct && (
              <div className="mt-1.5 flex items-baseline gap-2.5">
                <span className="text-lg font-bold text-[#2D5A27]">
                  {formatVND(matchedProduct.salePrice)}
                </span>
                <span className="text-xs text-[#75685C] line-through">
                  {formatVND(matchedProduct.originalPrice)}
                </span>
                <span className="rounded-md bg-[#EBF3E8] px-2 py-0.5 text-[11px] font-semibold text-[#2D5A27]">
                  {matchedProduct.categoryLabel}
                </span>
              </div>
            )}
          </div>

          {matchedProduct && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderProduct(matchedProduct, matchedProduct.variants[0], 1);
              }}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Đặt mua mẫu này</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
