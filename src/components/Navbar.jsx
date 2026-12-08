import { useState } from 'react';
import { Menu, Sprout, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/homipotData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DACB] bg-[#FAF6F0]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#gioi-thieu"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('gioi-thieu');
          }}
          className="group flex cursor-pointer items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5A27] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-[#231F1B]">
              HomiPot
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#52483F] sm:block">
              Tái chế xanh thủ công
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-[#52483F] transition-colors duration-200 hover:bg-[#EFE6D8] hover:text-[#231F1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <a
            href="#quy-trinh"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('quy-trinh');
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2D5A27] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#23471E] hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0]"
          >
            <span>Xem cách làm</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DFD2C1] bg-white text-[#231F1B] transition-colors duration-200 hover:bg-[#F3ECE1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-[#E6DACB] bg-[#FAF6F0] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="cursor-pointer rounded-xl border border-[#E8DDD0] bg-white px-3.5 py-2.5 text-sm font-medium text-[#231F1B] transition-colors duration-200 hover:border-[#2D5A27]/40 hover:bg-[#EBF3E8] hover:text-[#2D5A27] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
