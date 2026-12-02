import React from 'react';

const proofPoints = [
  {
    title: 'SIH 2025 National Finalist',
    desc:
      "Led team Viking Validators to India's largest government hackathon national finals as ML lead and system architect.",
    year: '2025',
    metric: 'Top 0.1%',
  },
  {
    title: 'Sitare Foundation Merit Scholarship',
    desc:
      'Awarded a competitive merit-based scholarship covering 100% of B.Tech tuition.',
    year: '2024',
    metric: '100% Tuition',
  },
  {
    title: 'Top Neurons Foundation Scholarship',
    desc:
      'Merit scholarship covering 100% of IIT JEE preparation tuition for three consecutive years.',
    year: '2021–2023',
    metric: '3 Years',
  },
  {
    title: 'Open Source Contributor',
    desc:
      'Merged work in sktime, CodeGraphContext (4k+ stars), AOSSIE, and Stability Nexus.',
    year: '2024–Present',
    metric: '4+ Orgs',
  },
];

export default function Achievements() {
  return (
    <section
      id="traction"
      className="w-full py-20 sm:py-28 border-b border-[var(--line)]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="max-w-2xl mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-sand)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
            Recognition &amp; Credentials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-medium text-[var(--fg)] leading-[1.05]">
            Validated by competition &amp; community.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {proofPoints.map((item, idx) => (
            <div
              key={item.title}
              className="optivio-card p-8 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--volt)] font-mono text-xs font-semibold text-[var(--fg)]">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">
                    [{item.year}]
                  </span>
                </div>

                <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--fg)] mb-2">
                  {item.metric}
                </div>

                <h3 className="font-display text-xl font-medium text-[var(--fg)] mb-2">
                  {item.title}
                </h3>

                <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
