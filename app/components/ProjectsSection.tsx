"use client";

import { useState } from "react";
import {
  FOOD_PIPELINE,
  FOOD_RECOMMENDATIONS,
  OLIST_KPIS,
  OLIST_MONTHLY_TREND,
  OLIST_PIPELINE,
  OLIST_RECOMMENDATIONS,
  PROFILE,
  PROJECTS,
} from "../data/portfolioData";
import FoodPricesDashboard from "./FoodPricesDashboard";
import OlistInteractiveDashboard from "./OlistInteractiveDashboard";

const FILTERS = ["All", "Python", "SQL / BigQuery", "Power BI", "Tableau"];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [foodView, setFoodView] = useState<"dashboard" | "overview">("dashboard");
  const [olistView, setOlistView] = useState<"dashboard" | "overview">("dashboard");
  const [selectedMonth, setSelectedMonth] = useState(OLIST_MONTHLY_TREND[8]); // 2018-03 peak

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tools.includes(activeFilter));

  const foodProject = visibleProjects.find((p) => p.id === "food-prices");
  const flagship = visibleProjects.find((p) => p.id === "olist");

  return (
    <section id="projects" className="border-b border-[#C7D3C0]/80 bg-[#F7F4ED] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Section Header + Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C7D3C0] pb-4">
          <div>
            <span className="font-mono text-xs font-semibold text-[#8FA28A]">04 / CASE STUDIES</span>
            <h2 className="font-playfair mt-1 text-3xl font-bold text-[#0B0909]">
              Featured Analytics Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "border border-[#C7D3C0] bg-[#C7D3C0]/45 text-[#0B0909] hover:border-[#8FA28A]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Newest Case Study: Indonesia Food Price Monitor */}
        {foodProject && (
          <div className="space-y-6 rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/30 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C7D3C0] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-[#0B0909] px-2.5 py-0.5 font-semibold text-[#C8A96B]">
                  NEWEST CASE STUDY
                </span>
                <span className="font-mono text-[#525750]">Public Policy &amp; Retail BI</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-lg border border-[#8FA28A] bg-[#F7F4ED] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setFoodView("dashboard")}
                  className={`cursor-pointer rounded-md px-3 py-1 font-semibold transition-colors ${
                    foodView === "dashboard"
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "text-[#525750] hover:text-[#0B0909]"
                  }`}
                >
                  Interactive Explorer
                </button>
                <button
                  type="button"
                  onClick={() => setFoodView("overview")}
                  className={`cursor-pointer rounded-md px-3 py-1 font-semibold transition-colors ${
                    foodView === "overview"
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "text-[#525750] hover:text-[#0B0909]"
                  }`}
                >
                  Case Study &amp; Pipeline
                </button>
              </div>
            </div>

            {foodView === "dashboard" ? (
              <div className="space-y-4">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#0B0909] sm:text-3xl">
                    {foodProject.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#525750]">
                    Powered by your WFP processed star-schema exports (221 markets, 34 provinces, 2020–2026)
                  </p>
                </div>
                <FoodPricesDashboard />
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-playfair text-2xl font-bold text-[#0B0909] sm:text-3xl">
                      {foodProject.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#525750]">
                      {foodProject.subtitle}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#3A3D38]">
                    {foodProject.description}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#0B0909]">
                    {foodProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A96B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {foodProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[#8FA28A] bg-[#F7F4ED] px-2.5 py-1 font-mono text-xs text-[#0B0909]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {FOOD_PIPELINE.map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-xl border border-[#C7D3C0] bg-white/75 p-3.5"
                    >
                      <div className="font-mono text-xs font-bold text-[#8FA28A]">
                        STAGE {stage.step}
                      </div>
                      <div className="mt-1 text-xs font-bold text-[#0B0909]">{stage.name}</div>
                      <div className="mt-1 text-xs leading-relaxed text-[#525750]">
                        {stage.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 rounded-xl border border-[#C8A96B] bg-[#F7F4ED] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-playfair text-base font-bold text-[#0B0909]">
                  Recommended Policy &amp; Supply Actions
                </h4>
                <span className="font-mono text-xs font-semibold text-[#8FA28A]">
                  FROM INSIGHT TO DECISION
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {FOOD_RECOMMENDATIONS.map((rec) => (
                  <div
                    key={rec.title}
                    className="rounded-lg border border-[#C7D3C0] bg-white/85 p-3.5"
                  >
                    <div className="text-xs font-bold text-[#0B0909]">{rec.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#525750]">
                      {rec.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Flagship Olist Case Study */}
        {flagship && (
          <div className="space-y-6 rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/30 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C7D3C0] pb-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-[#0B0909] px-2.5 py-0.5 font-semibold text-[#C8A96B]">
                  FLAGSHIP CASE STUDY
                </span>
                <span className="font-mono text-[#525750]">E-Commerce Delivery &amp; CX</span>
              </div>

              <div className="flex items-center gap-1.5 rounded-lg border border-[#8FA28A] bg-[#F7F4ED] p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setOlistView("dashboard")}
                  className={`cursor-pointer rounded-md px-3 py-1 font-semibold transition-colors ${
                    olistView === "dashboard"
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "text-[#525750] hover:text-[#0B0909]"
                  }`}
                >
                  Interactive BI Dashboard
                </button>
                <button
                  type="button"
                  onClick={() => setOlistView("overview")}
                  className={`cursor-pointer rounded-md px-3 py-1 font-semibold transition-colors ${
                    olistView === "overview"
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "text-[#525750] hover:text-[#0B0909]"
                  }`}
                >
                  Case Study &amp; Pipeline
                </button>
              </div>
            </div>

            {olistView === "dashboard" ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h3 className="font-playfair text-2xl font-bold text-[#0B0909] sm:text-3xl">
                      {flagship.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#525750]">
                      Powered by your Power BI star-schema exports (27 states, 16 categories, 20 months)
                    </p>
                  </div>
                  <a
                    href={PROFILE.olistRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B0909] px-3.5 py-1.5 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
                  >
                    View GitHub Repo &rarr;
                  </a>
                </div>
                <OlistInteractiveDashboard />
              </div>
            ) : (
            <>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#0B0909] sm:text-3xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#525750]">{flagship.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#3A3D38]">{flagship.description}</p>

                <ul className="space-y-1.5 text-xs text-[#0B0909]">
                  {flagship.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C8A96B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {flagship.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-[#8FA28A] bg-[#F7F4ED] px-2.5 py-1 font-mono text-xs text-[#0B0909]"
                    >
                      {tool}
                    </span>
                  ))}
                  <a
                    href={PROFILE.olistRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-[#0B0909] px-3.5 py-1.5 text-xs font-semibold text-[#F7F4ED] transition-colors hover:bg-[#1f1c1c]"
                  >
                    View GitHub Repo &rarr;
                  </a>
                </div>
              </div>

              {/* Interactive Monthly Late Delivery Rate Chart */}
              <div className="space-y-4 rounded-xl border border-[#8FA28A] bg-[#F7F4ED] p-5 lg:col-span-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#0B0909]">
                      Monthly Late Delivery Rate (%)
                    </div>
                    <div className="text-xs text-[#525750]">
                      Click or hover a bar to inspect cohort metrics
                    </div>
                  </div>
                  <span className="rounded border border-[#C8A96B] bg-[#C8A96B]/25 px-2 py-0.5 font-mono text-xs font-semibold text-[#0B0909]">
                    {selectedMonth.month}
                  </span>
                </div>

                {/* Bar Chart */}
                <div className="flex h-36 items-end gap-1.5 border-b border-[#C7D3C0] pb-2 pt-4">
                  {OLIST_MONTHLY_TREND.map((item) => {
                    const heightPct = Math.max(8, (item.lateRatePct / 20) * 100);
                    const isSelected = selectedMonth.month === item.month;
                    return (
                      <button
                        key={item.month}
                        type="button"
                        onClick={() => setSelectedMonth(item)}
                        onMouseEnter={() => setSelectedMonth(item)}
                        aria-label={`${item.month}: ${item.lateRatePct}% late rate`}
                        className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1"
                      >
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full rounded-t transition-colors ${
                            isSelected
                              ? "bg-[#C8A96B] ring-1 ring-[#0B0909]"
                              : item.lateRatePct > 10
                                ? "bg-[#0B0909]"
                                : "bg-[#8FA28A] group-hover:bg-[#0B0909]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Selected Cohort Readout */}
                <div className="grid grid-cols-3 gap-2 rounded-lg border border-[#C7D3C0] bg-white/85 p-3 text-xs">
                  <div>
                    <div className="text-[#5C615A]">Eligible Orders</div>
                    <div className="font-bold text-[#0B0909]">
                      {selectedMonth.orders.toLocaleString("en-US")}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#5C615A]">Late Rate</div>
                    <div className="font-bold text-[#0B0909]">{selectedMonth.lateRatePct}%</div>
                  </div>
                  <div>
                    <div className="text-[#5C615A]">Mean Review</div>
                    <div className="font-bold text-[#0B0909]">{selectedMonth.reviewScore} / 5</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified KPI Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {OLIST_KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-[#C7D3C0] bg-[#F7F4ED] p-3.5"
                >
                  <div className="text-xs text-[#525750]">{kpi.label}</div>
                  <div className="font-playfair mt-0.5 text-xl font-bold text-[#0B0909]">
                    {kpi.value}
                  </div>
                  <div className="mt-0.5 text-xs text-[#5C615A]">{kpi.detail}</div>
                </div>
              ))}
            </div>

            {/* 4-Notebook Pipeline */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {OLIST_PIPELINE.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-xl border border-[#C7D3C0] bg-white/75 p-3.5"
                >
                  <div className="font-mono text-xs font-bold text-[#8FA28A]">
                    NOTEBOOK {stage.step}
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#0B0909]">{stage.name}</div>
                  <div className="mt-1 text-xs leading-relaxed text-[#525750]">
                    {stage.detail}
                  </div>
                </div>
              ))}
            </div>
            </>
            )}

            {/* Business Recommendations (Visible in both views) */}
            <div className="space-y-3 rounded-xl border border-[#C8A96B] bg-[#F7F4ED] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-playfair text-base font-bold text-[#0B0909]">
                  Recommended Business Actions
                </h4>
                <span className="font-mono text-xs font-semibold text-[#8FA28A]">
                  FROM INSIGHT TO DECISION
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {OLIST_RECOMMENDATIONS.map((rec) => (
                  <div
                    key={rec.title}
                    className="rounded-lg border border-[#C7D3C0] bg-white/85 p-3.5"
                  >
                    <div className="text-xs font-bold text-[#0B0909]">{rec.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-[#525750]">
                      {rec.action}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
