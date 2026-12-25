import type { ReactNode } from "react";
import { SKILLS, type SkillIconKey } from "../data/portfolioData";

function SkillLogo({ type }: { type: SkillIconKey }): ReactNode {
  switch (type) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-2.8 0-4 1.1-4 3v2h5v1H7c-2 0-3.5 1.3-3.5 3.8S5 16.5 7 16.5h1.5V14c0-1.6 1.2-2.8 3-2.8h4.2c1.4 0 2.3-1 2.3-2.4V6c0-1.9-1.4-3-6-3z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c2.8 0 4-1.1 4-3v-2h-5v-1h6c2 0 3.5-1.3 3.5-3.8S19 7.5 17 7.5h-1.5V10c0 1.6-1.2 2.8-3 2.8H8.3c-1.4 0-2.3 1-2.3 2.4V18c0 1.9 1.4 3 6 3z" />
          <circle cx="10" cy="5.8" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14" cy="18.2" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "sql":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        </svg>
      );
    case "powerbi":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <rect x="4" y="12" width="3.5" height="8" rx="1" />
          <rect x="10.25" y="8" width="3.5" height="12" rx="1" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="1" />
        </svg>
      );
    case "tableau":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 3v18M3 12h18" />
          <path d="M12 6.5h2M12 17.5h-2M6.5 12v2M17.5 12v-2" />
          <path d="M6.5 5v3M5 6.5h3M17.5 5v3M16 6.5h3M6.5 16v3M5 17.5h3M17.5 16v3M16 17.5h3" />
        </svg>
      );
    case "excel":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3.5" y="4" width="17" height="16" rx="2" />
          <path d="M3.5 9.5h17M3.5 14.5h17M10 4v16" />
        </svg>
      );
    case "seaborn":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19V5M4 19h16" />
          <path d="M6.5 15c2-4.5 4.5-6.5 7-3.5s4.5-1 6-5.5" />
          <circle cx="9.5" cy="11.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="13" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="19" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "colab":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
          <path d="M9.5 9.5L7 12l2.5 2.5M14.5 9.5L17 12l-2.5 2.5" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M18 10.2c0 3.5-4.5 4.3-12 4.8" />
        </svg>
      );
  }
}

const WORKFLOW_STEPS = [
  {
    step: "01",
    tag: "INGEST",
    title: "Raw Multi-Table Data",
    description: "Profile 9 relational source tables & schema keys.",
    badgeClass: "bg-[#0B0909] text-[#F7F4ED]",
    borderClass: "border-[#8FA28A]",
    connectorColor: "text-[#8FA28A]",
  },
  {
    step: "02",
    tag: "AUDIT",
    title: "Cleaning & Quality Gates",
    description: "Normalize dates, log exceptions & deduplicate keys.",
    badgeClass: "bg-[#8FA28A] text-[#0B0909]",
    borderClass: "border-[#8FA28A]",
    connectorColor: "text-[#8FA28A]",
  },
  {
    step: "03",
    tag: "ANALYZE",
    title: "Grain-Safe Modeling & EDA",
    description: "Aggregate facts separately, join safely & find patterns.",
    badgeClass: "bg-[#C8A96B] text-[#0B0909]",
    borderClass: "border-[#8FA28A]",
    connectorColor: "text-[#C8A96B]",
  },
  {
    step: "04",
    tag: "DELIVER",
    title: "Interactive BI Dashboard",
    description: "Power BI star schema, DAX KPIs & decision insights.",
    badgeClass: "bg-[#0B0909] text-[#C8A96B] border border-[#C8A96B]",
    borderClass: "border-[#C8A96B]",
    connectorColor: "",
  },
];

export default function SkillsSection() {
  const badgeClasses: Record<string, string> = {
    dark: "bg-[#0B0909] text-[#F7F4ED]",
    sage: "bg-[#8FA28A] text-[#0B0909] font-semibold",
    gold: "bg-[#C8A96B] text-[#0B0909] font-semibold",
  };

  return (
    <section id="skills" className="border-b border-[#C7D3C0]/80 bg-[#F7F4ED] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="border-b border-[#C7D3C0] pb-4">
          <span className="font-mono text-xs font-semibold text-[#8FA28A]">03 / CAPABILITIES</span>
          <h2 className="font-playfair mt-1 text-3xl font-bold text-[#0B0909]">
            Technical Stack &amp; Analytics Workflow
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((skill) => (
            <div
              key={skill.title}
              className="group space-y-3 rounded-2xl border border-[#C7D3C0] bg-white/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8FA28A] hover:shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C7D3C0] bg-[#F7F4ED] text-[#0B0909] transition-colors group-hover:border-[#8FA28A] group-hover:bg-[#C7D3C0]/45">
                  <SkillLogo type={skill.icon} />
                </div>
                <span
                  className={`inline-block rounded px-2.5 py-0.5 font-mono text-xs ${badgeClasses[skill.badgeStyle]}`}
                >
                  {skill.badge}
                </span>
              </div>

              <div>
                <h3 className="font-playfair text-lg font-bold text-[#0B0909]">{skill.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#525750]">{skill.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* End-to-End Relational Workflow */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[#8FA28A]">
              END-TO-END WORKFLOW
            </span>
            <span className="font-mono text-xs text-[#5C615A]">Ingest -&gt; Deliver</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className={`space-y-2 rounded-xl border ${item.borderClass} bg-white/90 p-4`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold ${item.badgeClass}`}
                  >
                    {item.step}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#8FA28A]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-playfair text-sm font-bold text-[#0B0909]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#525750]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
