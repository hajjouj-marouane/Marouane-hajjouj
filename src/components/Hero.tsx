import { useEffect, useState } from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 bg-[#222629]"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          ><br />
            <p className="text-[#86C232] text-lg font-medium">{t('hero.greeting')}</p>
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              {t('hero.name')}
            </h1>

            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-semibold text-[#86C232]">
                {t('hero.title')}
              </h2><br />
              <p className="text-xl text-gray-400">{t('hero.subtitle')}</p>
            </div>

            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              {t('hero.description')}
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap gap-4 pt-8">
              <Button
                onClick={() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#86C232] hover:bg-[#61892F] text-white px-8 py-6 text-lg"
              >
                {t('hero.cta')}
              </Button>

              <Button
                onClick={() => {
                  document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="outline"
                className="border-[#86C232] text-[#86C232] hover:bg-[#86C232] hover:text-white px-8 py-6 text-lg"
              >
                {t('hero.viewWork')}
              </Button>
            </div>

            {/* SOCIAL LINKS */}
            <div className="flex gap-4 pt-4">
              <a
                href="mailto:Marouanehajjouj530@gmail.com"
                className="p-3 bg-[#474B4F] hover:bg-[#86C232] text-white rounded-lg transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>

              <a
                href="https://my-portfolio-delta-amber-75.vercel.app/"
                target="_blank"
                className="p-3 bg-[#474B4F] hover:bg-[#86C232] text-white rounded-lg transition-colors"
              >
                <FileText className="h-5 w-5" />
              </a>

              <a
                href="https://github.com/marouanehajjouj"
                target="_blank"
                className="p-3 bg-[#474B4F] hover:bg-[#86C232] text-white rounded-lg transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href="https://linkedin.com/in/marouane-hajjouj"
                target="_blank"
                className="p-3 bg-[#474B4F] hover:bg-[#86C232] text-white rounded-lg transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* 
          ===============================
          =     RIGHT CONTENT REMOVED    =
          =     (FULL IMAGE BLOCK)       =
          ===============================
          */}

          {/*
          <div
            className={`flex justify-center transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative">

              <div className="absolute inset-0 bg-[#86C232] rounded-full blur-3xl opacity-20 animate-pulse"></div>

              <div className="absolute inset-0 rounded-full animate-spin-slow">
                <div className="absolute top-0 left-1/2 w-4 h-4 bg-[#86C232] rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-[#61892F] rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
              </div>

              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[#86C232] shadow-2xl transition-transform duration-500 hover:scale-105 hover:border-[#61892F]">

                <img
                  src="https://zupimages.net/up/25/46/fv0i.jpeg"
                  alt="Marouane Hajjouj"
                  className="w-full h-full object-cover object-center bg-[#474B4F] transition-transform duration-700 hover:scale-110"
                />

              </div>

            </div>
          </div>
          */}

        </div>

        {/* INFO CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="bg-[#474B4F] p-6 rounded-lg border border-[#6B6E70] hover:border-[#86C232] transition-colors">
            <Mail className="h-8 w-8 text-[#86C232] mb-3" />
            <h3 className="text-white font-semibold mb-1">{t('contact.email')}</h3>
            <p className="text-gray-400 text-sm">Marouanehajjouj530@gmail.com</p>
          </div>

          <div className="bg-[#474B4F] p-6 rounded-lg border border-[#6B6E70] hover:border-[#86C232] transition-colors">
            <Phone className="h-8 w-8 text-[#86C232] mb-3" />
            <h3 className="text-white font-semibold mb-1">{t('contact.phone')}</h3>
            <p className="text-gray-400 text-sm">+212 605006993</p>
          </div>

          <div className="bg-[#474B4F] p-6 rounded-lg border border-[#6B6E70] hover:border-[#86C232] transition-colors">
            <MapPin className="h-8 w-8 text-[#86C232] mb-3" />
            <h3 className="text-white font-semibold mb-1">{t('contact.location')}</h3>
            <p className="text-gray-400 text-sm">Agadir, Morocco</p>
          </div>
        </div>

      </div>
    </section>
  );
}
