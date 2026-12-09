import { useState } from 'react';
import { Menu, Sprout, X, ShoppingBag, ArrowRight, Phone } from 'lucide-react';
import { STORE_INFO } from '../data/homipotData';
import { APP_TABS } from '../data/navigation';

export default function Navbar({
  activeTab,
  cartCount,
  cartPulseKey,
  onOpenCart,
  onBuyNowClick,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DACB] bg-[#FAF6F0]/92 backdrop-blur-md">
      {/* Subtle Top Store Announcement Bar */}
      <div className="border-b border-[#23471E]/20 bg-[#2D5A27] px-4 py-1.5 text-center text-xs font-medium text-[#EBF3E8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span>Ưu đãi dưới 200K • Freeship đơn từ 300K • Nhập mã HOMIPOT10 giảm đến 50K</span>
          <a
            href={STORE_INFO.phoneHref}
            className="inline-flex cursor-pointer items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-2 hover:text-[#CFE0C8]"
          >
            <Phone className="h-3 w-3" aria-hidden="true" />
            <span>Hotline: {STORE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-1 py-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2D5A27] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-tight text-[#231F1B]">
              HomiPot
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#52483F] sm:block">
              Decor & Chậu Cây Để Bàn
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Điều hướng cửa hàng" className="hidden items-center gap-0.5 lg:flex">
          {APP_TABS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              aria-current={activeTab === item.id ? 'page' : undefined}
              className={`cursor-pointer rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                activeTab === item.id
                  ? 'bg-[#EBF3E8] text-[#2D5A27]'
                  : 'text-[#52483F] hover:bg-[#EFE6D8] hover:text-[#231F1B]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Cart + Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Mở giỏ hàng, hiện có ${cartCount} sản phẩm`}
            className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#DFD2C1] bg-white px-3 text-sm font-semibold text-[#231F1B] shadow-xs transition-all duration-200 hover:border-[#2D5A27]/50 hover:bg-[#EBF3E8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27]"
          >
            <ShoppingBag
              key={cartPulseKey}
              className={`h-4.5 w-4.5 text-[#2D5A27] ${cartPulseKey ? 'animate-bounce' : ''}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Giỏ hàng</span>
            <span
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                cartCount > 0
                  ? 'bg-[#B45309] text-white'
                  : 'bg-[#EFE6D8] text-[#52483F]'
              }`}
            >
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onBuyNowClick}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2D5A27] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#23471E] hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF6F0] sm:px-4"
          >
            <span>{cartCount > 0 ? 'Thanh toán' : 'Mua ngay'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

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
            {APP_TABS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={activeTab === item.id ? 'page' : undefined}
                className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] ${
                  activeTab === item.id
                    ? 'border-[#2D5A27] bg-[#EBF3E8] text-[#2D5A27]'
                    : 'border-[#E8DDD0] bg-white text-[#231F1B] hover:border-[#2D5A27]/40 hover:bg-[#EBF3E8] hover:text-[#2D5A27]'
                }`}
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
