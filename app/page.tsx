import Image from "next/image";
import Navbar from "./components/Navbar"; 
import HeroCarousel from "./components/HeroCarousel";
import AboutSection from "./components/AboutSection";
import TechnologiesSection from "./components/TechnologiesSection";
import ServicesSection from "./components/ServicesSection";
import WhyUsImpact from "./components/WhyUsImpact";



import ContactSection from "./components/ContactSection";
import SiteFooter from "./components/SiteFooter";


export default function Home() {
  return (
    <>
     <Navbar />  
    <HeroCarousel />
    <AboutSection />
    <TechnologiesSection />
    <ServicesSection />
    <WhyUsImpact />
   
   
  
    <ContactSection />
    <SiteFooter />
   </>
  );
}
