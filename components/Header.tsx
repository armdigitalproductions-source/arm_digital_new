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
  NavbarButton,
} from "@/components/ui/resizable-navbar";
import Link from "next/link";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Services", link: "#services" },
    { name: "Tools", link: "#tools" },
    { name: "PortFolio", link: "/portfolio" },
  ];

  return (
    <Navbar className=" text-white  ">
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems
          items={navItems}
          className="space-x-6 text-white hover:text-[#2EC4D4] transition-colors"
        />
        <NavbarButton
          href="#contact"
          variant="dark"
          className="bg-[#2EC4D4] text-[#0F0D0D] font-semibold hover:bg-white hover:text-[#0F0D0D] transition rounded-lg"
        >
          <Link href="/portfolio">
          Get Started
          </Link>
        </NavbarButton>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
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
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="text-white px-3 py-2 rounded hover:text-[#2EC4D4] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}

          <a
            href="#contact"
            className="mt-4 bg-[#2EC4D4] text-[#0F0D0D] px-4 py-2 rounded-lg text-center font-semibold hover:bg-white transition"
            onClick={() => setIsOpen(false)}
          >
            Get Started
          </a>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
