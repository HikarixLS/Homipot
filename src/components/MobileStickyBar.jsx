import { ArrowRight, ShoppingBag } from 'lucide-react';
import { APP_TABS } from '../data/navigation';
import { formatVND } from '../data/homipotData';

export default function MobileStickyBar({
  activeTab,
  cartCount,
  cartSubtotal,
  onOpenCart,
  onQuickAction,
  onNavigate,
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFD2C1] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(35,31,27,0.2)] backdrop-blur-md lg:hidden">
      {cartCount > 0 && (
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3 px-3 py-2">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex min-w-0 cursor-pointer items-center gap-2 rounded-xl px-2 py-1 text-left"
          >
            <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EBF3E8] text-[#2D5A27]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B45309] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[11px] text-[#52483F]">{cartCount} sản phẩm</span>
              <strong className="block text-xs text-[#2D5A27]">{formatVND(cartSubtotal)}</strong>
            </span>
          </button>
          <button
            type="button"
            onClick={onQuickAction}
            className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2D5A27] px-3 py-2 text-xs font-semibold text-white"
          >
            Thanh toán <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <nav aria-label="Điều hướng chính trên di động" className="mx-auto grid max-w-lg grid-cols-5 border-t border-[#F0E7DB]">
        {APP_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 px-1 text-[10px] font-semibold transition-colors ${
                isActive ? 'text-[#2D5A27]' : 'text-[#75685C] hover:text-[#231F1B]'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 ${isActive ? 'stroke-[2.5]' : ''}`} aria-hidden="true" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
