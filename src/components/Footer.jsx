import {
  Sprout,
  Github,
  ArrowUp,
  Phone,
  Mail,
  Clock,
  Truck,
  QrCode,
} from 'lucide-react';
import { CATEGORIES, NAV_LINKS, STORE_INFO } from '../data/homipotData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E6DACB] bg-[#231F1B] pb-20 text-[#FAF6F0] lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Contact Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5A27] text-white">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                HomiPot Store
              </span>
            </div>
            <p className="mt-3 font-serif text-base italic text-[#EBD9C6]">
              “{STORE_INFO.tagline}”
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CFC3B4]">
              Cửa hàng chính thức phân phối hộp đựng đồ kết hợp chậu cây mini HomiPot hoàn thiện
              cao cấp, thiết kế tinh tế dưới 500.000đ.
            </p>

            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={STORE_INFO.phoneHref}
                className="flex w-fit cursor-pointer items-center gap-2.5 text-[#FAF6F0] transition-colors hover:text-[#CFE0C8]"
              >
                <Phone className="h-4 w-4 text-[#CFE0C8]" aria-hidden="true" />
                <span>
                  Hotline: <strong className="font-bold">{STORE_INFO.phoneDisplay}</strong>
                </span>
              </a>
              <a
                href={STORE_INFO.emailHref}
                className="flex w-fit cursor-pointer items-center gap-2.5 text-[#FAF6F0] transition-colors hover:text-[#CFE0C8]"
              >
                <Mail className="h-4 w-4 text-[#CFE0C8]" aria-hidden="true" />
                <span>
                  Email: <strong className="font-bold">{STORE_INFO.email}</strong>
                </span>
              </a>
              <p className="flex items-center gap-2.5 text-xs text-[#BFB2A2]">
                <Clock className="h-4 w-4 text-[#CFE0C8]" aria-hidden="true" />
                <span>Giờ làm việc: {STORE_INFO.hours}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-bold text-white">Dòng Sản Phẩm</h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#CFC3B4]">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <li key={cat.id}>
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('products');
                    }}
                    className="cursor-pointer transition-colors hover:text-white"
                  >
                    {cat.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Policies, Links & Payment Methods */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-base font-bold text-white">
              Chính Sách & Thanh Toán
            </h3>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id === 'san-pham' ? 'products' : link.id === 'gioi-thieu' ? 'home' : 'about'}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id === 'san-pham' ? 'products' : link.id === 'gioi-thieu' ? 'home' : 'about');
                  }}
                  className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#EFE6D8] transition-colors duration-200 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-[#BFB2A2] uppercase">
                Phương thức thanh toán
              </p>
              <div className="mt-2 flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                  <Truck className="h-3.5 w-3.5 text-[#CFE0C8]" aria-hidden="true" />
                  <span>Thanh toán COD</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
                  <QrCode className="h-3.5 w-3.5 text-[#EBD9C6]" aria-hidden="true" />
                  <span>Chuyển khoản VietQR</span>
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/HikarixLS/Homipot"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white/20"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub HomiPot</span>
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Cuộn lên đầu trang"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors duration-200 hover:bg-white/20"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#BFB2A2] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} HomiPot Store – Sản phẩm decor & cây xanh để bàn.</p>
          <p>
            Hotline: {STORE_INFO.phoneDisplay} • Email: {STORE_INFO.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
