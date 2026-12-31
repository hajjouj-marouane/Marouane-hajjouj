import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.skills': 'Compétences',
    'nav.contact': 'Contact',

    // Projects Section
    'projects.title': 'Projets Académiques',

    // Hero Section
    'hero.greeting': 'Bonjour, je suis',
    'hero.name': 'Marouane Hajjouj',
    'hero.title': 'Développeur Full-stack',
    'hero.subtitle': 'Étudiant en Génie Informatique',
    'hero.description':
      "Passionné par le développement Fullstack. Expérience dans la création d'applications web robustes, avec un code propre, scalable et centré sur l'efficacité.",
    'hero.cta': 'Me Contacter',
    'hero.viewWork': 'Voir Mon Travail',

    // Experience Section
    'exp.title': 'Stagiaire en Informatique',
    'exp.job.title': 'Développeur Full-stack',
    'exp.job.company': 'VIRALWAVE',
    'exp.job.period': 'Avril 2024 – Mai 2024',
    'exp.job.description':
      "Contributions à une plateforme d'orientation étudiante en développant des composants logiciels évolutifs, en assurant la performance, la fiabilité et la maintenabilité.",

    // EXP 2 : Stage Luxe Haven
    'exp2.job.title': 'Stagiaire en Informatique',
    'exp2.job.company': 'LUXE HAVEN SARL',
    'exp2.job.period': 'Juin 2025 – Septembre 2025',
    'exp2.job.description':
      "Stage pratique au sein du service Informatique, comprenant diverses missions techniques réalisées dans le cadre de la formation en Génie Informatique à l’UIA.",

    // Education
    'exp.edu1.title': 'Étudiant en génie informatique',
    'exp.edu1.school': "Université Internationale Agadir",
    'exp.edu1.period': '2024 - 2027',

    'exp.edu2.title': 'Technicien Spécialisé Web Full Stack',
    'exp.edu2.school': 'Cité des Métiers et des Compétences',
    'exp.edu2.period': '2022 - 2024',

    'exp.edu3.title': 'Baccalauréat Sciences Physiques',
    'exp.edu3.school': 'Lycée Saada, Agadir',
    'exp.edu3.period': '2022',

    // Skills
    'skills.title': 'Compétences Techniques',
    'skills.frameworks': 'Frameworks & Technologies',
    'skills.practices': 'Pratiques & Méthodologies',
    'skills.qualities': 'Qualités Professionnelles',

    // Certifications
    'cert.title': 'Certifications',
    'cert.cyber': 'Cisco Certified Cyber Sécurité',
    'cert.it': 'Cisco Certified IT',
    'cert.js': 'Cisco Certified JavaScript',
    'cert.python': 'Cisco Certified Python',
    'cert.network': 'Cisco Certified Réseaux',
    // 'cert.php': 'Cisco Certified PHP',

    // Chatbot
    'chat.title': 'Assistant Virtuel',
    'chat.placeholder': 'Posez-moi une question...',
    'chat.send': 'Envoyer',
    'chat.welcome': 'Bonjour! Comment puis-je vous aider?',

    // Contact
    'contact.email': 'Email',
    'contact.phone': 'Téléphone',
    'contact.location': 'Localisation'
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',

    // Projects Section
    'projects.title': 'Academic Projects',

    // Hero Section
    'hero.greeting': "Hello, I'm",
    'hero.name': 'Marouane Hajjouj',
    'hero.title': 'Full-stack Developer',
    'hero.subtitle': 'Computer Engineering Student',
    'hero.description':
      'Passionate about Fullstack development. Experienced in creating robust web applications with clean, scalable, and efficiency-focused code.',
    'hero.cta': 'Contact Me',
    'hero.viewWork': 'View My Work',

    // Experience
    'exp.title': 'Experience & Education',
    'exp.job.title': 'IT Intern',
    'exp.job.company': 'VIRALWAVE',
    'exp.job.period': 'April 2024 – May 2024',
    'exp.job.description':
      'Contributed to a student orientation platform by developing scalable software components, ensuring performance, reliability, and maintainability.',

    // EXP 2 : Internship Luxe Haven
    'exp2.job.title': 'IT Intern',
    'exp2.job.company': 'LUXE HAVEN SARL',
    'exp2.job.period': 'June 2025 – September 2025',
    'exp2.job.description':
      'Practical internship within the IT department, involving various technical tasks completed as part of the Computer Engineering program at UIA.',

    // Education
    'exp.edu1.title': 'Student Computer Engineering',
    'exp.edu1.school': 'International University of Agadir',
    'exp.edu1.period': '2024 - 2027',

    'exp.edu2.title': 'Specialized Technician Web Full Stack',
    'exp.edu2.school': 'City of Trades and Skills',
    'exp.edu2.period': '2022 - 2024',

    'exp.edu3.title': 'Baccalaureate Physical Sciences',
    'exp.edu3.school': 'Saada High School, Agadir',
    'exp.edu3.period': '2022',

    // Skills
    'skills.title': 'Technical Skills',
    'skills.frameworks': 'Frameworks & Technologies',
    'skills.practices': 'Practices & Methodologies',
    'skills.qualities': 'Professional Qualities',

    // Certifications
    'cert.title': 'Certifications',
    'cert.cyber': 'Cisco Certified Cyber Security',
    'cert.it': 'Cisco Certified IT',
    'cert.js': 'Cisco Certified JavaScript',
    'cert.python': 'Cisco Certified Python',
    'cert.network': 'Cisco Certified Networking',
    // 'cert.php': 'Cisco Certified php',

    // Chatbot
    'chat.title': 'Virtual Assistant',
    'chat.placeholder': 'Ask me a question...',
    'chat.send': 'Send',
    'chat.welcome': 'Hello! How can I help you?',

    // Contact
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.location': 'Location'
  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.experience': 'الخبرة',
    'nav.projects': 'المشاريع',
    'nav.skills': 'المهارات',
    'nav.contact': 'اتصل',

    // Projects Section
    'projects.title': 'المشاريع الأكاديمية',

    // Hero Section
    'hero.greeting': 'مرحبا، أنا',
    'hero.name': 'مروان حجوج',
    'hero.title': 'مطور Full-stack',
    'hero.subtitle': ' طالب هندسة الحاسوب',
    'hero.description':
      'شغوف بتطوير Fullstack. لدي خبرة في إنشاء تطبيقات ويب قوية مع كود نظيف وقابل للتطوير ويركز على الكفاءة.',
    'hero.cta': 'اتصل بي',
    'hero.viewWork': 'عرض أعمالي',

    // Experience
    'exp.title': 'طالب هندسة حاسوب',
    'exp.job.title': 'مطور Full-stack',
    'exp.job.company': 'VIRALWAVE',
    'exp.job.period': 'أبريل 2024 – ماي 2024',
    'exp.job.description':
      'المساهمة في منصة توجيه الطلاب من خلال تطوير مكونات برمجية قابلة للتطوير وضمان الأداء والموثوقية وقابلية الصيانة.',

    // EXP 2 : Luxe Haven Internship
    'exp2.job.title': 'متدرب في قسم المعلوميات',
    'exp2.job.company': 'LUXE HAVEN SARL',
    'exp2.job.period': 'يونيو 2025 – شتنبر 2025',
    'exp2.job.description':
      'تدريب تطبيقي داخل قسم المعلوميات، يشمل مهام تقنية مختلفة في إطار دراسة هندسة الحاسوب بجامعة UIA.',

    // Education
    'exp.edu1.title': 'طالب هندسة حاسوب',
    'exp.edu1.school': 'الجامعة الدولية أكادير',
    'exp.edu1.period': '2024 - 2027',

    'exp.edu2.title': 'تقني متخصص ويب Full Stack',
    'exp.edu2.school': 'مدينة المهن والكفاءات',
    'exp.edu2.period': '2022 - 2024',

    'exp.edu3.title': 'بكالوريا علوم فيزيائية',
    'exp.edu3.school': 'ثانوية سعادة، أكادير',
    'exp.edu3.period': '2022',

    // Skills
    'skills.title': 'المهارات التقنية',
    'skills.frameworks': 'الأطر والتقنيات',
    'skills.practices': 'الممارسات والمنهجيات',
    'skills.qualities': 'الصفات المهنية',

    // Certifications
    'cert.title': 'الشهادات',
    'cert.cyber': 'شهادة سيسكو الأمن السيبراني',
    'cert.it': 'شهادة سيسكو تكنولوجيا المعلومات',
    'cert.js': 'شهادة سيسكو JavaScript',
    'cert.python': 'شهادة سيسكو Python',
    'cert.network': 'شهادة سيسكو الشبكات',
    // 'cert.php': 'شهادة سيسكو PHP',

    // Chatbot
    'chat.title': 'المساعد الافتراضي',
    'chat.placeholder': 'اسألني سؤالاً...',
    'chat.send': 'إرسال',
    'chat.welcome': 'مرحبا! كيف يمكنني مساعدتك؟',

    // Contact
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'الهاتف',
    'contact.location': 'الموقع'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
