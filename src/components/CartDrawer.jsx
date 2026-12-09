import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  X,
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { STORE_INFO, assetUrl, formatVND } from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';
import { calculateOrderTotals } from '../utils/checkout';
import PromoCodeField from './PromoCodeField';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  appliedPromos,
  onApplyPromo,
  onRemovePromo,
  onProceedToCheckout,
  onClearCart,
  onNavigateProducts,
}) {
  const [confirmClear, setConfirmClear] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !drawerRef.current || prefersReducedMotion()) return undefined;
    const anim = animate(drawerRef.current, {
      translateY: [12, 0],
      scale: [0.97, 1],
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

  const {
    subtotal,
    discount,
    shippingFee,
    grandTotal,
    appliedPromos: activePromos,
    hasFreeShippingPromo,
    qualifiesForFreeship,
  } = calculateOrderTotals(cartItems, appliedPromos);
  const discountPromoCodes = activePromos
    .filter((promo) => promo.type !== 'freeship')
    .map((promo) => promo.code);
  const remainingForFreeship = Math.max(
    0,
    STORE_INFO.freeshipThreshold - Math.max(0, subtotal - discount)
  );
  const freeshipProgress = Math.min(
    100,
    qualifiesForFreeship
      ? 100
      : Math.round((subtotal / STORE_INFO.freeshipThreshold) * 100)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng HomiPot"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/75 p-3 backdrop-blur-xs sm:p-5"
    >
      <div
        ref={drawerRef}
        onClick={(e) => e.stopPropagation()}
        className="flex h-[min(90vh,800px)] max-h-[calc(100vh-1.5rem)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#E6DACB] bg-[#FAF6F0] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DACB] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
              <h2 className="font-serif text-lg font-bold text-[#231F1B]">
                Giỏ hàng của bạn ({cartItems.reduce((acc, i) => acc + i.quantity, 0)})
              </h2>
          </div>
            <div className="flex items-center gap-2">
              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmClear((value) => !value)}
                  className="cursor-pointer rounded-lg px-2 py-2 text-xs font-semibold text-[#8C5A3C] hover:bg-[#FDF0E6]"
                >
                  Xóa tất cả
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng giỏ hàng"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] text-[#231F1B] hover:bg-[#EFE6D8]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
        </div>

        {confirmClear && cartItems.length > 0 && (
            <div className="flex items-center justify-between gap-3 border-b border-[#F4D0B5] bg-[#FDF0E6] px-5 py-3 text-xs">
              <span className="font-medium text-[#7A492D]">Xóa toàn bộ sản phẩm khỏi giỏ?</span>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="cursor-pointer rounded-lg px-2.5 py-1.5 font-semibold text-[#52483F] hover:bg-white"
                >
                  Giữ lại
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    setConfirmClear(false);
                  }}
                  className="cursor-pointer rounded-lg bg-[#B45309] px-2.5 py-1.5 font-semibold text-white hover:bg-[#92400E]"
                >
                  Xóa giỏ
                </button>
              </div>
            </div>
        )}

        {/* Freeship Progress Bar */}
        <div className="border-b border-[#E6DACB] bg-[#EBF3E8]/70 px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2D5A27]">
            <Truck className="h-4 w-4 shrink-0" aria-hidden="true" />
            {qualifiesForFreeship && cartItems.length > 0 ? (
              <span>Chúc mừng! Đơn hàng của bạn đã được MIỄN PHÍ VẬN CHUYỂN</span>
            ) : cartItems.length === 0 ? (
              <span>Freeship cho đơn từ {formatVND(STORE_INFO.freeshipThreshold)}</span>
            ) : (
              <span>
                Mua thêm <strong>{formatVND(remainingForFreeship)}</strong> để được Miễn phí vận chuyển
              </span>
            )}
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white"
            role="progressbar"
            aria-label="Tiến trình đạt miễn phí vận chuyển"
            aria-valuemin={0}
            aria-valuemax={STORE_INFO.freeshipThreshold}
            aria-valuenow={qualifiesForFreeship ? STORE_INFO.freeshipThreshold : subtotal}
          >
            <div
              className="h-full rounded-full bg-[#2D5A27] transition-all duration-300"
              style={{ width: `${freeshipProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EFE6D8] text-[#8C5A3C]">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-lg font-bold text-[#231F1B]">
                Giỏ hàng đang trống
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#52483F]">
                Hãy chọn một mẫu HomiPot xinh xắn cho góc bàn của bạn.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateProducts();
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
          <div className="max-h-[55%] shrink-0 overflow-y-auto border-t border-[#E6DACB] bg-white px-5 py-4">
            <div className="mb-4">
              <PromoCodeField
                appliedPromos={appliedPromos}
                subtotal={subtotal}
                onApply={onApplyPromo}
                onRemove={onRemovePromo}
              />
            </div>

            {/* Totals Breakdown */}
            <div className="space-y-1.5 border-t border-[#F0E7DB] pt-3 text-sm">
              <div className="flex justify-between text-[#52483F]">
                <span>Tạm tính:</span>
                <span className="font-semibold text-[#231F1B]">{formatVND(subtotal)}</span>
              </div>
              {discountPromoCodes.length > 0 && (
                <div className="flex justify-between text-[#2D5A27]">
                  <span>Giảm giá voucher ({discountPromoCodes.join(', ')}):</span>
                  <span className="font-semibold">-{formatVND(discount)}</span>
                </div>
              )}
              {hasFreeShippingPromo && (
                <div className="flex justify-between text-[#2D5A27]">
                  <span>Ưu đãi vận chuyển (FREESHIP):</span>
                  <span className="font-semibold">Miễn phí</span>
                </div>
              )}
              <div className="flex justify-between text-[#52483F]">
                <span>Phí vận chuyển:</span>
                <span className="font-semibold text-[#2D5A27]">
                  {shippingFee === 0 ? '0đ · Miễn phí' : formatVND(shippingFee)}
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