import { Gift, Tag, Truck } from 'lucide-react';
import { PROMO_CODES, formatVND } from '../data/homipotData';
import ShopSection from './ShopSection';

const DEAL_IDS = ['HOMIPOT10', 'GIAM30K', 'FREESHIP'];
const DEAL_ICONS = { HOMIPOT10: Tag, GIAM30K: Gift, FREESHIP: Truck };

export default function DealsSection({
  onSelectPromo,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) {
  const deals = DEAL_IDS.map((code) => PROMO_CODES.find((promo) => promo.code === code)).filter(Boolean);

  return (
    <>
      <section className="paper-texture border-b border-[#E6DACB] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2D5A27]">
              Ưu đãi dành cho bạn
            </span>
            <h1 className="mt-3 font-serif text-3xl font-bold text-[#231F1B] sm:text-4xl">
              Ưu đãi & Combo quà tặng
            </h1>
            <p className="mt-3 text-[#52483F]">
              Chọn mã giảm giá phù hợp và khám phá các combo HomiPot có sẵn. Mã ưu đãi sẽ được
              dùng chung với giỏ hàng khi bạn thanh toán.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {deals.map((deal) => {
              const Icon = DEAL_ICONS[deal.code];
              return (
                <article
                  key={deal.code}
                  className="flex flex-col justify-between rounded-2xl border border-[#DFD2C1] bg-white p-5 shadow-xs"
                >
                  <div>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3E8] text-[#2D5A27]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#8C5A3C]">
                      {deal.code}
                    </p>
                    <h2 className="mt-1 font-serif text-xl font-bold text-[#231F1B]">
                      {deal.badgeText}
                    </h2>
                    <p className="mt-2 text-sm text-[#52483F]">
                      {deal.minOrder > 0
                        ? `Áp dụng cho đơn hàng từ ${formatVND(deal.minOrder)}.`
                        : 'Áp dụng ngay trong giỏ hàng của bạn.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPromo(deal.code)}
                    className="mt-5 min-h-11 cursor-pointer rounded-xl border border-[#2D5A27] bg-[#EBF3E8] px-4 py-2.5 text-sm font-bold text-[#2D5A27] transition-colors hover:bg-[#2D5A27] hover:text-white"
                  >
                    Sử dụng mã
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <ShopSection
        mode="combos"
        onAddToCart={onAddToCart}
        onBuyNow={onBuyNow}
        onQuickView={onQuickView}
      />
    </>
  );
}
