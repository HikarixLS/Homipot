import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import {
  CheckCircle2,
  Copy,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import {
  STORE_INFO,
  assetUrl,
  formatVND,
  normalizePromoCodes,
} from '../data/homipotData';
import {
  calculateOrderTotals,
  createOrderCode,
  formatOrderForCopy,
  isValidVietnamesePhone,
  normalizeVietnamesePhone,
} from '../utils/checkout';
import { prefersReducedMotion } from '../utils/motion';
import PromoCodeField from './PromoCodeField';

const PAYMENT_METHODS = {
  cod: 'Thanh toán khi nhận hàng (COD)',
  vietqr: 'Chuyển khoản ngân hàng',
};

function makeQrUrl(orderCode, amount) {
  const transferInfo = `HOMIPOT|${orderCode}|${amount}|DEMO`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    transferInfo
  )}`;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  appliedPromos,
  onApplyPromo,
  onRemovePromo,
  onOrderSuccess,
  orderHistory,
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errorMsg, setErrorMsg] = useState('');
  const [copyMessage, setCopyMessage] = useState('');
  const [orderResult, setOrderResult] = useState(null);
  const [orderCode, setOrderCode] = useState('');
  const cardRef = useRef(null);
  const orderHistoryRef = useRef(orderHistory);
  orderHistoryRef.current = orderHistory;

  useEffect(() => {
    if (!isOpen) return;
    setOrderResult(null);
    setErrorMsg('');
    setCopyMessage('');
    setOrderCode(createOrderCode(orderHistoryRef.current));
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !cardRef.current || prefersReducedMotion()) return undefined;
    const anim = animate(cardRef.current, {
      opacity: [0, 1],
      scale: [0.97, 1],
      duration: 240,
      ease: 'outCubic',
    });
    return () => anim.revert();
  }, [isOpen, orderResult]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeItems = orderResult ? orderResult.items : items;
  const totals = orderResult
    ? {
        subtotal: orderResult.subtotal,
        discount: orderResult.discount,
        shippingFee: orderResult.shippingFee,
        grandTotal: orderResult.total,
        appliedPromos: [],
        hasFreeShippingPromo: false,
      }
    : calculateOrderTotals(activeItems, appliedPromos);
  const orderPromoCodes = orderResult
    ? normalizePromoCodes(orderResult.promoCodes ?? orderResult.promoCode)
    : [];
  const discountPromoCodes = totals.appliedPromos
    .filter((promo) => promo.type !== 'freeship')
    .map((promo) => promo.code);
  const qrUrl = makeQrUrl(orderCode, totals.grandTotal);

  const handleSubmit = (event) => {
    event.preventDefault();
    const normalizedPhone = normalizeVietnamesePhone(phone);
    if (!fullName.trim() || !address.trim()) {
      setErrorMsg('Vui lòng nhập họ tên và địa chỉ nhận hàng.');
      return;
    }
    if (!isValidVietnamesePhone(normalizedPhone)) {
      setErrorMsg('Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.');
      return;
    }
    if (activeItems.length === 0) {
      setErrorMsg('Giỏ hàng đang trống. Vui lòng chọn sản phẩm trước khi đặt hàng.');
      return;
    }

    const order = {
      orderCode,
      createdAt: new Date().toISOString(),
      fullName: fullName.trim(),
      phone: normalizedPhone,
      address: address.trim(),
      note: note.trim(),
      paymentMethod,
      items: activeItems.map((item) => ({ ...item })),
      promoCode: appliedPromos.join(', '),
      promoCodes: appliedPromos,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shippingFee: totals.shippingFee,
      total: totals.grandTotal,
    };

    setErrorMsg('');
    setOrderResult(order);
    onOrderSuccess(order);
  };

  const handleCopyOrder = async () => {
    const copyText = formatOrderForCopy(orderResult);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API is not available in this browser.');
      }
      await navigator.clipboard.writeText(copyText);
      setCopyMessage('Đã sao chép thông tin đơn hàng.');
    } catch (error) {
      console.error('Unable to copy the order receipt.', error);
      setCopyMessage('Không thể sao chép tự động. Vui lòng chọn và sao chép nội dung bên dưới.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={orderResult ? 'Biên lai đơn hàng HomiPot' : 'Thanh toán đơn hàng HomiPot'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1613]/80 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        ref={cardRef}
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#DFD2C1] bg-[#FAF6F0] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E6DACB] bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2.5">
            {orderResult ? (
              <CheckCircle2 className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
            )}
            <h2 className="font-serif text-lg font-bold text-[#231F1B] sm:text-xl">
              {orderResult ? 'Đặt hàng thành công' : 'Thông tin thanh toán'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng thanh toán"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] text-[#231F1B] hover:bg-[#EFE6D8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {orderResult ? (
          <div className="p-5 sm:p-8">
            <div className="mx-auto max-w-3xl">
              <div className="rounded-3xl border border-[#CFE0C8] bg-white p-5 text-center shadow-xs sm:p-8">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF3E8] text-[#2D5A27]">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-bold tracking-wider text-[#2D5A27] uppercase">
                  Mã đơn hàng
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl">
                  {orderResult.orderCode}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52483F]">
                  Cảm ơn {orderResult.fullName}! Shop sẽ liên hệ qua số {orderResult.phone} để
                  xác nhận đơn hàng.
                </p>

                <div className="mt-6 grid gap-5 text-left sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E5D8C8] bg-[#FAF6F0] p-4">
                    <h4 className="font-semibold text-[#231F1B]">Thông tin nhận hàng</h4>
                    <p className="mt-2 flex gap-2 text-sm text-[#52483F]">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A27]" aria-hidden="true" />
                      {orderResult.phone}
                    </p>
                    <p className="mt-1 flex gap-2 text-sm text-[#52483F]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A27]" aria-hidden="true" />
                      {orderResult.address}
                    </p>
                    {orderResult.note && (
                      <p className="mt-2 text-sm text-[#75685C]">Ghi chú: {orderResult.note}</p>
                    )}
                  </div>
                  <div className="rounded-2xl border border-[#E5D8C8] bg-[#FAF6F0] p-4">
                    <h4 className="font-semibold text-[#231F1B]">Sản phẩm đã đặt</h4>
                    <div className="mt-2 space-y-2">
                      {orderResult.items.map((item) => (
                        <div key={item.key} className="flex justify-between gap-3 text-sm">
                          <span className="min-w-0 text-[#52483F]">
                            {item.name} × {item.quantity}
                          </span>
                          <strong className="shrink-0 text-[#231F1B]">
                            {formatVND(item.unitPrice * item.quantity)}
                          </strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 rounded-2xl bg-[#EBF3E8] p-4 text-sm">
                  <div className="flex justify-between gap-3 text-[#52483F]">
                    <span>Tạm tính</span><span>{formatVND(orderResult.subtotal)}</span>
                  </div>
                  <div className="flex justify-between gap-3 text-[#2D5A27]">
                    <span>
                      {orderPromoCodes.length > 0
                        ? `Giảm giá (${orderPromoCodes.join(', ')})`
                        : 'Giảm giá voucher'}
                    </span>
                    <span>{orderResult.discount > 0 ? '-' : ''}{formatVND(orderResult.discount)}</span>
                  </div>
                  <div className="flex justify-between gap-3 text-[#52483F]">
                    <span>Phí vận chuyển</span>
                    <span>{orderResult.shippingFee === 0 ? 'Miễn phí' : formatVND(orderResult.shippingFee)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#CFE0C8] pt-2 font-bold text-[#2D5A27]">
                    <span>Tổng thanh toán</span><span>{formatVND(orderResult.total)}</span>
                  </div>
                  <p className="flex items-center gap-2 pt-1 text-left text-xs text-[#52483F]">
                    <CreditCard className="h-4 w-4 shrink-0 text-[#2D5A27]" aria-hidden="true" />
                    {PAYMENT_METHODS[orderResult.paymentMethod]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyOrder}
                  className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#2D5A27] bg-white px-5 py-2.5 text-sm font-semibold text-[#2D5A27] hover:bg-[#EBF3E8]"
                >
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Sao chép thông tin đơn hàng
                </button>
                {copyMessage && (
                  <p role="status" className="mt-2 text-xs font-medium text-[#2D5A27]">
                    {copyMessage}
                  </p>
                )}
                <details className="mt-4 text-left">
                  <summary className="cursor-pointer text-xs font-semibold text-[#75685C]">
                    Xem nội dung đơn hàng để sao chép thủ công
                  </summary>
                  <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap rounded-xl bg-[#FAF6F0] p-3 text-xs text-[#52483F]">
                    {formatOrderForCopy(orderResult)}
                  </pre>
                </details>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-[#52483F]">
                <a href={STORE_INFO.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-[#2D5A27] hover:underline">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {STORE_INFO.phoneDisplay}
                </a>
                <a href={STORE_INFO.emailHref} className="inline-flex items-center gap-1.5 font-semibold text-[#8C5A3C] hover:underline">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {STORE_INFO.email}
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 w-full cursor-pointer rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white hover:bg-[#23471E]"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#231F1B] uppercase">
                  Thông tin người nhận
                </p>
                <label htmlFor="checkout-name" className="mt-3 block text-sm font-semibold text-[#231F1B]">
                  Họ và tên *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Ví dụ: Nguyễn Minh Anh"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-3 text-sm focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-semibold text-[#231F1B]">
                  Số điện thoại *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(event) => {
                    setPhone(event.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="10 chữ số, bắt đầu bằng 0"
                  aria-describedby="checkout-phone-hint"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-3 text-sm focus:border-[#2D5A27] focus:outline-none"
                />
                <p id="checkout-phone-hint" className="mt-1 text-xs text-[#75685C]">
                  Ví dụ: 0912345678
                </p>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-semibold text-[#231F1B]">
                  Địa chỉ nhận hàng chi tiết *
                </label>
                <textarea
                  id="checkout-address"
                  required
                  autoComplete="street-address"
                  rows={2}
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    setErrorMsg('');
                  }}
                  placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-3 text-sm focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-note" className="block text-sm font-semibold text-[#231F1B]">
                  Ghi chú đơn hàng (tùy chọn)
                </label>
                <textarea
                  id="checkout-note"
                  rows={2}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-white px-3.5 py-3 text-sm focus:border-[#2D5A27] focus:outline-none"
                />
              </div>

              <fieldset>
                <legend className="text-xs font-bold tracking-wide text-[#231F1B] uppercase">
                  Phương thức thanh toán
                </legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-3 text-left ${
                      paymentMethod === 'cod'
                        ? 'border-[#2D5A27] bg-[#EBF3E8] ring-1 ring-[#2D5A27]'
                        : 'border-[#DFD2C1] bg-white hover:border-[#8C5A3C]'
                    }`}
                  >
                    <Truck className="h-5 w-5 shrink-0 text-[#2D5A27]" aria-hidden="true" />
                    <span className="text-xs font-bold text-[#231F1B]">Thanh toán khi nhận (COD)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    aria-pressed={paymentMethod === 'vietqr'}
                    className={`flex min-h-16 cursor-pointer items-center gap-3 rounded-xl border p-3 text-left ${
                      paymentMethod === 'vietqr'
                        ? 'border-[#2D5A27] bg-[#EBF3E8] ring-1 ring-[#2D5A27]'
                        : 'border-[#DFD2C1] bg-white hover:border-[#8C5A3C]'
                    }`}
                  >
                    <QrCode className="h-5 w-5 shrink-0 text-[#8C5A3C]" aria-hidden="true" />
                    <span className="text-xs font-bold text-[#231F1B]">Chuyển khoản ngân hàng</span>
                  </button>
                </div>
                {paymentMethod === 'vietqr' && (
                  <div className="mt-3 grid items-center gap-4 rounded-2xl border border-[#DFD2C1] bg-white p-4 sm:grid-cols-[180px_1fr]">
                    <img
                      src={qrUrl}
                      alt={`Mã QR minh họa cho đơn ${orderCode}`}
                      className="mx-auto h-[180px] w-[180px] rounded-lg border border-[#E6DACB] bg-white p-1"
                    />
                    <div className="text-sm text-[#52483F]">
                      <p><strong className="text-[#231F1B]">Ngân hàng:</strong> MB Bank (mẫu)</p>
                      <p className="mt-1"><strong className="text-[#231F1B]">Số tài khoản:</strong> 0000000000 (mẫu)</p>
                      <p className="mt-1"><strong className="text-[#231F1B]">Chủ tài khoản:</strong> HOMIPOT STORE (mẫu)</p>
                      <p className="mt-1"><strong className="text-[#231F1B]">Số tiền:</strong> {formatVND(totals.grandTotal)}</p>
                      <p className="mt-1"><strong className="text-[#231F1B]">Nội dung:</strong> HOMIPOT {orderCode.replace('#HP-', '')}</p>
                      <p className="mt-2 rounded-lg bg-[#FDF0E6] p-2 text-xs text-[#92400E]">
                        Thông tin và QR chỉ để minh họa, chưa phải tài khoản nhận tiền thực tế.
                      </p>
                    </div>
                  </div>
                )}
              </fieldset>

              {errorMsg && (
                <p role="alert" className="rounded-xl bg-[#FDF0E6] px-3.5 py-2.5 text-sm font-semibold text-red-700">
                  {errorMsg}
                </p>
              )}
            </div>

            <div className="h-fit rounded-2xl border border-[#DFD2C1] bg-white p-4 sm:p-5 lg:col-span-5 lg:sticky lg:top-20">
              <h3 className="font-serif text-lg font-bold text-[#231F1B]">
                Tóm tắt đơn hàng ({activeItems.reduce((sum, item) => sum + item.quantity, 0)} món)
              </h3>
              <div className="mt-3 max-h-52 space-y-2.5 overflow-y-auto pr-1">
                {activeItems.map((item) => (
                  <div key={item.key} className="flex items-center gap-3 rounded-xl border border-[#F0E7DB] bg-[#FAF6F0]/70 p-2.5">
                    <img src={assetUrl(item.file)} alt={item.name} className="h-12 w-14 shrink-0 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#231F1B]">{item.name}</p>
                      <p className="truncate text-[11px] text-[#75685C]">{item.variantLabel} × {item.quantity}</p>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-[#2D5A27]">{formatVND(item.unitPrice * item.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-[#F0E7DB] pt-4">
                <PromoCodeField
                  appliedPromos={appliedPromos}
                  subtotal={totals.subtotal}
                  onApply={onApplyPromo}
                  onRemove={onRemovePromo}
                />
              </div>

              <div className="mt-4 space-y-2 border-t border-[#F0E7DB] pt-3 text-sm">
                <div className="flex justify-between text-[#52483F]">
                  <span>Tạm tính</span><span>{formatVND(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#2D5A27]">
                  <span>
                    Giảm giá voucher
                    {discountPromoCodes.length > 0
                      ? ` (${discountPromoCodes.join(', ')})`
                      : ''}
                  </span>
                  <span>{totals.discount > 0 ? '-' : ''}{formatVND(totals.discount)}</span>
                </div>
                {totals.hasFreeShippingPromo && (
                  <div className="flex justify-between text-[#2D5A27]">
                    <span>Mã FREESHIP</span><span>Đã áp dụng</span>
                  </div>
                )}
                <div className="flex justify-between text-[#52483F]">
                  <span>Phí vận chuyển</span>
                  <span className="font-semibold text-[#2D5A27]">
                    {totals.shippingFee === 0 ? '0đ · Miễn phí' : formatVND(totals.shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#F0E7DB] pt-3 font-bold text-[#2D5A27]">
                  <span className="font-serif text-base">Tổng thanh toán</span>
                  <span className="text-xl">{formatVND(totals.grandTotal)}</span>
                </div>
              </div>

              <p className="mt-3 break-all text-[11px] text-[#75685C]">Mã đơn dự kiến: {orderCode}</p>
              <button
                type="submit"
                className="mt-4 min-h-12 w-full cursor-pointer rounded-xl bg-[#2D5A27] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                Hoàn tất đặt hàng · {formatVND(totals.grandTotal)}
              </button>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#52483F]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#2D5A27]" aria-hidden="true" />
                <span><Phone className="mr-1 inline h-3 w-3" aria-hidden="true" />{STORE_INFO.phoneDisplay}</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
