import { SKILLS } from "../data/portfolioData";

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
              className="space-y-2 rounded-2xl border border-[#C7D3C0] bg-white/80 p-5 transition-colors hover:border-[#8FA28A]"
            >
              <span
                className={`inline-block rounded px-2.5 py-0.5 font-mono text-xs ${badgeClasses[skill.badgeStyle]}`}
              >
                {skill.badge}
              </span>
              <h3 className="font-playfair pt-1 text-lg font-bold text-[#0B0909]">{skill.title}</h3>
              <p className="text-xs leading-relaxed text-[#525750]">{skill.description}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C8A96B]/45 bg-[#0B0909] px-6 py-4 text-xs text-[#F7F4ED]">
          <span className="font-semibold text-[#C8A96B]">End-to-End Workflow:</span>
          <span>1. Raw Multi-Table Data</span>
          <span className="text-[#8FA28A]" aria-hidden="true">-&gt;</span>
          <span>2. Cleaning &amp; Quality Gates</span>
          <span className="text-[#8FA28A]" aria-hidden="true">-&gt;</span>
          <span>3. Grain-Safe Modeling &amp; EDA</span>
          <span className="text-[#8FA28A]" aria-hidden="true">-&gt;</span>
          <span>4. Interactive BI Dashboard</span>
        </div>
      </div>
    </section>
  );
}
