import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#C7D3C0]/80 bg-[#F7F4ED]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        {/* Left Monogram */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B0909] font-playfair text-sm font-bold tracking-tight text-[#F7F4ED] transition-colors group-hover:bg-[#8FA28A] group-hover:text-[#0B0909]">
            {PROFILE.monogram}
          </div>
          <span className="hidden text-xs font-semibold tracking-wide text-[#0B0909] md:inline">
            Data &amp; BI
          </span>
        </a>

        {/* Clean Center Navigation (No Dynamic Island) */}
        <nav aria-label="Primary navigation" className="flex items-center gap-4 text-xs font-medium text-[#4A4E48] sm:gap-6 sm:text-sm">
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

        {/* Right Location, Availability & Download CV */}
        <div className="flex items-center gap-4">
          <div className="hidden text-right text-xs leading-tight sm:block">
            <div className="flex items-center justify-end gap-1.5 font-semibold text-[#0B0909]">
              <span>{PROFILE.location}</span>
              <span className="h-2 w-2 rounded-full bg-[#8FA28A]" aria-hidden="true" />
            </div>
            <div className="text-[#5C615A]">{PROFILE.availability}</div>
          </div>
          <a
            href={PROFILE.cvUrl}
            download="Ghazy_Fathin_Febozsa_CV.pdf"
            className="rounded-lg border border-[#C8A96B]/70 bg-[#0B0909] px-3 py-1.5 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
          >
            Download CV
          </a>
        </div>
      </div>
    </header>
  );
}
