import Header from "@/components/Header";
import PortfolioShowcase from "@/components/portfolio-showcase";
import CTA from "@/components/cta";
import Footer from "@/components/Footer";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#0F0D0D] text-[#FFFFFF] overflow-hidden">
      <Header />

      {/* Spacing below header */}
      <div className="pt-20" />

      <PortfolioShowcase />

      <Footer />
    </main>
  );
}
