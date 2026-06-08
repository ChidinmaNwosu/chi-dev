"use client";
import Link from "next/link";
import Toggle from "./Toggle";
import MobileMenu from "@/components/MobileMenu";

export default function Navbar() {
  const navLinks = [
    { title: "Home", href: "/home" },
    { title: "About", href: "/about" },
    { title: "Experience", href: "/experience" },
    { title: "Tools", href: "/tools" },
    { title: "Projects", href: "/projects" },
    { title: "Contact", href: "/contact" },
  ];

  return (
    <header
      className="py-4 shadow-2xl fixed top-0 z-50 w-full"
      style={{
        backgroundColor: "var(--nav-bg)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <span
            className="text-xl font-bold uppercase"
            style={{ color: "var(--nav-text)" }}
          >
            Chi
            <span style={{ color: "var(--hover-text)" }}>dev</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-6 items-center ml-8">
          {navLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              className="transition-colors text-base font-medium"
              style={{
                color: "var(--nav-text)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--hover-text)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--nav-text)")
              }
            >
              {link.title}
            </Link>
          ))}
        </nav>

        {/* Theme Toggle (desktop) and Mobile Menu */}
        <div className="flex items-center gap-4">
          <Toggle />
          <div className="block md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
