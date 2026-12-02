import React, { useState } from 'react';
import { ArrowUpRight, Check, X, Cpu, Layers, Bot, Database, Eye, GitBranch } from 'lucide-react';

const IMPACT_CARDS = [
  {
    metric: '99% Cost Cut',
    title: '3M → 20K LLM tokens per workflow',
    desc: 'Redesigned Sendlume’s prompt & context pipeline to slash inference spend without losing output quality.',
    span: 'lg:col-span-2',
    accent: 'bg-[var(--volt)]',
  },
  {
    metric: '10,000+ / day',
    title: 'Real-time event throughput',
    desc: 'Built an async pixel-tracking microservice and WebSocket analytics dashboard with sub-100ms latency.',
    span: '',
    accent: 'bg-[var(--bg-cream)]',
  },
  {
    metric: '~5,000',
    title: 'Deterministic safety assertions',
    desc: 'DRISHTI-UGV C++ safety supervisor fusing stereo-vision SLAM, GPU terrain mapping, and Nav2.',
    span: '',
    accent: 'bg-[var(--surface)]',
  },
  {
    metric: '94% Accuracy',
    title: 'Academic fraud detection',
    desc: 'Ensemble ML pipeline (FastAPI, TensorFlow, OpenCV) that took Viking Validators to SIH 2025 National Finals.',
    span: '',
    accent: 'bg-[var(--surface)]',
  },
  {
    metric: '4,000+ Stars',
    title: 'Upstream open-source impact',
    desc: 'Built documentation for CodeGraphContext MCP server and shipped async loaders to sktime.',
    span: '',
    accent: 'bg-[var(--bg-cream)]',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Evaluation Signal',
    traditional: 'Keyword-stuffed PDFs',
    mindfries: 'Live code + System Design',
    me: 'Deployed Production Systems',
  },
  {
    feature: 'Turnaround Speed',
    traditional: '2–4 weeks of screening',
    mindfries: 'Instant automated rubric',
    me: '4+ products shipped in 2 yrs',
  },
  {
    feature: 'LLM Cost Efficiency',
    traditional: 'Unbounded token bloat',
    mindfries: 'Structured, bounded prompts',
    me: '99% token reduction (3M → 20K)',
  },
  {
    feature: 'Safety & Reliability',
    traditional: 'Manual spot-checks',
    mindfries: 'Deterministic test suites',
    me: '~5,000 C++ safety assertions',
  },
  {
    feature: 'Latency Target',
    traditional: 'Batch / delayed',
    mindfries: 'Real-time interview loop',
    me: 'Sub-100ms WebSocket KPIs',
  },
  {
    feature: 'Transparency',
    traditional: 'Opaque gut-feel notes',
    mindfries: 'Auditable evidence report',
    me: 'Open-source & verifiable',
  },
];

const CAPABILITIES = [
  {
    icon: Bot,
    title: 'AI Hiring Engines',
    desc: 'Built Mindfries to evaluate engineers on real coding tasks, architecture trade-offs, and AI-conducted interviews.',
  },
  {
    icon: SparklesIcon,
    title: 'Multi-Agent & LLM Pipelines',
    desc: 'Designed autonomous business intelligence agents at Melbourne Mama and cut LLM token usage by 99% at Sendlume.',
  },
  {
    icon: Cpu,
    title: 'Autonomous Robotics (ROS 2)',
    desc: 'Architected DRISHTI-UGV for GPS-denied terrain using RTAB-Map stereo SLAM, CUDA terrain mapping, and Nav2.',
  },
  {
    icon: Database,
    title: 'Distributed Backends',
    desc: 'Production APIs in FastAPI, Node.js, PostgreSQL, Redis, and Docker — handling 10,000+ daily events under 100ms.',
  },
  {
    icon: Eye,
    title: 'Computer Vision & OCR',
    desc: 'Handwritten answer-sheet grading at OzymorLab and forged document detection at Viking Validators (94% accuracy).',
  },
  {
    icon: GitBranch,
    title: 'Open-Source & Tooling',
    desc: 'Merged contributions to CodeGraphContext (4k+ stars), sktime, AOSSIE, and Stability Nexus.',
  },
];

function SparklesIcon(props) {
  return <Layers {...props} />;
}

const STEPS = [
  {
    num: '01',
    title: 'Scope the bottleneck',
    desc: 'Identify the exact constraint — whether it is 3M-token LLM bills, noisy hiring pipelines, or GPS-denied navigation.',
  },
  {
    num: '02',
    title: 'Architect & verify',
    desc: 'Build lean backends, ensemble models, and deterministic test suites before scaling to production traffic.',
  },
  {
    num: '03',
    title: 'Ship & measure',
    desc: 'Deploy with Docker, Redis, and live telemetry so every system proves its value in real numbers.',
  },
];

