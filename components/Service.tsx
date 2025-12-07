"use client";
import React from "react";
import { FocusCards } from "./ui/focus-cards";
import { EncryptedText } from "./ui/encrypted-text";

function Service() {
  const services = [
    {
      title: "Web Development",
      src: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80",
    },
    {
      title: "Mobile Apps",
      src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    },
    {
      title: "UI/UX Design",
      src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    },
    {
      title: "Cloud Solutions",
      src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    },
    {
      title: "AI Integration",
      src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    },
    {
      title: "Consulting",
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    },
  ];

  return (
    <section
      id="services"
      className="py-24 px-4 bg-gradient-to-b from-[#0F0D0D] via-[#0F0D0D] to-[#2EC4D4]/10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-6 tracking-tight">
          <EncryptedText
            text="What We Offer"
            className="inline-block"
            revealDelayMs={30}
            encryptedClassName="text-[#2EC4D4]"
            revealedClassName="text-white"
          />
        </h2>

        {/* Subtitle */}
        <p className="text-center text-[#FFFFFF]/60 mb-16 max-w-2xl mx-auto text-lg leading-relaxed">
          <EncryptedText
            text="Innovative, modern and scalable digital solutions crafted to accelerate your growth."
            className="inline-block"
            revealDelayMs={20}
            encryptedClassName="text-[#2EC4D4]/40"
            revealedClassName="text-[#FFFFFF]/60"
          />
        </p>

        {/* Card Section */}
        <div className="relative">
          <FocusCards cards={services} />
        </div>
      </div>
    </section>
  );
}

export default Service;
