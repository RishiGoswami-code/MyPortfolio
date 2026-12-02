import React, { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, Code2, Layers, Cpu, ShieldCheck } from 'lucide-react';

const ROTATING_WORDS = ['automatically.', 'reliably.', 'at scale.', 'from zero to one.'];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full pt-14 pb-20 sm:pt-20 sm:pb-28 border-b border-[var(--line)] overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top Trust Pill (Optivio style) */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--line)] shadow-xs">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--volt)] text-[11px] font-semibold text-[var(--fg)]">
              ★ Founder
            </span>
            <span className="text-xs sm:text-[13px] text-[var(--fg-muted)] font-medium">
              Building Mindfries · SIH 2025 National Finalist
            </span>
          </div>
        </div>

        {/* Centered Hero Headline */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-[44px] sm:text-[68px] lg:text-[82px] font-medium leading-[1.02] tracking-[-0.035em] text-[var(--fg)] mb-6">
            AI systems that ship{' '}
            <span className="inline-block px-3 py-0.5 rounded-2xl bg-[var(--volt)] text-[var(--fg)]">
              {ROTATING_WORDS[wordIndex]}
            </span>
          </h1>

          <p className="text-[16px] sm:text-[19px] text-[var(--fg-muted)] leading-[1.65] max-w-2xl mx-auto mb-9">
            I&apos;m Chandan Giri — AI engineer and founder of{' '}
            <strong className="text-[var(--fg)] font-medium">Mindfries</strong>.
            From autonomous ROS 2 robotics to LLM pipelines that cut token costs by 99%,
            I build production software that solves hard problems.
          </p>

          {/* Dual CTA Row */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
            <a
              href="https://mindfries.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark"
            >
              <span>Explore Mindfries</span>
              <ArrowUpRight size={15} />
            </a>

            <a href="#systems" className="btn-outline-light">
              <span>Review Capabilities</span>
            </a>
          </div>

          <p className="font-mono text-[11px] text-[var(--fg-faint)]">
            4+ shipped products · 99% LLM cost reduction at Sendlume · Open to founding &amp; senior AI roles
          </p>
        </div>

        {/* Clinical Product Showcase Window (Optivio-style hero visual) */}
        <div className="mt-14 max-w-5xl mx-auto">
          <div className="rounded-2xl bg-[var(--surface)] border border-[var(--line-strong)] shadow-[0_24px_60px_-20px_rgba(26,26,28,0.12)] overflow-hidden">
            {/* Browser/Console Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--line)] bg-[var(--bg)]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]/80" />
                <span className="ml-2 font-mono text-[11px] text-[var(--fg-muted)]">
                  mindfries.com / live-evaluation-engine
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--volt)] font-mono text-[10.5px] font-medium text-[var(--fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                Flagship Product
              </span>
            </div>

            {/* Inner Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-6 items-stretch">
              <div className="p-6 rounded-xl bg-[var(--bg-cream)] border border-[var(--line)] flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--fg)] font-medium">
                      <Sparkles size={13} />
                      Mindfries AI Hiring Engine
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--fg-muted)]">
                      Proof Over Résumés
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--fg)] leading-tight mb-3">
                    Hire engineers for what they can build, not what they claim.
                  </h2>
                  <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
                    Mindfries evaluates engineering candidates through real coding tasks,
                    system design rounds, and AI-led technical interviews — producing structured,
                    auditable evidence for every hire.
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--fg-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--fg)]">
                    <ShieldCheck size={14} className="text-[#16a34a]" />
                    Automated Rubric Verification
                  </span>
                  <a
                    href="https://mindfries.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--fg)] hover:underline"
                  >
                    Launch mindfries.com <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>

              {/* 3 Live Evaluation Pillars */}
              <div className="flex flex-col justify-between gap-3">
                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[var(--volt)] flex items-center justify-center text-[var(--fg)]">
                      <Code2 size={17} />
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-[var(--fg)]">Real Coding Tasks</div>
                      <div className="text-[12px] text-[var(--fg-muted)]">Evaluated against production test suites</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[var(--fg)]">14/14</span>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[var(--bg-sand)] flex items-center justify-center text-[var(--fg)]">
                      <Layers size={17} />
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-[var(--fg)]">System Design Rounds</div>
                      <div className="text-[12px] text-[var(--fg-muted)]">Scalability, throughput &amp; fault tolerance</div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-[var(--fg)]">A+</span>
                </div>

                <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[var(--fg)] flex items-center justify-center text-[var(--volt)]">
                      <Cpu size={17} />
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-[var(--fg)]">AI-Led Interviews</div>
                      <div className="text-[12px] text-[var(--fg-muted)]">Consistent rubric, zero résumé bias</div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#16a34a]">
                    <CheckCircle2 size={13} /> Verified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
