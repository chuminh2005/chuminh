import { Terminal } from 'lucide-react';
import {
  Language,
  skillCategories,
  techStackSectionMeta,
} from '../data/portfolio';

interface TechStackSectionProps {
  lang: Language;
}

export function TechStackSection({ lang }: TechStackSectionProps) {
  return (
    <section id="tech-stack" className="py-24 bg-[#08090d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {techStackSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
            {techStackSectionMeta.headingPrimary[lang]}
            <span className="outline-txt">
              {techStackSectionMeta.headingOutline[lang]}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            {techStackSectionMeta.subtitle[lang]}
          </p>
        </div>

        {/* Terminal-Matrix 3-Column Grid matching trungs.id.vn/#tech-stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 shadow-xl transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2.5 mb-2">
                <Terminal className="w-5 h-5 text-emerald-400 shrink-0" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {cat.title[lang]}
                </h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                {cat.description[lang]}
              </p>

              {/* 2-Tier Skill Rows */}
              <div className="space-y-2.5">
                {cat.skills.map((skill) => {
                  const isProficient = skill.level === 'proficient';
                  return (
                    <div
                      key={skill.name}
                      className={`flex items-center justify-between gap-2 p-2.5 px-3 rounded-xl border text-xs font-mono transition-colors ${
                        isProficient
                          ? 'bg-zinc-900/90 border-emerald-500/30 text-emerald-300 hover:border-emerald-500/50'
                          : 'bg-zinc-900/40 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <span className="font-medium truncate">{skill.name}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded shrink-0 ${
                          isProficient
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-zinc-800 text-zinc-400 border border-zinc-700/60'
                        }`}
                      >
                        {techStackSectionMeta.levelLabels[skill.level][lang]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
