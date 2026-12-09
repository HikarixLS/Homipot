import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ShopSection from './components/ShopSection';
import BenefitsSection from './components/BenefitsSection';
import AnatomySection from './components/AnatomySection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import PolicyAndFaqSection from './components/PolicyAndFaqSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import MobileStickyBar from './components/MobileStickyBar';
import DealsSection from './components/DealsSection';
import ContactSection from './components/ContactSection';
import { APP_TABS, tabFromHash } from './data/navigation';
import {
  findPromoCode,
  normalizePromoCodes,
  PRODUCTS,
  STORE_INFO,
} from './data/homipotData';
import { readStoredValue, writeStoredValue } from './utils/persistence';

const CART_STORAGE_KEY = 'homipot-cart-v1';
const ORDER_STORAGE_KEY = 'homipot-orders-v1';

function isValidCartState(value) {
  const storedPromos = value?.appliedPromos ?? value?.appliedPromo;
  return (
    value &&
    Array.isArray(value.cartItems) &&
    (typeof storedPromos === 'string' ||
      (Array.isArray(storedPromos) &&
        storedPromos.every((code) => typeof code === 'string'))) &&
    value.cartItems.every(
      (item) =>
        item &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        Number.isFinite(item.unitPrice) &&
        Number.isFinite(item.quantity) &&
        item.quantity > 0
    )
  );
}

function isValidOrderHistory(value) {
  return Array.isArray(value) && value.every((order) => order && typeof order.orderCode === 'string');
}

function createCartLine(product, variant, quantity = 1) {
  const chosenVariant = variant || product.variants[0];
  return {
    key: `${product.id}::${chosenVariant.id}`,
    productId: product.id,
    name: product.name,
    file: product.file,
    variantId: chosenVariant.id,
    variantLabel: chosenVariant.label,
    unitPrice: product.salePrice + chosenVariant.priceOffset,
    quantity,
  };
}

