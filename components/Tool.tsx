"use client";
import React from 'react';
import { HoverEffect } from './ui/card-hover-effect';
import { EncryptedText } from './ui/encrypted-text';

function Tools() {
  const tools = [
    {
      title: "React & Next.js",
      description: "Build lightning-fast web applications with modern React framework and server-side rendering capabilities for optimal performance.",
      link: "#",
    },
    {
      title: "TypeScript",
      description: "Write type-safe code with enhanced developer experience, catching errors early and improving code quality across your projects.",
      link: "#",
    },
    {
      title: "Tailwind CSS",
      description: "Create stunning, responsive designs with utility-first CSS framework that speeds up development and maintains consistency.",
      link: "#",
    },
    {
      title: "Node.js",
      description: "Build scalable backend services with JavaScript runtime that handles millions of concurrent connections efficiently.",
      link: "#",
    },
    {
      title: "PostgreSQL",
      description: "Store and manage your data with the world's most advanced open-source relational database system.",
      link: "#",
    },
    {
      title: "Docker",
      description: "Deploy applications anywhere with containerization technology that ensures consistency across all environments.",
      link: "#",
    },
  ];

  return (
    <section id="tools" className="py-20 px-4 bg-black ">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
          <EncryptedText 
            text="Our Tech Stack"
            className="inline-block"
            revealDelayMs={30}
            encryptedClassName="text-cyan-500"
            revealedClassName="text-white"
          />
        </h2>
        <p className="text-center text-neutral-400 mb-16 max-w-2xl mx-auto">
          <EncryptedText 
            text="Powerful tools and technologies we use to build exceptional digital experiences"
            className="inline-block"
            revealDelayMs={20}
            encryptedClassName="text-neutral-600"
            revealedClassName="text-neutral-400"
          />
        </p>
        <HoverEffect items={tools} />
      </div>
    </section>
  );
}

export default Tools;