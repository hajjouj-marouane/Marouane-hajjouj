import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { EASE, Reveal, SectionHeading } from '@/components/fx';

const CV_PATH = '/cv/Marouane-Hajjouj-CV.pdf';
const EMAIL = 'Marouanehajjouj530@gmail.com';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    setTimeout(() => {
      const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(
        `[Portfolio] ${formData.subject}`
      )}&body=${encodeURIComponent(
        `Nom : ${formData.name}\nEmail : ${formData.email}\n\nMessage :\n${formData.message}`
      )}`;

      window.location.href = mailtoLink;

      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSending(false);
    }, 1200);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: t('contact.email'),
      value: EMAIL,
      link: `mailto:${EMAIL}`,
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: '+212 6 05 00 69 93',
      link: 'tel:+212605006993',
    },
    {
      icon: MapPin,
      title: t('contact.location'),
      value: 'Agadir – Aït Melloul, Maroc',
      link: 'https://maps.google.com/?q=Agadir,Morocco',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      link: 'https://github.com/hajjouj-marouane',
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      link: 'https://linkedin.com/in/marouane-hajjouj',
    },
  ];

  const inputClass =
    'border-[#6B6E70] bg-[#222629] text-white placeholder:text-gray-500 transition-colors focus-visible:border-[#86C232] focus-visible:ring-[#86C232]';

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#222629] px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-16 h-96 w-96 rounded-full bg-[#86C232]/10 blur-3xl" />
        <div className="absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-[#61892F]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('contact.eyebrow')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Colonne informations */}
          <div className="space-y-8">
            <Reveal>
              <h3 className="mb-5 text-2xl font-bold text-[#86C232]">
                {t('contact.infoTitle')}
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  const isExternal = info.link.startsWith('http');
                  return (
                    <motion.a
                      key={info.title}
                      href={info.link}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      whileHover={{ x: 6 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="group block"
                    >
                      <Card className="border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#86C232] hover:shadow-lg hover:shadow-[#86C232]/10">
                        <CardContent className="flex items-center gap-4 p-5">
                          <div className="rounded-xl bg-[#86C232]/15 p-3 transition-colors group-hover:bg-[#86C232]">
                            <Icon className="h-6 w-6 text-[#86C232] transition-colors group-hover:text-[#14181b]" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="mb-0.5 text-sm font-medium text-gray-400">
                              {info.title}
                            </h4>
                            <p className="break-words text-sm font-semibold text-white sm:text-base">
                              {info.value}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.a>
                  );
                })}
              </div>
            </Reveal>

            {/* CV */}
            <Reveal delay={0.08}>
              <Card className="relative overflow-hidden border-[#86C232]/40 bg-gradient-to-br from-[#474B4F] to-[#2b3034]">
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#86C232]/15 blur-3xl"
                  aria-hidden="true"
                />
                <CardContent className="relative p-6">
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-[#86C232]/15 p-3">
                      <FileText className="h-6 w-6 text-[#86C232]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white">{t('contact.cvTitle')}</h3>
                      <p className="mt-1 text-sm text-gray-400">{t('contact.cvText')}</p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <Button
                          asChild
                          className="btn-shine relative bg-[#86C232] font-semibold text-[#14181b] hover:bg-[#9AD13F]"
                        >
                          <a href={CV_PATH} download>
                            <Download className="mr-2 h-4 w-4" />
                            {t('contact.cvDownload')}
                          </a>
                        </Button>
                        <Button
                          asChild
                          variant="outline"
                          className="border-[#86C232]/70 bg-transparent text-[#86C232] hover:bg-[#86C232] hover:text-[#14181b]"
                        >
                          <a href={CV_PATH} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-4 w-4" />
                            {t('contact.cvView')}
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            {/* Réseaux sociaux */}
            <Reveal delay={0.12}>
              <h3 className="mb-4 text-2xl font-bold text-[#86C232]">
                {t('contact.socialTitle')}
              </h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -4, scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="group flex items-center gap-3 rounded-xl border border-[#6B6E70]/70 bg-[#474B4F] px-4 py-3 transition-colors hover:border-[#86C232]"
                    >
                      <Icon className="h-5 w-5 text-gray-300 transition-colors group-hover:text-[#86C232]" />
                      <span className="text-sm font-medium text-gray-300 transition-colors group-hover:text-white">
                        {social.name}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </Reveal>

            {/* Disponibilité */}
            <Reveal delay={0.16}>
              <Card className="border-[#6B6E70]/70 bg-[#474B4F]/85">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white">{t('contact.availabilityTitle')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 text-sm leading-relaxed text-gray-300">
                    {t('contact.availabilityText')}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#86C232] opacity-60" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-[#86C232]" />
                    </span>
                    <span className="text-sm font-semibold text-[#86C232]">
                      {t('contact.available')}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>

          {/* Colonne formulaire */}
          <Reveal delay={0.1}>
            <Card className="border-[#6B6E70]/70 bg-[#474B4F]/85">
              <CardHeader>
                <CardTitle className="text-2xl text-white">{t('contact.formTitle')}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="mb-2 block font-medium text-gray-300">
                      {t('contact.name')}
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder={t('contact.namePlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block font-medium text-gray-300">
                      {t('contact.email')}
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder={t('contact.emailPlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="mb-2 block font-medium text-gray-300">
                      {t('contact.subject')}
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder={t('contact.subjectPlaceholder')}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-2 block font-medium text-gray-300">
                      {t('contact.message')}
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className={`${inputClass} resize-none`}
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSending}
                    className={`btn-shine relative h-12 w-full bg-[#86C232] text-base font-semibold text-[#14181b] transition-all duration-300 hover:bg-[#9AD13F] ${
                      isSending ? 'cursor-not-allowed opacity-80' : ''
                    }`}
                  >
                    {isSending ? (
                      <span className="flex items-center gap-3">
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#14181b] border-t-transparent" />
                        {t('contact.sending')}
                      </span>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        {t('contact.send')}
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Pied de page */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-3 border-t border-[#3a3e42] pt-8 text-center text-sm text-gray-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} Marouane Hajjouj. {t('footer.rights')}
          </p>
          <p className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#86C232]" />
            {t('footer.built')}
          </p>
        </footer>
      </div>
    </section>
  );
}
