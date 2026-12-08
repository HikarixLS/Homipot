import { useState } from 'react';
import {
  PackageCheck,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronDown,
  Phone,
  Mail,
  Headphones,
} from 'lucide-react';
import { FAQS, STORE_INFO, STORE_POLICIES } from '../data/homipotData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const POLICY_ICONS = {
  PackageCheck,
  ShieldCheck,
  Truck,
  Sparkles,
};

export default function PolicyAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);
  const sectionRef = useScrollReveal({ staggerDelay: 75 });

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="chinh-sach"
      className="border-t border-[#E6DACB] bg-[#FAF6F0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#2D5A27] uppercase">
            Cam kết bán hàng & Hỗ trợ
          </span>
          <h2 className="mt-3 font-serif text-2xl font-bold text-[#231F1B] sm:text-3xl lg:text-4xl">
            Chính Sách Mua Hàng & Câu Hỏi Thường Gặp
          </h2>
          <p className="mt-3 text-base text-[#52483F] sm:text-lg">
            An tâm đặt hàng với chính sách kiểm tra trước khi thanh toán, bảo hành đổi mới 1-1 và
            đội ngũ tư vấn trực tiếp từ HomiPot.
          </p>
        </div>

        {/* 4 Policy Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_POLICIES.map((policy) => {
            const Icon = POLICY_ICONS[policy.iconName] || ShieldCheck;
            return (
              <article
                key={policy.id}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-[#DFD2C1] bg-white p-5 shadow-xs transition-all duration-200 hover:border-[#2D5A27]/45 hover:shadow-sm"
              >
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3E8] text-[#2D5A27]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-base font-bold text-[#231F1B] sm:text-lg">
                    {policy.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52483F]">
                    {policy.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* FAQ Accordion + Store Direct Support Box */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          {/* FAQ Accordion */}
          <div data-reveal className="space-y-3 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-[#DFD2C1] bg-white shadow-xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#FAF6F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
                  >
                    <span className="font-serif text-base font-bold text-[#231F1B]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#2D5A27] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F0E7DB] bg-[#FAF6F0]/60 px-5 py-4 text-sm leading-relaxed text-[#52483F]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Direct Store Support Box */}
          <div data-reveal className="lg:col-span-5">
            <div className="rounded-3xl border border-[#2D5A27]/20 bg-[#2D5A27] p-6 text-white shadow-md sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#EBF3E8] uppercase">
                <Headphones className="h-4 w-4" aria-hidden="true" />
                <span>Hỗ trợ đặt hàng & Tư vấn</span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold">
                Cần Tư Vấn Chọn Mẫu Hoặc Đặt Số Lượng Lớn?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#EBF3E8]/90">
                Liên hệ trực tiếp với cửa hàng HomiPot để được tư vấn mẫu phù hợp không gian, kiểm
                tra tình trạng đơn hàng hoặc đặt quà tặng doanh nghiệp.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={STORE_INFO.phoneHref}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#2D5A27]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-normal text-[#CFE0C8]">
                      Hotline đặt hàng nhanh
                    </span>
                    <span className="text-base font-bold">{STORE_INFO.phoneDisplay}</span>
                  </div>
                </a>

                <a
                  href={STORE_INFO.emailHref}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#2D5A27]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-normal text-[#CFE0C8]">
                      Email chăm sóc khách hàng
                    </span>
                    <span className="text-base font-bold">{STORE_INFO.email}</span>
                  </div>
                </a>
              </div>

              <p className="mt-5 text-xs text-[#CFE0C8]">
                Giờ làm việc: {STORE_INFO.hours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
