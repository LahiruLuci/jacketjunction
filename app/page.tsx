import Hero from "@/components/Hero";
import ShopSection from "@/components/ShopSection";
import WhySection from "@/components/WhySection";

export default function Home() {
  return (
    <main className="flex-1 bg-[#0b0b0c]">
      <Hero />
      <ShopSection />
      <WhySection />
    </main>
  );
}
