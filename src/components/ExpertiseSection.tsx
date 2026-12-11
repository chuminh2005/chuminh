import { Check, Layers, Network, Server } from 'lucide-react';
import {
  expertiseList,
  expertiseSectionMeta,
  Language,
} from '../data/portfolio';

interface ExpertiseSectionProps {
  lang: Language;
}

const iconMap = {
  server: Server,
  layers: Layers,
  network: Network,
};

export function ExpertiseSection({ lang }: ExpertiseSectionProps) {
  return (
    <section id="expertise" className="py-24 bg-[#090b10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {expertiseSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
            {expertiseSectionMeta.headingPrimary[lang]}
            <span className="outline-txt-alt">
              {expertiseSectionMeta.headingOutline[lang]}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            {expertiseSectionMeta.subtitle[lang]}
          </p>
        </div>

        {/* 2-Column Domain Expertise Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {expertiseList.map((card) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={card.id}
                className="group bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5 group-hover:text-emerald-300 transition-colors">
                  {card.title[lang]}
                </h3>
                <p className="text-xs font-mono text-emerald-400 mb-4">
                  {card.tagline[lang]}
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                  {card.description[lang]}
                </p>

                <div className="pt-5 border-t border-zinc-800/80 space-y-2.5">
                  {card.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                    >
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{cap[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
