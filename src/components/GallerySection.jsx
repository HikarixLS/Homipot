import { ZoomIn, Images, Tag } from 'lucide-react';
import { LOOKBOOK_ITEMS, PRODUCTS, assetUrl, formatVND } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GallerySection({ onOpenLightbox }) {
  const sectionRef = useScrollReveal({ staggerDelay: 70 });

  const handleOpenItem = (lookbookItem) => {
    const matchedProduct = PRODUCTS.find((p) => p.id === lookbookItem.productId);
    onOpenLightbox({
      ...lookbookItem,
      product: matchedProduct || null,
    });
  };

  return (
    <section ref={sectionRef} id="khong-gian" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase">
              Lookbook Không gian thực tế
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
              HomiPot Trong Đời Sống Hàng Ngày
            </h2>
            <p className="mt-3 text-base text-[#52483F] sm:text-lg">
              Chiêm ngưỡng sản phẩm hoàn thiện khi bài trí trên bàn học, góc làm việc và phòng ngủ.
              Bấm vào từng ảnh để xem giá ưu đãi và đặt mua nhanh mẫu tương ứng.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#DFD2C1] bg-white px-4 py-2 text-xs font-semibold text-[#52483F] sm:self-auto">
            <Images className="h-4 w-4 text-[#2D5A27]" aria-hidden="true" />
            <span>{LOOKBOOK_ITEMS.length} góc không gian thực tế</span>
          </div>
        </div>

        {/* Lookbook Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOOKBOOK_ITEMS.map((item, idx) => {
            const isFeatureTile = idx === 0 || idx === 5;
            const linkedProduct = PRODUCTS.find((p) => p.id === item.productId);

            return (
              <button
                key={item.id}
                type="button"
                data-reveal
                onClick={() => handleOpenItem(item)}
                aria-label={`Xem không gian ${item.title}`}
                className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E5D8C8] bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2D5A27]/45 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                  isFeatureTile ? 'sm:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#F3ECE1] ${
                    isFeatureTile ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={assetUrl(item.file)}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#231F1B]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      {item.roomTag}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#231F1B] opacity-90 shadow-sm transition-transform duration-200 group-hover:scale-110">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#231F1B] group-hover:text-[#2D5A27]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52483F] sm:text-sm">
                      {item.caption}
                    </p>
                  </div>

                  {linkedProduct && (
                    <div className="mt-3 flex items-center justify-between border-t border-[#F0E7DB] pt-2.5 text-xs">
                      <span className="inline-flex items-center gap-1 font-medium text-[#8C5A3C]">
                        <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{linkedProduct.name}</span>
                      </span>
                      <span className="shrink-0 font-bold text-[#2D5A27]">
                        {formatVND(linkedProduct.salePrice)}
                      </span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
