import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  X,
  ShoppingBag,
  Zap,
  Star,
  Ruler,
  Layers,
  Scale,
  ShieldCheck,
  Minus,
  Plus,
} from 'lucide-react';
import { assetUrl, formatVND } from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function QuickViewModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
  onBuyNow,
}) {
  const [selectedVariantId, setSelectedVariantId] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(initialVariant?.id || product.variants[0].id);
    setQuantity(1);
  }, [product, initialVariant]);

  useEffect(() => {
    if (!product || !cardRef.current || prefersReducedMotion()) return undefined;
    const anim = animate(cardRef.current, {
      opacity: [0, 1],
      scale: [0.96, 1],
      duration: 240,
      ease: 'outCubic',
    });
    return () => anim.revert();
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const finalSalePrice = product.salePrice + activeVariant.priceOffset;
  const finalOriginalPrice = product.originalPrice + activeVariant.priceOffset;
  const discountPercent = Math.round(
    ((finalOriginalPrice - finalSalePrice) / finalOriginalPrice) * 100
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết ${product.name}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#DFD2C1] bg-[#FAF6F0] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-white text-[#231F1B] shadow-xs transition-colors hover:bg-[#EFE6D8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
          {/* Product Image */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5D8C8] bg-white">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={assetUrl(product.file)}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="rounded-full bg-[#2D5A27] px-3 py-1 text-xs font-bold text-white">
                  {product.badge}
                </span>
                <span className="rounded-full bg-[#B45309] px-2.5 py-1 text-xs font-bold text-white">
                  -{discountPercent}%
                </span>
              </div>
            </div>

            {/* Technical Specs Box */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[#E5D8C8] bg-white p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8C5A3C]">
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Kích thước</span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#231F1B]">
                  {product.specs.dimensions}
                </p>
              </div>
              <div className="rounded-xl border border-[#E5D8C8] bg-white p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8C5A3C]">
                  <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trọng lượng</span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#231F1B]">{product.specs.weight}</p>
              </div>
              <div className="col-span-2 rounded-xl border border-[#E5D8C8] bg-white p-3">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8C5A3C]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chất liệu hoàn thiện</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#231F1B]">
                  {product.specs.material}
                </p>
              </div>
            </div>
          </div>

          {/* Product Configuration & Order */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-md bg-[#EBF3E8] px-2.5 py-1 font-semibold text-[#2D5A27]">
                  {product.categoryLabel}
                </span>
                <span className="text-[#75685C]">Mã: {product.sku}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-bold text-[#231F1B]">
                {product.name}
              </h3>

              <div className="mt-2 flex items-center gap-3 text-xs text-[#52483F]">
                <span className="inline-flex items-center gap-1 font-bold text-[#231F1B]">
                  <Star
                    className="h-4 w-4 fill-[#D97706] text-[#D97706]"
                    aria-hidden="true"
                  />
                  {product.rating.toFixed(1)}
                </span>
                <span>•</span>
                <span>Đã bán {product.soldCount} sản phẩm</span>
              </div>

              <div className="mt-4 flex items-baseline gap-3 rounded-2xl border border-[#E5D8C8] bg-white px-4 py-3">
                <span className="text-2xl font-bold text-[#2D5A27]">
                  {formatVND(finalSalePrice)}
                </span>
                <span className="text-sm text-[#75685C] line-through">
                  {formatVND(finalOriginalPrice)}
                </span>
                <span className="ml-auto rounded-full bg-[#FDF0E6] px-2.5 py-0.5 text-xs font-bold text-[#B45309]">
                  Tiết kiệm {formatVND(finalOriginalPrice - finalSalePrice)}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#52483F]">
                {product.fullDesc}
              </p>

              {/* Variant Selection */}
              <div className="mt-5">
                <p className="text-xs font-bold tracking-wide text-[#231F1B] uppercase">
                  Chọn kiểu / Phiên bản:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantId(variant.id)}
                        aria-pressed={isSelected}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                          isSelected
                            ? 'border-[#2D5A27] bg-[#EBF3E8] text-[#2D5A27]'
                            : 'border-[#DFD2C1] bg-white text-[#52483F] hover:border-[#8C5A3C]'
                        }`}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Picker */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs font-bold tracking-wide text-[#231F1B] uppercase">
                  Số lượng:
                </span>
                <div className="inline-flex items-center rounded-xl border border-[#DFD2C1] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Giảm số lượng"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#231F1B] transition-colors hover:bg-[#FAF6F0]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#231F1B]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Tăng số lượng"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#231F1B] transition-colors hover:bg-[#FAF6F0]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E6DACB] pt-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2D5A27]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{product.specs.warranty} • Được kiểm hàng trước thanh toán COD</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(product, activeVariant, quantity);
                    onClose();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#2D5A27] bg-white px-4 py-3 text-sm font-semibold text-[#2D5A27] transition-colors hover:bg-[#EBF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Thêm vào giỏ</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBuyNow(product, activeVariant, quantity);
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D5A27] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  <span>Mua ngay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
