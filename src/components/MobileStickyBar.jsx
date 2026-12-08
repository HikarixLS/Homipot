import { ShoppingBag, Zap } from 'lucide-react';
import { formatVND } from '../data/homipotData';

export default function MobileStickyBar({ cartCount, cartSubtotal, onOpenCart, onQuickAction }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#DFD2C1] bg-white/95 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(35,31,27,0.2)] backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenCart}
          className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3 py-2 text-left transition-colors hover:bg-[#EFE6D8]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#EBF3E8] text-[#2D5A27]">
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B45309] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </span>
          <div>
            <p className="text-[11px] font-medium text-[#52483F]">
              {cartCount > 0 ? `${cartCount} sản phẩm` : 'Giỏ hàng trống'}
            </p>
            <p className="text-xs font-bold text-[#2D5A27]">
              {cartCount > 0 ? formatVND(cartSubtotal) : 'Từ 149.000đ'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onQuickAction}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D5A27] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#23471E]"
        >
          <Zap className="h-4 w-4" aria-hidden="true" />
          <span>{cartCount > 0 ? 'Thanh toán ngay' : 'Chọn mẫu & Đặt ngay'}</span>
        </button>
      </div>
    </div>
  );
}
