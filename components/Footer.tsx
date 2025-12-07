import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t border-[#1a1818] bg-[#0f0d0d]">
      {/* Top section with accent line */}
      <div className="h-1 bg-gradient-to-r from-[#2ec4d4] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand section */}
          <div className="md:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-2">Brand</h3>
            <p className="text-white text-opacity-60 text-sm leading-relaxed">
              Crafting beautiful digital experiences with precision and purpose.
            </p>
          </div>

          {/* Links section */}
          <div className="md:col-span-1">
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2">
              {["Features", "Pricing", "Documentation", "API"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-white text-opacity-60 text-sm hover:text-[#2ec4d4] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company section */}
          <div className="md:col-span-1">
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-white text-opacity-60 text-sm hover:text-[#2ec4d4] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal section */}
          <div className="md:col-span-1">
            <h4 className="text-white font-semibold text-sm mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy", "Terms", "Cookies", "License"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-white text-opacity-60 text-sm hover:text-[#2ec4d4] transition-colors duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#1a1818] mb-6" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-white text-opacity-50 text-xs">© {currentYear} Brand. All rights reserved.</p>
          <div className="flex gap-4">
            {["Twitter", "GitHub", "LinkedIn"].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-white text-opacity-50 text-xs hover:text-[#2ec4d4] transition-colors duration-200"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
