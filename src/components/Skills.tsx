import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Heart, Network, Target, Users, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { EASE, Reveal, SectionHeading } from '@/components/fx';

export default function Skills() {
  const { t } = useLanguage();

  const practices = [
    { name: t('skills.practice.agile'), icon: Zap },
    { name: t('skills.practice.team'), icon: Users },
    { name: t('skills.practice.network'), icon: Network },
  ];

  const qualities = [
    { name: t('skills.quality.creative'), icon: Heart },
    { name: t('skills.quality.responsible'), icon: Target },
    { name: t('skills.quality.punctual'), icon: Clock },
    { name: t('skills.quality.team'), icon: Users },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#1d2124] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#61892F]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#86C232]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('skills.eyebrow')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        {/* Pratiques */}
        <div className="mb-16">
          <Reveal>
            <h3 className="mb-8 text-center text-2xl font-bold text-[#86C232]">
              {t('skills.practices')}
            </h3>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {practices.map((practice, index) => {
              const Icon = practice.icon;
              return (
                <motion.div
                  key={practice.name}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                  whileHover={{ y: -6 }}
                >
                  <Card className="group border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#61892F] hover:shadow-lg hover:shadow-[#61892F]/15">
                    <CardContent className="p-6 text-center">
                      <div className="mb-4 inline-flex rounded-2xl bg-[#61892F]/20 p-4 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                        <Icon className="h-8 w-8 text-[#86C232]" />
                      </div>
                      <h4 className="text-lg font-semibold text-white">{practice.name}</h4>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Qualités */}
        <div>
          <Reveal>
            <h3 className="mb-8 text-center text-2xl font-bold text-[#86C232]">
              {t('skills.qualities')}
            </h3>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {qualities.map((quality, index) => {
              const Icon = quality.icon;
              return (
                <motion.div
                  key={quality.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="group border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#86C232] hover:shadow-lg hover:shadow-[#86C232]/10">
                    <CardContent className="flex flex-col items-center gap-2 p-5 text-center">
                      <Icon className="h-6 w-6 text-[#86C232] transition-transform duration-300 group-hover:scale-110" />
                      <p className="text-sm font-medium text-white">{quality.name}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Note de bas de section */}
        <Reveal delay={0.1}>
          <p className="mt-12 flex items-center justify-center gap-2 text-center text-sm text-gray-500">
            <CheckCircle2 className="h-4 w-4 text-[#86C232]" />
            {t('skills.note')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
