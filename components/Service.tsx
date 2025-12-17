"use client"
import { FocusCards } from "./ui/focus-cards"
import { EncryptedText } from "./ui/encrypted-text"

export default function Service() {
  const services = [
    {
      title: "Web Development",
      src: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800&q=80",
      description: "High-performance websites built for scale, speed, and conversions.",
      tags: ["Next.js", "Node.js", "PostgreSQL"],
    },
    {
      title: "Mobile Applications",
      src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
      description: "iOS & Android apps with seamless UX and robust architecture.",
      tags: ["React Native", "Flutter", "Firebase"],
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
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-[#2EC4D4]/15 blur-[140px] rounded-full animate-pulse" />

        {/* Secondary glows for depth */}
        <div className="absolute top-1/3 -left-48 w-[600px] h-[600px] bg-[#2EC4D4]/8 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] bg-[#2EC4D4]/8 blur-[120px] rounded-full" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#2EC4D4 1px, transparent 1px), linear-gradient(90deg, #2EC4D4 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />

        {/* Radial gradient fade */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_90%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Enhanced Badge */}
        <div className="flex justify-center mb-8">
          <span className="group px-5 py-2 rounded-full text-sm font-medium border border-[#2EC4D4]/40 text-[#2EC4D4] bg-[#2EC4D4]/5 backdrop-blur-sm transition-all duration-300 hover:bg-[#2EC4D4]/10 hover:border-[#2EC4D4]/60 hover:shadow-[0_0_20px_rgba(46,196,212,0.15)]">
            <span className="inline-block mr-2">✦</span>
            Services
          </span>
        </div>

        {/* Enhanced Title with better spacing */}
        <h2 className="text-5xl md:text-7xl font-extrabold text-center tracking-tight mb-8 text-balance">
          <EncryptedText
            text="What We Offer"
            revealDelayMs={30}
            encryptedClassName="text-[#2EC4D4]"
            revealedClassName="text-white"
          />
        </h2>

        {/* Enhanced Subtitle */}
        <p className="text-center text-white/70 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed mb-24 text-balance">
          <EncryptedText
            text="We design, build, and scale digital products using modern technology, clean architecture, and AI-driven innovation."
            revealDelayMs={18}
            encryptedClassName="text-[#2EC4D4]/40"
            revealedClassName="text-white/70"
          />
        </p>

        {/* Enhanced Cards */}
        <FocusCards
          cards={services.map((service) => ({
            title: service.title,
            src: service.src,
            content: (
              <div className="mt-4 flex flex-col h-full">
                {/* Description with better typography */}
                <p className="text-sm md:text-base text-white/80 leading-relaxed font-light">{service.description}</p>

                {/* Enhanced Tags */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {service.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs font-medium px-3 py-1.5 rounded-full bg-[#2EC4D4]/10 border border-[#2EC4D4]/30 text-[#2EC4D4] backdrop-blur-sm transition-all duration-300 hover:bg-[#2EC4D4]/20 hover:border-[#2EC4D4]/50 hover:scale-105"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Enhanced Footer CTA */}
                <div className="mt-auto pt-6 border-t border-white/10 flex items-center justify-between group/cta">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2EC4D4] transition-colors duration-300 group-hover/cta:text-[#2EC4D4]/80">
                    Explore Service
                  </span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#2EC4D4]/10 border border-[#2EC4D4]/30 text-[#2EC4D4] text-sm transition-all duration-300 group-hover/cta:translate-x-1 group-hover/cta:bg-[#2EC4D4]/20 group-hover/cta:border-[#2EC4D4]/50 group-hover/cta:shadow-[0_0_15px_rgba(46,196,212,0.3)]">
                    →
                  </span>
                </div>
              </div>
            ),
          }))}
        />

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-white/50 text-sm mb-6">Need something custom?</p>
          <button className="group relative px-8 py-4 rounded-full font-semibold text-black bg-[#2EC4D4] transition-all duration-300 hover:bg-[#2EC4D4]/90 hover:shadow-[0_0_30px_rgba(46,196,212,0.4)] hover:scale-105 active:scale-95">
            <span className="relative z-10">Let's Talk</span>
            <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>
      </div>
    </section>
  )
}