export default function App() {
  const [initialCartState] = useState(() =>
    readStoredValue(CART_STORAGE_KEY, { cartItems: [], appliedPromos: [] }, isValidCartState)
  );
  const [cartItems, setCartItems] = useState(initialCartState.cartItems);
  const [appliedPromos, setAppliedPromos] = useState(() =>
    normalizePromoCodes(initialCartState.appliedPromos ?? initialCartState.appliedPromo)
  );
  const [orderHistory, setOrderHistory] = useState(() =>
    readStoredValue(ORDER_STORAGE_KEY, [], isValidOrderHistory)
  );
  const [activeTab, setActiveTab] = useState(() => tabFromHash(window.location.hash));
  const [cartPulseKey, setCartPulseKey] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutState, setCheckoutState] = useState({
    isOpen: false,
    mode: 'cart',
    directItems: [],
  });
  const [quickViewState, setQuickViewState] = useState({
    product: null,
    variant: null,
  });
  const [lightboxItem, setLightboxItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!writeStoredValue(CART_STORAGE_KEY, { cartItems, appliedPromos })) {
      setToastMessage('Không thể lưu giỏ hàng trên thiết bị này.');
    }
  }, [cartItems, appliedPromos]);

  useEffect(() => {
    if (!writeStoredValue(ORDER_STORAGE_KEY, orderHistory)) {
      setToastMessage('Không thể lưu lịch sử đơn hàng trên thiết bị này.');
    }
  }, [orderHistory]);

  useEffect(() => {
    const normalizeHash = () => {
      const nextTab = tabFromHash(window.location.hash);
      setActiveTab((currentTab) => {
        if (nextTab !== currentTab) window.scrollTo({ top: 0, behavior: 'smooth' });
        return nextTab;
      });
    };

    if (!window.location.hash) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#home`
      );
    }
    window.addEventListener('popstate', normalizeHash);
    window.addEventListener('hashchange', normalizeHash);
    return () => {
      window.removeEventListener('popstate', normalizeHash);
      window.removeEventListener('hashchange', normalizeHash);
    };
  }, []);

  const navigateTab = (tabId) => {
    if (!APP_TABS.some((tab) => tab.id === tabId)) return;
    if (window.location.hash !== `#${tabId}`) {
      window.history.pushState(null, '', `#${tabId}`);
    }
    setActiveTab((currentTab) => {
      if (currentTab !== tabId) window.scrollTo({ top: 0, behavior: 'smooth' });
      return tabId;
    });
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleAddToCart = (product, variant, quantity = 1) => {
    const newLine = createCartLine(product, variant, quantity);
    setCartItems((previousItems) => {
      const existing = previousItems.find((item) => item.key === newLine.key);
      if (existing) {
        return previousItems.map((item) =>
          item.key === newLine.key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...previousItems, newLine];
    });
    setCartPulseKey((value) => value + 1);
    setToastMessage(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  const handleUpdateQty = (key, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCartItems((items) => items.filter((item) => item.key !== key));
      return;
    }
    setCartItems((items) =>
      items.map((item) => (item.key === key ? { ...item, quantity: nextQuantity } : item))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
    setAppliedPromos([]);
  };

  const handleBuyNow = (product, variant, quantity = 1) => {
    setIsCartOpen(false);
    setCheckoutState({
      isOpen: true,
      mode: 'direct',
      directItems: [createCartLine(product, variant, quantity)],
    });
  };

  const handleProceedCartCheckout = () => {
    if (cartItems.length === 0) return;
    setIsCartOpen(false);
    setCheckoutState({ isOpen: true, mode: 'cart', directItems: [] });
  };

  const handleQuickCheckout = () => {
    if (cartItems.length > 0) {
      handleProceedCartCheckout();
    } else {
      navigateTab('products');
    }
  };

  const handleOrderSuccess = (order) => {
    setOrderHistory((previousOrders) => [order, ...previousOrders]);
    if (checkoutState.mode === 'cart') handleClearCart();
  };

  const handleSelectPromo = (code) => {
    const promo = findPromoCode(code);
    if (!promo) return;
    if (cartSubtotal < promo.minOrder) {
      setToastMessage(`Mã ${code} áp dụng cho đơn từ ${new Intl.NumberFormat('vi-VN').format(promo.minOrder)}đ.`);
      navigateTab('products');
      return;
    }
    setAppliedPromos((previousPromos) =>
      previousPromos.includes(promo.code) ? previousPromos : [...previousPromos, promo.code]
    );
    setToastMessage(`Đã áp dụng mã ${promo.code}.`);
    if (cartItems.length > 0) setIsCartOpen(true);
    else navigateTab('products');
  };

  const handleApplyPromo = (code) => {
    const promo = findPromoCode(code);
    if (!promo) return;
    setAppliedPromos((previousPromos) =>
      previousPromos.includes(promo.code) ? previousPromos : [...previousPromos, promo.code]
    );
  };

  const handleRemovePromo = (code) => {
    setAppliedPromos((previousPromos) =>
      previousPromos.filter((appliedCode) => appliedCode !== code)
    );
  };

  const handleOpenLightboxFromHeroOrAnatomy = (item) => {
    if (item && item.variants) {
      setLightboxItem({
        file: item.file,
        title: item.name,
        caption: item.shortDesc,
        product: item,
      });
      return;
    }
    const matched = PRODUCTS.find((product) => product.file === item?.file);
    setLightboxItem({ ...item, product: matched || null });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] pb-20 text-[#231F1B] lg:pb-0">
      <Navbar
        activeTab={activeTab}
        cartCount={totalCartCount}
        cartPulseKey={cartPulseKey}
        onOpenCart={() => setIsCartOpen(true)}
        onBuyNowClick={handleQuickCheckout}
        onNavigate={navigateTab}
      />

      <main key={activeTab} className="animate-tab-fade">
        {activeTab === 'home' && (
          <>
            <HeroSection
              onOpenLightbox={handleOpenLightboxFromHeroOrAnatomy}
              onBuyProduct={handleBuyNow}
              onNavigateProducts={() => navigateTab('products')}
            />
            <ShopSection
              mode="featured"
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onQuickView={(product, variant) => setQuickViewState({ product, variant })}
              onNavigateProducts={() => navigateTab('products')}
            />
          </>
        )}

        {activeTab === 'products' && (
          <ShopSection
            mode="products"
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onQuickView={(product, variant) => setQuickViewState({ product, variant })}
          />
        )}

        {activeTab === 'deals' && (
          <DealsSection
            onSelectPromo={handleSelectPromo}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onQuickView={(product, variant) => setQuickViewState({ product, variant })}
          />
        )}

        {activeTab === 'about' && (
          <>
            <section id="brand-story" className="paper-texture border-b border-[#E6DACB] py-14 sm:py-18">
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <span className="inline-flex rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2D5A27]">
                  Câu chuyện HomiPot
                </span>
                <h1 className="mt-3 font-serif text-3xl font-bold text-[#231F1B] sm:text-4xl">
                  {STORE_INFO.tagline}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-[#52483F] sm:text-lg">
                  HomiPot kết hợp hộp đựng đồ tiện dụng với chậu cây mini, giúp góc học tập và làm
                  việc gọn gàng hơn, đồng thời thêm một điểm xanh nhỏ vào không gian mỗi ngày.
                  Từng mẫu có nhiều kiểu dáng và phiên bản để bạn lựa chọn cho mình hoặc làm quà tặng.
                </p>
              </div>
            </section>
            <BenefitsSection />
            <AnatomySection onOpenLightbox={handleOpenLightboxFromHeroOrAnatomy} />
            <GallerySection onOpenLightbox={setLightboxItem} />
            <ReviewsSection
              onQuickViewProduct={(product, variant) =>
                setQuickViewState({ product, variant })
              }
            />
            <PolicyAndFaqSection />
          </>
        )}

        {activeTab === 'contact' && <ContactSection onNotify={setToastMessage} />}
      </main>

      <Footer onNavigate={navigateTab} />

      <MobileStickyBar
        activeTab={activeTab}
        cartCount={totalCartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onQuickAction={handleQuickCheckout}
        onNavigate={navigateTab}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed right-4 bottom-24 z-[60] flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-2xl border border-[#CFE0C8] bg-[#2D5A27] px-4 py-3 text-sm font-semibold text-white shadow-xl lg:bottom-6"
        >
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#CFE0C8]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <QuickViewModal
        product={quickViewState.product}
        initialVariant={quickViewState.variant}
        onClose={() => setQuickViewState({ product: null, variant: null })}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={(key) => setCartItems((items) => items.filter((item) => item.key !== key))}
        onClearCart={handleClearCart}
        onNavigateProducts={() => navigateTab('products')}
        appliedPromos={appliedPromos}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={handleRemovePromo}
        onProceedToCheckout={handleProceedCartCheckout}
      />

      <CheckoutModal
        isOpen={checkoutState.isOpen}
        onClose={() =>
          setCheckoutState({ isOpen: false, mode: 'cart', directItems: [] })
        }
        items={checkoutState.mode === 'direct' ? checkoutState.directItems : cartItems}
        appliedPromos={appliedPromos}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={handleRemovePromo}
        onOrderSuccess={handleOrderSuccess}
        orderHistory={orderHistory}
      />

      <LightboxModal
        activeItem={lightboxItem}
        onSelectItem={setLightboxItem}
        onClose={() => setLightboxItem(null)}
        onOrderProduct={handleBuyNow}
      />
    </div>
  );
}
