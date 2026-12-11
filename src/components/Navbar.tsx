import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Language, navItems, profileConfig } from '../data/portfolio';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  activeSection: string;
}

export function BrandMonogram({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="29"
        fill="#08090d"
        stroke="#10b981"
        strokeWidth="2.4"
      />
      <circle
        cx="32"
        cy="32"
        r="23.5"
        stroke="#10b981"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <path
        d="M27.5 22C22.5 22 18.5 26 18.5 32C18.5 38 22.5 42 27.5 42"
        stroke="#34d399"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M32 42V22L39.5 33.5L47 22V42"
        stroke="#10b981"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar({ lang, onToggleLang, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#08090d]/85 backdrop-blur-xl border-b border-zinc-800/80 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Brand */}
        <a
          href="#hero"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <div className="transition-transform duration-300 group-hover:scale-110">
            <BrandMonogram className="w-11 h-11" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-100 flex items-center gap-1.5 leading-tight">
              {profileConfig.fullName}
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </span>
            <span className="text-[11px] text-zinc-400 font-mono leading-tight mt-0.5">
              {profileConfig.shortRole[lang]}
            </span>
          </div>
        </a>

        {/* Center Floating Capsule Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 bg-zinc-900/60 p-1.5 rounded-full border border-zinc-800/80 backdrop-blur-md"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-sm'
                    : 'text-zinc-400 border border-transparent hover:text-zinc-200 hover:bg-zinc-800/50'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          {/* Animated EN / VI Language Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language"
            className="relative flex items-center w-14 h-8 p-1 rounded-full bg-zinc-900 border border-zinc-800/80 hover:border-emerald-500/50 transition-colors cursor-pointer"
          >
            <span
              className={`absolute left-1 top-1 w-6 h-6 rounded-full bg-emerald-500 transition-transform duration-300 ease-out ${
                lang === 'vi' ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
            <span
              className={`relative z-10 w-6 text-center text-[10px] font-bold font-mono transition-colors ${
                lang === 'en' ? 'text-zinc-950' : 'text-zinc-500'
              }`}
            >
              EN
            </span>
            <span
              className={`relative z-10 w-6 text-center text-[10px] font-bold font-mono transition-colors ${
                lang === 'vi' ? 'text-zinc-950' : 'text-zinc-500'
              }`}
            >
              VI
            </span>
          </button>

          {/* Primary Contact CTA */}
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/15 active:scale-95 transition-all"
          >
            <span>{lang === 'vi' ? 'Liên Hệ' : 'Contact'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile toggle visible on sm..lg */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile-only controls (< sm) */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle Language"
            className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono font-bold text-emerald-400"
          >
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 mx-4 rounded-2xl bg-[#0e1017]/95 backdrop-blur-xl border border-zinc-800/90 p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
            >
              <span>{lang === 'vi' ? 'Liên Hệ Ngay' : 'Get in Touch'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
