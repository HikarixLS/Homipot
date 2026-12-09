import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import {
  ShoppingBag,
  Zap,
  Eye,
  Star,
  Tag,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORIES,
  HERO_SHOWCASE_IDS,
  PRODUCTS,
  assetUrl,
  formatVND,
} from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { prefersReducedMotion } from '../utils/motion';

const BADGE_CLASSES = {
  leaf: 'bg-[#2D5A27] text-white',
  terracotta: 'bg-[#B45309] text-white',
  amber: 'bg-[#92400E] text-white',
};

export default function ShopSection({
  onAddToCart,
  onBuyNow,
  onQuickView,
  mode = 'products',
  onNavigateProducts,
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedVariants, setSelectedVariants] = useState(() => {
    const initial = {};
    PRODUCTS.forEach((p) => {
      initial[p.id] = p.variants[0].id;
    });
    return initial;
  });

  const sectionRef = useScrollReveal({ staggerDelay: 70 });
  const gridRef = useRef(null);
  const hasFilteredRef = useRef(false);

  const modeProducts =
    mode === 'featured'
      ? PRODUCTS.filter((product) => HERO_SHOWCASE_IDS.includes(product.id))
      : mode === 'combos'
        ? PRODUCTS.filter((product) => product.category === 'combo')
        : PRODUCTS;
  const filteredProducts = modeProducts.filter((product) => {
    if (mode === 'products' && activeCategory !== 'all' && product.category !== activeCategory) {
      return false;
    }
    if (mode === 'products' && !product.name.toLocaleLowerCase('vi').includes(search.trim().toLocaleLowerCase('vi'))) {
      return false;
    }
    const activeVariantId = selectedVariants[product.id] || product.variants[0].id;
    const activeVariant =
      product.variants.find((variant) => variant.id === activeVariantId) || product.variants[0];
    const price = product.salePrice + activeVariant.priceOffset;
    if (minPrice !== '' && price < Number(minPrice)) return false;
    if (maxPrice !== '' && price > Number(maxPrice)) return false;
    return true;
  });

  // Smooth card re-entry animation when switching category filter
  useEffect(() => {
    if (!hasFilteredRef.current) {
      hasFilteredRef.current = true;
      return undefined;
    }
    const gridEl = gridRef.current;
    if (!gridEl || prefersReducedMotion()) return undefined;

    const cards = Array.from(gridEl.querySelectorAll('[data-product-card]'));
    if (cards.length === 0) return undefined;

    const filterAnim = animate(cards, {
      opacity: [0, 1],
      translateY: [16, 0],
      duration: 380,
      delay: stagger(55),
      ease: 'outCubic',
      onComplete: () => {
        cards.forEach((c) => {
          c.style.opacity = '';
          c.style.transform = '';
        });
      },
    });

    return () => {
      filterAnim.revert();
      cards.forEach((c) => {
        c.style.opacity = '';
        c.style.transform = '';
      });
    };
  }, [activeCategory]);

  const handleSelectVariant = (productId, variantId) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id={mode === 'featured' ? 'san-pham-noi-bat' : mode === 'combos' ? 'combo-goi-y' : 'san-pham'}
      className="bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          data-reveal
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Gian hàng chính thức HomiPot</span>
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
              {mode === 'featured'
                ? 'Sản Phẩm Nổi Bật'
                : mode === 'combos'
                  ? 'Combo Quà Tặng HomiPot'
                  : 'Chọn Kiểu Dáng & Bảng Giá Ưu Đãi'}
            </h2>
            <p className="mt-3 text-base text-[#52483F] sm:text-lg">
              {mode === 'featured'
                ? 'Khám phá những mẫu được yêu thích, chọn phiên bản phù hợp và thêm vào giỏ hàng chỉ với một chạm.'
                : mode === 'combos'
                  ? 'Các gói quà tặng và combo có sẵn từ bộ sưu tập sản phẩm HomiPot.'
                  : 'Tìm kiếm theo tên, lọc danh mục và khoảng giá để chọn mẫu phù hợp với góc bàn của bạn.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-2xl border border-[#F0D9BE] bg-[#FDF6ED] px-4 py-2.5 text-xs font-semibold text-[#92400E] lg:self-auto">
            <Tag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{mode === 'combos' ? 'Gợi ý quà tặng • Nhập HOMIPOT10 giảm đến 50.000đ' : 'Mã HOMIPOT10 giảm 10% tối đa 50.000đ'}</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        {mode === 'products' && <div
          role="tablist"
          aria-label="Lọc theo dòng sản phẩm HomiPot"
          data-reveal
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const count =
              cat.id === 'all'
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                  isActive
                    ? 'border-[#2D5A27] bg-[#2D5A27] text-white shadow-sm'
                    : 'border-[#DFD2C1] bg-white text-[#231F1B] hover:border-[#2D5A27]/40 hover:bg-[#EBF3E8]/60'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-[#F3ECE1] text-[#7A492D]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>}

        {mode === 'products' && (
          <div className="mt-5 grid gap-3 rounded-2xl border border-[#E5D8C8] bg-white p-4 sm:grid-cols-[minmax(0,1fr)_180px_180px]">
            <label className="text-xs font-semibold text-[#52483F]">
              Tìm theo tên sản phẩm
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ví dụ: Zen Cube"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3 text-sm font-normal text-[#231F1B] focus:border-[#2D5A27] focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold text-[#52483F]">
              Giá từ (đ)
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                placeholder="Không giới hạn"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3 text-sm font-normal text-[#231F1B] focus:border-[#2D5A27] focus:outline-none"
              />
            </label>
            <label className="text-xs font-semibold text-[#52483F]">
              Giá đến (đ)
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                placeholder="Không giới hạn"
                className="mt-1.5 min-h-11 w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3 text-sm font-normal text-[#231F1B] focus:border-[#2D5A27] focus:outline-none"
              />
            </label>
          </div>
        )}

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product) => {
            const activeVariantId = selectedVariants[product.id] || product.variants[0].id;
            const activeVariant =
              product.variants.find((v) => v.id === activeVariantId) || product.variants[0];

            const finalSalePrice = product.salePrice + activeVariant.priceOffset;
            const finalOriginalPrice = product.originalPrice + activeVariant.priceOffset;
            const discountPercent = Math.round(
              ((finalOriginalPrice - finalSalePrice) / finalOriginalPrice) * 100
            );

            return (
              <article
                key={product.id}
                data-reveal
                data-product-card
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5D8C8] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#2D5A27]/45 hover:shadow-md"
              >
                <div>
                  {/* Image Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1]">
                    <img
                      src={assetUrl(product.file)}
                      alt={product.name}
                      onClick={() => onQuickView(product, activeVariant)}
                      className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Badges */}
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs ${
                          BADGE_CLASSES[product.badgeTone] || BADGE_CLASSES.leaf
                        }`}
                      >
                        {product.badge}
                      </span>
                      <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold text-[#B45309] shadow-xs">
                        -{discountPercent}%
                      </span>
                    </div>

                    {/* Quick View Pill */}
                    <button
                      type="button"
                      onClick={() => onQuickView(product, activeVariant)}
                      aria-label={`Xem nhanh ${product.name}`}
                      className="absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#231F1B] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#2D5A27]" aria-hidden="true" />
                      <span>Xem nhanh</span>
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-4.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#8C5A3C]">
                        {product.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#52483F]">
                        <Star
                          className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]"
                          aria-hidden="true"
                        />
                        {product.rating.toFixed(1)} ({product.soldCount})
                      </span>
                    </div>

                    <h3
                      onClick={() => onQuickView(product, activeVariant)}
                      className="mt-1.5 cursor-pointer font-serif text-lg font-bold leading-snug text-[#231F1B] transition-colors group-hover:text-[#2D5A27]"
                    >
                      {product.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52483F] sm:text-sm">
                      {product.shortDesc}
                    </p>

                    {/* Variant Picker */}
                    <div className="mt-3.5">
                      <p className="text-[11px] font-semibold tracking-wide text-[#75685C] uppercase">
                        Chọn phiên bản:
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {product.variants.map((variant) => {
                          const isSelected = variant.id === activeVariant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() => handleSelectVariant(product.id, variant.id)}
                              aria-pressed={isSelected}
                              className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                                isSelected
                                  ? 'border-[#2D5A27] bg-[#EBF3E8] font-semibold text-[#2D5A27]'
                                  : 'border-[#E5D8C8] bg-[#FAF6F0] text-[#52483F] hover:border-[#8C5A3C]'
                              }`}
                            >
                              {variant.label}
                            </button>
                          );
                        })}
                      </div>
                      {filteredProducts.length === 0 && (
                        <p className="mt-8 rounded-2xl border border-[#DFD2C1] bg-white p-8 text-center text-[#52483F]">
                          Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa hoặc khoảng giá khác.
                        </p>
                      )}
                      {mode === 'featured' && (
                        <div className="mt-8 text-center">
                          <button
                            type="button"
                            onClick={onNavigateProducts}
                            className="cursor-pointer rounded-xl border border-[#2D5A27] bg-white px-5 py-3 text-sm font-semibold text-[#2D5A27] hover:bg-[#EBF3E8]"
                          >
                            Xem toàn bộ sản phẩm
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Price + Actions Footer */}
                <div className="border-t border-[#F0E7DB] bg-[#FAF6F0]/60 p-4.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-bold text-[#2D5A27]">
                        {formatVND(finalSalePrice)}
                      </span>
                      <span className="text-xs text-[#75685C] line-through">
                        {formatVND(finalOriginalPrice)}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-[#8C5A3C]">
                      Sẵn hàng
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(product, activeVariant, 1)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#2D5A27] bg-white px-3 py-2 text-xs font-semibold text-[#2D5A27] transition-colors duration-200 hover:bg-[#EBF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Thêm vào giỏ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onBuyNow(product, activeVariant, 1)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2D5A27] px-3 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                    >
                      <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Mua ngay</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
