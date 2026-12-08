import {
  Clock,
  Droplets,
  Sprout,
  Sun,
  Brush,
  Wrench,
  ShieldCheck,
} from 'lucide-react';
import { CARE_RULES } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CARE_ICONS = {
  DropletOff: Droplets,
  Sprout,
  Sun,
  Brush,
  Wrench,
};

export default function CareSection() {
  const sectionRef = useScrollReveal({ staggerDelay: 75 });

  return (
    <section
      ref={sectionRef}
      id="bao-quan"
      className="border-t border-[#E6DACB] bg-[#F3ECE1]/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Prominent Lifespan Card */}
          <div data-reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#2D5A27]/20 bg-[#2D5A27] p-7 text-white shadow-md sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#EBF3E8] uppercase">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Hạn sử dụng & Độ bền</span>
                </div>

                <h2 className="mt-5 font-serif text-2xl leading-snug font-bold sm:text-3xl">
                  Thời gian sử dụng dự kiến: 1 – 2 năm
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#EBF3E8]/90 sm:text-base">
                  Do sản phẩm handmade được chế tác từ bìa carton tái chế, nhựa tái chế và cây
                  xanh tự nhiên, HomiPot có thể đồng hành bền bỉ từ 1 đến 2 năm nếu được đặt ở môi
                  trường khô ráo và bảo quản đúng cách.
                </p>
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#CFE0C8]" aria-hidden="true" />
                  <p className="text-xs leading-relaxed text-white/95 sm:text-sm">
                    Điểm cộng của thiết kế thủ công là khả năng sửa chữa cục bộ, thay giấy bọc hoặc
                    thay mới chậu nhựa khi cây lớn mà không cần bỏ cả hộp.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 5 Visual Care Rules */}
          <div className="lg:col-span-7">
            <div data-reveal className="mb-6">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold tracking-wider text-[#8C5A3C] uppercase ring-1 ring-[#DFD2C1]">
                Hướng dẫn bảo quản
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl">
                5 Nguyên Tắc Giữ HomiPot Bền Đẹp
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CARE_RULES.map((rule, idx) => {
                const Icon = CARE_ICONS[rule.iconName] || Sprout;
                const isLast = idx === CARE_RULES.length - 1;
                return (
                  <article
                    key={rule.id}
                    data-reveal
                    className={`flex items-start gap-4 rounded-2xl border border-[#DFD2C1] bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#2D5A27]/40 hover:shadow-sm ${
                      isLast ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF3E8] text-[#2D5A27]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-[#8C5A3C] uppercase">
                        Nguyên tắc 0{idx + 1}
                      </span>
                      <h4 className="mt-0.5 font-serif text-base font-bold text-[#231F1B]">
                        {rule.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52483F]">
                        {rule.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
