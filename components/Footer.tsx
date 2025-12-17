import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const email = "contact@armdigital.com"
  const linkedin = "https://www.linkedin.com/company/arm-digital"
  const twitter = "https://twitter.com/armdigital"

  return (
    <footer className="w-full border-t border-[#1a1818] bg-[#0f0d0d]">
      {/* Accent line */}
      <div className="h-1 bg-gradient-to-r from-[#2ec4d4] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          
          {/* Brand / About */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-xl">
              ARM Digital
            </h3>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              ARM Digital provides end-to-end digital solutions including web
              development, mobile apps, UI/UX design, cloud infrastructure,
              AI integration, and technology consulting to help businesses
              scale with confidence.
            </p>

            {/* Contact Button */}
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 mt-3 px-5 py-2.5 rounded-full text-sm font-medium 
              bg-[#2ec4d4] text-black hover:bg-[#2ec4d4]/90 transition"
            >
              Contact Us →
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "Services", href: "#services" },
                { name: "Tools", href: "#tools" },
                { name: "Portfolio", href: "#portfolio" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/60 text-sm hover:text-[#2ec4d4] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">
              Get in Touch
            </h4>

            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${email}`}
                className="block text-white/60 hover:text-[#2ec4d4] transition"
              >
                {email}
              </a>

              <div className="flex gap-4 pt-2">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-[#2ec4d4] transition text-sm"
                >
                  LinkedIn
                </a>

                <a
                  href={twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-[#2ec4d4] transition text-sm"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#1a1818] mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {currentYear} ARM Digital. All rights reserved.
          </p>

          <p className="text-white/40 text-xs">
            Building scalable digital products 🚀
          </p>
        </div>
      </div>
    </footer>
  )
}
