import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import AnatomySection from './components/AnatomySection';
import MaterialsSection from './components/MaterialsSection';
import ProcessStepperSection from './components/ProcessStepperSection';
import GallerySection from './components/GallerySection';
import CareSection from './components/CareSection';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState(null);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#231F1B]">
      <Navbar />
      <main>
        <HeroSection onOpenLightbox={setLightboxImage} />
        <BenefitsSection />
        <AnatomySection onOpenLightbox={setLightboxImage} />
        <MaterialsSection />
        <ProcessStepperSection onOpenLightbox={setLightboxImage} />
        <GallerySection onOpenLightbox={setLightboxImage} />
        <CareSection />
      </main>
      <Footer />
      <LightboxModal
        activeImage={lightboxImage}
        onSelectImage={setLightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}
