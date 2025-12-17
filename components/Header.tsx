"use client";
import { useState } from "react";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "/" },
    { name: "Services", link: "#services" },
    { name: "Tools", link: "#tools" },
    { name: "Portfolio", link: "/portfolio" },
  ];

  return (
    <Navbar className="text-white">
      {/* Desktop Navigation */}
      <NavBody>
<NavbarLogo/>

        {/* Nav Items */}
        <NavItems
          items={navItems}
          className="space-x-6 text-white hover:text-[#2EC4D4] transition-colors"
        />

        {/* CTA Button */}
        <Link
          href="/portfolio"
          className="bg-[#2EC4D4] text-[#0F0D0D] font-semibold px-5 py-2 rounded-lg
                     hover:bg-white transition"
        >
          Get Started
        </Link>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <Link href="/" className="font-bold">
            Arm Digital
          </Link>

          <MobileNavToggle
            isOpen={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          />
        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          className="bg-[#0F0D0D] text-white"
        >
          {navItems.map((item, idx) =>
            item.link.startsWith("#") ? (
              <a
                key={idx}
                href={item.link}
                className="px-3 py-2 hover:text-[#2EC4D4]"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={idx}
                href={item.link}
                className="px-3 py-2 hover:text-[#2EC4D4]"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            )
          )}

          {/* Mobile CTA */}
          <Link
            href="/portfolio"
            className="mt-4 bg-[#2EC4D4] text-[#0F0D0D] px-4 py-2 rounded-lg
                       text-center font-semibold hover:bg-white transition"
            onClick={() => setIsOpen(false)}
          >
            Get Started
          </Link>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
