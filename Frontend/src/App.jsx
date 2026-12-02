import React, { useState } from 'react';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import GithubStats from './sections/GithubStats';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';

const FAQS = [
  {
    q: 'What is Mindfries and what stage is it at?',
    a: 'Mindfries is an AI hiring platform I founded that evaluates engineers through real coding tasks, system design rounds, and AI-led technical interviews — replacing résumé keyword matching with verifiable skill evidence.',
  },
  {
    q: 'What kind of engineering roles or collaborations are you open to?',
    a: 'I am open to AI engineering, robotics autonomy, and full-stack distributed systems roles, as well as founding-engineer or technical advisory conversations.',
  },
  {
    q: 'How did you achieve a 99% LLM cost reduction at Sendlume?',
    a: 'I redesigned the prompt and workflow generation pipeline from 3M tokens down to 20K tokens per run by stripping redundant context, structuring intermediate schemas, and caching deterministic steps.',
  },
  {
    q: 'Can I inspect the code for DRISHTI-UGV, Viking Validators, and your open-source work?',
    a: 'Yes — DRISHTI-UGV, Viking Validators, Quantitative Finance Models, and my merged upstream PRs (CodeGraphContext, sktime) are all public on GitHub.',
  },
];

const MARQUEE_ITEMS = [
  'Mindfries',
  'Sendlume',
  'AMIPI Inc.',
  'Melbourne Mama',
  'OzymorLab',
  'DRISHTI-UGV',
  'CodeGraphContext',
  'sktime',
  'Viking Validators',
];

const App = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="w-full min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      {/* ── Optivio-style Sticky Navbar ───────────────────────── */}
      <header className="sticky top-0 z-50 w-full border-b border-[var(--line)] bg-[#f8f8f3]/90 backdrop-blur-md">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="#" className="font-display text-lg font-semibold tracking-tight text-[var(--fg)]">
              Chandan Giri
            </a>
            <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--volt)] font-mono text-[10.5px] font-medium text-[var(--fg)]">
              Mindfries Founder
            </span>
          </div>

          <div className="flex items-center gap-6 sm:gap-8">
            <nav className="hidden md:flex items-center gap-6 text-[13.5px] text-[var(--fg-muted)] font-medium">
              <a href="#impact" className="hover:text-[var(--fg)] transition-colors">Impact</a>
              <a href="#comparison" className="hover:text-[var(--fg)] transition-colors">Comparison</a>
              <a href="#systems" className="hover:text-[var(--fg)] transition-colors">Systems</a>
              <a href="#experience" className="hover:text-[var(--fg)] transition-colors">Experience</a>
              <a href="#faq" className="hover:text-[var(--fg)] transition-colors">FAQ</a>
            </nav>

            <a
              href="mailto:su-24036@sitare.org"
              className="btn-dark !text-xs !py-2 !px-4"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </header>

      <main className="w-full flex flex-col">
        <Hero />

        {/* ── Clients / Shipped-At Marquee Strip ──────────────── */}
        <section className="w-full py-7 border-b border-[var(--line)] bg-[var(--surface)] overflow-hidden">
          <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)]">
              Shipped &amp; Contributed Across
            </span>
          </div>
          <div className="overflow-hidden">
            <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-display text-lg sm:text-xl font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <Projects />
        <Experience />
        <Achievements />
        <GithubStats />

        {/* ── FAQ Section (Optivio Accordion) ─────────────────── */}
        <section id="faq" className="w-full py-20 sm:py-28 border-b border-[var(--line)]">
          <div className="w-full max-w-[960px] mx-auto px-6 sm:px-10">
            <div className="text-center mb-12">
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-sand)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
                FAQ
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[var(--fg)] leading-[1.06]">
                Common questions.
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[var(--surface)] border border-[var(--line)] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display text-lg font-medium text-[var(--fg)]">
                        {item.q}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[var(--bg)] border border-[var(--line)] flex items-center justify-center shrink-0">
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-[14.5px] text-[var(--fg-muted)] leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Optivio Closing CTA Banner ──────────────────────── */}
        <section className="w-full py-20 sm:py-24 border-b border-[var(--line)] bg-[var(--bg-cream)]">
          <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="p-10 sm:p-14 rounded-3xl bg-[var(--fg)] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-[var(--volt)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] font-semibold mb-4">
                  Available for Work &amp; Founding
                </span>
                <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.05] mb-4">
                  Ready to build something that ships?
                </h2>
                <p className="text-[15.5px] text-white/75 leading-relaxed">
                  Reach out directly for AI engineering roles, robotics autonomy, or Mindfries demos.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a href="mailto:su-24036@sitare.org" className="btn-volt">
                  <span>Email su-24036@sitare.org</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="https://mindfries.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/25 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <span>Explore Mindfries</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Clean Optivio Multi-Column Footer ───────────────── */}
        <footer className="w-full py-14 bg-[var(--surface)]">
          <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-10 pb-10 border-b border-[var(--line)]">
              <div>
                <div className="font-display text-xl font-semibold text-[var(--fg)] mb-2">
                  Chandan Giri
                </div>
                <p className="text-[13.5px] text-[var(--fg-muted)] max-w-sm leading-relaxed">
                  AI Systems Engineer &amp; Founder of Mindfries. Building production software across hiring, robotics, and educational AI.
                </p>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)] mb-3">
                  Navigation
                </div>
                <div className="flex flex-col gap-2 text-[13.5px] text-[var(--fg-muted)]">
                  <a href="#impact" className="hover:text-[var(--fg)]">Proof of Impact</a>
                  <a href="#comparison" className="hover:text-[var(--fg)]">Comparison</a>
                  <a href="#systems" className="hover:text-[var(--fg)]">Shipped Systems</a>
                  <a href="#experience" className="hover:text-[var(--fg)]">Experience</a>
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-faint)] mb-3">
                  Connect
                </div>
                <div className="flex flex-col gap-2 text-[13.5px] text-[var(--fg-muted)]">
                  <a href="https://mindfries.com" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">Mindfries</a>
                  <a href="https://github.com/RishiGoswami-code" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">GitHub</a>
                  <a href="https://www.linkedin.com/in/chandan-giri-307927247/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">LinkedIn</a>
                  <a href="https://x.com/RishiGoswamii" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">X / Twitter</a>
                  <a href="https://www.threads.com/@chandu__tx/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--fg)]">Threads</a>
                </div>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[var(--fg-faint)]">
              <span>&copy; {new Date().getFullYear()} Chandan Giri (Rishi Goswami). All rights reserved.</span>
              <span>su-24036@sitare.org</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
