"use client"

import { FocusCards } from "./ui/focus-cards"
import { EncryptedText } from "./ui/encrypted-text"

export default function Service() {
  const services = [
    {
      title: "Full-Stack Development",
      src: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80",
      description: "High-performance websites built for scale, speed, and conversions.",
      tags: ["Next.js", "Node.js", "PostgreSQL"],
      preview: ["aytes.xyz", "x402fi.xyz", "cromafun.app"],
    },
    {
      title: "UI / UX Design",
      src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      description: "Human-centered interfaces that users love to engage with.",
      tags: ["Figma", "Design Systems", "Prototyping"],
    },
    {
      title: "Cloud Solutions",
      src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
      description: "Secure, scalable cloud infrastructure on AWS, GCP & Azure.",
      tags: ["AWS", "Docker", "Kubernetes"],
    },
    {
      title: "AI Integration",
      src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
      description: "AI-powered automation, copilots, and intelligent systems.",
      tags: ["LLMs", "Vector DBs", "AI Agents"],
    },
    {
      title: "Tech Consulting",
      src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
      description: "Architecture, scaling, and CTO-level technical guidance.",
      tags: ["System Design", "Scalability", "Mentorship"],
    },
  ]

  return (
    <section id="services" className="relative py-32 px-4 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#2EC4D4]/15 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute top-1/3 -left-48 w-[600px] h-[600px] bg-[#2EC4D4]/8 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] bg-[#2EC4D4]/8 blur-[120px] rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#2EC4D4 1px, transparent 1px), linear-gradient(90deg, #2EC4D4 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_90%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <span className="px-5 py-2 rounded-full text-sm font-medium border border-[#2EC4D4]/40 text-[#2EC4D4] bg-[#2EC4D4]/5 backdrop-blur-sm">
            ✦ Services
          </span>
        </div>

        {/* Title */}
        <h2 className="text-5xl md:text-7xl font-extrabold text-center mb-8">
          <EncryptedText
            text="What We Offer"
            revealDelayMs={30}
            encryptedClassName="text-[#2EC4D4]"
            revealedClassName="text-white"
          />
        </h2>

        {/* Subtitle */}
        <p className="text-center text-white/70 max-w-2xl mx-auto text-lg md:text-xl mb-24">
          <EncryptedText
            text="We design, build, and scale digital products using modern technology, clean architecture, and AI-driven innovation."
            revealDelayMs={18}
            encryptedClassName="text-[#2EC4D4]/40"
            revealedClassName="text-white/70"
          />
        </p>

        {/* Cards */}
        <FocusCards
          cards={services.map((service) => ({
            title: service.title,
            src: service.src,
            content: (
              <div className="mt-4 flex flex-col h-full">
                <p className="text-sm md:text-base text-white/80 leading-relaxed">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#2EC4D4]/10 border border-[#2EC4D4]/30 text-[#2EC4D4]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Live Projects */}
                {service.preview && (
                  <div className="mt-5">
                    <p className="text-xs uppercase tracking-wider text-white/40 mb-2">
                      Live Projects
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {service.preview.map((link, idx) => (
                        <a
                          key={idx}
                          href={`https://${link}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-[#2EC4D4] hover:underline"
                        >
                          {link}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer CTA */}
          
              </div>
            ),
          }))}
        />

        {/* Bottom CTA */}
      
      </div>
    </section>
  )
}
