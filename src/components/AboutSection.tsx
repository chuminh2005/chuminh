import { Briefcase, CheckCircle2, Code2, MapPin, Terminal } from 'lucide-react';
import { aboutContent, Language } from '../data/portfolio';

interface AboutSectionProps {
  lang: Language;
}

const tileIconMap = {
  map: MapPin,
  briefcase: Briefcase,
  code: Code2,
};

export function AboutSection({ lang }: AboutSectionProps) {
  return (
    <section id="about" className="relative py-24 bg-[#08090d] overflow-hidden">
      {/* Soft left ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-emerald-500/[0.06] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {aboutContent.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white max-w-4xl">
            {aboutContent.headingPrimary[lang]}
            <span className="outline-txt">{aboutContent.headingOutline[lang]}</span>
            <span className="text-emerald-400">.</span>
          </h2>
        </div>

        {/* 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left 7 Columns */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6 text-base sm:text-lg text-zinc-300/90 leading-relaxed mb-10">
              {aboutContent.paragraphs.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>

            <div className="pt-8 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {aboutContent.infoTiles.map((tile, idx) => {
                const Icon = tileIconMap[tile.icon];
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 hover:border-emerald-500/30 transition-colors"
                  >
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
                      {tile.label[lang]}
                    </p>
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{tile.value[lang]}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns — Core Engineering Principles Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#0e1017] border border-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-xl hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2.5 pb-5 mb-6 border-b border-zinc-800/80">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {aboutContent.principlesTitle[lang]}
                </h3>
              </div>

              <div className="space-y-6">
                {aboutContent.principles.map((item, idx) => (
                  <div key={idx} className="group flex items-start gap-4">
                    <div className="w-7 h-7 mt-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all duration-200">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-zinc-100 mb-1 group-hover:text-emerald-300 transition-colors">
                        {item.title[lang]}
                      </h4>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {item.description[lang]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
