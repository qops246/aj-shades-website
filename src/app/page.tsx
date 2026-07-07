import Header from '@/components/shared/Header';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Gallery from '@/components/sections/Gallery';
import About from '@/components/sections/About';
import Reviews from '@/components/sections/Reviews';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/shared/Footer';
import QuoteModal from '@/components/shared/QuoteModal';
import GalleryLightbox from '@/components/shared/GalleryLightbox';
import ServiceDetailModal from '@/components/shared/ServiceDetailModal';

export default function Home() {
  return (
    <main className="w-full">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Reviews />
      <Contact />
      <Footer />
      <QuoteModal />
      <GalleryLightbox />
      <ServiceDetailModal />
    </main>
  );
}
