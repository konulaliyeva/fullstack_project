import AboutSection from "@/ui/containers/AboutSection";
import ServicesSection from "@/ui/containers/ServicesSection";
import SwiperComponent from "@/ui/components/Swiper";
import HeroSection from "@/ui/containers/HeroSection";
import ContactSection from "@/ui/containers/ContactSection";

const Home = () => {
  return (
    <div className="relative">
      <HeroSection />
      <SwiperComponent />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
};

export default Home;