const SYSTEM_TABS = [
  {
    id: 'mindfries',
    label: 'Mindfries',
    eyebrow: 'AI Hiring Platform · Founder',
    headline: 'Evidence-based technical hiring at scale',
    desc: 'Replaces résumé guesswork with live coding sandboxes, system design evaluations, and AI-led technical interviews backed by structured rubrics.',
    stat: '3 Rounds',
    statLabel: 'Code · Design · AI Interview',
    tech: ['FastAPI', 'React', 'LLMs', 'Docker', 'PostgreSQL'],
    url: 'https://mindfries.com',
    cta: 'Visit mindfries.com',
  },
  {
    id: 'drishti',
    label: 'DRISHTI-UGV',
    eyebrow: 'Autonomous Robotics · Lead Architect',
    headline: 'ROS 2 navigation for GPS-denied terrain',
    desc: 'Fuses stereo-vision SLAM (RTAB-Map), GPU-accelerated terrain costmaps, and Nav2 path planning behind a deterministic C++ safety supervisor.',
    stat: '~5,000',
    statLabel: 'Safety Unit-Test Assertions',
    tech: ['ROS 2', 'C++', 'CUDA', 'Nav2', 'RTAB-Map', 'Gazebo'],
    url: 'https://github.com/RishiGoswami-code/drishti-ugv',
    cta: 'Inspect DRISHTI-UGV',
  },
  {
    id: 'ozymorlab',
    label: 'OzymorLab',
    eyebrow: 'Educational AI · Founder',
    headline: 'Automated grading for handwritten exams',
    desc: 'Open-source assessment infrastructure that converts handwritten answer sheets into structured, auditable evaluations using OCR and explainable AI.',
    stat: 'End-to-End',
    statLabel: 'Exam Lifecycle Automated',
    tech: ['OCR', 'LLMs', 'Explainable AI', 'FastAPI', 'React'],
    url: 'https://ozymorlab.vercel.app',
    cta: 'Open OzymorLab',
  },
  {
    id: 'viking',
    label: 'Viking Validators',
    eyebrow: 'SIH 2025 National Finalist · ML Lead',
    headline: 'Academic document fraud detection',
    desc: 'Production ensemble ML pipeline built for Smart India Hackathon 2025 to detect forged certificates and tampered academic records.',
    stat: '94%',
    statLabel: 'Detection Accuracy',
    tech: ['TensorFlow', 'OpenCV', 'FastAPI', 'Express.js', 'MongoDB'],
    url: 'https://github.com/RishiGoswami-code/VikingMachineLearningModel',
    cta: 'View Repository',
  },
  {
    id: 'quant',
    label: 'Quant & OSS',
    eyebrow: 'Quantitative Research & Open Source',
    headline: 'Financial modeling & developer infrastructure',
    desc: 'JPMorgan Chase quant case study (gas forecasting + FICO Probability of Default model) alongside merged upstream work on CodeGraphContext (4k+ stars).',
    stat: '~15%',
    statLabel: 'Default Prediction Lift',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'MCP', 'Time-Series'],
    url: 'https://github.com/RishiGoswami-code/QuantAnalysis',
    cta: 'Explore Quant Models',
  },
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState('mindfries');
  const currentSystem = SYSTEM_TABS.find((t) => t.id === activeTab) || SYSTEM_TABS[0];

  return (
    <div>
      {/* ═══════════════════════════════════════════════════════ */}
      {/* 1. PROOF OF IMPACT (Optivio 5-card bento grid)         */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section id="impact" className="w-full py-20 sm:py-28 border-b border-[var(--line)]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-sand)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
              Proof of Impact
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[var(--fg)] leading-[1.05] mb-4">
              Results that speak for themselves.
            </h2>
            <p className="text-[16px] text-[var(--fg-muted)]">
              Measured engineering outcomes across startups, robotics, and open-source software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {IMPACT_CARDS.map((card) => (
              <div
                key={card.title}
                className={`p-7 rounded-2xl border border-[var(--line)] ${card.accent} ${card.span} flex flex-col justify-between gap-6 transition-transform duration-200 hover:-translate-y-1`}
              >
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-semibold text-[var(--fg)] mb-2">
                    {card.metric}
                  </div>
                  <h3 className="font-display text-lg font-medium text-[var(--fg)] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* 2. COMPARISON TABLE (Optivio 3-column comparison)      */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section id="comparison" className="w-full py-20 sm:py-28 border-b border-[var(--line)] bg-[var(--bg-cream)]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--line)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
              Comparison
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[var(--fg)] leading-[1.06] mb-4">
              Proof-driven engineering vs. surface-level noise.
            </h2>
            <p className="text-[15.5px] text-[var(--fg-muted)]">
              How Mindfries and my engineering workflow compare to traditional hiring and bloated AI wrappers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--bg)]">
                  <th className="p-5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">Dimension</th>
                  <th className="p-5 font-display text-[15px] font-medium text-[var(--fg-muted)]">Traditional Approach</th>
                  <th className="p-5 font-display text-[15px] font-semibold text-[var(--fg)] bg-[var(--volt)]/50">
                    Mindfries Platform
                  </th>
                  <th className="p-5 font-display text-[15px] font-semibold text-[var(--fg)]">Chandan&apos;s Track Record</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="border-b last:border-b-0 border-[var(--line)]">
                    <td className="p-5 font-medium text-[14px] text-[var(--fg)]">{row.feature}</td>
                    <td className="p-5 text-[13.5px] text-[var(--fg-muted)]">
                      <span className="inline-flex items-center gap-2">
                        <X size={14} className="text-[#dc2626] shrink-0" />
                        {row.traditional}
                      </span>
                    </td>
                    <td className="p-5 text-[13.5px] font-medium text-[var(--fg)] bg-[var(--volt)]/20">
                      <span className="inline-flex items-center gap-2">
                        <Check size={14} className="text-[#16a34a] shrink-0" />
                        {row.mindfries}
                      </span>
                    </td>
                    <td className="p-5 text-[13.5px] font-medium text-[var(--fg)]">
                      <span className="inline-flex items-center gap-2">
                        <Check size={14} className="text-[#16a34a] shrink-0" />
                        {row.me}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* 3. CAPABILITIES GRID (Optivio 6-feature clinical grid) */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="w-full py-20 sm:py-28 border-b border-[var(--line)]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-sand)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
              Capabilities
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[var(--fg)] leading-[1.06] mb-4">
              Everything needed to ship AI systems, in one stack.
            </h2>
            <p className="text-[15.5px] text-[var(--fg-muted)]">
              Full-stack execution from C++ robotics and CUDA kernels to React interfaces and LLM cost optimization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="optivio-card p-7 flex flex-col gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--bg-cream)] border border-[var(--line)] flex items-center justify-center text-[var(--fg)]">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display text-xl font-medium text-[var(--fg)]">{cap.title}</h3>
                  <p className="text-[14px] text-[var(--fg-muted)] leading-relaxed">{cap.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* 4. 3-STEP WORKFLOW (Optivio Steps section)             */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section className="w-full py-20 sm:py-24 border-b border-[var(--line)] bg-[var(--fg)] text-white">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--volt)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] font-semibold mb-4">
              Execution Process
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.06]">
              From zero to production in three steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="p-7 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4"
              >
                <span className="font-mono text-sm font-semibold text-[var(--volt)]">{step.num}</span>
                <h3 className="font-display text-2xl font-medium text-white">{step.title}</h3>
                <p className="text-[14px] text-white/70 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════ */}
      {/* 5. INTERACTIVE SYSTEMS TAB SECTION (Optivio Tab Sec)   */}
      {/* ═══════════════════════════════════════════════════════ */}
      <section id="systems" className="w-full py-20 sm:py-28 border-b border-[var(--line)]">
        <div className="w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--bg-sand)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] mb-4">
              Shipped Systems
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[var(--fg)] leading-[1.06] mb-4">
              Engineered for every layer of the stack.
            </h2>
            <p className="text-[15.5px] text-[var(--fg-muted)]">
              Inspect each flagship system — from AI hiring and robotics to educational OCR and quantitative finance.
            </p>
          </div>

          {/* Tab Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {SYSTEM_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full font-display text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[var(--fg)] text-white shadow-sm'
                      : 'bg-[var(--surface)] text-[var(--fg-muted)] border border-[var(--line)] hover:border-[var(--fg)] hover:text-[var(--fg)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active System Detail Panel */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--line-strong)] grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-center">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)] mb-2">
                {currentSystem.eyebrow}
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[var(--fg)] mb-4">
                {currentSystem.headline}
              </h3>
              <p className="text-[15.5px] text-[var(--fg-muted)] leading-relaxed mb-6 max-w-xl">
                {currentSystem.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {currentSystem.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[var(--bg)] border border-[var(--line)] font-mono text-[11.5px] text-[var(--fg)]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={currentSystem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-volt"
              >
                <span>{currentSystem.cta}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="p-8 rounded-2xl bg-[var(--bg-cream)] border border-[var(--line)] flex flex-col items-center justify-center text-center min-h-[220px]">
              <div className="font-display text-5xl sm:text-6xl font-semibold text-[var(--fg)] mb-2">
                {currentSystem.stat}
              </div>
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                {currentSystem.statLabel}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
