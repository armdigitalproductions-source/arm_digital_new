"use client"

import { useState } from "react"
import Image from "next/image"

export default function PortfolioShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const portfolioItems = [
    {
      id: 1,
      title: "D Polo Hotels",
      description: "Luxury hospitality website & brand presence",
      url: "https://www.dpolohotels.com/",
      category: "website",
      image: "/portfolio/photo1.png",
    },
    {
      id: 2,
      title: "FirstSportz",
      description: "Sports news & media publishing platform",
      url: "https://firstsportz.com/",
      category: "media",
      image: "/portfolio/firstsportz.jpg",
    },
    {
      id: 3,
      title: "FirstCuriosity",
      description: "Entertainment & viral content platform",
      url: "https://firstcuriosity.com/",
      category: "media",
      image: "/portfolio/firstcuriosity.jpg",
    },
    {
      id: 4,
      title: "Stubb",
      description: "Modern business website & digital presence",
      url: "https://stubb.in/",
      category: "website",
      image: "/portfolio/stubb.jpg",
    },
    {
      id: 5,
      title: "FK Constructions",
      description: "Construction company website & lead funnel",
      url: "https://fkconstructions.com/",
      category: "website",
      image: "/portfolio/fk.jpg",
    },
    {
      id: 6,
      title: "Northshore Medispa",
      description: "Instagram branding & social media growth",
      url: "https://www.instagram.com/northshore_medispa/",
      category: "social",
      image: "/portfolio/northshore.jpg",
    },
    {
      id: 7,
      title: "Ryan Pictures",
      description: "YouTube video production & cinematic content",
      url: "https://www.youtube.com/@ryan_pictures",
      category: "video",
      image: "/portfolio/ryan.jpg",
    },
    {
      id: 8,
      title: "Lalis Buildmart",
      description: "Retail & construction supplies website",
      url: "https://lalisbuildmart.com/",
      category: "website",
      image: "/portfolio/lalis.jpg",
    },
  ]

  const categories = [
    { value: "all", label: "All Work" },
    { value: "website", label: "Websites" },
    { value: "media", label: "Media Platforms" },
    { value: "social", label: "Social Media" },
    { value: "video", label: "Video Content" },
  ]

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="portfolio" className="bg-black px-6 py-24">
      <div className="mx-auto max-w-7xl space-y-16">

        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
            <span className="text-cyan-400">OUR</span> PORTFOLIO
          </h2>
          <p className="max-w-2xl text-white/70">
            Real brands. Real impact. Explore projects we’ve built and scaled.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`rounded-full border px-6 py-2 text-sm font-medium transition-all ${
                selectedCategory === category.value
                  ? "border-cyan-400 bg-cyan-400 text-black"
                  : "border-white/20 text-white hover:border-cyan-400 hover:bg-white/5"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-all hover:border-cyan-400/60"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="space-y-3 p-6">
                <h3 className="text-xl font-bold text-white transition group-hover:text-cyan-400">
                  {item.title}
                </h3>

                <p className="text-sm text-white/70">
                  {item.description}
                </p>

                <div className="pt-2 text-sm font-medium text-cyan-400 transition-transform group-hover:translate-x-1">
                  Visit Project →
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
