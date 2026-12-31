import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import {
  ArrowDown,
  Container,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Phone,
  Radar,
  Shield,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { CountUp, EASE } from '@/components/fx';
import { TOTAL_TOOLS } from '@/components/Tools';
import codingCoffee from '../../public/skills/coding-coffee.json';

const CV_PATH = '/cv/Marouane-Hajjouj-CV.pdf';

function useTypewriter(
  words: string[],
  typeSpeed = 75,
  deleteSpeed = 35,
  pause = 1700
) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) return;
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(word.slice(0, text.length + (deleting ? -1 : 1)));
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: EASE },
});

export default function Hero() {
  const { t, language } = useLanguage();

  const roles = useMemo(
    () => [t('hero.role.1'), t('hero.role.2'), t('hero.role.3'), t('hero.role.4')],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [language]
  );
  const typed = useTypewriter(roles);

  const nameParts = t('hero.name').split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  const stats = [
    { value: 3, label: t('hero.stat.internships') },
    { value: 6, label: t('hero.stat.certifications') },
    { value: 4, label: t('hero.stat.projects') },
    { value: TOTAL_TOOLS, label: t('hero.stat.technologies') },
  ];

  const infoCards = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'Marouanehajjouj530@gmail.com',
      href: 'mailto:Marouanehajjouj530@gmail.com',
    },
    {
      icon: Phone,
      label: t('contact.phone'),
      value: '+212 6 05 00 69 93',
      href: 'tel:+212605006993',
    },
    {
      icon: MapPin,
      label: t('contact.location'),
      value: 'Agadir – Aït Melloul, Maroc',
      href: 'https://maps.google.com/?q=Agadir,Morocco',
    },
  ];

  const floatingChips = [
    { icon: Shield, label: 'Wazuh', className: 'left-0 top-0 sm:top-2', delay: 0 },
    { icon: Radar, label: 'Nmap', className: 'right-0 top-[22%]', delay: 0.8 },
    { icon: Container, label: 'Docker', className: 'left-0 bottom-[20%]', delay: 1.6 },
    { icon: Network, label: 'pfSense', className: 'right-2 bottom-0', delay: 2.4 },
    { icon: GraduationCap, label: 'Proxmox VE', className: 'hidden lg:flex -left-4 top-[44%]', delay: 3.2 },
  ];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#222629] px-4 pb-16 pt-28 sm:px-6 lg:px-8 lg:pt-32"
    >
      {/* Décor de fond animé */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-grid bg-grid-fade absolute inset-0 opacity-70" />
        <div className="animate-blob absolute -left-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#86C232]/10 blur-3xl" />
        <div className="animate-blob animation-delay-2000 absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-[#61892F]/20 blur-3xl" />
        <div className="animate-blob animation-delay-4000 absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#86C232]/10 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#222629] to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">
          {/* Colonne texte */}
          <div className="space-y-6">
            <motion.div {...fadeUp(0.05)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#86C232]/30 bg-[#86C232]/10 px-4 py-1.5 text-xs font-semibold text-[#86C232] sm:text-sm">
                <GraduationCap className="h-4 w-4" />
                {t('hero.badge')}
              </span>
            </motion.div>

            <motion.div {...fadeUp(0.15)} className="space-y-3">
              <p className="text-lg font-medium text-[#86C232]">{t('hero.greeting')}</p>
              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-6xl">
                {firstName}{' '}
                <span className="text-gradient-green">{lastName}</span>
              </h1>
            </motion.div>

            <motion.div {...fadeUp(0.25)} className="space-y-2">
              <h2 className="text-2xl font-semibold text-gray-100 md:text-3xl">
                {t('hero.title')}
              </h2>
              <p className="text-lg font-medium text-[#86C232] md:text-xl">
                {t('hero.option')}
              </p>
              <p className="min-h-[1.9rem] font-mono text-base text-gray-300 md:text-lg">
                <span className="text-gray-500">&gt; </span>
                <span className="text-[#86C232]">{typed}</span>
                <span className="animate-blink ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-[#86C232]" />
              </p>
            </motion.div>

            <motion.p
              {...fadeUp(0.35)}
              className="max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg"
            >
              {t('hero.description')}
            </motion.p>

            {/* Boutons d'action */}
            <motion.div {...fadeUp(0.45)} className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              <Button
                asChild
                size="lg"
                className="btn-shine relative h-12 rounded-xl bg-[#86C232] px-6 text-base font-semibold text-[#14181b] shadow-lg shadow-[#86C232]/20 hover:bg-[#9AD13F]"
              >
                <a href={CV_PATH} download>
                  <Download className="mr-2 h-5 w-5" />
                  {t('hero.downloadCv')}
                </a>
              </Button>

              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => scrollTo('projects')}
                className="h-12 rounded-xl border-[#86C232]/70 bg-transparent px-6 text-base font-semibold text-[#86C232] hover:bg-[#86C232] hover:text-[#14181b]"
              >
                {t('hero.viewWork')}
              </Button>

              <Button
                type="button"
                size="lg"
                variant="ghost"
                onClick={() => scrollTo('contact')}
                className="h-12 rounded-xl px-5 text-base font-semibold text-gray-300 hover:bg-[#474B4F]/60 hover:text-white"
              >
                {t('hero.cta')}
              </Button>
            </motion.div>

            {/* Liens sociaux */}
            <motion.div {...fadeUp(0.55)} className="flex items-center gap-3 pt-2">
              {[
                { href: 'mailto:Marouanehajjouj530@gmail.com', label: 'Email', icon: Mail },
                { href: 'https://github.com/hajjouj-marouane', label: 'GitHub', icon: Github },
                { href: 'https://linkedin.com/in/marouane-hajjouj', label: 'LinkedIn', icon: Linkedin },
              ].map((social) => {
                const Icon = social.icon;
                const isExternal = social.href.startsWith('http');
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -4, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl border border-[#6B6E70]/60 bg-[#474B4F] p-3 text-gray-300 transition-colors hover:border-[#86C232] hover:bg-[#86C232] hover:text-[#14181b]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                );
              })}
              <span className="ml-2 hidden items-center gap-2 text-sm text-gray-400 sm:inline-flex">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#86C232] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#86C232]" />
                </span>
                {t('contact.available')}
              </span>
            </motion.div>
          </div>

          {/* Colonne animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
            className="relative mx-auto flex w-full max-w-md items-center justify-center sm:max-w-lg md:max-w-xl"
          >
            <div className="absolute inset-6 rounded-full bg-[#86C232]/10 blur-3xl" aria-hidden="true" />
            <div
              className="animate-spin-slow absolute inset-4 rounded-full border border-dashed border-[#86C232]/25 sm:inset-8"
              aria-hidden="true"
            />
            <div
              className="absolute inset-12 rounded-full border border-[#61892F]/20 sm:inset-16"
              aria-hidden="true"
            />

            <div className="relative w-full">
              <Lottie animationData={codingCoffee} loop={true} />
            </div>

            {floatingChips.map((chip) => {
              const Icon = chip.icon;
              return (
                <motion.div
                  key={chip.label}
                  className={`absolute z-10 flex items-center gap-2 rounded-xl border border-[#6B6E70]/60 bg-[#222629]/90 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-black/30 backdrop-blur-md ${chip.className}`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: chip.delay,
                  }}
                  whileHover={{ scale: 1.06 }}
                >
                  <Icon className="h-4 w-4 text-[#86C232]" />
                  {chip.label}
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Statistiques */}
        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55 + index * 0.08, ease: EASE }}
              whileHover={{ y: -5 }}
              className="rounded-2xl border border-[#6B6E70]/50 bg-[#474B4F]/60 px-5 py-5 backdrop-blur-sm transition-colors hover:border-[#86C232]/60"
            >
              <p className="text-3xl font-bold text-[#86C232]">
                <CountUp to={stat.value} />
              </p>
              <p className="mt-1 text-sm text-gray-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Cartes d'information */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-3">
          {infoCards.map((card, index) => {
            const Icon = card.icon;
            const isExternal = card.href.startsWith('http');
            return (
              <motion.a
                key={card.label}
                href={card.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.75 + index * 0.08, ease: EASE }}
                whileHover={{ y: -5 }}
                className="group flex items-center gap-4 rounded-2xl border border-[#6B6E70]/50 bg-[#474B4F]/60 p-5 backdrop-blur-sm transition-colors hover:border-[#86C232]/60"
              >
                <div className="rounded-xl bg-[#86C232]/15 p-3 transition-colors group-hover:bg-[#86C232]">
                  <Icon className="h-6 w-6 text-[#86C232] transition-colors group-hover:text-[#14181b]" />
                </div>
                <div className="min-w-0">
                  <h3 className="mb-0.5 text-sm font-medium text-gray-400">{card.label}</h3>
                  <p className="break-words text-sm font-semibold text-white sm:text-base">
                    {card.value}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Indicateur de défilement */}
        <motion.button
          type="button"
          onClick={() => scrollTo('experience')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mx-auto mt-12 hidden flex-col items-center gap-2 text-gray-500 transition-colors hover:text-[#86C232] sm:flex"
          aria-label={t('hero.scroll')}
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.3em]">{t('hero.scroll')}</span>
          <motion.span
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current p-1.5"
          >
            <span className="h-2 w-1 rounded-full bg-current" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
