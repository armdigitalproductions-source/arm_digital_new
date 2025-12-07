"use client"

import { useState } from "react"

export default function PortfolioShowcase() {
  const [selectedCategory, setSelectedCategory] = useState("all")

  const portfolioItems = [
    {
      id: 1,
      title: "Tech Startup Launch Video",
      category: "video-production",
      description: "High-energy promotional video for a SaaS startup",
      image: "/professional-tech-startup-launch-video-production.jpg",
      tags: ["Video", "4K", "Animation"],
    },
    {
      id: 2,
      title: "Brand Identity Design",
      category: "graphic-design",
      description: "Complete branding package with logo and guidelines",
      image: "/modern-brand-identity-design-logo.jpg",
      tags: ["Branding", "Logo", "Design System"],
    },
    {
      id: 3,
      title: "E-commerce SEO Campaign",
      category: "seo",
      description: "Increased organic traffic by 250% in 6 months",
      image: "/digital-marketing-dashboard.png",
      tags: ["SEO", "Analytics", "Growth"],
    },
    {
      id: 4,
      title: "Lead Generation Campaign",
      category: "lead-generation",
      description: "Generated 500+ qualified leads for B2B company",
      image: "/sales-funnel-conversion-leads.jpg",
      tags: ["Campaign", "Conversions", "Strategy"],
    },
    {
      id: 5,
      title: "Social Media Rebranding",
      category: "social-media",
      description: "Revamped social presence across all platforms",
      image: "/social-media-marketing-content-strategy.jpg",
      tags: ["Social", "Content", "Engagement"],
    },
    {
      id: 6,
      title: "Product Demo Video",
      category: "video-production",
      description: "Professional product showcase with voice-over",
      image: "/product-demonstration-video-professional.jpg",
      tags: ["Video", "Product", "Demo"],
    },
    {
      id: 7,
      title: "Mobile App Design",
      category: "graphic-design",
      description: "UI/UX design for fintech mobile application",
      image: "/mobile-app-ui.png",
      tags: ["UI/UX", "Mobile", "App Design"],
    },
    {
      id: 8,
      title: "Local Business Growth",
      category: "seo",
      description: "Local SEO optimization for restaurant chain",
      image: "/local-business-google-maps-seo.jpg",
      tags: ["Local SEO", "Business", "Growth"],
    },
  ]

  const categories = [
    { value: "all", label: "All Work" },
    { value: "video-production", label: "Video Production" },
    { value: "graphic-design", label: "Graphic Design" },
    { value: "seo", label: "SEO Services" },
    { value: "lead-generation", label: "Lead Generation" },
    { value: "social-media", label: "Social Media" },
  ]

  const filteredItems =
    selectedCategory === "all" ? portfolioItems : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section
      id="portfolio"
      className="py-24 px-6 bg-gradient-to-b from-[#0F0D0D] via-[#0F0D0D] to-[#2EC4D4]/10 text-white"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="space-y-16">

          {/* Section Header */}
          <div className="space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white">
              <span className="text-[#2EC4D4]">OUR</span> PORTFOLIO
            </h2>
            <p className="text-lg text-white/70 max-w-2xl">
              Explore our latest projects and see how we've helped clients achieve their digital goals.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 border ${
                  selectedCategory === category.value
                    ? "bg-[#2EC4D4] text-[#0F0D0D] border-[#2EC4D4]"
                    : "border-[#2EC4D4]/30 text-white hover:border-[#2EC4D4]/60 hover:bg-[#2EC4D4]/10"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group cursor-pointer rounded-xl overflow-hidden border border-[#2EC4D4]/20 hover:border-[#2EC4D4] transition-all duration-300 shadow-md hover:shadow-[#2EC4D4]/30"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0D0D] opacity-60" />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold group-hover:text-[#2EC4D4] transition">{item.title}</h3>
                  <p className="text-white/70 text-sm">{item.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-3">
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 rounded-full bg-[#2EC4D4]/15 text-[#2EC4D4] border border-[#2EC4D4]/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="pt-4 inline-block text-[#2EC4D4] group-hover:translate-x-2 transition-transform">
                    View Case Study →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
