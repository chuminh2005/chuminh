import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, FileText, Github, Mail } from 'lucide-react';
import { heroContent, Language, profileConfig } from '../data/portfolio';

interface HeroSectionProps {
  lang: Language;
  onOpenResume: () => void;
}

export function HeroSection({ lang, onOpenResume }: HeroSectionProps) {
  // Interactive physics for draggable lanyard ID card
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 16, mass: 0.9 };
  const smoothX = useSpring(dragX, springConfig);
  const smoothY = useSpring(dragY, springConfig);

  const rotateZ = useTransform(smoothX, [-160, 0, 160], [11, 0, -11]);
  const rotateY = useTransform(smoothX, [-160, 0, 160], [-14, 0, 14]);
  const rotateX = useTransform(smoothY, [-140, 0, 140], [12, 0, -12]);

  const row1Doubled = [...heroContent.marqueeRow1, ...heroContent.marqueeRow1];
  const row2Doubled = [...heroContent.marqueeRow2, ...heroContent.marqueeRow2];

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#08090d] bg-radial-gradient"
    >
      {/* Dot grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />

      {/* Ambient radial emerald / teal glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[840px] h-[540px] rounded-full bg-emerald-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 w-[620px] h-[620px] rounded-full bg-teal-500/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Availability Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-8 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span>{heroContent.statusPill[lang]}</span>
        </motion.div>

        {/* Main 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="text-sm sm:text-base font-mono text-emerald-400 mb-3"
            >
              {heroContent.greetingPrefix[lang]}
              <span className="text-white font-semibold">{profileConfig.fullName}!</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-[72px] font-bold tracking-tight leading-[1.08] text-white mb-7"
            >
              {heroContent.headlinePrimary[lang]}
              <span className="outline-txt">{heroContent.headlineOutline[lang]}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed mb-5"
            >
              {heroContent.leadCopy[lang]}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed mb-10"
            >
              {heroContent.detailCopy[lang]}
            </motion.p>

            {/* CTA Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-12"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400 shadow-xl shadow-emerald-500/20 active:scale-95 transition-all"
              >
                <span>{heroContent.ctaProjects[lang]}</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 font-medium text-sm hover:border-zinc-700 hover:bg-zinc-800/80 hover:text-white active:scale-95 transition-all"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{heroContent.ctaContact[lang]}</span>
              </a>

              <a
                href={profileConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center justify-center p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-emerald-500/50 transition-all"
              >
                <Github className="w-5 h-5" />
              </a>

              {/* Custom CV PDF Card Button */}
              {profileConfig.cvPdfUrl ? (
                <a
                  href={profileConfig.cvPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 p-2 pr-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all cursor-pointer text-left"
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                    <FileText className="w-4 h-4" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold text-zinc-100">
                      {heroContent.cvButtonTitle[lang]}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 tracking-wider mt-0.5 inline-flex items-center gap-1">
                      {heroContent.cvButtonSubtitle[lang]}
                      <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group inline-flex items-center gap-3 p-2 pr-4 rounded-xl bg-zinc-900/80 border border-zinc-800 hover:border-emerald-500/50 hover:bg-zinc-900 transition-all cursor-pointer text-left"
                >
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-zinc-950 border border-zinc-800 text-emerald-400 group-hover:border-emerald-500/40 transition-colors">
                    <FileText className="w-4 h-4" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-xs font-semibold text-zinc-100">
                      {heroContent.cvButtonTitle[lang]}
                    </span>
                    <span className="text-[9px] font-mono text-emerald-400 tracking-wider mt-0.5 inline-flex items-center gap-1">
                      {heroContent.cvButtonSubtitle[lang]}
                      <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </span>
                </button>
              )}
            </motion.div>

            {/* Dual-Row Infinite Tech Marquee */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="max-w-[620px] marquee-wrapper"
            >
              <p className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-3.5">
                {heroContent.marqueeLabel[lang]}
              </p>

              <div className="space-y-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
                {/* Row 1 */}
                <div className="flex w-max animate-marquee">
                  {row1Doubled.map((tech, idx) => (
                    <span
                      key={`r1-${idx}`}
                      className="px-3 py-1.5 mx-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-xs font-mono whitespace-nowrap hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Row 2 (Reverse) */}
                <div className="flex w-max animate-marquee-reverse">
                  {row2Doubled.map((tech, idx) => (
                    <span
                      key={`r2-${idx}`}
                      className="px-3 py-1.5 mx-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-zinc-300 text-xs font-mono whitespace-nowrap hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 4 Columns — 3D Draggable Lanyard ID Badge */}
          <div className="lg:col-span-4 relative flex flex-col items-center justify-center pt-6 lg:pt-0">
            {/* Top decorative code hairline */}
            <div className="relative z-30 w-full max-w-[340px] flex items-center justify-end gap-2 mb-5 text-[10px] font-mono text-emerald-500/75 select-none">
              <span className="w-8 h-px bg-gradient-to-r from-transparent to-emerald-500/40" />
              <span className="px-1.5 rounded bg-[#08090d]/70 backdrop-blur-xs">
                console.log(&quot;Hello World!&quot;);
              </span>
              <span className="w-3 h-px bg-emerald-500/40" />
            </div>

            {/* Orbital Radar Rings + Draggable ID Card Stage */}
            <div className="relative flex items-center justify-center w-[340px] sm:w-[400px] h-[460px] sm:h-[490px] [perspective:1000px]">
              {/* Outer spinning dashed emerald orbit */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[340px] sm:w-[390px] aspect-square rounded-full border border-dashed border-emerald-500/20 animate-[spin_60s_linear_infinite]"
              />
              {/* Inner glowing radar ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[280px] sm:w-[330px] aspect-square rounded-full border border-emerald-500/15 bg-emerald-500/[0.03] shadow-[0_0_60px_rgba(16,185,129,0.12)]"
              />
              {/* 4 Cardinal emerald ticks */}
              <span aria-hidden="true" className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-emerald-500/40 rounded-full" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-emerald-500/40 rounded-full" />
              <span aria-hidden="true" className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 h-0.5 w-4 bg-emerald-500/40 rounded-full" />
              <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 h-0.5 w-4 bg-emerald-500/40 rounded-full" />
              {/* 2 Glowing floating emerald orbs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-4 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399] animate-pulse"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 right-3 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399] animate-pulse"
              />

              {/* Draggable Lanyard + Card Assembly */}
              <motion.div
                drag
                dragConstraints={{ left: -110, right: 110, top: -70, bottom: 90 }}
                dragElastic={0.45}
                dragSnapToOrigin
                style={{
                  x: smoothX,
                  y: smoothY,
                  rotateZ,
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                animate={{
                  y: [0, -7, 0],
                }}
                transition={{
                  y: {
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
                whileHover={{ scale: 1.015 }}
                whileTap={{ cursor: 'grabbing', scale: 0.99 }}
                className="relative z-20 cursor-grab select-none flex flex-col items-center group"
                title={lang === 'vi' ? 'Kéo thả thẻ ID!' : 'Drag the ID badge!'}
              >
                {/* Hanging Lanyard Strap extending upward */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[420px] left-1/2 -translate-x-1/2 w-[50px] h-[424px] lanyard-strap border-x border-emerald-500/20 opacity-90"
                />
                {/* Metallic Lanyard Clip */}
                <div
                  aria-hidden="true"
                  className="relative z-30 -mb-3 w-[26px] h-[34px] rounded-[6px] bg-[#232a35] border border-white/15 shadow-lg flex items-center justify-center"
                >
                  <div className="w-2.5 h-4 rounded-sm bg-[#11151d] border border-white/10" />
                </div>

                {/* Main ID Card Body */}
                <div className="relative w-[295px] sm:w-[320px] h-[425px] sm:h-[450px] rounded-[24px] bg-[#14181f] border-2 border-emerald-500/50 shadow-[0_30px_80px_rgba(0,0,0,0.6),0_0_40px_rgba(16,185,129,0.18)] overflow-hidden">
                  {/* Punched Lanyard Slot Cutout */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 w-[64px] h-[9px] rounded-full bg-[#0b0e13] border border-white/20" />

                  {/* Inner Portrait Frame */}
                  <div className="absolute inset-[10px] rounded-[14px] overflow-hidden border border-white/10 bg-[#0b0e13]">
                    <img
                      src={profileConfig.avatarUrl}
                      alt={profileConfig.fullName}
                      draggable={false}
                      className="w-full h-full object-cover object-top scale-[1.02]"
                    />

                    {/* Top & Bottom Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-transparent to-black/95" />

                    {/* Top Badge Header */}
                    <div className="absolute top-6 inset-x-4 flex items-center justify-between text-[9px] font-mono font-semibold tracking-[0.2em] uppercase">
                      <span className="text-zinc-200">FULLSTACK DEV</span>
                      <span className="text-emerald-400">ID · {profileConfig.badgeId}</span>
                    </div>

                    {/* Bottom Identity + Barcode */}
                    <div className="absolute bottom-4 inset-x-4">
                      <div className="text-[26px] font-bold tracking-tight text-white leading-none mb-1.5">
                        {profileConfig.fullName}
                        <span className="text-emerald-400">.</span>
                      </div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-300 leading-snug mb-3.5">
                        {profileConfig.badgeTagline[lang]}
                      </p>
                      <div className="w-full h-[26px] id-barcode opacity-65 mix-blend-screen rounded-xs" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom decorative code hairline */}
            <div className="w-full max-w-[340px] flex items-center justify-end gap-2.5 mt-4 text-[10px] font-mono text-zinc-500 select-none">
              <div className="flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                <span className="w-1 h-1 rounded-full bg-emerald-400/70 animate-pulse [animation-delay:200ms]" />
                <span className="w-1 h-1 rounded-full bg-emerald-400/40 animate-pulse [animation-delay:400ms]" />
              </div>
              <span className="text-emerald-500/65">return &#123; status: 200 &#125;;</span>
              <span className="w-10 h-px bg-emerald-500/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
