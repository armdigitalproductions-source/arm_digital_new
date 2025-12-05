import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Service from "@/components/Service";
import Tool from "@/components/Tool";
import Showcase from "@/components/Showcase";
import Testimonials from "@/components/Testimonials";
export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Temporary content to enable scrolling */}
      <div className="">
        <Hero />
      </div>
       <Service />
        <Tool />
       <Showcase />
       <Testimonials  />
    </div>
  );
}