import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  X,
  CheckCircle2,
  Truck,
  QrCode,
  Phone,
  Mail,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import {
  STORE_INFO,
  findPromoCode,
  calculatePromoDiscount,
  assetUrl,
  formatVND,
} from '../data/homipotData';
import { prefersReducedMotion } from '../utils/motion';

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  appliedPromo,
  onOrderSuccess,
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errorMsg, setErrorMsg] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setOrderResult(null);
      setErrorMsg('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !cardRef.current || prefersReducedMotion()) return undefined;
    const anim = animate(cardRef.current, {
      opacity: [0, 1],
      scale: [0.96, 1],
      duration: 240,
      ease: 'outCubic',
    });
    return () => anim.revert();
  }, [isOpen, orderResult]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeItems = orderResult ? orderResult.items : items;
  const subtotal = activeItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const activePromo = findPromoCode(appliedPromo);
  const discount = calculatePromoDiscount(appliedPromo, subtotal);
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee =
    activeItems.length === 0
      ? 0
      : afterDiscount >= STORE_INFO.freeshipThreshold
        ? 0
        : STORE_INFO.standardShippingFee;
  const grandTotal = afterDiscount + shippingFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      setErrorMsg('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }

    const orderCode = `HP-${Math.floor(100000 + Math.random() * 900000)}`;
    const snapshot = {
      orderCode,
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      items: [...items],
      total: grandTotal,
    };

    setErrorMsg('');
    setOrderResult(snapshot);
    onOrderSuccess();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Đặt hàng nhanh HomiPot"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#DFD2C1] bg-[#FAF6F0] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DACB] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
            <h2 className="font-serif text-lg font-bold text-[#231F1B] sm:text-xl">
              {orderResult ? 'Xác Nhận Đặt Hàng Thành Công' : 'Thông Tin Đặt Hàng Nhanh'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ đặt hàng"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] text-[#231F1B] hover:bg-[#EFE6D8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Success View */}
        {orderResult ? (
          <div className="p-6 sm:p-8">
            <div className="rounded-3xl border border-[#CFE0C8] bg-white p-6 text-center shadow-xs sm:p-8">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF3E8] text-[#2D5A27]">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </span>

              <p className="mt-4 text-xs font-bold tracking-wider text-[#2D5A27] uppercase">
                Mã đơn hàng: {orderResult.orderCode}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-bold text-[#231F1B]">
                Cảm ơn {orderResult.fullName} đã đặt hàng tại HomiPot!
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52483F]">
                Đơn hàng của bạn đã được ghi nhận và sẽ được đóng gói giao đến địa chỉ{' '}
                <strong className="text-[#231F1B]">{orderResult.address}</strong>. Nhân viên
                HomiPot sẽ liên hệ qua số <strong className="text-[#231F1B]">{orderResult.phone}</strong>{' '}
                để xác nhận lịch giao hàng.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E5D8C8] bg-[#FAF6F0] p-4 text-left text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-[#52483F]">Phương thức thanh toán:</span>
                  <span className="font-semibold text-[#231F1B]">
                    {orderResult.paymentMethod === 'cod'
                      ? 'Thanh toán khi nhận hàng (COD)'
                      : 'Chuyển khoản VietQR'}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#52483F]">Tổng thanh toán:</span>
                  <span className="text-base font-bold text-[#2D5A27]">
                    {formatVND(orderResult.total)}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 border-t border-[#F0E7DB] pt-5 text-xs text-[#52483F]">
                <a
                  href={STORE_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2D5A27] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hỗ trợ: {STORE_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={STORE_INFO.emailHref}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#8C5A3C] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STORE_INFO.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#2D5A27] px-6 py-3 text-sm font-semibold text-white hover:bg-[#23471E]"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          </div>
        ) : (
          /* Order Form + Summary */
          <form onSubmit={handleSubmit} className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
            {/* Customer Fields */}
            <div className="space-y-4 lg:col-span-7">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-bold tracking-wide text-[#231F1B] uppercase"
                >
                  Họ và tên người nhận *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-2.5 text-sm text-[#231F1B] placeholder:text-[#9A8C7D] focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-bold tracking-wide text-[#231F1B] uppercase"
                >
                  Số điện thoại nhận hàng *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Ví dụ: 09xx xxx xxx"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-2.5 text-sm text-[#231F1B] placeholder:text-[#9A8C7D] focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-bold tracking-wide text-[#231F1B] uppercase"
                >
                  Địa chỉ giao hàng chi tiết *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-2.5 text-sm text-[#231F1B] placeholder:text-[#9A8C7D] focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-note"
                  className="block text-xs font-bold tracking-wide text-[#231F1B] uppercase"
                >
                  Ghi chú đơn hàng (tùy chọn)
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính, gói quà tặng kèm thiệp..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-2 text-sm text-[#231F1B] placeholder:text-[#9A8C7D] focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              {/* Payment Method */}
              <div>
                <p className="text-xs font-bold tracking-wide text-[#231F1B] uppercase">
                  Phương thức thanh toán
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-[#2D5A27] bg-[#EBF3E8] ring-1 ring-[#2D5A27]'
                        : 'border-[#DFD2C1] bg-white hover:border-[#8C5A3C]'
                    }`}
                  >
                    <Truck className="h-5 w-5 shrink-0 text-[#2D5A27]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#231F1B]">Thanh toán khi nhận (COD)</p>
                      <p className="text-[11px] text-[#52483F]">Kiểm tra hàng trước</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    aria-pressed={paymentMethod === 'vietqr'}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-all ${
                      paymentMethod === 'vietqr'
                        ? 'border-[#2D5A27] bg-[#EBF3E8] ring-1 ring-[#2D5A27]'
                        : 'border-[#DFD2C1] bg-white hover:border-[#8C5A3C]'
                    }`}
                  >
                    <QrCode className="h-5 w-5 shrink-0 text-[#8C5A3C]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#231F1B]">Chuyển khoản VietQR</p>
                      <p className="text-[11px] text-[#52483F]">Xác nhận nhanh 24/7</p>
                    </div>
                  </button>
                </div>

                {paymentMethod === 'vietqr' && (
                  <div className="mt-2.5 rounded-xl border border-[#DFD2C1] bg-white p-3 text-xs text-[#52483F]">
                    Chủ TK: <strong className="text-[#231F1B]">HOMIPOT STORE</strong> • Nội dung CK:{' '}
                    <strong className="text-[#2D5A27]">HOMIPOT + SĐT</strong> (Hỗ trợ:{' '}
                    {STORE_INFO.phoneDisplay})
                  </div>
                )}
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-[#FDF0E6] px-3.5 py-2 text-xs font-semibold text-[#B45309]">
                  {errorMsg}
                </p>
              )}
            </div>

            {/* Order Summary Column */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#DFD2C1] bg-white p-4.5 lg:col-span-5">
              <div>
                <h3 className="font-serif text-base font-bold text-[#231F1B]">
                  Tóm tắt đơn hàng ({activeItems.reduce((acc, i) => acc + i.quantity, 0)} món)
                </h3>

                <div className="mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1">
                  {activeItems.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-3 rounded-xl border border-[#F0E7DB] bg-[#FAF6F0]/70 p-2.5"
                    >
                      <img
                        src={assetUrl(item.file)}
                        alt={item.name}
                        className="h-12 w-14 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#231F1B]">{item.name}</p>
                        <p className="truncate text-[11px] text-[#75685C]">
                          {item.variantLabel} × {item.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-bold text-[#2D5A27]">
                        {formatVND(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-1.5 border-t border-[#F0E7DB] pt-3 text-xs sm:text-sm">
                  <div className="flex justify-between text-[#52483F]">
                    <span>Tạm tính:</span>
                    <span className="font-semibold text-[#231F1B]">{formatVND(subtotal)}</span>
                  </div>
                  {discount > 0 && activePromo && (
                    <div className="flex justify-between text-[#2D5A27]">
                      <span>
                        Mã {activePromo.code} ({activePromo.badgeText}):
                      </span>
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
                    <span className="font-serif text-sm font-bold text-[#231F1B] sm:text-base">
                      Tổng thanh toán:
                    </span>
                    <span className="text-xl font-bold text-[#2D5A27]">
                      {formatVND(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                >
                  Hoàn tất đặt hàng ({formatVND(grandTotal)})
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#52483F]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2D5A27]" aria-hidden="true" />
                  <span>
                    Hỗ trợ: {STORE_INFO.phoneDisplay} • {STORE_INFO.email}
                  </span>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}