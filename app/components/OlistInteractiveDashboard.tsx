"use client";

import { useState } from "react";
import {
  OLIST_CATEGORIES,
  OLIST_MONTHS,
  OLIST_STATES,
} from "../data/olistDashboardData";

const QUALIFIED_STATES = OLIST_STATES.filter((s) => s.qualified).sort(
  (a, b) => b.lateRate - a.lateRate
);

export default function OlistInteractiveDashboard() {
  const [selectedState, setSelectedState] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedMonth, setSelectedMonth] = useState<string>("ALL");

  const activeStateObj =
    selectedState === "ALL"
      ? null
      : OLIST_STATES.find((s) => s.state === selectedState) ?? null;
  const activeCatObj =
    selectedCategory === "ALL"
      ? null
      : OLIST_CATEGORIES.find((c) => c.category === selectedCategory) ?? null;
  const activeMonthObj =
    selectedMonth === "ALL"
      ? null
      : OLIST_MONTHS.find((m) => m.month === selectedMonth) ?? null;

  // Determine KPI readout from active slicer (priority: Month -> State -> Category -> Overall Baseline)
  const kpiScope = activeMonthObj
    ? `Month: ${activeMonthObj.month}`
    : activeStateObj
      ? `State: ${activeStateObj.state}`
      : activeCatObj
        ? `Category: ${activeCatObj.category.replace(/_/g, " ")}`
        : "Overall Baseline (96,470 eligible)";

  const kpiOrders = activeMonthObj
    ? activeMonthObj.orders
    : activeStateObj
      ? activeStateObj.orders
      : activeCatObj
        ? activeCatObj.orders
        : 96470;

  const kpiLateRate = activeMonthObj
    ? activeMonthObj.lateRate
    : activeStateObj
      ? activeStateObj.lateRate
      : activeCatObj
        ? activeCatObj.lateRate
        : 6.77;

  const kpiReview = activeMonthObj
    ? activeMonthObj.reviewScore
    : activeStateObj
      ? activeStateObj.reviewScore
      : activeCatObj
        ? activeCatObj.reviewScore
        : 4.09;

  const kpiLowRating = activeStateObj
    ? activeStateObj.lowRatingShare
    : activeCatObj
      ? activeCatObj.lowRatingShare
      : 14.64;

  function resetFilters() {
    setSelectedState("ALL");
    setSelectedCategory("ALL");
    setSelectedMonth("ALL");
  }

  return (
    <div className="space-y-5 rounded-2xl border border-[#8FA28A] bg-[#F7F4ED] p-5 sm:p-6">
      {/* Power BI Slicer Bar */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#C7D3C0] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C8A96B]" />
            <span className="font-mono text-xs font-bold text-[#0B0909] uppercase">
              Interactive BI Explorer
            </span>
          </div>
          <p className="text-xs text-[#525750]">
            Active Scope: <strong className="text-[#0B0909]">{kpiScope}</strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="Filter by state"
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedMonth("ALL");
              setSelectedCategory("ALL");
            }}
            className="cursor-pointer rounded-lg border border-[#8FA28A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0909]"
          >
            <option value="ALL">All States (27)</option>
            {QUALIFIED_STATES.map((s) => (
              <option key={s.state} value={s.state}>
                {s.state} ({s.lateRate}% late)
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSelectedState("ALL");
              setSelectedMonth("ALL");
            }}
            className="cursor-pointer rounded-lg border border-[#8FA28A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0909]"
          >
            <option value="ALL">Top Categories (16)</option>
            {OLIST_CATEGORIES.map((c) => (
              <option key={c.category} value={c.category}>
                {c.category.replace(/_/g, " ")} ({c.lateRate}%)
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by month"
            value={selectedMonth}
            onChange={(e) => {
              setSelectedMonth(e.target.value);
              setSelectedState("ALL");
              setSelectedCategory("ALL");
            }}
            className="cursor-pointer rounded-lg border border-[#8FA28A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0909]"
          >
            <option value="ALL">All Months (2017–2018)</option>
            {OLIST_MONTHS.map((m) => (
              <option key={m.month} value={m.month}>
                {m.month} ({m.lateRate}% late)
              </option>
            ))}
          </select>

          {(selectedState !== "ALL" ||
            selectedCategory !== "ALL" ||
            selectedMonth !== "ALL") && (
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer rounded-lg bg-[#0B0909] px-3 py-1.5 text-xs font-semibold text-[#F7F4ED]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Dynamic KPI Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">Eligible Orders</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {kpiOrders.toLocaleString("en-US")}
          </div>
        </div>
        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">Late Delivery Rate</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {kpiLateRate.toFixed(2)}%
          </div>
        </div>
        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">Mean Review Score</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {kpiReview.toFixed(2)} / 5
          </div>
        </div>
        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">Low-Rating Share (&le;2)</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {kpiLowRating.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* 3-Panel Interactive Visuals */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Monthly Late Rate Trend */}
        <div className="space-y-3 rounded-xl border border-[#C7D3C0] bg-white/85 p-4 lg:col-span-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0B0909]">Monthly Late Rate (2017–2018)</span>
            <span className="font-mono text-[#525750]">Click bar to filter</span>
          </div>
          <div className="flex h-36 items-end gap-1 border-b border-[#C7D3C0] pb-2 pt-3">
            {OLIST_MONTHS.map((m) => {
              const heightPct = Math.max(8, (m.lateRate / 20) * 100);
              const isSelected = selectedMonth === m.month;
              return (
                <button
                  key={m.month}
                  type="button"
                  title={`${m.month}: ${m.lateRate}% late (${m.orders.toLocaleString("en-US")} orders)`}
                  onClick={() => {
                    setSelectedMonth(isSelected ? "ALL" : m.month);
                    setSelectedState("ALL");
                    setSelectedCategory("ALL");
                  }}
                  className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end"
                >
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t transition-colors ${
                      isSelected
                        ? "bg-[#C8A96B] ring-1 ring-[#0B0909]"
                        : m.lateRate >= 12
                          ? "bg-[#0B0909]"
                          : "bg-[#8FA28A] group-hover:bg-[#0B0909]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="flex justify-between font-mono text-xs text-[#5C615A]">
            <span>2017-01</span>
            <span>2018-03 (18.96%)</span>
            <span>2018-08</span>
          </div>
        </div>

        {/* Top Qualified States by Late Rate */}
        <div className="space-y-2.5 rounded-xl border border-[#C7D3C0] bg-white/85 p-4 lg:col-span-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0B0909]">Top States by Late Rate</span>
            <span className="font-mono text-[#525750]">n &ge; 500</span>
          </div>
          <div className="space-y-2">
            {QUALIFIED_STATES.slice(0, 6).map((s) => {
              const isSelected = selectedState === s.state;
              const widthPct = Math.min(100, (s.lateRate / 20) * 100);
              return (
                <button
                  key={s.state}
                  type="button"
                  onClick={() => {
                    setSelectedState(isSelected ? "ALL" : s.state);
                    setSelectedMonth("ALL");
                    setSelectedCategory("ALL");
                  }}
                  className={`flex w-full cursor-pointer items-center gap-2 rounded p-1 text-left text-xs transition-colors ${
                    isSelected ? "bg-[#C7D3C0]/55" : "hover:bg-[#F7F4ED]"
                  }`}
                >
                  <span className="w-7 font-mono font-bold text-[#0B0909]">{s.state}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E8E4DA]">
                    <div
                      style={{ width: `${widthPct}%` }}
                      className={`h-full rounded-full ${
                        isSelected ? "bg-[#C8A96B]" : "bg-[#8FA28A]"
                      }`}
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-[#0B0909]">
                    {s.lateRate}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Categories by Volume / Late Rate */}
        <div className="space-y-2.5 rounded-xl border border-[#C7D3C0] bg-white/85 p-4 lg:col-span-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0B0909]">Top Categories</span>
            <span className="font-mono text-[#525750]">Late %</span>
          </div>
          <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
            {OLIST_CATEGORIES.slice(0, 8).map((c) => {
              const isSelected = selectedCategory === c.category;
              return (
                <button
                  key={c.category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(isSelected ? "ALL" : c.category);
                    setSelectedState("ALL");
                    setSelectedMonth("ALL");
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "hover:bg-[#C7D3C0]/40 text-[#0B0909]"
                  }`}
                >
                  <span className="truncate capitalize">
                    {c.category.replace(/_/g, " ")}
                  </span>
                  <span className="ml-2 shrink-0 font-mono font-semibold">
                    {c.lateRate}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
