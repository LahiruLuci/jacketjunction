import Hero from "@/components/Hero";
import ShopSection from "@/components/ShopSection";
import WhySection from "@/components/WhySection";
import HowToOrderSection from "@/components/HowToOrderSection";
import DeliverySection from "@/components/DeliverySection";
import SizeHelpSection from "@/components/SizeHelpSection";
import ContactFooterSection from "@/components/ContactFooterSection";

export const instant = false;

export default function Home() {
  return (
    <main className="flex-1 bg-[#0b0b0c]">
      <Hero />
      <ShopSection />
      <WhySection />
      <HowToOrderSection />
      <DeliverySection />
      <SizeHelpSection />
      <ContactFooterSection />
    </main>
  );
}
