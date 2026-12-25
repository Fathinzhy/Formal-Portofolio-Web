"use client";

import { useState } from "react";
import {
  FOOD_QUALITY_SUMMARY,
  PROVINCE_PREMIUMS,
  RAMADAN_EFFECTS,
  type FoodCommodity,
} from "../data/foodPricesDashboardData";

const COMMODITIES: FoodCommodity[] = [
  "Average",
  "Chicken",
  "Shallots",
  "Garlic",
  "Eggs",
  "Cooking oil",
  "Rice",
  "Beef",
  "Sugar",
];

export default function FoodPricesDashboard() {
  const [selectedProvince, setSelectedProvince] = useState<string>("ALL");
  const [selectedCommodity, setSelectedCommodity] = useState<FoodCommodity>("Average");

  const sortedProvinces = [...PROVINCE_PREMIUMS].sort(
    (a, b) => b[selectedCommodity] - a[selectedCommodity]
  );

  const activeProvinceObj =
    selectedProvince === "ALL"
      ? null
      : PROVINCE_PREMIUMS.find((p) => p.province === selectedProvince) ?? null;

  const activeRamadanObj =
    selectedCommodity === "Average"
      ? RAMADAN_EFFECTS[0] // Chicken as highlight when Average is selected
      : RAMADAN_EFFECTS.find((r) => r.commodity === selectedCommodity) ?? RAMADAN_EFFECTS[0];

  const topHighest = sortedProvinces.slice(0, 4);
  const topLowest = sortedProvinces.slice(-3).reverse();
  const displayProvinces = [...topHighest, ...topLowest];

  const maxAbsPremium = Math.max(
    15,
    ...displayProvinces.map((p) => Math.abs(p[selectedCommodity]))
  );

  return (
    <div className="space-y-5 rounded-2xl border border-[#8FA28A] bg-[#F7F4ED] p-5 sm:p-6">
      {/* Tableau-Style Slicer Bar */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#C7D3C0] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#C8A96B]" />
            <span className="font-mono text-xs font-bold text-[#0B0909] uppercase">
              Interactive Food Price Explorer
            </span>
          </div>
          <p className="text-xs text-[#525750]">
            Active Scope:{" "}
            <strong className="text-[#0B0909]">
              {activeProvinceObj ? activeProvinceObj.province : "All 34 Provinces"} ·{" "}
              {selectedCommodity}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label="Filter by commodity"
            value={selectedCommodity}
            onChange={(e) => setSelectedCommodity(e.target.value as FoodCommodity)}
            className="cursor-pointer rounded-lg border border-[#8FA28A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0909]"
          >
            {COMMODITIES.map((c) => (
              <option key={c} value={c}>
                Commodity: {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by province"
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
            className="cursor-pointer rounded-lg border border-[#8FA28A] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B0909]"
          >
            <option value="ALL">All Provinces (34)</option>
            {PROVINCE_PREMIUMS.map((p) => (
              <option key={p.province} value={p.province}>
                {p.province} ({p[selectedCommodity] >= 0 ? "+" : ""}
                {p[selectedCommodity].toFixed(1)}%)
              </option>
            ))}
          </select>

          {(selectedProvince !== "ALL" || selectedCommodity !== "Average") && (
            <button
              type="button"
              onClick={() => {
                setSelectedProvince("ALL");
                setSelectedCommodity("Average");
              }}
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
          <div className="text-xs text-[#525750]">WFP Clean Records</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {FOOD_QUALITY_SUMMARY.cleanRows.toLocaleString("en-US")}
          </div>
          <div className="text-xs text-[#5C615A]">
            {FOOD_QUALITY_SUMMARY.markets} markets · {FOOD_QUALITY_SUMMARY.provinces} provinces
          </div>
        </div>

        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">
            {activeProvinceObj ? `${activeProvinceObj.province} Gap` : "Highest Province Gap"}
          </div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {activeProvinceObj
              ? `${activeProvinceObj[selectedCommodity] >= 0 ? "+" : ""}${activeProvinceObj[selectedCommodity].toFixed(1)}%`
              : `+${sortedProvinces[0][selectedCommodity].toFixed(1)}%`}
          </div>
          <div className="text-xs text-[#5C615A]">
            {activeProvinceObj
              ? `vs. national median (${selectedCommodity})`
              : `${sortedProvinces[0].province} (${selectedCommodity})`}
          </div>
        </div>

        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">
            Ramadan Shift ({activeRamadanObj.commodity})
          </div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {activeRamadanObj.ramadanMedian >= 0 ? "+" : ""}
            {activeRamadanObj.ramadanMedian.toFixed(1)}%
          </div>
          <div className="text-xs text-[#5C615A]">
            vs. {activeRamadanObj.otherMedian.toFixed(1)}% other months
          </div>
        </div>

        <div className="rounded-xl border border-[#C7D3C0] bg-white/85 p-3.5">
          <div className="text-xs text-[#525750]">Quality Gates</div>
          <div className="font-playfair mt-0.5 text-2xl font-bold text-[#0B0909]">
            {FOOD_QUALITY_SUMMARY.gatesPassed} / {FOOD_QUALITY_SUMMARY.totalGates} PASS
          </div>
          <div className="text-xs text-[#5C615A]">
            {FOOD_QUALITY_SUMMARY.flaggedExceptions} outliers flagged
          </div>
        </div>
      </div>

      {/* 2-Panel Visuals: Province Premium Extremes & Ramadan Commodity Effect */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Province Premium Extremes */}
        <div className="space-y-3 rounded-xl border border-[#C7D3C0] bg-white/85 p-4 lg:col-span-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0B0909]">
              Province Price Premium vs. Median ({selectedCommodity})
            </span>
            <span className="font-mono text-[#525750]">Click row to inspect</span>
          </div>

          <div className="space-y-2">
            {displayProvinces.map((row) => {
              const val = row[selectedCommodity];
              const isSelected = selectedProvince === row.province;
              const widthPct = Math.max(6, (Math.abs(val) / maxAbsPremium) * 100);
              return (
                <button
                  key={row.province}
                  type="button"
                  onClick={() =>
                    setSelectedProvince(isSelected ? "ALL" : row.province)
                  }
                  className={`flex w-full cursor-pointer items-center gap-2 rounded p-1 text-left text-xs transition-colors ${
                    isSelected ? "bg-[#C7D3C0]/55" : "hover:bg-[#F7F4ED]"
                  }`}
                >
                  <span className="w-36 truncate font-medium text-[#0B0909]">
                    {row.province}
                  </span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E8E4DA]">
                    <div
                      style={{ width: `${widthPct}%` }}
                      className={`h-full rounded-full ${
                        isSelected
                          ? "bg-[#C8A96B]"
                          : val >= 0
                            ? "bg-[#0B0909]"
                            : "bg-[#8FA28A]"
                      }`}
                    />
                  </div>
                  <span className="w-14 text-right font-mono font-semibold text-[#0B0909]">
                    {val >= 0 ? "+" : ""}
                    {val.toFixed(1)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ramadan Effect Across 8 Staples */}
        <div className="space-y-3 rounded-xl border border-[#C7D3C0] bg-white/85 p-4 lg:col-span-6">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#0B0909]">
              Ramadan Price Effect (2020–2026 Median)
            </span>
            <span className="font-mono text-[#525750]">Click to select food</span>
          </div>

          <div className="space-y-1.5">
            {RAMADAN_EFFECTS.map((r) => {
              const isSelected = selectedCommodity === r.commodity;
              return (
                <button
                  key={r.commodity}
                  type="button"
                  onClick={() => setSelectedCommodity(r.commodity as FoodCommodity)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? "bg-[#0B0909] text-[#F7F4ED]"
                      : "bg-[#F7F4ED]/75 text-[#0B0909] hover:bg-[#C7D3C0]/45"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{r.commodity}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-[#C8A96B]" : "text-[#5C615A]"
                      }`}
                    >
                      ({r.yearsWithRise}/7 yrs up)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="font-bold">
                      {r.ramadanMedian >= 0 ? "+" : ""}
                      {r.ramadanMedian.toFixed(1)}%
                    </span>
                    <span
                      className={`text-[11px] ${
                        isSelected ? "text-[#C7D3C0]" : "text-[#5C615A]"
                      }`}
                    >
                      vs {r.otherMedian.toFixed(1)}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
