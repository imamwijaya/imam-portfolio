import { ArrowUpRight, BriefcaseBusiness, GraduationCap, BookOpen } from 'lucide-react';
import { cvUrl } from '@/data/content';
import Reveal from './Reveal';

const education = [
  { title: 'Master of Informatics', date: '2025 – Present', description: 'Telkom University · Fast Track · Expected graduation August 2027', details: 'Artificial intelligence, data science, machine learning, financial time-series analysis.' },
  { title: 'Bachelor of Informatics', date: '2022 – 2026', description: 'Telkom University · GPA 3.71 / 4.00', details: 'Final project: CNN-LSTM Dynamic Badminton Pose Classification Using Landmark Tracking.' },
];

export default function CareerSection() {
  return (
    <section id="career" aria-labelledby="career-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-accent">Professional background</p>
          <h2 id="career-title" className="mt-3 font-head text-3xl font-black uppercase leading-none md:text-5xl">Career &amp; Research</h2></div>
          <a href={cvUrl} download className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-primary hover:bg-white">Download CV (PDF) <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          <article className="rounded-[28px] border border-white/25 bg-primary p-6 sm:p-8">
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-accent"><GraduationCap aria-hidden="true" /> Education</h3>
            {education.map((e) => <div key={e.title} className="mt-6 border-t border-white/20 pt-5"><p className="text-xs font-bold uppercase tracking-wide text-accent">{e.date}</p><h4 className="mt-2 font-display text-lg font-bold">{e.title}</h4><p className="mt-1 text-sm font-semibold">{e.description}</p><p className="mt-2 text-sm leading-relaxed text-white/80">{e.details}</p></div>)}
          </article>
          <article className="rounded-[28px] border border-white/25 bg-primary p-6 sm:p-8">
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-accent"><BriefcaseBusiness aria-hidden="true" /> Professional Experience</h3>
            <p className="mt-6 text-xs font-bold uppercase tracking-wide text-accent">July – August 2025 · Semarang</p>
            <h4 className="mt-2 font-display text-lg font-bold">Sales Support Intern · PT Telkomsel</h4>
            <p className="mt-1 text-sm font-semibold">Regional Enterprise Account Management (REAM)</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/85">
              <li>Consolidated, cleaned, and validated enterprise customer and procurement information using Microsoft Excel.</li>
              <li>Prepared procurement recaps covering four project stages for Semarang City Government.</li>
              <li>Developed six corporate and institutional account profiles and presented business findings.</li>
              <li>Contributed Figma UI/UX concepts for R3C4P and ELITE.</li>
            </ul>
          </article>
          <article className="rounded-[28px] border border-white/25 p-6 sm:p-8 lg:col-span-2">
            <h3 className="flex items-center gap-3 font-display text-xl font-bold text-accent"><BookOpen aria-hidden="true" /> Research &amp; Publications</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div><p className="text-xs font-bold uppercase tracking-wide text-accent">IEEE ICICyTA 2025 · Published</p><h4 className="mt-2 font-display text-lg font-bold">CNN-LSTM Dynamic Badminton Pose Classification Using Landmark Tracking</h4><p className="mt-2 text-sm text-white/80">Co-authored with Bedy Purnama · Six-class classification · Accuracy ≈ 76% · Macro F1 = 0.77.</p><a href="https://doi.org/10.1109/ICICyTA68677.2025.11362378" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 break-all text-sm font-semibold text-accent underline underline-offset-4">DOI: 10.1109/ICICyTA68677.2025.11362378 <ArrowUpRight className="shrink-0" size={16} aria-hidden="true" /></a></div>
              <div><p className="text-xs font-bold uppercase tracking-wide text-accent">Master&apos;s thesis · Ongoing</p><h4 className="mt-2 font-display text-lg font-bold">Multi-Horizon XAU/USD Forecasting Using TCN and FinBERT-Based Financial News Sentiment</h4><p className="mt-2 text-sm leading-relaxed text-white/80">Financial time-series forecasting using OHLC and news sentiment for T+1 and T+3 trading days. Planned comparisons with ARIMA, LSTM and TCN baselines. Final results not yet available.</p><a href="/projects/xauusd-forecasting" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">Research overview <ArrowUpRight size={16} aria-hidden="true" /></a></div>
            </div>
          </article>
        </div>
      </Reveal>
    </section>
  );
}
