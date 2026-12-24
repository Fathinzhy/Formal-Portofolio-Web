"use client";

import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C7D3C0]/80 bg-[#F7F4ED]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4">
        {/* Left Monogram + Name */}
        <a href="#home" className="group flex items-center gap-2.5 shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8A96B]/40 bg-[#0B0909] font-playfair text-sm font-bold tracking-tight text-[#F7F4ED] transition-colors group-hover:bg-[#8FA28A] group-hover:text-[#0B0909]">
            {PROFILE.monogram}
          </div>
          <div className="leading-tight">
            <span className="block text-xs font-bold tracking-tight text-[#0B0909] sm:text-sm">
              Ghazy Fathin
            </span>
            <span className="block text-[11px] font-medium text-[#5C615A]">
              Data &amp; BI Analyst
            </span>
          </div>
        </a>

        {/* Desktop Center Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 rounded-full border border-[#C7D3C0]/80 bg-white/60 px-5 py-2 text-xs font-medium text-[#4A4E48] md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-[#0B0909] hover:underline hover:decoration-[#C8A96B] hover:underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions (Desktop + Mobile) */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          <div className="hidden text-right text-xs leading-tight lg:block">
            <div className="flex items-center justify-end gap-1.5 font-semibold text-[#0B0909]">
              <span>{PROFILE.location}</span>
              <span className="h-2 w-2 rounded-full bg-[#8FA28A]" aria-hidden="true" />
            </div>
            <div className="text-[#5C615A]">{PROFILE.availability}</div>
          </div>

          <a
            href={PROFILE.cvUrl}
            download="Ghazy_Fathin_Febozsa_CV.pdf"
            className="whitespace-nowrap rounded-lg border border-[#C8A96B]/70 bg-[#0B0909] px-3 py-2 text-xs font-semibold text-[#F7F4ED] shadow-xs transition-colors hover:bg-[#1f1c1c]"
          >
            Download CV
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#C7D3C0] bg-white/80 text-[#0B0909] transition-colors hover:border-[#8FA28A] md:hidden"
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-[#C7D3C0]/80 bg-[#F7F4ED] px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B0909] transition-colors hover:bg-[#C7D3C0]/45"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center justify-between border-t border-[#C7D3C0]/70 pt-3 text-xs text-[#5C615A]">
            <span className="flex items-center gap-1.5 font-medium text-[#0B0909]">
              <span className="h-2 w-2 rounded-full bg-[#8FA28A]" />
              {PROFILE.location}
            </span>
            <span>{PROFILE.availability}</span>
          </div>
        </div>
      )}
    </header>
  );
}
