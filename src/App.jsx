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
import { PRODUCTS } from './data/homipotData';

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
  const [cartItems, setCartItems] = useState([]);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [checkoutState, setCheckoutState] = useState({
    isOpen: false,
    mode: 'cart', // 'cart' | 'direct'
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
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const handleAddToCart = (product, variant, quantity = 1) => {
    const newLine = createCartLine(product, variant, quantity);
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === newLine.key);
      if (existing) {
        return prev.map((item) =>
          item.key === newLine.key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, newLine];
    });
    setToastMessage(`Đã thêm "${product.name}" vào giỏ hàng`);
  };

  const handleUpdateQty = (key, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item))
    );
  };

  const handleRemoveItem = (key) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleBuyNow = (product, variant, quantity = 1) => {
    const directLine = createCartLine(product, variant, quantity);
    setIsCartOpen(false);
    setCheckoutState({
      isOpen: true,
      mode: 'direct',
      directItems: [directLine],
    });
  };

  const handleProceedCartCheckout = () => {
    if (cartItems.length === 0) return;
    setIsCartOpen(false);
    setCheckoutState({
      isOpen: true,
      mode: 'cart',
      directItems: [],
    });
  };

  const handleOrderSuccess = () => {
    if (checkoutState.mode === 'cart') {
      setCartItems([]);
      setAppliedPromo('');
    }
  };

  const handleNavbarBuyNow = () => {
    if (cartItems.length > 0) {
      handleProceedCartCheckout();
      return;
    }
    const el = document.getElementById('san-pham');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
    const matched = PRODUCTS.find((p) => p.file === item?.file);
    setLightboxItem({
      ...item,
      product: matched || null,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#231F1B]">
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onBuyNowClick={handleNavbarBuyNow}
      />

      <main>
        <HeroSection
          onOpenLightbox={handleOpenLightboxFromHeroOrAnatomy}
          onBuyProduct={handleBuyNow}
        />

        <ShopSection
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onQuickView={(product, variant) =>
            setQuickViewState({ product, variant })
          }
        />

        <BenefitsSection />

        <AnatomySection onOpenLightbox={handleOpenLightboxFromHeroOrAnatomy} />

        <GallerySection onOpenLightbox={setLightboxItem} />

        <ReviewsSection
          onQuickViewProduct={(product, variant) =>
            setQuickViewState({ product, variant })
          }
        />

        <PolicyAndFaqSection />
      </main>

      <Footer />

      <MobileStickyBar
        cartCount={totalCartCount}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setIsCartOpen(true)}
        onQuickAction={handleNavbarBuyNow}
      />

      {/* Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed right-4 bottom-20 z-50 flex items-center gap-2.5 rounded-2xl border border-[#CFE0C8] bg-[#2D5A27] px-4 py-3 text-sm font-semibold text-white shadow-xl lg:bottom-6"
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
        onRemoveItem={handleRemoveItem}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onProceedToCheckout={handleProceedCartCheckout}
      />

      <CheckoutModal
        isOpen={checkoutState.isOpen}
        onClose={() =>
          setCheckoutState({ isOpen: false, mode: 'cart', directItems: [] })
        }
        items={
          checkoutState.mode === 'direct' ? checkoutState.directItems : cartItems
        }
        appliedPromo={appliedPromo}
        onOrderSuccess={handleOrderSuccess}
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
