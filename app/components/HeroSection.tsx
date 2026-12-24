import { OLIST_MONTHLY_TREND, PROFILE } from "../data/portfolioData";

export default function HeroSection() {
  // Build SVG polyline points from real monthly order volume (max ~7544 -> scaled cleanly)
  const maxOrders = 7600;
  const chartPoints = OLIST_MONTHLY_TREND.map((d, i) => {
    const x = 6 + (i * 208) / (OLIST_MONTHLY_TREND.length - 1);
    const y = 42 - (d.orders / maxOrders) * 34;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#C7D3C0]/80 bg-[#F7F4ED] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20"
    >
      {/* Subtle Wireframe Globe Backdrop */}
      <svg
        viewBox="0 0 400 220"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 w-[380px] -translate-x-1/2 text-[#C7D3C0] opacity-55 sm:w-[540px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
      >
        <circle cx="200" cy="180" r="150" />
        <ellipse cx="200" cy="180" rx="100" ry="150" />
        <ellipse cx="200" cy="180" rx="48" ry="150" />
        <line x1="50" y1="180" x2="350" y2="180" />
        <ellipse cx="200" cy="130" rx="141" ry="32" />
        <ellipse cx="200" cy="85" rx="115" ry="22" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Centered Headline Block (No Photo) */}
        <div className="flex flex-col items-center text-center">
          <span className="rounded-full border border-[#8FA28A] bg-[#C7D3C0]/55 px-4 py-1.5 text-xs font-bold tracking-wider text-[#0B0909] uppercase">
            {PROFILE.roleBadge}
          </span>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <h1 className="font-playfair text-4xl font-bold tracking-tight text-[#0B0909] sm:text-5xl lg:text-6xl">
              Hi I&apos;m {PROFILE.name}
            </h1>
            <span className="hidden -rotate-6 whitespace-nowrap text-xs font-semibold italic text-[#8FA28A] sm:inline-block">
              &larr; Nice to meet you! :)
            </span>
          </div>

          <p className="mt-3 text-xl font-medium tracking-tight text-[#525750] sm:text-3xl">
            {PROFILE.headlineSubtitle}
          </p>
        </div>

        {/* Bottom Trio: Value Statement | Stacked Olist Card | Contact Stack */}
        <div className="mt-14 grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          {/* Bottom Left */}
          <div className="space-y-3 text-left md:col-span-3">
            <p className="text-sm font-semibold leading-snug text-[#0B0909]">
              {PROFILE.tagline}
            </p>
            <p className="text-xs text-[#525750]">{PROFILE.education}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center rounded-lg border border-[#C8A96B]/70 bg-[#0B0909] px-4 py-2 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
              >
                Explore Case Study
              </a>
              <a
                href={PROFILE.cvUrl}
                download="Ghazy_Fathin_Febozsa_CV.pdf"
                className="inline-flex items-center rounded-lg border border-[#8FA28A] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#0B0909] transition-colors hover:bg-[#C7D3C0]/40"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Center Stacked Featured Project Card */}
          <div className="flex flex-col items-center md:col-span-6">
            <div className="relative w-full max-w-md">
              <span className="hidden rotate-6 text-xs font-medium italic text-[#0B0909] sm:block sm:absolute sm:-right-24 sm:top-4">
                &swarr; Featured Project
              </span>

              <div className="mx-5 h-3 rounded-t-xl border border-b-0 border-[#8FA28A] bg-[#8FA28A]/35" />
              <div className="mx-2.5 h-3 rounded-t-xl border border-b-0 border-[#8FA28A] bg-[#C7D3C0]/70" />

              <a
                href="#projects"
                className="block rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/55 p-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-3 rounded-xl border border-[#C7D3C0] bg-[#F7F4ED] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-playfair text-base font-bold text-[#0B0909]">
                      Olist Delivery Analytics
                    </span>
                    <span className="rounded border border-[#C8A96B] bg-[#C8A96B]/25 px-2 py-0.5 font-mono text-xs text-[#0B0909]">
                      Python · SQL · Power BI
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-left">
                    <div className="rounded-lg border border-[#C7D3C0] bg-white/85 p-2.5">
                      <div className="text-xs text-[#525750]">Orders</div>
                      <div className="text-sm font-bold text-[#0B0909]">99,441</div>
                    </div>
                    <div className="rounded-lg border border-[#C7D3C0] bg-white/85 p-2.5">
                      <div className="text-xs text-[#525750]">On-Time</div>
                      <div className="text-sm font-bold text-[#0B0909]">93.23%</div>
                    </div>
                    <div className="rounded-lg border border-[#C7D3C0] bg-white/85 p-2.5">
                      <div className="text-xs text-[#525750]">Score Gap</div>
                      <div className="text-sm font-bold text-[#0B0909]">-2.02 pts</div>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-[#525750]">
                      <span>Eligible Order Volume (2017–2018)</span>
                      <span className="font-mono font-semibold text-[#0B0909]">96,470 delivered</span>
                    </div>
                    <svg viewBox="0 0 220 46" className="h-12 w-full overflow-visible">
                      <polyline
                        fill="none"
                        stroke="#C7D3C0"
                        strokeWidth="1"
                        points="4,42 216,42"
                      />
                      <polyline
                        fill="none"
                        stroke="#8FA28A"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points={chartPoints}
                      />
                      <circle cx="214" cy="13.6" r="3.5" fill="#C8A96B" stroke="#0B0909" strokeWidth="1" />
                    </svg>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Bottom Right Contact Stack */}
          <div className="space-y-3 text-left md:col-span-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-[#C7D3C0]/35"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B0909] text-xs font-semibold text-[#F7F4ED]">
                @
              </div>
              <div className="min-w-0">
                <div className="text-xs text-[#5C615A]">Email</div>
                <div className="truncate text-xs font-semibold text-[#0B0909]">{PROFILE.email}</div>
              </div>
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-[#C7D3C0]/35"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8FA28A] text-xs font-bold text-[#0B0909]">
                GH
              </div>
              <div className="min-w-0">
                <div className="text-xs text-[#5C615A]">GitHub</div>
                <div className="truncate text-xs font-semibold text-[#0B0909]">github.com/Fathinzhy</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
