import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import Tool from "@/components/Tool";
import Showcase from "@/components/Showcase";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
<div className="bg-black">
  <Header />
  <main className="pt-24">   {/* ADD THIS */}
    <Hero />
    <Service />
    <Tool />
    <Showcase />
    <Testimonials />
    <Footer />
  </main>
</div>

  );
}