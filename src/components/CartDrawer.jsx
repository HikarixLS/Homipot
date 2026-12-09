import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  X,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Truck,
  Tag,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  STORE_INFO,
  PROMO_CODES,
  findPromoCode,
  calculatePromoDiscount,
  assetUrl,
  formatVND,
} from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  appliedPromo,
  onApplyPromo,
  onProceedToCheckout,
}) {
  const [promoInput, setPromoInput] = useState(appliedPromo || '');
  const [promoError, setPromoError] = useState('');
  const drawerRef = useRef(null);

  useEffect(() => {
    setPromoInput(appliedPromo || '');
  }, [appliedPromo]);

  useEffect(() => {
    if (!isOpen || !drawerRef.current || prefersReducedMotion()) return undefined;
    const anim = animate(drawerRef.current, {
      translateX: [40, 0],
      opacity: [0.5, 1],
      duration: 260,
      ease: 'outCubic',
    });
    return () => anim.revert();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const activePromo = findPromoCode(appliedPromo);
  const discount = calculatePromoDiscount(appliedPromo, subtotal);
  const afterDiscount = Math.max(0, subtotal - discount);
  const qualifiesFreeship = afterDiscount >= STORE_INFO.freeshipThreshold;
  const shippingFee =
    cartItems.length === 0 ? 0 : qualifiesFreeship ? 0 : STORE_INFO.standardShippingFee;
  const grandTotal = afterDiscount + shippingFee;
  const remainingForFreeship = Math.max(0, STORE_INFO.freeshipThreshold - afterDiscount);
  const freeshipProgress = Math.min(
    100,
    Math.round((afterDiscount / STORE_INFO.freeshipThreshold) * 100)
  );

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      onApplyPromo('');
      setPromoError('');
      return;
    }

    const matched = findPromoCode(code);
    if (!matched) {
      const availableCodes = PROMO_CODES.map((p) => p.code).join(', ');
      setPromoError(`Mã chưa hợp lệ. Bạn có thể thử: ${availableCodes}.`);
      return;
    }

    if (subtotal < matched.minOrder) {
      setPromoError(
        `Mã ${matched.code} áp dụng cho đơn từ ${formatVND(matched.minOrder)}.`
      );
      return;
    }

    onApplyPromo(matched.code);
    setPromoError('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng HomiPot"
      onClick={onClose}
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1613]/75 backdrop-blur-xs"
    >
      <div
        ref={drawerRef}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#E6DACB] bg-[#FAF6F0] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DACB] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
            <h2 className="font-serif text-lg font-bold text-[#231F1B]">
              Giỏ hàng của bạn ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] text-[#231F1B] hover:bg-[#EFE6D8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Freeship Progress Bar */}
        <div className="border-b border-[#E6DACB] bg-[#EBF3E8]/70 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2D5A27]">
            <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
            {cartItems.length === 0 ? (
              <span>Freeship toàn quốc cho đơn từ {formatVND(STORE_INFO.freeshipThreshold)}</span>
            ) : qualifiesFreeship ? (
              <span>Chúc mừng! Đơn hàng của bạn đã được MIỄN PHÍ VẬN CHUYỂN</span>
            ) : (
              <span>
                Mua thêm <strong>{formatVND(remainingForFreeship)}</strong> để nhận Freeship toàn
                quốc
              </span>
            )}
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-[#2D5A27] transition-all duration-300"
              style={{ width: `${freeshipProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFE6D8] text-[#8C5A3C]">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-lg font-bold text-[#231F1B]">
                Giỏ hàng đang trống
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#52483F]">
                Hãy chọn ngay một mẫu HomiPot xinh xắn dưới 500.000đ cho góc bàn của bạn.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  const el = document.getElementById('san-pham');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#23471E]"
              >
                <span>Khám phá sản phẩm</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {cartItems.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-[#DFD2C1] bg-white p-3.5 shadow-xs"
                >
                  <img
                    src={assetUrl(item.file)}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl border border-[#E5D8C8] object-cover"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-serif text-sm font-bold text-[#231F1B]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#8C5A3C]">
                          {item.variantLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Xóa ${item.name} khỏi giỏ`}
                        className="cursor-pointer rounded-lg p-1 text-[#75685C] transition-colors hover:bg-[#FDF0E6] hover:text-[#B45309]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-[#DFD2C1] bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                          aria-label="Giảm số lượng"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#231F1B] hover:bg-[#EFE6D8]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#231F1B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                          aria-label="Tăng số lượng"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#231F1B] hover:bg-[#EFE6D8]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#2D5A27]">
                        {formatVND(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Promo & Summary Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#E6DACB] bg-white px-5 py-4">
            {/* Promo Code Form */}
            <form onSubmit={handlePromoSubmit} className="mb-4">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C5A3C]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Nhập mã giảm giá (VD: HOMI10, CHRISTMAS)"
                    className="w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] py-2 pr-3 pl-9 text-xs font-semibold text-[#231F1B] placeholder:font-normal placeholder:text-[#75685C] focus:border-[#2D5A27] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="cursor-pointer rounded-xl border border-[#2D5A27] bg-[#EBF3E8] px-3.5 py-2 text-xs font-bold text-[#2D5A27] transition-colors hover:bg-[#2D5A27] hover:text-white"
                >
                  Áp dụng
                </button>
              </div>
              {promoError && <p className="mt-1.5 text-xs text-[#B45309]">{promoError}</p>}
              {activePromo && discount > 0 && (
                <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2D5A27]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    Đã áp dụng mã {activePromo.code} ({activePromo.badgeText})
                  </span>
                </p>
              )}
              {activePromo && subtotal < activePromo.minOrder && (
                <p className="mt-1.5 text-xs text-[#B45309]">
                  Mua thêm {formatVND(activePromo.minOrder - subtotal)} để áp dụng mã{' '}
                  {activePromo.code}.
                </p>
              )}
            </form>

            {/* Totals Breakdown */}
            <div className="space-y-1.5 border-t border-[#F0E7DB] pt-3 text-sm">
              <div className="flex justify-between text-[#52483F]">
                <span>Tạm tính:</span>
                <span className="font-semibold text-[#231F1B]">{formatVND(subtotal)}</span>
              </div>
              {discount > 0 && activePromo && (
                <div className="flex justify-between text-[#2D5A27]">
                  <span>Ưu đãi ({activePromo.code}):</span>
                  <span className="font-semibold">-{formatVND(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#52483F]">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold text-[#2D5A27]">
                  {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#F0E7DB] pt-2.5">
                <span className="font-serif text-base font-bold text-[#231F1B]">
                  Tổng thanh toán:
                </span>
                <span className="text-xl font-bold text-[#2D5A27]">
                  {formatVND(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
            >
              <span>Tiến hành đặt hàng</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}