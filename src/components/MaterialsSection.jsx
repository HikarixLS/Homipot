import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { Check, CheckCheck, RotateCcw, PackageCheck, ArrowRight } from 'lucide-react';
import { MATERIALS_CHECKLIST } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { prefersReducedMotion } from '../utils/motion';

export default function MaterialsSection() {
  const [checkedIds, setCheckedIds] = useState([]);
  const [lastToggled, setLastToggled] = useState(null);
  const sectionRef = useScrollReveal({ staggerDelay: 60 });
  const itemRefs = useRef({});
  const readyBannerRef = useRef(null);

  const totalCount = MATERIALS_CHECKLIST.length;
  const readyCount = checkedIds.length;
  const progressPercent = Math.round((readyCount / totalCount) * 100);
  const allReady = readyCount === totalCount;

  // Tactile bounce feedback when user ticks/unticks a material item
  useEffect(() => {
    if (!lastToggled || prefersReducedMotion()) return undefined;
    const cardEl = itemRefs.current[lastToggled];
    if (!cardEl) return undefined;

    const bounceAnim = animate(cardEl, {
      scale: [0.975, 1.02, 1],
      duration: 280,
      ease: 'outBack',
    });

    return () => {
      bounceAnim.revert();
    };
  }, [lastToggled, checkedIds]);

  // Smooth reveal when all 9 materials are checked
  useEffect(() => {
    if (!allReady || !readyBannerRef.current || prefersReducedMotion()) return undefined;
    const bannerAnim = animate(readyBannerRef.current, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 360,
      ease: 'outCubic',
    });
    return () => {
      bannerAnim.revert();
    };
  }, [allReady]);

  const toggleItem = (id) => {
    setLastToggled(id);
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    setLastToggled(null);
    setCheckedIds(MATERIALS_CHECKLIST.map((m) => m.id));
  };

  const resetAll = () => {
    setLastToggled(null);
    setCheckedIds([]);
  };

  const scrollToProcess = () => {
    const el = document.getElementById('quy-trinh');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="vat-lieu" className="bg-[#FAF6F0] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#F5E8DA] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7A492D] uppercase">
              Chuẩn bị DIY
            </span>
            <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
              Vật Liệu & Dụng Cụ Cần Dùng
            </h2>
            <p className="mt-3 text-base text-[#52483F] sm:text-lg">
              Đánh dấu từng món đồ đã có sẵn trong danh sách dưới đây để theo dõi tiến độ chuẩn bị
              trước khi bắt tay thực hiện.
            </p>
          </div>

          {/* Interactive Progress Summary Box */}
          <div
            data-reveal
            className="w-full rounded-2xl border border-[#DFD2C1] bg-white p-4 shadow-xs lg:w-96"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#231F1B]">
                <PackageCheck className="h-5 w-5 text-[#2D5A27]" aria-hidden="true" />
                <span>Tiến độ chuẩn bị</span>
              </div>
              <span className="rounded-full bg-[#EBF3E8] px-3 py-0.5 text-xs font-bold text-[#2D5A27]">
                {readyCount} / {totalCount} đã sẵn sàng
              </span>
            </div>

            <div
              role="progressbar"
              aria-valuenow={readyCount}
              aria-valuemin={0}
              aria-valuemax={totalCount}
              aria-label="Tiến độ chuẩn bị vật liệu làm HomiPot"
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#EFE6D8]"
            >
              <div
                className="h-full rounded-full bg-[#2D5A27] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 text-xs">
              <button
                type="button"
                onClick={selectAll}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-semibold text-[#2D5A27] transition-colors duration-200 hover:bg-[#EBF3E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Chọn tất cả</span>
              </button>
              <button
                type="button"
                onClick={resetAll}
                disabled={readyCount === 0}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 font-medium text-[#52483F] transition-colors duration-200 hover:bg-[#F3ECE1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>
        </div>

        {/* Checklist Grid */}
        <div className="mt-9 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {MATERIALS_CHECKLIST.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                data-reveal
                onClick={() => toggleItem(item.id)}
                className={`group flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                  isChecked
                    ? 'border-[#2D5A27]/60 bg-[#EBF3E8]/55 shadow-xs'
                    : 'border-[#E5D8C8] bg-white hover:border-[#8C5A3C]/50 hover:shadow-xs'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all duration-200 ${
                    isChecked
                      ? 'border-[#2D5A27] bg-[#2D5A27] text-white'
                      : 'border-[#CBB9A4] bg-[#FAF6F0] text-transparent group-hover:border-[#2D5A27]'
                  }`}
                >
                  <Check className="h-4 w-4 stroke-[2.5]" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-sm font-bold transition-colors duration-200 sm:text-base ${
                        isChecked ? 'text-[#2D5A27]' : 'text-[#231F1B]'
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="rounded-md bg-[#F3ECE1] px-2 py-0.5 text-[11px] font-medium text-[#7A492D]">
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#52483F]">{item.detail}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* All Ready Banner */}
        {allReady && (
          <div
            ref={readyBannerRef}
            className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#CFE0C8] bg-[#EBF3E8] p-5 sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-serif text-lg font-bold text-[#2D5A27]">
                Đầy đủ nguyên vật liệu! Sẵn sàng chế tạo HomiPot
              </p>
              <p className="mt-0.5 text-sm text-[#355E30]">
                Bạn đã kiểm đủ 9/9 vật liệu và dụng cụ cần thiết. Chuyển sang quy trình 6 bước ngay
                nhé.
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToProcess}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-[#2D5A27] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
            >
              <span>Bắt đầu Bước 1</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
