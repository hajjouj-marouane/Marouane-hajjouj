import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { EASE, Reveal, SectionHeading } from '@/components/fx';

function SubHeading({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#86C232]/30 bg-[#86C232]/10">
        <Icon className="h-5 w-5 text-[#86C232]" />
      </div>
      <h3 className="text-xl font-bold text-white sm:text-2xl">{label}</h3>
      <div className="h-px flex-1 bg-gradient-to-r from-[#86C232]/50 to-transparent" />
    </div>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  const experiences = [
    {
      title: t('exp.job1.title'),
      company: t('exp.job1.company'),
      period: t('exp.job1.period'),
      bullets: [t('exp.job1.b1'), t('exp.job1.b2'), t('exp.job1.b3'), t('exp.job1.b4')],
      tags: ['Proxmox VE', 'OPNsense', 'ZeroTier', 'Réseaux'],
    },
    {
      title: t('exp.job2.title'),
      company: t('exp.job2.company'),
      period: t('exp.job2.period'),
      bullets: [t('exp.job2.b1'), t('exp.job2.b2')],
      tags: ['React.js', 'HTML', 'CSS', 'UX/UI'],
    },
    {
      title: t('exp.job3.title'),
      company: t('exp.job3.company'),
      period: t('exp.job3.period'),
      bullets: [t('exp.job3.b1'), t('exp.job3.b2')],
      tags: ['Node.js', 'MongoDB', 'Postman', 'API REST'],
    },
  ];

  const education = [
    {
      title: t('exp.edu1.title'),
      school: t('exp.edu1.school'),
      period: t('exp.edu1.period'),
    },
    {
      title: t('exp.edu2.title'),
      school: t('exp.edu2.school'),
      period: t('exp.edu2.period'),
    },
    {
      title: t('exp.edu3.title'),
      school: t('exp.edu3.school'),
      period: t('exp.edu3.period'),
    },
  ];

  const certifications = [
    { label: t('cert.cyber'), img: '/certifications/cert-cyber.png', isLogo: false },
    { label: t('cert.it'), img: '/certifications/cert-it.png', isLogo: false },
    { label: t('cert.js'), img: '/certifications/cert-js.png', isLogo: false },
    { label: t('cert.python'), img: '/certifications/cert-python.png', isLogo: false },
    { label: t('cert.network'), img: '/certifications/cert-network.png', isLogo: false },
    { label: t('cert.flutter'), img: '/skills/flutter.png', isLogo: true },
  ];

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#222629] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#61892F]/10 blur-3xl" />
        <div className="absolute -left-24 bottom-24 h-80 w-80 rounded-full bg-[#86C232]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t('exp.eyebrow')}
          title={t('exp.title')}
          subtitle={t('exp.subtitle')}
        />

        {/* Expériences professionnelles */}
        <div className="mb-16">
          <SubHeading icon={Briefcase} label={t('exp.section.pro')} />

          <div className="relative">
            <div
              className="absolute bottom-6 left-[23px] top-4 hidden w-px bg-gradient-to-b from-[#86C232]/70 via-[#61892F]/40 to-transparent sm:block"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Reveal key={exp.company} delay={index * 0.1}>
                  <div className="relative sm:pl-16">
                    <div className="absolute left-0 top-7 z-10 hidden h-12 w-12 items-center justify-center rounded-2xl border border-[#86C232]/40 bg-[#222629] shadow-lg shadow-black/30 sm:flex">
                      <Briefcase className="h-5 w-5 text-[#86C232]" />
                    </div>

                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    >
                      <Card className="group overflow-hidden border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#86C232]">
                        <div className="h-1 w-full bg-gradient-to-r from-[#61892F] via-[#86C232] to-transparent opacity-60 transition-opacity group-hover:opacity-100" />
                        <CardHeader className="pb-3">
                          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex items-start gap-3">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#86C232]/15 sm:hidden">
                                <Briefcase className="h-5 w-5 text-[#86C232]" />
                              </div>
                              <div>
                                <CardTitle className="mb-1 text-lg text-white sm:text-xl">
                                  {exp.title}
                                </CardTitle>
                                <p className="font-semibold text-[#86C232]">{exp.company}</p>
                              </div>
                            </div>
                            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#6B6E70]/60 bg-[#222629] px-3 py-1 text-xs font-medium text-gray-300">
                              <CalendarDays className="h-3.5 w-3.5 text-[#86C232]" />
                              {exp.period}
                            </span>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <ul className="space-y-2.5">
                            {exp.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86C232]" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-[#6B6E70]/60 bg-[#222629] px-2.5 py-1 text-xs font-medium text-gray-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Formation */}
        <div className="mb-16">
          <SubHeading icon={GraduationCap} label={t('exp.section.edu')} />

          <div className="grid gap-5 md:grid-cols-3">
            {education.map((edu, index) => (
              <Reveal key={edu.title} delay={index * 0.1} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="h-full"
                >
                  <Card className="h-full border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#61892F]">
                    <CardHeader className="pb-3">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#61892F]/20">
                        <GraduationCap className="h-5 w-5 text-[#86C232]" />
                      </div>
                      <CardTitle className="text-lg leading-snug text-white">
                        {edu.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-3 text-sm font-semibold text-[#86C232]">{edu.school}</p>
                      <p className="inline-flex items-center gap-1.5 rounded-full bg-[#222629] px-3 py-1 text-xs text-gray-400">
                        <CalendarDays className="h-3.5 w-3.5 text-[#86C232]" />
                        {edu.period}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <Reveal>
          <Card className="border-[#6B6E70]/70 bg-[#474B4F]/85">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#86C232]/20">
                  <Award className="h-6 w-6 text-[#86C232]" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-white">{t('cert.title')}</CardTitle>
                  <p className="mt-1 text-sm text-gray-400">{t('cert.subtitle')}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={cert.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.06, ease: EASE }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className="relative rounded-2xl border border-[#86C232]/25 bg-[#222629] p-4 transition-colors hover:border-[#86C232] hover:shadow-lg hover:shadow-[#86C232]/10"
                  >
                    <div className="mb-3 flex h-40 items-center justify-center overflow-hidden rounded-xl bg-[#1c2022] p-2">
                      {cert.isLogo ? (
                        <div className="flex flex-col items-center gap-3">
                          <img
                            src={cert.img}
                            alt={cert.label}
                            loading="lazy"
                            className="h-16 w-16 rounded-2xl bg-white object-contain p-2"
                          />
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                            IBM · Flutter &amp; Dart
                          </span>
                        </div>
                      ) : (
                        <img
                          src={cert.img}
                          alt={cert.label}
                          loading="lazy"
                          className="h-full w-full rounded-lg object-contain transition-transform duration-500 hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="text-center text-sm font-semibold text-[#86C232]">{cert.label}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
