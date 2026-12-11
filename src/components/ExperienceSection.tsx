import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import {
  experienceList,
  experienceSectionMeta,
  Language,
} from '../data/portfolio';

interface ExperienceSectionProps {
  lang: Language;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-24 bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {experienceSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
            {experienceSectionMeta.headingPrimary[lang]}
            <span className="outline-txt">
              {experienceSectionMeta.headingOutline[lang]}
            </span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-zinc-800 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {experienceList.map((item) => (
            <div key={item.id} className="group relative">
              {/* Glowing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[49px] top-2 w-4 h-4 rounded-full bg-[#08090d] border-2 border-emerald-400 group-hover:bg-emerald-400 group-hover:scale-125 transition-all duration-300 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              />

              {/* Experience Card */}
              <div className="bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
                  <div>
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-400 mb-1.5">
                      {item.companyCode}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {item.role[lang]}{' '}
                      <span className="text-zinc-500 font-normal">@</span>{' '}
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-zinc-200 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300 transition-colors"
                        >
                          {item.companyName[lang]}
                        </a>
                      ) : (
                        <span className="text-zinc-200 underline decoration-emerald-500/35 underline-offset-4">
                          {item.companyName[lang]}
                        </span>
                      )}
                    </h3>
                  </div>

                  {/* Period & Location Chips */}
                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      {item.period[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      {item.location[lang]}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                  {item.summary[lang]}
                </p>

                <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-4">
                  {experienceSectionMeta.deliverablesLabel[lang]}
                </p>

                <ul className="space-y-3 mb-7">
                  {item.deliverables.map((deliv, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-zinc-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{deliv[lang]}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-zinc-800/80 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono"
                    >
                      {tag}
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
