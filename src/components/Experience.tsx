import { useEffect, useRef, useState } from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Experience() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const experiences = [
    {
      icon: Briefcase,
      title: t('exp.job.title'),
      organization: t('exp.job.company'),
      period: t('exp.job.period'),
      description: t('exp.job.description'),
      color: '#86C232',
    },
    {
      icon: Briefcase,
      title: t('exp2.job.title'),
      organization: t('exp2.job.company'),
      period: t('exp2.job.period'),
      description: t('exp2.job.description'),
      color: '#86C232',
    },
  ];

  const education = [
    {
      icon: GraduationCap,
      title: t('exp.edu1.title'),
      organization: t('exp.edu1.school'),
      period: t('exp.edu1.period'),
      color: '#61892F',
    },
    {
      icon: GraduationCap,
      title: t('exp.edu2.title'),
      organization: t('exp.edu2.school'),
      period: t('exp.edu2.period'),
      color: '#61892F',
    },
    {
      icon: GraduationCap,
      title: t('exp.edu3.title'),
      organization: t('exp.edu3.school'),
      period: t('exp.edu3.period'),
      color: '#61892F',
    },
  ];

  // ✅ Certifications avec images
  const certifications = [
    { label: t('cert.cyber'), img: '/certifications/cert-cyber.png' },
    { label: t('cert.it'), img: '/certifications/cert-it.png' },
    { label: t('cert.js'), img: '/certifications/cert-js.png' },
    { label: t('cert.python'), img: '/certifications/cert-python.png' },
    { label: t('cert.network'), img: '/certifications/cert-network.png' },
    // { label: t('cert.php'), img: '/certifications/cert-php.png' },
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-[#222629]"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('exp.title')}
          </h2>
          <div className="w-24 h-1 bg-[#86C232] mx-auto"></div>
        </div>

        {/* Experience Section */}
        <div className="mb-16">
          <div className="space-y-6">
            {experiences.map((exp, index) => {
              const Icon = exp.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${index * 100} ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                  }`}
                >
                  <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#86C232] transition-all hover:shadow-lg hover:shadow-[#86C232]/20">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg" style={{ backgroundColor: `${exp.color}20` }}>
                          <Icon className="h-6 w-6" style={{ color: exp.color }} />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-white text-xl mb-2">{exp.title}</CardTitle>
                          <p className="text-[#86C232] font-semibold">{exp.organization}</p>
                          <p className="text-gray-400 text-sm mt-1">{exp.period}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300 leading-relaxed">{exp.description}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((edu, index) => {
              const Icon = edu.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${(index + 1) * 100} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#61892F] transition-all h-full hover:shadow-lg hover:shadow-[#61892F]/20">
                    <CardHeader>
                      <div className="p-3 rounded-lg w-fit mb-3" style={{ backgroundColor: `${edu.color}20` }}>
                        <Icon className="h-6 w-6" style={{ color: edu.color }} />
                      </div>
                      <CardTitle className="text-white text-lg">{edu.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-[#61892F] font-semibold mb-2">{edu.organization}</p>
                      <p className="text-gray-400 text-sm">{edu.period}</p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications Section */}
        {/* Certifications Section */}
<div
  className={`transition-all duration-1000 delay-500 ${
    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
  }`}
>
  <Card className="bg-[#474B4F] border-[#6B6E70]">
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-[#86C232]/20">
          <Award className="h-6 w-6 text-[#86C232]" />
        </div>
        <CardTitle className="text-white text-2xl">{t('cert.title')}</CardTitle>
      </div>
    </CardHeader>

    <CardContent>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="relative bg-[#222629] p-4 rounded-xl border border-[#86C232]/30 hover:border-[#86C232] 
                       shadow-md hover:shadow-[#86C232]/50 transition-all transform hover:-translate-y-1 hover:scale-105"
          >
            <div className="overflow-hidden rounded-md mb-3">
              <img
                src={cert.img}
                alt={cert.label}
                className="w-full h-40 object-contain transition-transform duration-500 hover:scale-110"
              />
            </div>
            <p className="text-center text-[#86C232] font-semibold">{cert.label}</p>
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
</div>

      </div>
    </section>
  );
}
