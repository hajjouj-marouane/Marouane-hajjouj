import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Check, Download, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const CV_PATH = '/cv/Marouane-Hajjouj-CV.pdf';

const sections = [
  { id: 'home', key: 'nav.home' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'tools', key: 'nav.tools' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'contact', key: 'nav.contact' },
];

const languages = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'ar', label: 'العربية', flag: '🇲🇦' },
] as const;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');
  const { language, setLanguage, t } = useLanguage();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const probe = window.scrollY + 160;
      let current = 'home';
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= probe) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        current = 'contact';
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const renderLanguageMenu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5 rounded-lg px-2.5 text-gray-300 hover:bg-[#474B4F]/70 hover:text-[#86C232]"
          aria-label="Changer de langue"
        >
          <Globe className="h-5 w-5" />
          <span className="hidden text-xs font-semibold uppercase sm:inline">{language}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-[10rem] border-[#6B6E70] bg-[#474B4F] text-gray-200"
      >
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`cursor-pointer focus:bg-[#61892F] focus:text-white ${
              language === lang.code ? 'bg-[#61892F]/40 text-white' : 'text-gray-200'
            }`}
          >
            <span className="mr-2">{lang.flag}</span>
            <span className="flex-1">{lang.label}</span>
            {language === lang.code && <Check className="ml-2 h-4 w-4 text-[#86C232]" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? 'border-[#3a3e42] bg-[#1b1f22]/90 shadow-lg shadow-black/30 backdrop-blur-xl'
          : 'border-transparent bg-[#222629]/70 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-2.5"
            aria-label="Marouane Hajjouj — Accueil"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#86C232]/40 bg-[#86C232]/10 text-lg font-bold text-[#86C232] transition-colors group-hover:border-[#86C232]">
              <span className="absolute inset-0 translate-y-full bg-[#86C232] transition-transform duration-300 group-hover:translate-y-0" />
              <span className="relative z-10 transition-colors group-hover:text-[#14181b]">MH</span>
            </span>
            <span className="hidden flex-col items-start leading-tight text-left sm:flex">
              <span className="text-sm font-semibold text-white">Marouane Hajjouj</span>
              <span className="text-[11px] font-medium text-[#86C232]">{t('nav.role')}</span>
            </span>
          </button>

          {/* Navigation desktop */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => scrollToSection(section.id)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active === section.id
                    ? 'text-[#86C232]'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {t(section.key)}
                {active === section.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-[#86C232]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Actions desktop */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {renderLanguageMenu()}
            <Button
              asChild
              size="sm"
              className="btn-shine relative ml-1 h-9 rounded-lg bg-[#86C232] px-4 font-semibold text-[#14181b] hover:bg-[#9AD13F]"
            >
              <a href={CV_PATH} download>
                <Download className="mr-1.5 h-4 w-4" />
                {t('nav.cv')}
              </a>
            </Button>
          </div>

          {/* Actions mobile */}
          <div className="flex items-center gap-1 lg:hidden">
            {renderLanguageMenu()}
            <a
              href={CV_PATH}
              download
              aria-label={t('hero.downloadCv')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-[#474B4F]/70 hover:text-[#86C232]"
            >
              <Download className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-[#474B4F]/70 hover:text-[#86C232]"
              aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Barre de progression de lecture */}
      <motion.div
        style={{ scaleX }}
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#61892F] via-[#86C232] to-[#C5F05C]"
      />

      {/* Menu mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#3a3e42] bg-[#1b1f22]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-4 pb-5 pt-3">
              {sections.map((section, index) => (
                <motion.button
                  key={section.id}
                  type="button"
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * index, duration: 0.25 }}
                  onClick={() => scrollToSection(section.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    active === section.id
                      ? 'bg-[#86C232]/15 text-[#86C232]'
                      : 'text-gray-300 hover:bg-[#61892F]/20 hover:text-white'
                  }`}
                >
                  {t(section.key)}
                  {active === section.id && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#86C232]" />
                  )}
                </motion.button>
              ))}

              <a
                href={CV_PATH}
                download
                onClick={() => setIsOpen(false)}
                className="btn-shine relative mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#86C232] px-4 py-3 text-sm font-semibold text-[#14181b]"
              >
                <Download className="h-4 w-4" />
                {t('hero.downloadCv')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
