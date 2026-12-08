import { ZoomIn, Images } from 'lucide-react';
import { PRODUCT_IMAGES, assetUrl } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GallerySection({ onOpenLightbox }) {
  const sectionRef = useScrollReveal({ staggerDelay: 70 });

  return (
    <section ref={sectionRef} id="thu-vien" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase">
              Thư viện thực tế
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
              Thư Viện Hình Ảnh Sản Phẩm HomiPot
            </h2>
            <p className="mt-3 text-base text-[#52483F] sm:text-lg">
              Tổng hợp các mẫu thiết kế và góc chụp thực tế của HomiPot. Bấm vào bất kỳ hình ảnh
              nào để phóng to xem chi tiết.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#DFD2C1] bg-white px-4 py-2 text-xs font-semibold text-[#52483F] sm:self-auto">
            <Images className="h-4 w-4 text-[#2D5A27]" aria-hidden="true" />
            <span>{PRODUCT_IMAGES.length} hình ảnh mẫu</span>
          </div>
        </div>

        {/* Clean Responsive Bento / Grid Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_IMAGES.map((img, idx) => {
            const isFeatureTile = idx === 0 || idx === 5;
            return (
              <button
                key={img.id}
                type="button"
                data-reveal
                onClick={() => onOpenLightbox(img)}
                aria-label={`Xem chi tiết ảnh: ${img.title}`}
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
                    src={assetUrl(img.file)}
                    alt={img.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#231F1B]/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                      {img.tag}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#231F1B] opacity-90 shadow-sm transition-transform duration-200 group-hover:scale-110">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <h3 className="font-serif text-base font-bold text-[#231F1B] group-hover:text-[#2D5A27]">
                    {img.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52483F] sm:text-sm">
                    {img.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
