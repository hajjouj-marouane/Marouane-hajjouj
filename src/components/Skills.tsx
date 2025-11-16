import { useEffect, useRef, useState } from 'react';
import { Users, Zap, Heart, Clock, Target, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';

export default function Skills() {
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

  // -----------------------------
  // 🔥 TECHNICAL SKILLS (AVEC IMAGES)
  // -----------------------------
    const technicalSkills = [
    { name: 'React', img: '/skills/react.png', level: 90 },
    { name: 'Laravel', img: '/skills/laravel.png', level: 85 },
    { name: 'Angular', img: '/skills/angular.png', level: 80 },
    { name: 'Java', img: '/skills/java.png', level: 75 },
    { name: 'flutter', img: '/skills/flutter.png', level: 85 },
    { name: 'phyton', img: '/skills/phyton.png', level: 80 },
  ];

  const practices = [
    { name: 'Agile Methodology', icon: Zap },
    { name: 'Team Collaboration', icon: Users },
    { name: 'Network Engineering', icon: Users },
  ];

  const qualities = [
    { name: 'Creative', icon: Heart },
    { name: 'Responsible', icon: Target },
    { name: 'Punctual', icon: Clock },
    { name: 'Team Spirit', icon: Users },
  ];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-[#222629]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Title */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('skills.title')}
          </h2>
          <div className="w-24 h-1 bg-[#86C232] mx-auto"></div>
        </div>

        {/* ====================================================== */}
        {/* 🔥 TECHNICAL SKILLS - VERSION AVEC IMAGES ET STYLE PRO */}
        {/* ====================================================== */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#86C232] mb-8 text-center">
            {t('skills.frameworks')}
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalSkills.map((skill, index) => (
              <div
                key={index}
                className={`transition-all duration-1000 delay-${index * 100} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#86C232] transition-all hover:shadow-lg hover:shadow-[#86C232]/20 h-full">
                  <CardContent className="p-6">

                    {/* IMAGE + STYLE PREMIUM */}
                    <div className="flex items-center gap-4 mb-4">

                      <div
                        className="
                          p-3 rounded-xl
                          bg-gradient-to-br from-[#86C232]/30 to-[#61892F]/20
                          flex items-center justify-center
                          shadow-lg shadow-[#86C232]/20
                          transition-transform duration-500
                          hover:scale-110 hover:rotate-3
                        "
                      >
                        <div
                          className="
                            w-14 h-14 rounded-full p-2
                            bg-[#ffffff]
                            border border-[#86C232]/40
                            flex items-center justify-center
                            shadow-inner shadow-black/40
                          "
                        >
                          <img
                            src={skill.img}
                            alt={skill.name}
                            className="
                              w-full h-full object-contain
                              transition-transform duration-500
                              hover:scale-110
                            "
                          />
                        </div>
                      </div>

                      <h4 className="text-white font-semibold text-lg">
                        {skill.name}
                      </h4>
                    </div>

                    {/* LEVEL BAR */}
                    <div className="w-full bg-[#222629] rounded-full h-2.5">
                      <div
                        className="bg-[#86C232] h-2.5 rounded-full transition-all duration-1000"
                        style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                      ></div>
                    </div>
                    <p className="text-gray-400 text-sm mt-2 text-right">{skill.level}%</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* PRACTICES */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-[#61892F] mb-8 text-center">
            {t('skills.practices')}
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {practices.map((practice, index) => {
              const Icon = practice.icon;

              return (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${(index + 6) * 100} ${
                    isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#61892F] transition-all hover:shadow-lg hover:shadow-[#61892F]/20">
                    <CardContent className="p-6 text-center">
                      <div className="inline-block p-4 bg-[#61892F]/20 rounded-full mb-4">
                        <Icon className="h-8 w-8 text-[#61892F]" />
                      </div>
                      <h4 className="text-white font-semibold text-lg">
                        {practice.name}
                      </h4>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>

        {/* QUALITIES */}
        <div>
          <h3 className="text-2xl font-bold text-[#86C232] mb-8 text-center">
            {t('skills.qualities')}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {qualities.map((quality, index) => {
              const Icon = quality.icon;

              return (
                <div
                  key={index}
                  className={`transition-all duration-1000 delay-${(index + 9) * 100} ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                >
                  <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#86C232] transition-all hover:shadow-lg hover:shadow-[#86C232]/20">
                    <CardContent className="p-4 text-center">
                      <Icon className="h-6 w-6 text-[#86C232] mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">
                        {quality.name}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
