export default function AboutSection() {
  return (
    <section id="about" className="border-b border-[#C7D3C0]/80 bg-[#F7F4ED] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C7D3C0] pb-4">
          <div>
            <span className="font-mono text-xs font-semibold text-[#8FA28A]">02 / ABOUT ME</span>
            <h2 className="font-playfair mt-1 text-3xl font-bold text-[#0B0909]">
              Background &amp; Analytical Mindset
            </h2>
          </div>
          <span className="rounded-full border border-[#8FA28A] bg-[#C7D3C0]/55 px-3.5 py-1.5 text-xs font-semibold text-[#0B0909]">
            Telkom University · Information Technology
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-4 text-sm leading-relaxed text-[#3A3D38] md:col-span-7 sm:text-base">
            <p>
              I am an <strong className="text-[#0B0909]">Information Technology graduate from Telkom University</strong> with a strong interest in Data Analytics and Business Intelligence. My strengths lie in data cleaning, data processing, exploratory data analysis, and data visualization using{" "}
              <strong className="text-[#0B0909]">Python (Pandas), SQL (BigQuery), Power BI, and Tableau</strong>.
            </p>
            <p>
              I enjoy working with complex, multi-table datasets—auditing data quality, identifying patterns, and transforming raw information into clear, decision-ready dashboards. Beyond technical execution, I bring analytical thinking, structured problem-solving, attention to detail, and a strong willingness to learn.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "Analytical Thinking",
                "Structured Problem-Solving",
                "Attention to Detail",
                "Continuous Learning",
              ].map((trait) => (
                <span
                  key={trait}
                  className="rounded-lg border border-[#C7D3C0] bg-white/80 px-3 py-1.5 text-xs font-medium text-[#0B0909]"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#8FA28A] bg-[#C7D3C0]/35 p-5 md:col-span-5">
            <h3 className="font-playfair text-lg font-bold text-[#0B0909]">Career Roadmap</h3>
            <div className="space-y-3 text-xs">
              <div className="rounded-xl border border-[#C8A96B] bg-[#F7F4ED] p-3.5">
                <div className="font-bold text-[#0B0909]">Current · Data &amp; BI Analyst</div>
                <div className="mt-1 text-[#525750]">
                  Data cleaning, EDA, BigQuery SQL, Power BI star schemas, and Tableau storytelling.
                </div>
              </div>
              <div className="rounded-xl border border-[#C7D3C0] bg-[#F7F4ED]/80 p-3.5">
                <div className="font-semibold text-[#0B0909]">Next · Data Science</div>
                <div className="mt-1 text-[#5C615A]">
                  Statistical inference, experimentation, and predictive customer modeling.
                </div>
              </div>
              <div className="rounded-xl border border-[#C7D3C0] bg-[#F7F4ED]/80 p-3.5">
                <div className="font-semibold text-[#0B0909]">Long-Term · Data Engineering</div>
                <div className="mt-1 text-[#5C615A]">
                  Automated ETL/ELT pipelines, data quality gates, and scalable warehousing.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
