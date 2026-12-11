import {
  Award,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Users,
} from 'lucide-react';
import {
  achievementsList,
  achievementsSectionMeta,
  educationList,
  educationSectionMeta,
  Language,
  leadershipList,
  leadershipSectionMeta,
} from '../data/portfolio';

interface SectionProps {
  lang: Language;
}

export function AchievementsSection({ lang }: SectionProps) {
  return (
    <section id="achievements" className="py-24 bg-[#090b10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {achievementsSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
            {achievementsSectionMeta.headingPrimary[lang]}
            <span className="outline-txt-alt">
              {achievementsSectionMeta.headingOutline[lang]}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsList.map((item) => (
            <div
              key={item.id}
              className="group bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 sm:p-7 shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
                    {item.badge[lang]}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight mb-2 group-hover:text-emerald-300 transition-colors">
                  {item.title[lang]}
                </h3>

                <p className="text-xs font-mono text-zinc-400 mb-4">
                  {achievementsSectionMeta.orgPrefix[lang]}{' '}
                  {item.organization[lang]}
                </p>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {item.description[lang]}
                </p>
              </div>

              {item.link && (
                <div className="mt-5 pt-4 border-t border-zinc-800/80">
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 hover:bg-emerald-500/20 text-xs font-mono transition-colors"
                  >
                    <span>{item.link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EducationSection({ lang }: SectionProps) {
  return (
    <section
      id="education"
      className="py-20 bg-[#08090d] border-t border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {educationSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
            {educationSectionMeta.headingPrimary[lang]}
            <span className="outline-txt">
              {educationSectionMeta.headingOutline[lang]}
            </span>
          </h2>
        </div>

        <div className="space-y-6">
          {educationList.map((edu) => (
            <div
              key={edu.id}
              className="group flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300"
            >
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>{edu.period[lang]}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5 group-hover:text-emerald-300 transition-colors">
                  {edu.program[lang]}
                </h3>
                <p className="text-sm font-semibold text-zinc-300">
                  {edu.school[lang]}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono w-fit shrink-0">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>{edu.highlight[lang]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeadershipSection({ lang }: SectionProps) {
  return (
    <section id="leadership" className="py-20 bg-[#090b10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {leadershipSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
            {leadershipSectionMeta.headingPrimary[lang]}
            <span className="outline-txt-alt">
              {leadershipSectionMeta.headingOutline[lang]}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadershipList.map((item) => (
            <div
              key={item.id}
              className="group bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono text-zinc-500">
                  {item.period[lang]}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white tracking-tight mb-1 group-hover:text-emerald-300 transition-colors">
                {item.role[lang]}
              </h3>
              <p className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-4">
                {item.organization[lang]}
              </p>

              <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                {item.description[lang]}
              </p>

              <div className="pt-5 border-t border-zinc-800/80 space-y-2.5">
                {item.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
