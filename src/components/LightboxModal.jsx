import { useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCT_IMAGES, assetUrl } from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function LightboxModal({ activeImage, onSelectImage, onClose }) {
  const modalCardRef = useRef(null);

  useEffect(() => {
    if (!activeImage || !modalCardRef.current || prefersReducedMotion()) return undefined;
    const modalAnim = animate(modalCardRef.current, {
      opacity: [0, 1],
      scale: [0.96, 1],
      duration: 240,
      ease: 'outCubic',
    });
    return () => {
      modalAnim.revert();
    };
  }, [activeImage]);

  useEffect(() => {
    if (!activeImage) return undefined;

    const currentIndex = PRODUCT_IMAGES.findIndex((img) => img.file === activeImage.file);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        const prevIdx = currentIndex === 0 ? PRODUCT_IMAGES.length - 1 : currentIndex - 1;
        onSelectImage(PRODUCT_IMAGES[prevIdx]);
      } else if (e.key === 'ArrowRight' && currentIndex !== -1) {
        const nextIdx = currentIndex === PRODUCT_IMAGES.length - 1 ? 0 : currentIndex + 1;
        onSelectImage(PRODUCT_IMAGES[nextIdx]);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage, onClose, onSelectImage]);

  if (!activeImage) return null;

  const currentIndex = PRODUCT_IMAGES.findIndex((img) => img.file === activeImage.file);
  const hasGalleryNav = currentIndex !== -1;

  const showPrev = () => {
    if (!hasGalleryNav) return;
    const prevIdx = currentIndex === 0 ? PRODUCT_IMAGES.length - 1 : currentIndex - 1;
    onSelectImage(PRODUCT_IMAGES[prevIdx]);
  };

  const showNext = () => {
    if (!hasGalleryNav) return;
    const nextIdx = currentIndex === PRODUCT_IMAGES.length - 1 ? 0 : currentIndex + 1;
    onSelectImage(PRODUCT_IMAGES[nextIdx]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={modalCardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#FAF6F0] shadow-2xl"
      >
        {/* Top Close & Counter Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E6DACB] bg-white px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-base font-bold text-[#231F1B] sm:text-lg">
              {activeImage.title}
            </h3>
            {hasGalleryNav && (
              <p className="text-xs font-medium text-[#52483F]">
                Ảnh {currentIndex + 1} / {PRODUCT_IMAGES.length}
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
            src={assetUrl(activeImage.file)}
            alt={activeImage.title}
            className="max-h-[65vh] w-auto max-w-full rounded-2xl object-contain shadow-md"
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

        {/* Caption Bar */}
        {activeImage.caption && (
          <div className="border-t border-[#E6DACB] bg-white px-5 py-3.5 text-sm text-[#52483F]">
            {activeImage.caption}
          </div>
        )}
      </div>
    </div>
  );
}
