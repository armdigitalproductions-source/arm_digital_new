"use client";
import React from 'react';
import { FocusCards } from './ui/focus-cards';
import { EncryptedText } from './ui/encrypted-text';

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
    <section id="services" className="py-20 px-4 bg-black ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          <EncryptedText 
            text="Our Services"
            className="inline-block"
            revealDelayMs={30}
            encryptedClassName="text-cyan-500"
            revealedClassName="text-white"
          />
        </h2>
        <p className="text-center text-neutral-400 mb-16 max-w-2xl mx-auto">
          <EncryptedText 
            text="We provide cutting-edge solutions to help your business thrive in the digital age"
            className="inline-block"
            revealDelayMs={20}
            encryptedClassName="text-neutral-600"
            revealedClassName="text-neutral-400"
          />
        </p>
        <FocusCards cards={services} />
      </div>
    </section>
  );
}

export default Service;