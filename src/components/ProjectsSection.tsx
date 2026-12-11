import { useEffect, useState } from 'react';
import {
  Code2,
  ExternalLink,
  Filter,
  Github,
  Layers,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  Language,
  ProjectItem,
  projectsList,
  projectsSectionMeta,
} from '../data/portfolio';

interface ProjectsSectionProps {
  lang: Language;
}

type CategoryFilter = 'all' | 'edtech' | 'ai' | 'ecommerce';

export function ProjectsSection({ lang }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [slideByProject, setSlideByProject] = useState<Record<string, number>>({});
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  const getSlideIndex = (projectId: string) => slideByProject[projectId] ?? 0;
  const setSlideIndex = (projectId: string, idx: number) =>
    setSlideByProject((prev) => ({ ...prev, [projectId]: idx }));

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsList
      : projectsList.filter((p) => p.categoryKey === selectedCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          setActiveProject(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  useEffect(() => {
    if (activeProject || lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject, lightboxImage]);

  return (
    <section id="projects" className="relative py-24 bg-[#090b10] overflow-hidden">
      {/* Right radial emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-40 w-[740px] h-[740px] rounded-full bg-emerald-500/[0.06] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
              {projectsSectionMeta.badge[lang]}
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
              {projectsSectionMeta.headingPrimary[lang]}
              <span className="outline-txt-alt">
                {projectsSectionMeta.headingOutline[lang]}
              </span>
            </h2>
          </div>

          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            {projectsSectionMeta.subtitle[lang]}
          </p>
        </div>

        {/* Category Filter Bar (shown only when multiple categories exist) */}
        {projectsList.length > 1 && (
          <div className="flex flex-wrap items-center gap-3 pb-5 mb-10 border-b border-zinc-800/60">
            <div className="w-10 h-10 rounded-xl bg-zinc-900/50 border border-zinc-800/80 flex items-center justify-center text-emerald-400 shrink-0">
              <Filter className="w-4 h-4" />
            </div>

            {projectsSectionMeta.filters.map((f) => {
              const isActive = selectedCategory === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setSelectedCategory(f.key)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-zinc-950 shadow-lg shadow-emerald-500/20 scale-105'
                      : 'bg-zinc-900/40 border border-zinc-800/80 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800'
                  }`}
                >
                  {f.label[lang]}
                </button>
              );
            })}
          </div>
        )}

        {/* Featured Single-Project Showcase OR Multi-Column Grid */}
        {filteredProjects.length === 1 ? (
          (() => {
            const project = filteredProjects[0];
            const slides = project.gallery.length > 0 ? project.gallery : [{ src: project.image, caption: project.title }];
            const currentIdx = getSlideIndex(project.id) % slides.length;
            const activeSlide = slides[currentIdx];
            return (
              <article className="group bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
                {/* Left 7 Cols — Interactive Real Screenshot Browser Frame + Thumbnails */}
                <div className="lg:col-span-7 bg-[#090b10] border-b lg:border-b-0 lg:border-r border-zinc-800/80 p-4 sm:p-6 flex flex-col justify-between gap-4">
                  {/* Browser Mockup Frame */}
                  <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-xl">
                    <div className="flex items-center justify-between px-3.5 py-2.5 bg-zinc-900/90 border-b border-zinc-800">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-[11px] font-mono text-zinc-400 truncate max-w-[260px] sm:max-w-xs">
                        {project.domain}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: activeSlide.src,
                            caption: activeSlide.caption[lang],
                          })
                        }
                        className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 hover:text-emerald-300 cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">
                          {lang === 'vi' ? 'Phóng to' : 'Zoom'}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImage({
                          src: activeSlide.src,
                          caption: activeSlide.caption[lang],
                        })
                      }
                      className="relative block w-full aspect-[16/10] overflow-hidden bg-white cursor-zoom-in text-left"
                    >
                      <img
                        src={activeSlide.src}
                        alt={activeSlide.caption[lang]}
                        className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </button>
                  </div>

                  {/* Caption + Thumbnail Switcher */}
                  <div className="space-y-3">
                    <p className="text-xs font-mono text-zinc-400 leading-relaxed">
                      <span className="text-emerald-400 mr-1.5">
                        [{String(currentIdx + 1).padStart(2, '0')}/
                        {String(slides.length).padStart(2, '0')}]
                      </span>
                      {activeSlide.caption[lang]}
                    </p>

                    {slides.length > 1 && (
                      <div className="grid grid-cols-4 gap-2.5">
                        {slides.map((slide, idx) => {
                          const isSelected = idx === currentIdx;
                          return (
                            <button
                              key={slide.src}
                              type="button"
                              onClick={() => setSlideIndex(project.id, idx)}
                              aria-label={slide.caption[lang]}
                              className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-emerald-400 ring-2 ring-emerald-500/30 opacity-100'
                                  : 'border-zinc-800 opacity-60 hover:opacity-95 hover:border-zinc-600'
                              }`}
                            >
                              <img
                                src={slide.src}
                                alt={slide.caption[lang]}
                                className="w-full h-full object-cover object-top"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right 5 Cols — Details, Metrics, Tech & Actions */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-mono text-zinc-400 mb-2">
                      {project.domain}
                    </p>
                    <h3 className="text-2xl sm:text-[26px] font-bold text-white tracking-tight leading-snug mb-3 group-hover:text-emerald-300 transition-colors">
                      {project.title[lang]}
                    </h3>

                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-mono mb-5">
                      {project.category[lang]}
                    </span>

                    <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                      {project.summary[lang]}
                    </p>

                    {/* 3-Column Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/80 mb-6 text-center">
                      {project.metrics.map((metric, i) => (
                        <div key={i}>
                          <div className="text-xs sm:text-sm font-mono font-bold text-emerald-400 leading-tight whitespace-nowrap">
                            {metric.value}
                          </div>
                          <div className="text-[9px] sm:text-[10px] font-mono uppercase text-zinc-400 mt-1 whitespace-nowrap">
                            {metric.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800/80 text-zinc-300 text-[11px] font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-5 border-t border-zinc-800/60 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{lang === 'vi' ? 'Xem chi tiết' : 'View Details'}</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 text-xs font-bold transition-colors"
                      >
                        <span>
                          {project.liveLabel
                            ? project.liveLabel[lang]
                            : lang === 'vi'
                            ? 'Truy cập'
                            : 'Visit Live'}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub Repository"
                        className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })()
        ) : (
        <div
          className={`grid grid-cols-1 gap-8 ${
            filteredProjects.length === 2
              ? 'lg:grid-cols-2'
              : 'md:grid-cols-2 xl:grid-cols-3'
          }`}
        >
          {filteredProjects.map((project) => {
            const slides =
              project.gallery.length > 0
                ? project.gallery
                : [{ src: project.image, caption: project.title }];
            const currentIdx = getSlideIndex(project.id) % slides.length;
            const activeSlide = slides[currentIdx];

            return (
              <article
                key={project.id}
                className="group bg-[#0e1017] border border-zinc-800/90 hover:border-zinc-700 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300"
              >
                <div>
                  {/* Interactive Browser-Framed Screenshot Preview */}
                  <div className="p-4 pb-0 bg-[#090b10] border-b border-zinc-800/70">
                    <div className="rounded-t-xl overflow-hidden border border-b-0 border-zinc-800 bg-zinc-950">
                      <div className="flex items-center justify-between px-3 py-2 bg-zinc-900/90 border-b border-zinc-800">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400 truncate max-w-[200px] sm:max-w-[260px]">
                          {project.domain}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              src: activeSlide.src,
                              caption: activeSlide.caption[lang],
                            })
                          }
                          aria-label="Zoom screenshot"
                          className="text-emerald-400 hover:text-emerald-300 cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setLightboxImage({
                            src: activeSlide.src,
                            caption: activeSlide.caption[lang],
                          })
                        }
                        className="relative block w-full aspect-[16/10] overflow-hidden bg-white cursor-zoom-in"
                      >
                        <img
                          src={activeSlide.src}
                          alt={activeSlide.caption[lang]}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </button>
                    </div>

                    {/* Thumbnail Switcher Strip */}
                    {slides.length > 1 && (
                      <div className="grid grid-cols-4 gap-2 py-3">
                        {slides.map((slide, idx) => {
                          const isSelected = idx === currentIdx;
                          return (
                            <button
                              key={slide.src}
                              type="button"
                              onClick={() => setSlideIndex(project.id, idx)}
                              aria-label={slide.caption[lang]}
                              className={`relative aspect-[16/10] rounded-md overflow-hidden border transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-emerald-400 ring-1 ring-emerald-500/40 opacity-100'
                                  : 'border-zinc-800 opacity-55 hover:opacity-95 hover:border-zinc-600'
                              }`}
                            >
                              <img
                                src={slide.src}
                                alt={slide.caption[lang]}
                                className="w-full h-full object-cover object-top"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Content Body */}
                  <div className="p-6 sm:p-7">
                    <p className="text-xs font-mono text-zinc-400 mb-1.5 truncate">
                      {project.domain}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug mb-3 group-hover:text-emerald-300 transition-colors">
                      {project.title[lang]}
                    </h3>

                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-mono mb-4">
                      {project.category[lang]}
                    </span>

                    <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                      {project.summary[lang]}
                    </p>

                    {/* 3-Column Metrics Strip */}
                    <div className="grid grid-cols-3 gap-2 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/80 mb-6 text-center">
                      {project.metrics.map((metric, i) => (
                        <div key={i}>
                          <div className="text-xs sm:text-sm font-mono font-bold text-emerald-400 leading-tight whitespace-nowrap">
                            {metric.value}
                          </div>
                          <div className="text-[9px] sm:text-[10px] font-mono uppercase text-zinc-400 mt-1 whitespace-nowrap">
                            {metric.label[lang]}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800/80 text-zinc-300 text-[11px] font-mono"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-auto border-t border-zinc-800/60 px-6 pb-6 pt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{lang === 'vi' ? 'Xem chi tiết' : 'View Details'}</span>
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 text-xs font-bold transition-colors"
                    >
                      <span>
                        {project.liveLabel
                          ? project.liveLabel[lang]
                          : lang === 'vi'
                          ? 'Truy cập'
                          : 'Visit Live'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-500 text-zinc-950 hover:bg-emerald-400 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>{lang === 'vi' ? 'Kiến trúc' : 'Architecture'}</span>
                      <Layers className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub Repository"
                      className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        )}
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          {/* Floating Top-Right Close Button */}
          <button
            type="button"
            onClick={() => setActiveProject(null)}
            aria-label="Close modal"
            className="fixed top-5 right-5 z-50 w-10 h-10 rounded-full bg-zinc-900/90 border border-zinc-700 text-zinc-300 hover:text-white hover:border-emerald-500/50 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0e1017] border border-zinc-800 rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Banner */}
            <div className="relative h-52 sm:h-64 overflow-hidden bg-zinc-950">
              <img
                src={activeProject.image}
                alt={activeProject.title[lang]}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1017] via-[#0e1017]/65 to-transparent" />
              <div className="absolute bottom-5 inset-x-6 sm:inset-x-8">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2.5">
                  {activeProject.title[lang]}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                    {activeProject.category[lang]}
                  </span>
                  <span className="text-xs font-mono text-zinc-300">
                    {activeProject.domain}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                  <Layers className="w-4 h-4" />
                  <span>{activeProject.role[lang]}</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {activeProject.overview[lang]}
                </p>
              </div>

              {/* Zoomable Media Preview */}
              <div className="space-y-3">
                {activeProject.gallery.map((media, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: media.src,
                        caption: media.caption[lang],
                      })
                    }
                    className="group relative block w-full overflow-hidden rounded-xl border border-zinc-800 cursor-zoom-in text-left"
                  >
                    <img
                      src={media.src}
                      alt={media.caption[lang]}
                      className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/75 border border-zinc-700 text-[11px] font-mono text-zinc-200 backdrop-blur-md">
                      <ZoomIn className="w-3.5 h-3.5 text-emerald-400" />
                      {lang === 'vi' ? 'Bấm để phóng to' : 'Click to zoom'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Metrics Bar */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-zinc-900/80 border border-zinc-800/80 text-center">
                {activeProject.metrics.map((metric, i) => (
                  <div key={i}>
                    <div className="text-base sm:text-lg font-mono font-bold text-emerald-400">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-mono uppercase text-zinc-400 mt-1">
                      {metric.label[lang]}
                    </div>
                  </div>
                ))}
              </div>

              {/* Connected Node Timeline: Architecture & Features */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400 mb-5">
                  {lang === 'vi'
                    ? 'KIẾN TRÚC & TÍNH NĂNG CỐT LÕI'
                    : 'ARCHITECTURE & KEY FEATURES'}
                </h4>

                <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-800">
                  {activeProject.features.map((feat, idx) => (
                    <div key={idx} className="group relative">
                      <span className="absolute -left-6 top-1.5 w-3.5 h-3.5 rounded-full bg-[#0e1017] border-2 border-emerald-400 flex items-center justify-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
                      </span>
                      <h5 className="text-sm sm:text-base font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">
                        {feat.title[lang]}
                      </h5>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                        {feat.description[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="pt-4 border-t border-zinc-800/80">
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 transition-colors"
                  >
                    <span>
                      {activeProject.liveLabel
                        ? activeProject.liveLabel[lang]
                        : lang === 'vi'
                        ? 'Truy cập Website'
                        : 'Open Live Link'}
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close lightbox"
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-zinc-900 border border-zinc-700 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.caption}
            className="max-w-5xl max-h-[82vh] w-auto rounded-xl border border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 text-xs font-mono text-zinc-400 text-center">
            {lightboxImage.caption}
          </p>
        </div>
      )}
    </section>
  );
}
