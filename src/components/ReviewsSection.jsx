import { Star, BadgeCheck, ShoppingBag } from 'lucide-react';
import { CUSTOMER_REVIEWS, PRODUCTS, assetUrl, formatVND } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ReviewsSection({ onQuickViewProduct }) {
  const sectionRef = useScrollReveal({ staggerDelay: 80 });

  return (
    <section
      ref={sectionRef}
      id="danh-gia"
      className="border-t border-[#E6DACB] bg-[#F3ECE1]/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8C5A3C] uppercase ring-1 ring-[#DFD2C1]">
              Phản hồi thực tế
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
              Khách Hàng Đánh Giá Về HomiPot
            </h2>
            <p className="mt-3 text-base text-[#52483F] sm:text-lg">
              Hơn 1.800 đơn hàng đã được giao đến góc học tập, văn phòng và phòng ngủ trên toàn
              quốc với điểm hài lòng trung bình 4.9/5 sao.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-[#DFD2C1] bg-white px-4 py-2.5 shadow-xs sm:self-auto">
            <div className="flex items-center gap-0.5 text-[#D97706]">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <span className="text-sm font-bold text-[#231F1B]">4.9 / 5.0</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CUSTOMER_REVIEWS.map((review) => {
            const linkedProduct = PRODUCTS.find((p) => p.id === review.productId);

            return (
              <article
                key={review.id}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-[#DFD2C1] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#2D5A27]/35 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#2D5A27] text-sm font-bold text-white">
                        {review.avatarInitials}
                      </span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-serif text-base font-bold text-[#231F1B]">
                            {review.customerName}
                          </h3>
                          <BadgeCheck
                            className="h-4 w-4 text-[#2D5A27]"
                            aria-label="Khách hàng đã mua"
                          />
                        </div>
                        <p className="text-xs text-[#75685C]">
                          {review.location} • {review.date}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-0.5 text-[#D97706]"
                      aria-label={`${review.rating} trên 5 sao`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#52483F] sm:text-base">
                    “{review.comment}”
                  </p>
                </div>

                {/* Purchased Product Strip */}
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0E7DB] pt-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={assetUrl(review.imageFile)}
                      alt={review.productBought}
                      className="h-11 w-14 shrink-0 rounded-lg border border-[#E5D8C8] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#231F1B]">
                        {review.productBought}
                      </p>
                      {linkedProduct && (
                        <p className="text-xs font-semibold text-[#2D5A27]">
                          {formatVND(linkedProduct.salePrice)}
                        </p>
                      )}
                    </div>
                  </div>

                  {linkedProduct && (
                    <button
                      type="button"
                      onClick={() =>
                        onQuickViewProduct(linkedProduct, linkedProduct.variants[0])
                      }
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#231F1B] transition-colors duration-200 hover:border-[#2D5A27] hover:bg-[#EBF3E8] hover:text-[#2D5A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Xem mẫu</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
