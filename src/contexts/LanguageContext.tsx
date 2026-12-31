import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.experience': 'Expérience',
    'nav.projects': 'Projets',
    'nav.tools': 'Outils',
    'nav.skills': 'Compétences',
    'nav.contact': 'Contact',
    'nav.cv': 'CV',
    'nav.role': 'Cybersécurité & Full-Stack',

    // Hero Section
    'hero.badge': 'Étudiant en 5ᵉ année · Cybersécurité',
    'hero.greeting': 'Bonjour, je suis',
    'hero.name': 'Marouane Hajjouj',
    'hero.title': 'Étudiant en 5ᵉ année de Génie Informatique',
    'hero.option': 'Option Cybersécurité',
    'hero.role.1': 'Réseaux',
    'hero.role.2': 'Sécurité des systèmes',
    'hero.role.3': 'Administration réseau',
    'hero.role.4': 'Développement web',
    'hero.description':
      "Étudiant en 5ᵉ année de génie informatique, option cybersécurité, avec un intérêt marqué pour la sécurité des systèmes, l'administration des réseaux et le développement web. Expériences pratiques en environnement réseau et virtualisé, ainsi qu'en développement front-end et back-end.",
    'hero.cta': 'Me Contacter',
    'hero.viewWork': 'Voir mes projets',
    'hero.downloadCv': 'Télécharger mon CV',
    'hero.scroll': 'Découvrir mon parcours',
    'hero.stat.internships': 'Stages réalisés',
    'hero.stat.certifications': 'Certifications',
    'hero.stat.projects': 'Projets académiques',
    'hero.stat.technologies': 'Outils & technologies',

    // Experience Section
    'exp.eyebrow': 'Parcours',
    'exp.title': 'Expérience & Formation',
    'exp.subtitle':
      "Trois stages en infrastructure réseau, développement front-end et back-end, complétés par une formation en génie informatique option cybersécurité.",
    'exp.section.pro': 'Expériences professionnelles',
    'exp.section.edu': 'Formation',
    'exp.job1.title': 'Stagiaire – Infrastructure & Réseau',
    'exp.job1.company': 'KIA Agadir',
    'exp.job1.period': '29 juin – 22 août 2026',
    'exp.job1.b1':
      "Participation au déploiement d'un serveur de virtualisation Proxmox VE et à sa configuration réseau.",
    'exp.job1.b2':
      "Installation et configuration d'OPNsense comme pare-feu, avec définition de règles de filtrage réseau.",
    'exp.job1.b3':
      "Mise en place de ZeroTier pour établir un accès privé à distance et autoriser les équipements concernés.",
    'exp.job1.b4':
      "Vérification de la connectivité réseau et de l'accès distant à l'interface Web de Proxmox.",
    'exp.job2.title': 'Stagiaire Développeur Front-End',
    'exp.job2.company': 'LuxeHaven',
    'exp.job2.period': 'Juin – Octobre 2025',
    'exp.job2.b1':
      "Développement d'interfaces web avec React.js, HTML et CSS ; intégration de fonctionnalités dynamiques et interactives.",
    'exp.job2.b2':
      "Amélioration de l'expérience utilisateur (UX/UI) et optimisation de la navigation.",
    'exp.job3.title': 'Stagiaire Développeur Back-End',
    'exp.job3.company': 'Viralware',
    'exp.job3.period': 'Avril – Mai 2024',
    'exp.job3.b1':
      'Développement back-end avec Node.js et MongoDB ; tests et validation des API avec Postman.',
    'exp.job3.b2':
      "Contribution à une plateforme d'orientation étudiante et conception de composants logiciels évolutifs.",
    'exp.edu1.title': '5ᵉ année – Génie informatique, option cybersécurité',
    'exp.edu1.school': "Université Internationale d'Agadir (Universiapolis)",
    'exp.edu1.period': '2024 – Présent',
    'exp.edu2.title': 'Technicien Spécialisé en Développement Web Full-Stack',
    'exp.edu2.school': 'Cité des Métiers et des Compétences – Agadir',
    'exp.edu2.period': '2022 – 2024',
    'exp.edu3.title': 'Baccalauréat en Sciences Physiques',
    'exp.edu3.school': 'Lycée Saada, Agadir',
    'exp.edu3.period': '2021 – 2022',

    // Certifications
    'cert.title': 'Certifications',
    'cert.subtitle': 'Six certifications professionnelles délivrées par Cisco et IBM.',
    'cert.cyber': 'Cisco Certified – Cybersecurity',
    'cert.it': 'Cisco Certified – IT Essentials',
    'cert.js': 'Cisco Certified – JavaScript',
    'cert.python': 'Cisco Certified – Programming Essentials in Python',
    'cert.network': 'Cisco Certified – Présentation des réseaux',
    'cert.flutter': 'Flutter & Dart : Developing Mobile Apps – IBM',

    // Projects Section
    'projects.eyebrow': 'Réalisations académiques',
    'projects.title': 'Projets Académiques',
    'projects.subtitle':
      'Trois projets complets, documentés et versionnés sur GitHub : cybersécurité défensive, audit réseau et développement web sécurisé.',
    'projects.code': 'Code source',
    'projects.docs': 'Documentation',
    'projects.project': 'Projet',
    'projects.more': 'Explorer tous mes dépôts GitHub',
    'projects.category': 'Catégorie',

    // Tools Section
    'tools.eyebrow': 'Stack technique',
    'tools.title': 'Outils & Technologies',
    'tools.subtitle':
      "Les outils que j'utilise en réseaux, cybersécurité, développement et DevOps — de la virtualisation à la sécurisation des applications.",
    'tools.all': 'Tous',
    'tools.cat.network': 'Réseaux & Infrastructure',
    'tools.cat.security': 'Cybersécurité',
    'tools.cat.dev': 'Développement',
    'tools.cat.data': 'Données & Outils',

    // Skills
    'skills.eyebrow': 'Compétences',
    'skills.title': 'Compétences Techniques',
    'skills.subtitle':
      "Frameworks maîtrisés, méthodes de travail et qualités professionnelles développées en stage et en projets.",
    'skills.frameworks': 'Frameworks & Technologies',
    'skills.practices': 'Pratiques & Méthodologies',
    'skills.qualities': 'Qualités Professionnelles',
    'skills.practice.agile': 'Méthodologie Agile',
    'skills.practice.team': 'Travail en équipe',
    'skills.practice.network': 'Ingénierie réseau',
    'skills.quality.creative': 'Créatif',
    'skills.quality.responsible': 'Responsable',
    'skills.quality.punctual': 'Ponctuel',
    'skills.quality.team': "Esprit d'équipe",
    'skills.note':
      'Compétences développées en formation, en stage et à travers mes projets académiques.',

    // Chatbot
    'chat.title': 'Assistant Virtuel',
    'chat.placeholder': 'Posez-moi une question...',
    'chat.send': 'Envoyer',
    'chat.welcome': 'Bonjour ! Je suis l’assistant de Marouane. Posez-moi une question sur son parcours, ses projets ou ses outils.',
    'chat.suggest.projects': 'Tes projets ?',
    'chat.suggest.tools': 'Tes outils ?',
    'chat.suggest.experience': 'Tes stages ?',
    'chat.suggest.cv': 'Ton CV ?',

    // Contact
    'contact.eyebrow': 'Contact',
    'contact.title': 'Travaillons ensemble',
    'contact.subtitle':
      "Une opportunité de stage, d'alternance ou un projet ? N'hésitez pas à me contacter.",
    'contact.infoTitle': 'Informations de contact',
    'contact.socialTitle': 'Réseaux sociaux',
    'contact.cvTitle': 'Mon CV',
    'contact.cvText': 'Consultez ou téléchargez mon CV au format PDF.',
    'contact.cvDownload': 'Télécharger le CV (PDF)',
    'contact.cvView': 'Ouvrir dans un nouvel onglet',
    'contact.availabilityTitle': 'Disponibilité',
    'contact.availabilityText':
      "Disponible pour des opportunités de stage, d'alternance et des projets freelance en développement Full-Stack, réseaux et cybersécurité.",
    'contact.available': 'Disponible pour de nouveaux défis',
    'contact.formTitle': 'Envoyez-moi un message',
    'contact.name': 'Nom',
    'contact.namePlaceholder': 'Votre nom',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'votre.email@exemple.com',
    'contact.phone': 'Téléphone',
    'contact.location': 'Localisation',
    'contact.subject': 'Sujet',
    'contact.subjectPlaceholder': 'Sujet de votre message',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Votre message...',
    'contact.sending': 'Envoi...',
    'contact.send': 'Envoyer le message',

    // Footer
    'footer.rights': 'Tous droits réservés.',
    'footer.built': 'Conçu avec React, TypeScript & Tailwind CSS'
  },

  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.tools': 'Tools',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'nav.cv': 'CV',
    'nav.role': 'Cybersecurity & Full-Stack',

    // Hero Section
    'hero.badge': '5th-year student · Cybersecurity',
    'hero.greeting': "Hello, I'm",
    'hero.name': 'Marouane Hajjouj',
    'hero.title': '5th-year Computer Engineering Student',
    'hero.option': 'Cybersecurity Track',
    'hero.role.1': 'Networks',
    'hero.role.2': 'Systems security',
    'hero.role.3': 'Network administration',
    'hero.role.4': 'Web development',
    'hero.description':
      '5th-year computer engineering student specializing in cybersecurity, with a strong interest in systems security, network administration and web development. Hands-on experience in virtualized network environments as well as front-end and back-end development.',
    'hero.cta': 'Contact Me',
    'hero.viewWork': 'View my projects',
    'hero.downloadCv': 'Download my CV',
    'hero.scroll': 'Explore my journey',
    'hero.stat.internships': 'Internships',
    'hero.stat.certifications': 'Certifications',
    'hero.stat.projects': 'Academic projects',
    'hero.stat.technologies': 'Tools & technologies',

    // Experience
    'exp.eyebrow': 'Background',
    'exp.title': 'Experience & Education',
    'exp.subtitle':
      'Three internships in network infrastructure, front-end and back-end development, backed by a computer engineering degree with a cybersecurity specialization.',
    'exp.section.pro': 'Professional experience',
    'exp.section.edu': 'Education',
    'exp.job1.title': 'Intern – Infrastructure & Networks',
    'exp.job1.company': 'KIA Agadir',
    'exp.job1.period': 'June 29 – August 22, 2026',
    'exp.job1.b1':
      'Contributed to deploying a Proxmox VE virtualization server and configuring its network.',
    'exp.job1.b2':
      'Installed and configured OPNsense as a firewall, defining network filtering rules.',
    'exp.job1.b3':
      'Set up ZeroTier to provide private remote access and authorize the relevant devices.',
    'exp.job1.b4':
      'Verified network connectivity and remote access to the Proxmox web interface.',
    'exp.job2.title': 'Front-End Developer Intern',
    'exp.job2.company': 'LuxeHaven',
    'exp.job2.period': 'June – October 2025',
    'exp.job2.b1':
      'Built web interfaces with React.js, HTML and CSS, integrating dynamic and interactive features.',
    'exp.job2.b2':
      'Improved the user experience (UX/UI) and optimized navigation.',
    'exp.job3.title': 'Back-End Developer Intern',
    'exp.job3.company': 'Viralware',
    'exp.job3.period': 'April – May 2024',
    'exp.job3.b1':
      'Back-end development with Node.js and MongoDB; tested and validated APIs with Postman.',
    'exp.job3.b2':
      'Contributed to a student orientation platform and designed scalable software components.',
    'exp.edu1.title': '5th year – Computer Engineering, Cybersecurity track',
    'exp.edu1.school': 'International University of Agadir (Universiapolis)',
    'exp.edu1.period': '2024 – Present',
    'exp.edu2.title': 'Specialized Technician in Full-Stack Web Development',
    'exp.edu2.school': 'City of Trades and Skills – Agadir',
    'exp.edu2.period': '2022 – 2024',
    'exp.edu3.title': 'Baccalaureate in Physical Sciences',
    'exp.edu3.school': 'Saada High School, Agadir',
    'exp.edu3.period': '2021 – 2022',

    // Certifications
    'cert.title': 'Certifications',
    'cert.subtitle': 'Six professional certifications issued by Cisco and IBM.',
    'cert.cyber': 'Cisco Certified – Cybersecurity',
    'cert.it': 'Cisco Certified – IT Essentials',
    'cert.js': 'Cisco Certified – JavaScript',
    'cert.python': 'Cisco Certified – Programming Essentials in Python',
    'cert.network': 'Cisco Certified – Networking Basics',
    'cert.flutter': 'Flutter & Dart: Developing Mobile Apps – IBM',

    // Projects Section
    'projects.eyebrow': 'Academic work',
    'projects.title': 'Academic Projects',
    'projects.subtitle':
      'Three complete, documented and versioned projects on GitHub: defensive cybersecurity, network auditing and secure web development.',
    'projects.code': 'Source code',
    'projects.docs': 'Documentation',
    'projects.project': 'Project',
    'projects.more': 'Explore all my GitHub repositories',
    'projects.category': 'Category',

    // Tools Section
    'tools.eyebrow': 'Tech stack',
    'tools.title': 'Tools & Technologies',
    'tools.subtitle':
      'The tools I use across networking, cybersecurity, development and DevOps — from virtualization to application security.',
    'tools.all': 'All',
    'tools.cat.network': 'Networks & Infrastructure',
    'tools.cat.security': 'Cybersecurity',
    'tools.cat.dev': 'Development',
    'tools.cat.data': 'Data & Tools',

    // Skills
    'skills.eyebrow': 'Skills',
    'skills.title': 'Technical Skills',
    'skills.subtitle':
      'Frameworks I work with, working methods and professional qualities developed through internships and projects.',
    'skills.frameworks': 'Frameworks & Technologies',
    'skills.practices': 'Practices & Methodologies',
    'skills.qualities': 'Professional Qualities',
    'skills.practice.agile': 'Agile Methodology',
    'skills.practice.team': 'Team Collaboration',
    'skills.practice.network': 'Network Engineering',
    'skills.quality.creative': 'Creative',
    'skills.quality.responsible': 'Responsible',
    'skills.quality.punctual': 'Punctual',
    'skills.quality.team': 'Team Spirit',
    'skills.note':
      'Skills developed through coursework, internships and academic projects.',

    // Chatbot
    'chat.title': 'Virtual Assistant',
    'chat.placeholder': 'Ask me a question...',
    'chat.send': 'Send',
    'chat.welcome': "Hello! I'm Marouane's assistant. Ask me about his background, projects or tools.",
    'chat.suggest.projects': 'Your projects?',
    'chat.suggest.tools': 'Your tools?',
    'chat.suggest.experience': 'Your internships?',
    'chat.suggest.cv': 'Your CV?',

    // Contact
    'contact.eyebrow': 'Contact',
    'contact.title': "Let's work together",
    'contact.subtitle':
      'An internship, work-study opportunity or project in mind? Feel free to get in touch.',
    'contact.infoTitle': 'Contact information',
    'contact.socialTitle': 'Social networks',
    'contact.cvTitle': 'My CV',
    'contact.cvText': 'View or download my CV as a PDF.',
    'contact.cvDownload': 'Download CV (PDF)',
    'contact.cvView': 'Open in a new tab',
    'contact.availabilityTitle': 'Availability',
    'contact.availabilityText':
      'Available for internship, work-study and freelance opportunities in Full-Stack development, networking and cybersecurity.',
    'contact.available': 'Available for new challenges',
    'contact.formTitle': 'Send me a message',
    'contact.name': 'Name',
    'contact.namePlaceholder': 'Your name',
    'contact.email': 'Email',
    'contact.emailPlaceholder': 'your.email@example.com',
    'contact.phone': 'Phone',
    'contact.location': 'Location',
    'contact.subject': 'Subject',
    'contact.subjectPlaceholder': 'Subject of your message',
    'contact.message': 'Message',
    'contact.messagePlaceholder': 'Your message...',
    'contact.sending': 'Sending...',
    'contact.send': 'Send message',

    // Footer
    'footer.rights': 'All rights reserved.',
    'footer.built': 'Built with React, TypeScript & Tailwind CSS'
  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.experience': 'الخبرة',
    'nav.projects': 'المشاريع',
    'nav.tools': 'الأدوات',
    'nav.skills': 'المهارات',
    'nav.contact': 'اتصل',
    'nav.cv': 'السيرة',
    'nav.role': 'الأمن السيبراني وFull-Stack',

    // Hero Section
    'hero.badge': 'طالب السنة الخامسة · الأمن السيبراني',
    'hero.greeting': 'مرحبا، أنا',
    'hero.name': 'مروان حجوج',
    'hero.title': 'طالب في السنة الخامسة هندسة الحاسوب',
    'hero.option': 'تخصص الأمن السيبراني',
    'hero.role.1': 'الشبكات',
    'hero.role.2': 'أمن الأنظمة',
    'hero.role.3': 'إدارة الشبكات',
    'hero.role.4': 'تطوير الويب',
    'hero.description':
      'طالب في السنة الخامسة هندسة الحاسوب، تخصص الأمن السيبراني، مع اهتمام كبير بأمن الأنظمة وإدارة الشبكات وتطوير الويب. خبرة عملية في بيئات الشبكات الافتراضية وفي تطوير الواجهات الخلفية والأمامية.',
    'hero.cta': 'اتصل بي',
    'hero.viewWork': 'عرض مشاريعي',
    'hero.downloadCv': 'تحميل سيرتي الذاتية',
    'hero.scroll': 'اكتشف مساري',
    'hero.stat.internships': 'تدريبات منجزة',
    'hero.stat.certifications': 'شهادات',
    'hero.stat.projects': 'مشاريع أكاديمية',
    'hero.stat.technologies': 'أدوات وتقنيات',

    // Experience
    'exp.eyebrow': 'المسار',
    'exp.title': 'الخبرة والتكوين',
    'exp.subtitle':
      'ثلاثة تدريبات في البنية التحتية للشبكات وتطوير الواجهات الأمامية والخلفية، مدعومة بتكوين في هندسة الحاسوب تخصص الأمن السيبراني.',
    'exp.section.pro': 'التجارب المهنية',
    'exp.section.edu': 'التكوين',
    'exp.job1.title': 'متدرب – البنية التحتية والشبكات',
    'exp.job1.company': 'KIA أكادير',
    'exp.job1.period': '29 يونيو – 22 غشت 2026',
    'exp.job1.b1': 'المشاركة في نشر خادم المحاكاة الافتراضية Proxmox VE وإعداد شبكته.',
    'exp.job1.b2': 'تثبيت وإعداد OPNsense كجدار ناري مع تحديد قواعد تصفية الشبكة.',
    'exp.job1.b3': 'إعداد ZeroTier لتوفير وصول خاص عن بُعد وتخويل الأجهزة المعنية.',
    'exp.job1.b4': 'التحقق من اتصال الشبكة والوصول عن بُعد إلى واجهة Proxmox.',
    'exp.job2.title': 'متدرب مطور الواجهة الأمامية',
    'exp.job2.company': 'LuxeHaven',
    'exp.job2.period': 'يونيو – أكتوبر 2025',
    'exp.job2.b1': 'تطوير واجهات ويب باستخدام React.js وHTML وCSS مع دمج ميزات تفاعلية.',
    'exp.job2.b2': 'تحسين تجربة المستخدم (UX/UI) وتحسين التنقل.',
    'exp.job3.title': 'متدرب مطور الواجهة الخلفية',
    'exp.job3.company': 'Viralware',
    'exp.job3.period': 'أبريل – ماي 2024',
    'exp.job3.b1': 'تطوير الواجهة الخلفية باستخدام Node.js وMongoDB، واختبار واجهات API عبر Postman.',
    'exp.job3.b2': 'المساهمة في منصة توجيه الطلاب وتصميم مكونات برمجية قابلة للتطوير.',
    'exp.edu1.title': 'السنة الخامسة – هندسة الحاسوب، تخصص الأمن السيبراني',
    'exp.edu1.school': 'الجامعة الدولية بأكادير (Universiapolis)',
    'exp.edu1.period': '2024 – الحاضر',
    'exp.edu2.title': 'تقني متخصص في تطوير الويب Full-Stack',
    'exp.edu2.school': 'مدينة المهن والكفاءات – أكادير',
    'exp.edu2.period': '2022 – 2024',
    'exp.edu3.title': 'بكالوريا العلوم الفيزيائية',
    'exp.edu3.school': 'ثانوية سعادة، أكادير',
    'exp.edu3.period': '2021 – 2022',

    // Certifications
    'cert.title': 'الشهادات',
    'cert.subtitle': 'ست شهادات مهنية من Cisco وIBM.',
    'cert.cyber': 'شهادة سيسكو – الأمن السيبراني',
    'cert.it': 'شهادة سيسكو – أساسيات تكنولوجيا المعلومات',
    'cert.js': 'شهادة سيسكو – JavaScript',
    'cert.python': 'شهادة سيسكو – Programming Essentials in Python',
    'cert.network': 'شهادة سيسكو – أساسيات الشبكات',
    'cert.flutter': 'Flutter & Dart: Developing Mobile Apps – IBM',

    // Projects Section
    'projects.eyebrow': 'إنجازات أكاديمية',
    'projects.title': 'المشاريع الأكاديمية',
    'projects.subtitle':
      'ثلاثة مشاريع متكاملة وموثقة على GitHub: الأمن السيبراني الدفاعي، التدقيق الشبكي وتطوير الويب الآمن.',
    'projects.code': 'الكود المصدري',
    'projects.docs': 'التوثيق',
    'projects.project': 'مشروع',
    'projects.more': 'استكشاف جميع مستودعاتي على GitHub',
    'projects.category': 'التصنيف',

    // Tools Section
    'tools.eyebrow': 'العدة التقنية',
    'tools.title': 'الأدوات والتقنيات',
    'tools.subtitle':
      'الأدوات التي أستخدمها في الشبكات والأمن السيبراني والتطوير وDevOps — من المحاكاة الافتراضية إلى تأمين التطبيقات.',
    'tools.all': 'الكل',
    'tools.cat.network': 'الشبكات والبنية التحتية',
    'tools.cat.security': 'الأمن السيبراني',
    'tools.cat.dev': 'التطوير',
    'tools.cat.data': 'البيانات والأدوات',

    // Skills
    'skills.eyebrow': 'المهارات',
    'skills.title': 'المهارات التقنية',
    'skills.subtitle':
      'أطر العمل التي أتقنها، وطرق العمل والصفات المهنية التي طورتها خلال التدريبات والمشاريع.',
    'skills.frameworks': 'الأطر والتقنيات',
    'skills.practices': 'الممارسات والمنهجيات',
    'skills.qualities': 'الصفات المهنية',
    'skills.practice.agile': 'منهجية Agile',
    'skills.practice.team': 'العمل الجماعي',
    'skills.practice.network': 'هندسة الشبكات',
    'skills.quality.creative': 'مبدع',
    'skills.quality.responsible': 'مسؤول',
    'skills.quality.punctual': 'ملتزم بالمواعيد',
    'skills.quality.team': 'روح الفريق',
    'skills.note': 'مهارات طُوّرت خلال التكوين والتدريبات والمشاريع الأكاديمية.',

    // Chatbot
    'chat.title': 'المساعد الافتراضي',
    'chat.placeholder': 'اسألني سؤالاً...',
    'chat.send': 'إرسال',
    'chat.welcome': 'مرحبا! أنا مساعد مروان. اسألني عن مساره أو مشاريعه أو أدواته.',
    'chat.suggest.projects': 'مشاريعك؟',
    'chat.suggest.tools': 'أدواتك؟',
    'chat.suggest.experience': 'تدريباتك؟',
    'chat.suggest.cv': 'سيرتك الذاتية؟',

    // Contact
    'contact.eyebrow': 'اتصل',
    'contact.title': 'لنعمل معاً',
    'contact.subtitle': 'هل لديك فرصة تدريب أو مشروع؟ لا تتردد في التواصل معي.',
    'contact.infoTitle': 'معلومات الاتصال',
    'contact.socialTitle': 'الشبكات الاجتماعية',
    'contact.cvTitle': 'سيرتي الذاتية',
    'contact.cvText': 'اطّلع على سيرتي الذاتية أو حمّلها بصيغة PDF.',
    'contact.cvDownload': 'تحميل السيرة الذاتية (PDF)',
    'contact.cvView': 'فتح في علامة تبويب جديدة',
    'contact.availabilityTitle': 'التوفر',
    'contact.availabilityText':
      'متاح لفرص التدريب والتكوين المزدوج والمشاريع المستقلة في تطوير Full-Stack والشبكات والأمن السيبراني.',
    'contact.available': 'متاح لفرص جديدة',
    'contact.formTitle': 'أرسل لي رسالة',
    'contact.name': 'الاسم',
    'contact.namePlaceholder': 'اسمك',
    'contact.email': 'البريد الإلكتروني',
    'contact.emailPlaceholder': 'بريدك الإلكتروني',
    'contact.phone': 'الهاتف',
    'contact.location': 'الموقع',
    'contact.subject': 'الموضوع',
    'contact.subjectPlaceholder': 'موضوع رسالتك',
    'contact.message': 'الرسالة',
    'contact.messagePlaceholder': 'رسالتك...',
    'contact.sending': 'جارٍ الإرسال...',
    'contact.send': 'إرسال الرسالة',

    // Footer
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.built': 'صُمم باستخدام React وTypeScript وTailwind CSS'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'portfolio-language';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'fr' || stored === 'en' || stored === 'ar') return stored;
    } catch {
      /* localStorage unavailable */
    }
    return 'fr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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
