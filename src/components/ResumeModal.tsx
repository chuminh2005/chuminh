import { useEffect } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  ExternalLink,
  GraduationCap,
  Heart,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import {
  achievementsList,
  educationList,
  experienceList,
  Language,
  leadershipList,
  profileConfig,
} from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function ResumeModal({ open, onClose, lang }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0e1017] border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
              CURRICULUM VITAE · {profileConfig.badgeId}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              {profileConfig.fullName}
            </h3>
            <p className="text-sm font-mono text-zinc-400">
              {profileConfig.shortRole[lang]}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {profileConfig.cvPdfUrl ? (
              <a
                href={profileConfig.cvPdfUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-xs hover:bg-emerald-400"
              >
                <span>PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-xs hover:bg-emerald-400 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'In / Lưu PDF' : 'Print / PDF'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Contact Meta Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-zinc-900/70 border border-zinc-800/80 mb-7 text-xs font-mono text-zinc-300">
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>{profileConfig.birthDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>{profileConfig.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-emerald-400" />
            <span>{profileConfig.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>{profileConfig.location[lang]}</span>
          </div>
        </div>

        <div className="space-y-7 text-sm">
          {/* Education */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Học vấn' : 'Education'}</span>
            </h4>
            {educationList.map((e) => (
              <div
                key={e.id}
                className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="font-bold text-white">{e.school[lang]}</p>
                  <p className="text-zinc-400 text-xs">{e.program[lang]}</p>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  {e.period[lang]}
                </span>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Briefcase className="w-4 h-4" />
              <span>{lang === 'vi' ? 'Kinh nghiệm làm việc' : 'Experience'}</span>
            </h4>
            <div className="space-y-3">
              {experienceList.map((exp) => (
                <div
                  key={exp.id}
                  className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <p className="font-bold text-white">
                      {exp.role[lang]} — {exp.companyName[lang]}
                    </p>
                    <span className="text-xs font-mono text-emerald-400">
                      {exp.period[lang]}
                    </span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-zinc-300">
                    {exp.deliverables.map((d, i) => (
                      <li key={i}>{d[lang]}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements & Certificates */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 mb-3">
              <Award className="w-4 h-4" />
              <span>
                {lang === 'vi'
                  ? 'Danh hiệu, Giải thưởng & Chứng chỉ'
                  : 'Honors, Awards & Certifications'}
              </span>
            </h4>
            <div className="space-y-2.5">
              {achievementsList.map((a) => (
                <div
                  key={a.id}
                  className="p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-800/80 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="font-semibold text-white text-sm">
                      {a.title[lang]}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {a.description[lang]}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 shrink-0">
                    {a.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activities & Interests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                {lang === 'vi' ? 'Hoạt động' : 'Activities'}
              </p>
              <p className="font-semibold text-white text-sm">
                {leadershipList[0].organization[lang]}
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                {leadershipList[0].period[lang]} ·{' '}
                {leadershipList[0].description[lang]}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80">
              <p className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                <Heart className="w-3.5 h-3.5" />
                <span>{lang === 'vi' ? 'Sở thích' : 'Interests'}</span>
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {profileConfig.interests[lang].map((hobby) => (
                  <span
                    key={hobby}
                    className="px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-xs text-zinc-300"
                  >
                    {hobby}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
