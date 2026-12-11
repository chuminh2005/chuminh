import { Award, Briefcase, Code2, Terminal } from 'lucide-react';
import { kpiStats, Language } from '../data/portfolio';

interface StatsStripProps {
  lang: Language;
}

const iconMap = {
  terminal: Terminal,
  code: Code2,
  briefcase: Briefcase,
  award: Award,
};

export function StatsStrip({ lang }: StatsStripProps) {
  return (
    <section className="bg-[#0b0d13] border-y border-zinc-800/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiStats.map((stat) => {
            const Icon = iconMap[stat.icon];
            return (
              <div
                key={stat.index}
                className="group bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 hover:border-emerald-500/40 hover:bg-zinc-900/90 transition-all duration-300 shadow-lg"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-zinc-500">{stat.index}</span>
                </div>

                <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-zinc-200 mb-1.5">
                  {stat.label[lang]}
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {stat.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
