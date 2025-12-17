"use client";

import React from "react";
import { GlowingEffect } from "./ui/glowing-effect";
import { EncryptedText } from "./ui/encrypted-text";

function Showcase() {
const projects = [
  {
    title: "AI Product Demo",
    description: "High-impact cinematic AI product showcase",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890526/sample_edit_2_l8rpie.mp4",
  },
  {
    title: "Founder Story",
    description: "Personal brand video with storytelling focus",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890519/sample_edit_jeff_adam_xli5rd.mp4",
  },
  {
    title: "Apple Style Reel",
    description: "Minimal, premium Apple-inspired product reel",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890498/Apple_Style_Instagram_Reel_dyouac.mp4",
  },
  {
    title: "Sora AI Edit",
    description: "Next-gen AI cinematic visual storytelling",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890479/sora_edit_nyfhd7.mp4",
  },
  {
    title: "Creative Edit",
    description: "Fast-paced modern social media edit",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890526/sample_edit_2_l8rpie.mp4",
  },
  {
    title: "Brand Highlight",
    description: "High-retention branded video content",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890519/sample_edit_jeff_adam_xli5rd.mp4",
  },
  {
    title: "Premium Reel",
    description: "Luxury visual identity showcase",
    media: "https://res.cloudinary.com/dbjkhyb0g/video/upload/v1765890498/Apple_Style_Instagram_Reel_dyouac.mp4",
  },
];


  const VideoCard = ({
    project,
    large = false,
  }: {
    project: (typeof projects)[number];
    large?: boolean;
  }) => (
    <div className="relative h-full rounded-2xl border border-neutral-800 p-2 md:rounded-3xl md:p-3">
      <GlowingEffect
        spread={40}
        glow
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />

<div className="group relative flex h-full flex-col justify-end overflow-hidden rounded-xl bg-neutral-900">
  <video
    src={project.media}
    autoPlay
    loop
    muted
    playsInline
    preload="auto"
    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-auto"
    onMouseEnter={(e) => {
      const video = e.currentTarget;
      video.muted = false;
      video.volume = 1;
      video.play(); // 👈 IMPORTANT
    }}
    onMouseLeave={(e) => {
      const video = e.currentTarget;
      video.muted = true;
    }}
  />

  {/* Gradient Overlay (NO POINTER EVENTS) */}
  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

  {/* Text (NO POINTER EVENTS) */}
  <div
    className={`pointer-events-none relative z-10 ${
      large ? "p-6 md:p-8" : "p-6"
    }`}
  >
    <h3
      className={`font-sans font-semibold text-white ${
        large ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
      } mb-2`}
    >
      {project.title}
    </h3>
    <p
      className={`font-sans text-neutral-300 ${
        large ? "text-base md:text-lg" : "text-sm md:text-base"
      }`}
    >
      {project.description}
    </p>
  </div>
</div>

    </div>
  );

  return (
    <section className="bg-black px-4 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <h2 className="mb-4 text-center text-4xl font-bold text-white md:text-5xl">
          <EncryptedText
            text="Our Projects"
            revealDelayMs={30}
            encryptedClassName="text-cyan-500"
            revealedClassName="text-white"
          />
        </h2>

        <p className="mx-auto mb-16 max-w-2xl text-center text-neutral-400">
          <EncryptedText
            text="Explore our portfolio of successful projects and innovative solutions"
            revealDelayMs={20}
            encryptedClassName="text-neutral-600"
            revealedClassName="text-neutral-400"
          />
        </p>

        {/* Grid */}
        <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-3">
          <li className="min-h-[24rem] md:col-span-2">
            <VideoCard project={projects[0]} large />
          </li>

          <li className="min-h-[24rem]">
            <VideoCard project={projects[1]} />
          </li>

          <li className="min-h-[24rem]">
            <VideoCard project={projects[2]} />
          </li>

          <li className="min-h-[24rem] md:col-span-2">
            <VideoCard project={projects[3]} large />
          </li>

          <li className="min-h-[24rem]">
            <VideoCard project={projects[4]} />
          </li>

          <li className="min-h-[24rem]">
            <VideoCard project={projects[5]} />
          </li>

          <li className="min-h-[24rem]">
            <VideoCard project={projects[6]} />
          </li>
        </ul>
      </div>
    </section>
  );
}

export default Showcase;
