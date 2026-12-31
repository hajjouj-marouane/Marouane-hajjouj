import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSending, setIsSending] = useState(false);

  // Animation apparition
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 👉 RESET + Envoi mail + Animation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setIsSending(true);

    setTimeout(() => {
      const mailtoLink = `mailto:Marouanehajjouj530@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;

      window.location.href = mailtoLink;

      // 🔥 RESET FORMULAIRE APRÈS ENVOI
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      setIsSending(false);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: t('contact.email'),
      value: 'Marouanehajjouj530@gmail.com',
      link: 'mailto:Marouanehajjouj530@gmail.com',
    },
    {
      icon: Phone,
      title: t('contact.phone'),
      value: '+212 605006993',
      link: 'tel:+212605006993',
    },
    {
      icon: MapPin,
      title: t('contact.location'),
      value: 'Agadir, Morocco',
      link: 'https://maps.google.com/?q=Agadir,Morocco',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      name: 'GitHub',
      link: 'https://github.com/hajjouj-marouane',
      color: '#333',
    },
    {
      icon: Linkedin,
      name: 'LinkedIn',
      link: 'https://linkedin.com/in/marouane-hajjouj',
      color: '#0077B5',
    },
  
  ];

  return (
    <section
      id="contact"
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
            {t('nav.contact')}
          </h2>
          <div className="w-24 h-1 bg-[#86C232] mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('hero.description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* LEFT SIDE – Contact Info */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div>
              <h3 className="text-2xl font-bold text-[#86C232] mb-6">
                Informations de Contact
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <a
                      key={index}
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="block"
                    >
                      <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#86C232] transition-all hover:shadow-lg hover:shadow-[#86C232]/20">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-[#86C232]/20 rounded-lg">
                              <Icon className="h-6 w-6 text-[#86C232]" />
                            </div>
                            <div>
                              <h4 className="text-white font-semibold mb-1">
                                {info.title}
                              </h4>
                              <p className="text-gray-400 text-sm">{info.value}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold text-[#86C232] mb-6">
                Réseaux Sociaux
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                    >
                      <div className="p-4 bg-[#474B4F] hover:bg-[#86C232] border border-[#6B6E70] hover:border-[#86C232] rounded-lg transition-all hover:scale-110 hover:shadow-lg">
                        <Icon className="h-6 w-6 text-gray-300 group-hover:text-white transition-colors" />
                      </div>
                      <p className="text-xs text-gray-400 text-center mt-2">
                        {social.name}
                      </p>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <Card className="bg-[#474B4F] border-[#6B6E70]">
              <CardHeader>
                <CardTitle className="text-white">Disponibilité</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">
                  Je suis actuellement disponible pour des opportunités de développement Full-stack
                  et des projets freelance.
                </p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#86C232] rounded-full animate-pulse"></div>
                  <span className="text-[#86C232] font-semibold">
                    Disponible pour des projets
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT SIDE – Contact Form */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <Card className="bg-[#474B4F] border-[#6B6E70]">
              <CardHeader>
                <CardTitle className="text-white text-2xl">
                  Envoyez-moi un message
                </CardTitle>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                      Nom
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-[#222629] border-[#6B6E70] text-white placeholder:text-gray-500 focus:border-[#86C232]"
                      placeholder="Votre nom"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-[#222629] border-[#6B6E70] text-white placeholder:text-gray-500 focus:border-[#86C232]"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium">
                      Sujet
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="bg-[#222629] border-[#6B6E70] text-white placeholder:text-gray-500 focus:border-[#86C232]"
                      placeholder="Sujet de votre message"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="bg-[#222629] border-[#6B6E70] text-white placeholder:text-gray-500 focus:border-[#86C232] resize-none"
                      placeholder="Votre message..."
                    />
                  </div>

                  {/* Button */}
                  <Button
                    type="submit"
                    disabled={isSending}
                    className={`w-full bg-[#86C232] hover:bg-[#61892F] text-white py-6 text-lg 
                      flex items-center justify-center transition-all duration-300
                      ${isSending ? 'opacity-80 cursor-not-allowed' : ''}`}
                  >
                    {isSending ? (
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Envoi...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2" />
                        Envoyer le message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
