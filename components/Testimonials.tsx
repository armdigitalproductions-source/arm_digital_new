"use client";
import React from 'react';
import { AnimatedTestimonials } from './ui/animated-testimonials';
import { EncryptedText } from './ui/encrypted-text';

function Testimonials() {
  const testimonials = [
    {
      quote: "Working with this team was an absolute game-changer for our business. Their attention to detail and innovative solutions exceeded all our expectations.",
      name: "Sarah Chen",
      designation: "CEO at TechStart Inc",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&q=80",
    },
    {
      quote: "The level of professionalism and expertise they brought to our project was outstanding. They delivered on time and beyond what we imagined possible.",
      name: "Michael Rodriguez",
      designation: "CTO at DataFlow Solutions",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
    },
    {
      quote: "I've worked with many agencies, but none compare to the dedication and creativity of this team. They truly understand what it takes to build exceptional products.",
      name: "Emily Johnson",
      designation: "Product Manager at InnovateCo",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&q=80",
    },
    {
      quote: "Their strategic approach and technical prowess transformed our digital presence completely. Highly recommend them to anyone looking for top-tier development.",
      name: "David Park",
      designation: "Founder of GrowthLabs",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&q=80",
    },
  ];

  return (
    <section className="py-20 px-4 bg-black  ">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <EncryptedText 
              text="What Our Clients Say"
              className="inline-block"
              revealDelayMs={30}
              encryptedClassName="text-cyan-500"
              revealedClassName="text-white"
            />
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            <EncryptedText 
              text="Don't just take our word for it - hear from some of our satisfied clients"
              className="inline-block"
              revealDelayMs={20}
              encryptedClassName="text-neutral-600"
              revealedClassName="text-neutral-400"
            />
          </p>
        </div>

        <AnimatedTestimonials testimonials={testimonials} autoplay={true}  />
      </div>
    </section>
  );
}

export default Testimonials;