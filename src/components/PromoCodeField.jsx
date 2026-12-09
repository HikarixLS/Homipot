import { useEffect, useState } from 'react';
import { CheckCircle2, Tag, X } from 'lucide-react';
import { findPromoCode, formatVND, normalizePromoCodes } from '../data/homipotData';

const SUGGESTED_CODES = ['HOMIPOT10', 'GIAM30K', 'FREESHIP'];

export default function PromoCodeField({
  appliedPromos,
  subtotal,
  onApply,
  onRemove,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const activePromos = normalizePromoCodes(appliedPromos).map(findPromoCode);

  useEffect(() => {
    setPromoError('');
  }, [appliedPromos]);

  const applyCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      onApply('');
      setPromoError('');
      return;
    }

    const promo = findPromoCode(code);
    if (!promo) {
      setPromoError(`Mã không hợp lệ. Hãy thử: ${SUGGESTED_CODES.join(', ')}.`);
      return;
    }

    if (activePromos.some((activePromo) => activePromo.code === promo.code)) {
      setPromoError(`Mã ${promo.code} đã được áp dụng.`);
      return;
    }

    if (subtotal < promo.minOrder) {
      setPromoError(
        `Mã ${promo.code} áp dụng cho đơn từ ${formatVND(promo.minOrder)}.`
      );
      return;
    }

    onApply(promo.code);
    setPromoInput('');
    setPromoError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    applyCode(promoInput);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label
          htmlFor="promo-code"
          className="mb-1.5 block text-xs font-bold text-[#231F1B]"
        >
          Mã giảm giá
        </label>
        <div className="flex gap-2">
          <div className="relative min-w-0 flex-1">
            <Tag
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C5A3C]"
              aria-hidden="true"
            />
            <input
              id="promo-code"
              type="text"
              value={promoInput}
              onChange={(event) => setPromoInput(event.target.value)}
              placeholder="Nhập mã giảm giá"
              autoComplete="off"
              className="w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] py-2.5 pr-3 pl-9 text-sm font-semibold text-[#231F1B] placeholder:font-normal placeholder:text-[#75685C] focus:border-[#2D5A27] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="shrink-0 cursor-pointer rounded-xl border border-[#2D5A27] bg-[#EBF3E8] px-3.5 py-2.5 text-xs font-bold text-[#2D5A27] transition-colors hover:bg-[#2D5A27] hover:text-white"
          >
            Áp dụng
          </button>
        </div>
      </form>

      <div className="mt-2 flex flex-wrap gap-1.5">
        {SUGGESTED_CODES.map((code) => {
          const promo = findPromoCode(code);
          const isEligible = subtotal >= promo.minOrder;
          const isApplied = activePromos.some((activePromo) => activePromo.code === code);
          return (
            <button
              key={code}
              type="button"
              onClick={() => applyCode(code)}
              className="cursor-pointer rounded-full border border-[#DFD2C1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#52483F] transition-colors hover:border-[#2D5A27] hover:text-[#2D5A27] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!isEligible || isApplied}
              title={
                isApplied
                  ? 'Mã đã được áp dụng'
                  : isEligible
                    ? promo.badgeText
                    : `Đơn tối thiểu ${formatVND(promo.minOrder)}`
              }
            >
              {isApplied ? `✓ ${code}` : code}
            </button>
          );
        })}
      </div>

      {promoError && (
        <p role="alert" className="mt-2 text-xs font-medium text-red-700">
          {promoError}
        </p>
      )}

      {activePromos.length > 0 && (
        <div className="mt-2 space-y-2">
          {activePromos.map((promo) => (
            <div
              key={promo.code}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#CFE0C8] bg-[#EBF3E8] px-3 py-2 text-xs text-[#2D5A27]"
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {promo.code} · {promo.badgeText}
              </span>
              <button
                type="button"
                onClick={() => {
                  onRemove(promo.code);
                  setPromoError('');
                }}
                aria-label={`Gỡ mã ${promo.code}`}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#2D5A27] hover:bg-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              {subtotal < promo.minOrder && (
                <p className="w-full text-red-700">
                  Đơn hàng chưa đủ mức tối thiểu {formatVND(promo.minOrder)}.
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
