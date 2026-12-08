import { PencilRuler, Sprout, Sparkles, LayoutGrid, Recycle } from 'lucide-react';
import { BENEFITS } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  PencilRuler,
  Sprout,
  Sparkles,
  LayoutGrid,
  Recycle,
};

const ACCENT_STYLES = {
  leaf: {
    badgeBg: 'bg-[#EBF3E8] text-[#2D5A27] border-[#CFE0C8]',
    cardHover: 'hover:border-[#2D5A27]/40',
    tag: 'Thiên nhiên & Bền vững',
  },
  kraft: {
    badgeBg: 'bg-[#F5E8DA] text-[#7A492D] border-[#E3C8AE]',
    cardHover: 'hover:border-[#8C5A3C]/45',
    tag: 'Tiện ích bàn học',
  },
  terracotta: {
    badgeBg: 'bg-[#FDF0E6] text-[#B45309] border-[#F4D0B5]',
    cardHover: 'hover:border-[#B45309]/40',
    tag: 'Thẩm mỹ thủ công',
  },
};

export default function BenefitsSection() {
  const sectionRef = useScrollReveal({ staggerDelay: 85 });

  return (
    <section ref={sectionRef} id="cong-dung" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase">
            Giá trị sử dụng
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
            5 Công Dụng Nổi Bật Của HomiPot
          </h2>
          <p className="mt-3 text-base text-[#52483F] sm:text-lg">
            Sự kết hợp thông minh giữa hộp sắp xếp đồ cá nhân và góc cây xanh mini giúp bàn học luôn
            ngăn nắp và tràn đầy sức sống.
          </p>
        </div>

        {/* 6-column Bento Grid: 2 featured cards top + 3 balanced cards bottom */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {BENEFITS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Sprout;
            const style = ACCENT_STYLES[item.accent];
            const isTopFeatured = idx < 2;

            return (
              <article
                key={item.id}
                data-reveal
                className={`group flex flex-col justify-between rounded-2xl border border-[#E5D8C8] bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${style.cardHover} ${item.span} ${
                  isTopFeatured ? 'sm:p-7' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${style.badgeBg} transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-[#75685C]">
                      0{idx + 1} • {style.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-xl font-bold text-[#231F1B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52483F] sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#F0E7DB] pt-4 text-xs font-medium text-[#75685C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2D5A27]" aria-hidden="true" />
                  <span>Thiết kế thủ công gọn nhẹ, dễ bố trí mọi góc bàn</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
