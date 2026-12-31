import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Github, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { EASE } from '@/components/fx';

const CV_PATH = '/cv/Marouane-Hajjouj-CV.pdf';
const GITHUB_URL = 'https://github.com/hajjouj-marouane';
const EMAIL = 'Marouanehajjouj530@gmail.com';

type Lang = 'fr' | 'en' | 'ar';

interface MessageLink {
  href: string;
  label: string;
  download?: boolean;
  icon: 'download' | 'github';
}

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  link?: MessageLink;
}

interface BotReply {
  text: string;
  link?: MessageLink;
}

const SUGGESTION_KEYS = [
  'chat.suggest.projects',
  'chat.suggest.tools',
  'chat.suggest.experience',
  'chat.suggest.cv',
];

const SUGGESTION_QUERIES: Record<Lang, string[]> = {
  fr: ['Tes projets ?', 'Tes outils ?', 'Tes stages ?', 'Ton CV ?'],
  en: ['Your projects?', 'Your tools?', 'Your internships?', 'Your CV?'],
  ar: ['ما هي مشاريعك؟', 'ما هي أدواتك؟', 'ما هي تدريباتك؟', 'السيرة الذاتية؟'],
};

export default function Chatbot() {
  const { t, language } = useLanguage();
  const lang = (['fr', 'en', 'ar'].includes(language) ? language : 'fr') as Lang;
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addBotMessage(t('chat.welcome'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const addBotMessage = (text: string, link?: MessageLink) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), text, sender: 'bot', timestamp: new Date(), link },
    ]);
  };

  const getResponse = (userMessage: string): BotReply => {
    const lower = userMessage.toLowerCase();
    const has = (...keywords: string[]) => keywords.some((keyword) => lower.includes(keyword));

    const isFr = lang === 'fr';
    const isEn = lang === 'en';

    // CV
    if (
      has('cv', 'curriculum', 'résumé', 'resume') ||
      lower.includes('سيرة') ||
      lower.includes('سيرت')
    ) {
      return {
        text: isFr
          ? 'Mon CV est disponible en PDF : parcours, stages, formations, certifications et compétences.'
          : isEn
          ? 'My CV is available as a PDF: background, internships, education, certifications and skills.'
          : 'سيرتي الذاتية متوفرة بصيغة PDF: المسار، التدريبات، التكوين، الشهادات والمهارات.',
        link: { href: CV_PATH, label: t('hero.downloadCv'), download: true, icon: 'download' },
      };
    }

    // Projets
    if (
      has('projet', 'project', 'wazuh', 'siem', 'nmap', 'openvas', 'audit', 'securetask', 'مشروع', 'مشاريع', 'وازوه')
    ) {
      return {
        text: isFr
          ? "J'ai réalisé quatre projets : un laboratoire SIEM avec Wazuh (détection d'intrusions et règles personnalisées), un audit de sécurité d'un laboratoire virtuel avec Nmap et OpenVAS, SecureTask, une plateforme web Full-Stack sécurisée (React, Express, JWT, Docker, pfSense), et VisitMaroc, un site vitrine touristique en HTML, CSS, JavaScript et Bootstrap. Tout est documenté sur GitHub."
          : isEn
          ? 'I have built four projects: a Wazuh SIEM lab (intrusion detection and custom rules), a virtual lab security audit with Nmap and OpenVAS, SecureTask, a secure full-stack web platform (React, Express, JWT, Docker, pfSense), and VisitMaroc, a tourism showcase website built with HTML, CSS, JavaScript and Bootstrap. Everything is documented on GitHub.'
          : 'أنجزت أربعة مشاريع: مختبر SIEM باستخدام Wazuh (كشف التسلل وقواعد مخصصة)، تدقيق أمني لمختبر افتراضي باستخدام Nmap وOpenVAS، منصة SecureTask الآمنة (React وExpress وJWT وDocker وpfSense)، وVisitMaroc، موقع سياحي تعريفي بـHTML وCSS وJavaScript وBootstrap. كل شيء موثق على GitHub.',
        link: { href: GITHUB_URL, label: 'GitHub · hajjouj-marouane', icon: 'github' },
      };
    }

    // Certifications
    if (has('certif', 'cisco', 'ibm', 'شهاد')) {
      return {
        text: isFr
          ? 'Je détiens six certifications : Cisco Cybersecurity, Cisco IT Essentials, Cisco JavaScript, Cisco Python, Cisco Networking Basics, ainsi que Flutter & Dart: Developing Mobile Apps (IBM).'
          : isEn
          ? 'I hold six certifications: Cisco Cybersecurity, Cisco IT Essentials, Cisco JavaScript, Cisco Python, Cisco Networking Basics, and Flutter & Dart: Developing Mobile Apps (IBM).'
          : 'أحمل ست شهادات: Cisco Cybersecurity وCisco IT Essentials وCisco JavaScript وCisco Python وCisco Networking Basics، بالإضافة إلى Flutter & Dart: Developing Mobile Apps من IBM.',
      };
    }

    // Expériences
    if (
      has('stage', 'intern', 'expérience', 'experience', 'travail', 'work', 'kia', 'proxmox', 'luxehaven', 'viralware', 'خبرة', 'تدريب')
    ) {
      return {
        text: isFr
          ? "J'ai effectué trois stages : chez KIA Agadir (été 2026) sur Proxmox VE, OPNsense et ZeroTier ; chez LuxeHaven (2025) en développement front-end avec React.js ; et chez Viralware (2024) en développement back-end avec Node.js et MongoDB."
          : isEn
          ? 'I completed three internships: at KIA Agadir (summer 2026) on Proxmox VE, OPNsense and ZeroTier; at LuxeHaven (2025) in front-end development with React.js; and at Viralware (2024) in back-end development with Node.js and MongoDB.'
          : 'أجريت ثلاثة تدريبات: في KIA أكادير (صيف 2026) حول Proxmox VE وOPNsense وZeroTier؛ وفي LuxeHaven (2025) في تطوير الواجهة الأمامية بـReact.js؛ وفي Viralware (2024) في تطوير الواجهة الخلفية بـNode.js وMongoDB.',
      };
    }

    // Outils / compétences
    if (
      has('outil', 'tool', 'technolog', 'stack', 'compétence', 'competence', 'skill', 'أداة', 'أدوات', 'مهار')
    ) {
      return {
        text: isFr
          ? 'Je travaille avec React.js, Node.js, Laravel, Angular, Java, Flutter, Python, MongoDB, SQL/NoSQL, Docker, Git/GitHub et Postman. Côté réseau et sécurité : pfSense, OPNsense, Proxmox VE, ZeroTier, Wazuh, Nmap et OpenVAS.'
          : isEn
          ? 'I work with React.js, Node.js, Laravel, Angular, Java, Flutter, Python, MongoDB, SQL/NoSQL, Docker, Git/GitHub and Postman. On the networking and security side: pfSense, OPNsense, Proxmox VE, ZeroTier, Wazuh, Nmap and OpenVAS.'
          : 'أعمل بـReact.js وNode.js وLaravel وAngular وJava وFlutter وPython وMongoDB وSQL/NoSQL وDocker وGit/GitHub وPostman. وفي الشبكات والأمن: pfSense وOPNsense وProxmox VE وZeroTier وWazuh وNmap وOpenVAS.',
      };
    }

    // Formation
    if (
      has('formation', 'education', 'étude', 'etude', 'université', 'universite', 'école', 'ecole', 'diplôme', 'diplome', 'تعليم', 'دراسة', 'جامعة')
    ) {
      return {
        text: isFr
          ? "Je suis en 5ᵉ année de génie informatique (option cybersécurité) à l'Université Internationale d'Agadir (Universiapolis), après un diplôme de technicien spécialisé en développement web Full-Stack (2022–2024) et un baccalauréat en sciences physiques (2021–2022)."
          : isEn
          ? "I'm in my 5th year of computer engineering (cybersecurity track) at the International University of Agadir (Universiapolis), after a Specialized Technician diploma in full-stack web development (2022–2024) and a baccalaureate in physical sciences (2021–2022)."
          : 'أنا في السنة الخامسة هندسة الحاسوب (تخصص الأمن السيبراني) بالجامعة الدولية بأكادير (Universiapolis)، بعد شهادة تقني متخصص في تطوير الويب Full-Stack (2022–2024) وبكالوريا العلوم الفيزيائية (2021–2022).',
      };
    }

    // Langues
    if (has('langue', 'language', 'arabe', 'français', 'francais', 'anglais', 'لغة', 'لغات')) {
      return {
        text: isFr
          ? 'Je parle arabe (langue maternelle), français (intermédiaire) et anglais (intermédiaire).'
          : isEn
          ? 'I speak Arabic (native), French (intermediate) and English (intermediate).'
          : 'أتحدث العربية (اللغة الأم)، الفرنسية (متوسط) والإنجليزية (متوسط).',
      };
    }

    // Contact
    if (
      has('contact', 'email', 'mail', 'téléphone', 'telephone', 'phone', 'joindre', 'تواصل', 'اتصال', 'اتصل', 'بريد', 'هاتف')
    ) {
      return {
        text: isFr
          ? `Vous pouvez me contacter par e-mail à ${EMAIL} ou par téléphone au +212 6 05 00 69 93. Mon CV est aussi téléchargeable sur ce site.`
          : isEn
          ? `You can reach me by email at ${EMAIL} or by phone at +212 6 05 00 69 93. My CV can also be downloaded from this site.`
          : `يمكنك التواصل معي عبر البريد ${EMAIL} أو الهاتف +212 6 05 00 69 93. يمكنك أيضاً تحميل سيرتي الذاتية من هذا الموقع.`,
      };
    }

    // Profil
    if (/\bqui\b/.test(lower) || /\bwho\b/.test(lower) || has('profil', 'profile', 'présente', 'presente', 'نبذة')) {
      return {
        text: isFr
          ? "Je suis Marouane Hajjouj, étudiant en 5ᵉ année de génie informatique (option cybersécurité) à l'Université Internationale d'Agadir. Je m'intéresse à la sécurité des systèmes, à l'administration réseau et au développement web Full-Stack."
          : isEn
          ? "I'm Marouane Hajjouj, a 5th-year computer engineering student (cybersecurity track) at the International University of Agadir. I'm interested in systems security, network administration and full-stack web development."
          : 'أنا مروان حجوج، طالب في السنة الخامسة هندسة الحاسوب (تخصص الأمن السيبراني) بالجامعة الدولية بأكادير. مهتم بأمن الأنظمة وإدارة الشبكات وتطوير الويب Full-Stack.',
      };
    }

    return {
      text: isFr
        ? "Je ne suis pas sûr d'avoir compris. Essayez : « tes projets », « tes outils », « tes stages », « ton CV » ou « contact »."
        : isEn
        ? "I'm not sure I understood. Try: 'your projects', 'your tools', 'your internships', 'your CV' or 'contact'."
        : 'لم أفهم سؤالك تماماً. جرّب: «مشاريعك»، «أدواتك»، «تدريباتك»، «سيرتك» أو «اتصل».',
    };
  };

  const sendMessage = (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), text, sender: 'user', timestamp: new Date() },
    ]);
    setInputValue('');
    setIsTyping(true);

    timeoutRef.current = setTimeout(() => {
      const reply = getResponse(text);
      addBotMessage(reply.text, reply.link);
      setIsTyping(false);
    }, 650);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  const showSuggestions = messages.filter((m) => m.sender === 'user').length === 0;

  return (
    <>
      {/* Bouton flottant */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => setIsOpen(true)}
            aria-label={t('chat.title')}
            className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#86C232] text-[#14181b] shadow-lg shadow-[#86C232]/30 ring-4 ring-[#86C232]/20 transition-shadow hover:shadow-xl hover:shadow-[#86C232]/40 md:bottom-6 md:right-6"
          >
            <MessageCircle className="h-6 w-6" />
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
              <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-[#222629] bg-[#86C232]" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Fenêtre de chat */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden border-[#6B6E70] bg-[#474B4F] shadow-2xl shadow-black/50 md:inset-auto md:bottom-6 md:right-6 md:h-[570px] md:w-[400px] md:rounded-2xl md:border"
          >
            {/* En-tête */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#61892F] to-[#86C232] px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14181b]/20">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold leading-tight text-white">{t('chat.title')}</h3>
                  <p className="flex items-center gap-1.5 text-xs text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Marouane Hajjouj
                  </p>
                </div>
              </div>
              <Button
                type="button"
                onClick={() => setIsOpen(false)}
                variant="ghost"
                size="icon"
                aria-label="Fermer"
                className="text-white hover:bg-[#14181b]/20 hover:text-white"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Messages */}
            <div className="min-h-0 flex-1 px-4 pt-4">
              <ScrollArea className="h-full pr-2">
                <div className="space-y-3 pb-2">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex ${
                        message.sender === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                          message.sender === 'user'
                            ? 'rounded-br-sm bg-[#86C232] text-[#14181b]'
                            : 'rounded-bl-sm bg-[#222629] text-gray-200'
                        }`}
                      >
                        <p>{message.text}</p>
                        {message.link && (
                          <a
                            href={message.link.href}
                            download={message.link.download}
                            target={message.link.download ? undefined : '_blank'}
                            rel={message.link.download ? undefined : 'noopener noreferrer'}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#86C232] px-3 py-1.5 text-xs font-semibold text-[#14181b] transition-colors hover:bg-[#9AD13F]"
                          >
                            {message.link.icon === 'download' ? (
                              <Download className="h-3.5 w-3.5" />
                            ) : (
                              <Github className="h-3.5 w-3.5" />
                            )}
                            {message.link.label}
                          </a>
                        )}
                        <p
                          className={`mt-1 text-[10px] ${
                            message.sender === 'user' ? 'text-[#14181b]/60' : 'text-gray-500'
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-[#222629] px-4 py-3">
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            className="h-2 w-2 rounded-full bg-[#86C232]"
                            animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: dot * 0.15,
                              ease: 'easeInOut',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </div>

            {/* Suggestions */}
            {showSuggestions && (
              <div className="flex flex-wrap gap-2 px-4 pb-1 pt-3">
                {SUGGESTION_KEYS.map((key, index) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => sendMessage(SUGGESTION_QUERIES[lang][index])}
                    className="rounded-full border border-[#86C232]/40 bg-[#86C232]/10 px-3 py-1.5 text-xs font-medium text-[#86C232] transition-colors hover:bg-[#86C232] hover:text-[#14181b]"
                  >
                    {t(key)}
                  </button>
                ))}
              </div>
            )}

            {/* Saisie */}
            <div className="flex gap-2 border-t border-[#6B6E70]/50 bg-[#474B4F] p-4">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('chat.placeholder')}
                className="flex-1 border-[#6B6E70] bg-[#222629] text-white placeholder:text-gray-500 focus-visible:border-[#86C232] focus-visible:ring-[#86C232]"
              />
              <Button
                type="button"
                onClick={() => sendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                aria-label={t('chat.send')}
                size="icon"
                className="shrink-0 bg-[#86C232] text-[#14181b] hover:bg-[#9AD13F] disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
