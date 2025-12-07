export default function CTA() {
  return (
    <section
      id="cta"
      className="py-24 px-6 bg-[#0f0d0d] text-white"
    >
      <div className="container mx-auto max-w-6xl">
        
        <div className="relative border border-[#2ec4d4]/50 rounded-3xl p-12 md:p-20 text-center space-y-10 bg-[#0f0d0d]/70 backdrop-blur-lg shadow-[0_0_40px_rgba(46,196,212,0.08)]">
          
          {/* Glow Accent Line */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[70%] h-[2px] bg-gradient-to-r from-transparent via-[#2ec4d4] to-transparent" />

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
            READY TO <span className="text-[#2ec4d4]">LEVEL UP</span>?
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Whether it's web development, branding, automation, or AI solutions — we help you build what's next.
          </p>

          {/* Contact Info Blocks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
            
            <div className="space-y-2">
              <p className="text-[#2ec4d4] font-semibold tracking-wide">
                EMAIL
              </p>
              <a
                href="mailto:hello@aytes.xyz"
                className="text-2xl font-bold hover:text-[#2ec4d4] transition"
              >
                hello@gmail.com
              </a>
            </div>

            <div className="space-y-2">
              <p className="text-[#2ec4d4] font-semibold tracking-wide">
                WHATSAPP
              </p>
              <a
                href="https://wa.me/+919876543210"
                className="text-2xl font-bold hover:text-[#2ec4d4] transition"
              >
                +91 98765 43210
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button className="group px-10 py-4 bg-[#2ec4d4] text-[#0f0d0d] font-bold text-lg rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(46,196,212,0.6)] hover:shadow-[0_0_40px_rgba(46,196,212,0.8)]">
              Let's Build Something
              <span className="ml-2 inline-block group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
