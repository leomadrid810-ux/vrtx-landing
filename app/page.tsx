import BackToTop from "@/components/layout/BackToTop";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import BrandStory from "@/components/sections/BrandStory";
import Categories from "@/components/sections/Categories";
import FeaturedCollection from "@/components/sections/FeaturedCollection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Hero from "@/components/sections/Hero";
import InstagramGallery from "@/components/sections/InstagramGallery";
import Lookbook from "@/components/sections/Lookbook";
import Newsletter from "@/components/sections/Newsletter";
import Testimonials from "@/components/sections/Testimonials";
import Marquee from "@/components/ui/Marquee";
import Preloader from "@/components/ui/Preloader";
import QuickView from "@/components/ui/QuickView";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <FeaturedCollection />
        <Categories />
        <FeaturedProducts />
        <Lookbook />
        <BrandStory />
        <Testimonials />
        <Newsletter />
        <InstagramGallery />
      </main>
      <Footer />
      <CartDrawer />
      <QuickView />
      <BackToTop />
    </>
  );
}
