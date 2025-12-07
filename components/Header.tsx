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

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", link: "#" },
    { name: "Services", link: "#services" },
    { name: "Tools", link: "#tools" },
    { name: "About", link: "#about" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <Navbar className=" text-white  ">
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo className="text-white" />
        <NavItems
          items={navItems}
          className="space-x-6"
          itemClass="text-white hover:text-[#2EC4D4] transition-colors"
        />
        <NavbarButton
          href="#contact"
          variant="dark"
          className="bg-[#2EC4D4] text-[#0F0D0D] font-semibold hover:bg-white hover:text-[#0F0D0D] transition rounded-lg"
        >
          Get Started
        </NavbarButton>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo className="text-white" />
          <MobileNavToggle
            isOpen={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="text-white"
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
