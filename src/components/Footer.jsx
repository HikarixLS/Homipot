import { Sprout, Github, ArrowUp } from 'lucide-react';
import { NAV_LINKS } from '../data/homipotData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E6DACB] bg-[#231F1B] text-[#FAF6F0]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Brand & Slogan */}
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5A27] text-white">
                <Sprout className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                HomiPot
              </span>
            </div>
            <p className="mt-3 font-serif text-base italic text-[#EBD9C6]">
              “Một góc xanh nhỏ – Một cuộc sống thêm tươi mới.”
            </p>
            <p className="mt-2 text-sm text-[#CFC3B4]">
              Hộp đựng đồ kết hợp chậu cây mini từ bìa carton và vật liệu tái chế thân thiện với môi
              trường.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="cursor-pointer rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#EFE6D8] transition-colors duration-200 hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* GitHub & Back to top */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/HikarixLS/Homipot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Mã nguồn GitHub</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Cuộn lên đầu trang"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CFE0C8]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#BFB2A2] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} HomiPot – Dự án sản phẩm tái chế handmade.</p>
          <p>
            Kho lưu trữ:{' '}
            <a
              href="https://github.com/HikarixLS/Homipot"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              github.com/HikarixLS/Homipot
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
