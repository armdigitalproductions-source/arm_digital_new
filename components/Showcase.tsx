"use client";
import React from 'react';
import { GlowingEffect } from './ui/glowing-effect';
import { EncryptedText } from './ui/encrypted-text';

function Showcase() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack online store with payment integration",
      media: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "Mobile Banking App",
      description: "Secure financial management on the go",
      media: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "AI Dashboard",
      description: "Real-time analytics and insights platform",
      media: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "Social Media App",
      description: "Connect and share with your community",
      media: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "Fitness Tracker",
      description: "Track your health and wellness journey",
      media: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "Smart Home Control",
      description: "Manage your home from anywhere",
      media: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
      type: "image" as const,
    },
    {
      title: "Cloud Storage",
      description: "Secure file storage and sharing solution",
      media: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
      type: "image" as const,
    },
  ];

  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          <EncryptedText 
            text="Our Projects"
            className="inline-block"
            revealDelayMs={30}
            encryptedClassName="text-cyan-500"
            revealedClassName="text-white"
          />
        </h2>
        <p className="text-center text-neutral-400 mb-16 max-w-2xl mx-auto">
          <EncryptedText 
            text="Explore our portfolio of successful projects and innovative solutions"
            className="inline-block"
            revealDelayMs={20}
            encryptedClassName="text-neutral-600"
            revealedClassName="text-neutral-400"
          />
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 list-none">
          {/* Large Card - Spans 2 columns */}
          <li className="md:col-span-2 min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[0].media}
                  alt={projects[0].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6 md:p-8">
                  <h3 className="font-sans text-2xl font-semibold text-white md:text-3xl mb-2">
                    {projects[0].title}
                  </h3>
                  <p className="font-sans text-base text-neutral-300 md:text-lg">
                    {projects[0].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Small Card */}
          <li className="min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[1].media}
                  alt={projects[1].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-sans text-xl font-semibold text-white md:text-2xl mb-2">
                    {projects[1].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-300 md:text-base">
                    {projects[1].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Small Card */}
          <li className="min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[2].media}
                  alt={projects[2].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-sans text-xl font-semibold text-white md:text-2xl mb-2">
                    {projects[2].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-300 md:text-base">
                    {projects[2].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Large Card - Spans 2 columns */}
          <li className="md:col-span-2 min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[3].media}
                  alt={projects[3].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6 md:p-8">
                  <h3 className="font-sans text-2xl font-semibold text-white md:text-3xl mb-2">
                    {projects[3].title}
                  </h3>
                  <p className="font-sans text-base text-neutral-300 md:text-lg">
                    {projects[3].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Small Card */}
          <li className="min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[4].media}
                  alt={projects[4].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-sans text-xl font-semibold text-white md:text-2xl mb-2">
                    {projects[4].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-300 md:text-base">
                    {projects[4].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Small Card */}
          <li className="min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[5].media}
                  alt={projects[5].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-sans text-xl font-semibold text-white md:text-2xl mb-2">
                    {projects[5].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-300 md:text-base">
                    {projects[5].description}
                  </p>
                </div>
              </div>
            </div>
          </li>

          {/* Small Card */}
          <li className="min-h-[24rem]">
            <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
              <GlowingEffect
                spread={40}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <div className="relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={projects[6].media}
                  alt={projects[6].title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative z-10 p-6">
                  <h3 className="font-sans text-xl font-semibold text-white md:text-2xl mb-2">
                    {projects[6].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-300 md:text-base">
                    {projects[6].description}
                  </p>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Showcase;