"use client";

import { useRef, useState } from "react";
import { OLIST_MONTHLY_TREND, PROFILE } from "../data/portfolioData";

const MAX_ORDERS = 7600;
const OLIST_POINTS = OLIST_MONTHLY_TREND.map((d, i) => {
  const x = 6 + (i * 208) / (OLIST_MONTHLY_TREND.length - 1);
  const y = 42 - (d.orders / MAX_ORDERS) * 34;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

const FOOD_SPARK_POINTS = "6,34 42,26 78,24 114,16 150,28 186,10 214,8";

const HERO_SLIDES = [
  {
    id: "food-prices",
    title: "Indonesia Food Prices",
    tools: "Python · Tableau",
    metrics: [
      { label: "Clean Rows", value: "140,891" },
      { label: "Coverage", value: "34 Prov." },
      { label: "Peak Gap", value: "+23.7%" },
    ],
    chartLabel: "Ramadan Chicken Shift (2020–2026)",
    chartRight: "+5.3% median",
    points: FOOD_SPARK_POINTS,
  },
  {
    id: "olist",
    title: "Olist Delivery Analytics",
    tools: "Python · SQL · Power BI",
    metrics: [
      { label: "Orders", value: "99,441" },
      { label: "On-Time", value: "93.23%" },
      { label: "Score Gap", value: "-2.02 pts" },
    ],
    chartLabel: "Eligible Order Volume (2017–2018)",
    chartRight: "96,470 delivered",
    points: OLIST_POINTS,
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const slide = HERO_SLIDES[activeIndex];

  function goPrev() {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  }

  function goNext() {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  }

  function handlePointerDown(x: number) {
    dragStartX.current = x;
  }

  function handlePointerUp(x: number) {
    if (dragStartX.current === null) return;
    const delta = x - dragStartX.current;
    dragStartX.current = null;
    if (delta < -40) {
      goNext();
    } else if (delta > 40) {
      goPrev();
    }
  }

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

        {/* Bottom Trio: Value Statement | Swipeable Stacked Card | Contact Stack */}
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

          {/* Center Swipeable Stacked Featured Project Deck */}
          <div className="flex flex-col items-center md:col-span-6">
            <div
              onPointerDown={(e) => handlePointerDown(e.clientX)}
              onPointerUp={(e) => handlePointerUp(e.clientX)}
              onTouchStart={(e) => handlePointerDown(e.touches[0].clientX)}
              onTouchEnd={(e) => handlePointerUp(e.changedTouches[0].clientX)}
              className="relative w-full max-w-md cursor-grab select-none active:cursor-grabbing"
            >
              <div className="mx-5 h-3 rounded-t-xl border border-b-0 border-[#8FA28A] bg-[#8FA28A]/35" />
              <div className="mx-2.5 h-3 rounded-t-xl border border-b-0 border-[#8FA28A] bg-[#C7D3C0]/70" />

              <div className="rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/55 p-4 shadow-[0_14px_34px_-12px_rgba(11,9,9,0.16)]">
                <div className="space-y-3 rounded-xl border border-[#C7D3C0] bg-[#F7F4ED] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-playfair text-base font-bold text-[#0B0909]">
                      {slide.title}
                    </span>
                    <span className="rounded border border-[#C8A96B] bg-[#C8A96B]/25 px-2 py-0.5 font-mono text-xs text-[#0B0909]">
                      {slide.tools}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-left">
                    {slide.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-[#C7D3C0] bg-white/85 p-2.5"
                      >
                        <div className="text-xs text-[#525750]">{m.label}</div>
                        <div className="text-sm font-bold text-[#0B0909]">{m.value}</div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs text-[#525750]">
                      <span>{slide.chartLabel}</span>
                      <span className="font-mono font-semibold text-[#0B0909]">
                        {slide.chartRight}
                      </span>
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
                        points={slide.points}
                      />
                      <circle
                        cx="214"
                        cy={slide.id === "food-prices" ? 8 : 13.6}
                        r="3.5"
                        fill="#C8A96B"
                        stroke="#0B0909"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Swipe Controls & Indicator Dots */}
              <div className="mt-3 flex items-center justify-between px-1 text-xs">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="cursor-pointer rounded-md border border-[#C7D3C0] bg-white/80 px-2.5 py-1 font-medium text-[#0B0909] transition-colors hover:border-[#8FA28A]"
                >
                  &larr; Prev
                </button>

                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show ${s.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-[#0B0909]"
                          : "w-2 bg-[#8FA28A]/60 hover:bg-[#8FA28A]"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="#projects"
                    className="font-semibold text-[#0B0909] underline decoration-[#C8A96B] underline-offset-4"
                  >
                    Open &darr;
                  </a>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project"
                    className="cursor-pointer rounded-md border border-[#C7D3C0] bg-white/80 px-2.5 py-1 font-medium text-[#0B0909] transition-colors hover:border-[#8FA28A]"
                  >
                    Next &rarr;
                  </button>
                </div>
              </div>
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
