import Header from "@/components/Header";
import PortfolioShowcase from "@/components/portfolio-showcase";
import CTA from "@/components/cta";
import Footer from "@/components/Footer";

export default function PortfolioPage() {
  return (
    <main className=" text-[#FFFFFF] ">
      <Header />

      {/* Spacing below header */}
      <div className="pt-20" />

      <PortfolioShowcase />

      <Footer />
    </main>
  );
}
