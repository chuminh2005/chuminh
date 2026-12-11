import { FormEvent, useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import {
  contactSectionMeta,
  footerContent,
  Language,
  profileConfig,
} from '../data/portfolio';

interface ContactFooterProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profileConfig.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(
      subject.trim() || `[Portfolio] Liên hệ từ ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Họ tên: ${name.trim()}\nEmail: ${email.trim()}\n\nNội dung:\n${message.trim()}`
    );

    window.location.href = `mailto:${profileConfig.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 bg-[#08090d] overflow-hidden"
    >
      {/* Bottom-center radial emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[920px] h-[620px] rounded-full bg-emerald-500/[0.07] blur-[140px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-400 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full w-fit mb-4">
            {contactSectionMeta.badge[lang]}
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white mb-4">
            {contactSectionMeta.headingPrimary[lang]}
            <span className="outline-txt">
              {contactSectionMeta.headingOutline[lang]}
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            {contactSectionMeta.subtitle[lang]}
          </p>
        </div>

        {/* 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Cols — Contact Info Card */}
          <div className="lg:col-span-5 bg-[#0e1017] border border-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg sm:text-xl font-bold text-white pb-5 mb-6 border-b border-zinc-800/80">
              {contactSectionMeta.infoTitle[lang]}
            </h3>

            <div className="space-y-4 mb-6">
              {/* Email Tile */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-emerald-500/40 transition-colors">
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                      {contactSectionMeta.emailLabel[lang]}
                    </p>
                    <p className="text-sm font-semibold text-zinc-100 truncate">
                      {profileConfig.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email"
                  className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/40 transition-colors cursor-pointer shrink-0"
                  title={lang === 'vi' ? 'Sao chép email' : 'Copy email'}
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Tile */}
              <a
                href={profileConfig.phoneHref}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-emerald-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    {contactSectionMeta.phoneLabel[lang]}
                  </p>
                  <p className="text-sm font-semibold text-zinc-100 font-mono">
                    {profileConfig.phone}
                  </p>
                </div>
              </a>

              {/* Location Tile */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    {contactSectionMeta.locationLabel[lang]}
                  </p>
                  <p className="text-sm font-semibold text-zinc-100">
                    {profileConfig.location[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Glowing Availability Box */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)] mb-6">
              <p className="text-xs font-semibold text-emerald-300 mb-2">
                {contactSectionMeta.statusHeading[lang]}
              </p>
              <div className="flex items-center gap-2.5 text-xs font-mono text-emerald-400">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span>{contactSectionMeta.statusText[lang]}</span>
              </div>
            </div>

            {/* Other Channels */}
            <div className="pt-5 border-t border-zinc-800/80">
              <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-3">
                {contactSectionMeta.otherLinksLabel[lang]}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profileConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:border-emerald-500/40 hover:text-white text-xs font-semibold transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 hover:border-emerald-500/40 hover:text-white text-xs font-semibold transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols — Send Message Form */}
          <div className="lg:col-span-7 bg-[#0e1017] border border-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-lg sm:text-xl font-bold text-white pb-5 mb-6 border-b border-zinc-800/80">
              {contactSectionMeta.formTitle[lang]}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-zinc-400 uppercase mb-2"
                  >
                    {contactSectionMeta.nameLabel[lang]}{' '}
                    <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={contactSectionMeta.namePlaceholder[lang]}
                    className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-zinc-400 uppercase mb-2"
                  >
                    {contactSectionMeta.emailInputLabel[lang]}{' '}
                    <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={contactSectionMeta.emailPlaceholder[lang]}
                    className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono text-zinc-400 uppercase mb-2"
                >
                  {contactSectionMeta.subjectLabel[lang]}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={contactSectionMeta.subjectPlaceholder[lang]}
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-zinc-400 uppercase mb-2"
                >
                  {contactSectionMeta.messageLabel[lang]}{' '}
                  <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={contactSectionMeta.messagePlaceholder[lang]}
                  className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 resize-none transition-colors"
                />
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                  {contactSectionMeta.sentToast[lang]}
                </div>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-emerald-500 text-zinc-950 font-bold text-sm hover:bg-emerald-400 shadow-lg shadow-emerald-500/15 active:scale-[0.99] transition-all cursor-pointer"
              >
                <span>{contactSectionMeta.submitLabel[lang]}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ lang }: ContactFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050609] border-t border-zinc-800/80 py-12 text-zinc-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="pb-8 border-b border-zinc-800/60 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-sans font-bold text-white leading-tight">
                {profileConfig.fullName}
              </p>
              <p className="text-[11px] text-zinc-500 mt-0.5">
                {footerContent.tagline[lang]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={profileConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profileConfig.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-emerald-500/40 transition-colors cursor-pointer"
          >
            <span>{footerContent.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
          </button>
        </div>

        {/* Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-zinc-500 text-[11px]">
          <p>{footerContent.copyright}</p>
          <p>{footerContent.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
