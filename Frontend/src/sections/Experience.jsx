import React from 'react';
import {
  Cpu, Search, TrendingUp,
  Layers, Sparkles, Users,
  FileText, GraduationCap, BarChart2,
  GitFork, Mail, Database,
} from 'lucide-react';

const experiences = [
  {
    id: '01',
    company: 'AMIPI INC.',
    role: 'AI Engineering Intern',
    tagline:
      'Built an AI auditing pipeline that detects broken links, missing metadata, structural HTML issues, and SEO gaps automatically.',
    period: 'Sept 2026 — Present',
    logo: '/logo-amipi.png',
    badges: [Cpu, Search, TrendingUp],
  },
  {
    id: '02',
    company: 'MELBOURNE MAMA CREATIVE SPACE',
    role: 'AI Engineer Intern',
    tagline:
      'Shipped multi-agent business intelligence systems for trend discovery, knowledge management, and strategy automation.',
    period: 'July — Sept 2026',
    logo: '/logo-melbourne-mama.png',
    badges: [Layers, Sparkles, Users],
  },
  {
    id: '03',
    company: 'OZYMORLAB',
    role: 'Founder — Educational AI',
    tagline:
      'Founded an open-source assessment engine using OCR, LLMs, and explainable AI to grade handwritten exam sheets.',
    period: '2025 — Present',
    logo: '/logo-ozymorlab.png',
    badges: [FileText, GraduationCap, BarChart2],
  },
  {
    id: '04',
    company: 'SENDLUME',
    role: 'Full-Stack & AI Engineer',
    tagline:
      'Cut LLM token costs from 3M to 20K (99% reduction). Built a 10,000+ events/day email tracker and sub-100ms analytics dashboard.',
    period: 'Sept 2025 — March 2026',
    logo: '/logo-sendlume.png',
    badges: [GitFork, Mail, Database],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg-cream)]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-16 items-start">
        <div className="flex flex-col">
          <span className="inline-block w-fit px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--line)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
            Industry Track Record
          </span>

          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] text-[var(--fg)] mb-4">
            Where I&apos;ve shipped.
          </h2>

          <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed max-w-sm">
            Four production environments. Every engagement delivered measurable cost, latency, or automation gains.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="optivio-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-13 h-13 rounded-xl bg-[var(--fg)] border border-[var(--line)] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-[var(--fg-muted)]">
                      {exp.id}
                    </span>
                    <h3 className="font-display text-[16px] font-semibold text-[var(--fg)] tracking-tight">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="text-[14px] font-medium text-[var(--fg)]">
                    {exp.role}
                  </div>

                  <div className="text-[13px] text-[var(--fg-muted)] mt-1 max-w-md leading-relaxed">
                    {exp.tagline}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end justify-between gap-2.5 sm:border-l sm:border-[var(--line)] sm:pl-6 shrink-0">
                <span className="font-mono text-[11.5px] text-[var(--fg-muted)] whitespace-nowrap">
                  {exp.period}
                </span>

                <div className="flex items-center gap-2">
                  {exp.badges.map((BadgeIcon, bIdx) => (
                    <span
                      key={bIdx}
                      className="w-7 h-7 rounded-lg bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center text-[var(--fg-muted)]"
                    >
                      <BadgeIcon size={13} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
