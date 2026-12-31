import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Github,
  Lock,
  Network,
  Shield,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type Language = 'fr' | 'en' | 'ar';

interface ProjectCopy {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: string;
}

interface ProjectDefinition {
  id: string;
  repo: string;
  icon: typeof Shield;
  index: string;
  year: string;
  accent: string;
  tags: string[];
  content: Record<Language, ProjectCopy>;
}

const projects: ProjectDefinition[] = [
  {
    id: 'wazuh',
    repo: 'wazuh-siem-lab',
    icon: Shield,
    index: '01',
    year: '2026',
    accent: '#86C232',
    tags: ['Wazuh', 'SIEM', 'Docker Compose', 'Détection', 'Python'],
    content: {
      fr: {
        title: 'Laboratoire SIEM avec Wazuh',
        tagline: 'Centralisation des journaux, détection d’événements suspects et réponse aux incidents',
        description:
          "Déploiement d'un SIEM complet avec Wazuh 4.9.0 : collecte des journaux Linux et Windows, 8 règles de détection personnalisées (force brute SSH, injections SQL/XSS, sudo, intégrité des fichiers, création de comptes, authentification applicative), décodeur personnalisé et supervision des alertes.",
        highlights: [
          'Collecteur, manager, indexer et dashboard orchestrés avec Docker Compose',
          '8 règles locales (100100–100151) et 2 décodeurs validés par scripts et tests',
          'Scénarios documentés : SSH brute force, attaques web, FIM, sudo, comptes locaux, SecureTask',
          'Runbook d’exploitation, validation des règles et génération de journaux de test',
        ],
        category: 'Cybersécurité',
      },
      en: {
        title: 'Wazuh SIEM Laboratory',
        tagline: 'Log centralization, suspicious event detection and incident response',
        description:
          'Deployment of a complete SIEM with Wazuh 4.9.0: Linux and Windows log collection, 8 custom detection rules (SSH brute force, SQL/XSS injections, sudo abuse, file integrity monitoring, local account creation, application authentication), a custom decoder and alert monitoring.',
        highlights: [
          'Collector, manager, indexer and dashboard orchestrated with Docker Compose',
          '8 local rules (100100–100151) and 2 decoders validated by scripts and tests',
          'Documented scenarios: SSH brute force, web attacks, FIM, sudo, local accounts, SecureTask',
          'Operations runbook, rule validation and synthetic test-log generation',
        ],
        category: 'Cybersecurity',
      },
      ar: {
        title: 'مختبر SIEM باستخدام Wazuh',
        tagline: 'تجميع السجلات، كشف الأحداث المشبوهة والاستجابة للحوادث',
        description:
          'نشر منظومة SIEM متكاملة باستخدام Wazuh 4.9.0: جمع سجلات Linux وWindows، ثماني قواعد كشف مخصصة (هجمات القوة الغاشمة على SSH، حقن SQL/XSS، sudo، سلامة الملفات، إنشاء الحسابات، مصادقة التطبيقات)، مفكك ترميز مخصص ومراقبة التنبيهات.',
        highlights: [
          'تنسيق Collector وManager وIndexer وDashboard عبر Docker Compose',
          '8 قواعد محلية (100100–100151) ومفككا ترميز تم التحقق منهما بالاختبارات',
          'سيناريوهات موثقة: SSH، الهجمات على الويب، FIM، sudo، الحسابات المحلية، SecureTask',
          'دليل تشغيل Runbook والتحقق من القواعد وتوليد سجلات اختبار اصطناعية',
        ],
        category: 'الأمن السيبراني',
      },
    },
  },
  {
    id: 'audit',
    repo: 'virtual-lab-security-audit',
    icon: Network,
    index: '02',
    year: '2026',
    accent: '#86C232',
    tags: ['Nmap', 'OpenVAS', 'CVSS 3.1', 'MITRE ATT&CK', 'Python', 'Bash'],
    content: {
      fr: {
        title: 'Audit de sécurité d’un laboratoire virtuel',
        tagline: 'Nmap · OpenVAS · Qualification CVSS 3.1 · Remédiation',
        description:
          "Audit non destructif d'un laboratoire virtuel (192.168.56.0/24) : découverte des hôtes et cartographie des services avec Nmap, analyse de vulnérabilités automatisée via GMP/OpenVAS, qualification des constats et plan de remédiation priorisé avec revalidation.",
        highlights: [
          'Inventaire Nmap XML → JSON/Markdown : hôtes, services, versions, scripts NSE',
          'Automatisation OpenVAS / Greenbone via GMP et export des rapports',
          '9 constats qualifiés : 2 critiques, 3 élevés, 2 moyens, 2 faibles (CVSS 3.1, MITRE, CIS v8)',
          'Cadrage et cadre légal, garde-fous de périmètre privé et plan de revalidation',
        ],
        category: 'Audit & Réseau',
      },
      en: {
        title: 'Virtual Lab Security Audit',
        tagline: 'Nmap · OpenVAS · CVSS 3.1 rating · Remediation',
        description:
          'Non-destructive security audit of a virtual lab (192.168.56.0/24): host discovery and service mapping with Nmap, automated vulnerability analysis through GMP/OpenVAS, finding qualification and a prioritized remediation plan with revalidation.',
        highlights: [
          'Nmap XML inventory → JSON/Markdown: hosts, services, versions, NSE scripts',
          'OpenVAS / Greenbone automation through GMP and report export',
          '9 qualified findings: 2 critical, 3 high, 2 medium, 2 low (CVSS 3.1, MITRE, CIS v8)',
          'Scope and legal framework, private-range guardrails and revalidation plan',
        ],
        category: 'Audit & Network',
      },
      ar: {
        title: 'تدقيق أمني لمختبر افتراضي',
        tagline: 'Nmap · OpenVAS · تقييم CVSS 3.1 · المعالجة',
        description:
          'تدقيق غير تدميري لمختبر افتراضي (192.168.56.0/24): اكتشاف المضيفين ورسم الخدمات باستخدام Nmap، تحليل الثغرات آلياً عبر GMP/OpenVAS، تأهيل النتائج وخطة معالجة مرتبة حسب الأولوية مع إعادة التحقق.',
        highlights: [
          'جرد Nmap من XML إلى JSON/Markdown: المضيفون، الخدمات، الإصدارات، سكربتات NSE',
          'أتمتة OpenVAS/Greenbone عبر GMP وتصدير التقارير',
          '9 نتائج مؤهلة: 2 حرجة، 3 عالية، 2 متوسطة، 2 منخفضة (CVSS 3.1، MITRE، CIS v8)',
          'تحديد النطاق والإطار القانوني، وضوابط النطاقات الخاصة وخطة إعادة التحقق',
        ],
        category: 'التدقيق والشبكات',
      },
    },
  },
  {
    id: 'securetask',
    repo: 'secure-fullstack-platform',
    icon: Lock,
    index: '03',
    year: '2026',
    accent: '#61892F',
    tags: ['React', 'TypeScript', 'Express', 'SQLite', 'JWT', 'Docker', 'pfSense'],
    content: {
      fr: {
        title: 'SecureTask — Plateforme Web Full-Stack & Sécurité',
        tagline: 'React · Express · SQLite · JWT · RBAC · Docker · pfSense',
        description:
          "Application web complète de gestion de tâches pensée pour la sécurité : authentification JWT en cookie HttpOnly, contrôle d'accès par rôles, journal d'audit, validation zod, limitation de débit, conteneurisation Docker durcie et segmentation pfSense documentée.",
        highlights: [
          'API REST Express + SQLite natif, 8 tests d’intégration automatisés',
          'Sécurité : bcrypt, RBAC, anti-CSRF, Helmet/CSP, rate limiting, journal d’audit',
          'Interface React 19 / TypeScript / Tailwind : tableau de bord, administration, audit',
          'Docker Compose (backend non-root, réseau interne) et plan pfSense LAN/DMZ/SIEM',
        ],
        category: 'Développement & SecOps',
      },
      en: {
        title: 'SecureTask — Full-Stack Web Platform & Security',
        tagline: 'React · Express · SQLite · JWT · RBAC · Docker · pfSense',
        description:
          'Complete task-management web application built with security in mind: JWT authentication in an HttpOnly cookie, role-based access control, audit log, zod validation, rate limiting, hardened Docker containers and documented pfSense segmentation.',
        highlights: [
          'Express REST API + native SQLite, 8 automated integration tests',
          'Security: bcrypt, RBAC, anti-CSRF, Helmet/CSP, rate limiting, audit log',
          'React 19 / TypeScript / Tailwind UI: dashboard, user administration, audit trail',
          'Docker Compose (non-root backend, internal network) and pfSense LAN/DMZ/SIEM plan',
        ],
        category: 'Development & SecOps',
      },
      ar: {
        title: 'SecureTask — منصة ويب متكاملة وآمنة',
        tagline: 'React · Express · SQLite · JWT · RBAC · Docker · pfSense',
        description:
          'تطبيق ويب متكامل لإدارة المهام مصمم بتركيز أمني: مصادقة JWT عبر كوكيز HttpOnly، تحكم في الوصول بالأدوار، سجل تدقيق، تحقق صارم عبر zod، تحديد معدل الطلبات، حاويات Docker محصنة وتقسيم شبكي موثق باستخدام pfSense.',
        highlights: [
          'واجهة REST بـ Express وSQLite الأصلية مع 8 اختبارات تكامل آلية',
          'الأمان: bcrypt، RBAC، مضاد CSRF، Helmet/CSP، تحديد المعدل، سجل التدقيق',
          'واجهة React 19 / TypeScript / Tailwind: لوحة تحكم، إدارة المستخدمين، سجل التدقيق',
          'Docker Compose (خلفية غير جذرية، شبكة داخلية) وخطة pfSense LAN/DMZ/SIEM',
        ],
        category: 'التطوير وSecOps',
      },
    },
  },
];

const sectionCopy: Record<
  Language,
  { eyebrow: string; subtitle: string; code: string; docs: string; project: string }
> = {
  fr: {
    eyebrow: 'Réalisations académiques',
    subtitle:
      'Trois projets complets, documentés et versionnés sur GitHub : cybersécurité défensive, audit réseau et développement web sécurisé.',
    code: 'Code source',
    docs: 'Documentation',
    project: 'Projet',
  },
  en: {
    eyebrow: 'Academic work',
    subtitle:
      'Three complete, documented and versioned projects on GitHub: defensive cybersecurity, network auditing and secure web development.',
    code: 'Source code',
    docs: 'Documentation',
    project: 'Project',
  },
  ar: {
    eyebrow: 'إنجازات أكاديمية',
    subtitle:
      'ثلاثة مشاريع متكاملة وموثقة على GitHub: الأمن السيبراني الدفاعي، التدقيق الشبكي وتطوير الويب الآمن.',
    code: 'الكود المصدري',
    docs: 'التوثيق',
    project: 'مشروع',
  },
};

export default function Projects() {
  const { t, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const copy = sectionCopy[language as Language] || sectionCopy.fr;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.08 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const githubBase = 'https://github.com/hajjouj-marouane';

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-[#222629]"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#86C232]/15 border border-[#86C232]/40 text-[#86C232] text-sm font-semibold mb-4">
            <FolderGit2 className="h-4 w-4" />
            {copy.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t('projects.title')}
          </h2>
          <div className="w-24 h-1 bg-[#86C232] mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const text = project.content[language as Language] || project.content.fr;
            const repoUrl = `${githubBase}/${project.repo}`;
            return (
              <div
                key={project.id}
                style={{ transitionDelay: `${index * 150}ms` }}
                className={`transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <Card className="bg-[#474B4F] border-[#6B6E70] hover:border-[#86C232] transition-all hover:shadow-lg hover:shadow-[#86C232]/20 h-full flex flex-col">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div
                        className="p-3 rounded-lg"
                        style={{ backgroundColor: `${project.accent}25` }}
                      >
                        <Icon className="h-7 w-7" style={{ color: project.accent }} />
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                          {copy.project} {project.index} · {project.year}
                        </span>
                        <Badge className="bg-[#222629] text-[#86C232] border border-[#86C232]/40 hover:bg-[#222629]">
                          {text.category}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-white text-xl leading-snug">
                      {text.title}
                    </CardTitle>
                    <p className="text-[#86C232] font-medium text-sm mt-2">{text.tagline}</p>
                  </CardHeader>

                  <CardContent className="flex flex-col flex-1 gap-5">
                    <p className="text-gray-300 leading-relaxed text-sm">
                      {text.description}
                    </p>

                    <ul className="space-y-2.5">
                      {text.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-sm text-gray-300">
                          <CheckCircle2 className="h-4 w-4 text-[#86C232] mt-0.5 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 mt-auto pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#222629] text-gray-300 border border-[#6B6E70]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col xl:flex-row gap-3 pt-2">
                      <Button
                        asChild
                        className="flex-1 bg-[#86C232] hover:bg-[#61892F] text-white"
                      >
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="h-4 w-4 mr-2" />
                          {copy.code}
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="flex-1 border-[#86C232] text-[#86C232] hover:bg-[#86C232] hover:text-white bg-transparent"
                      >
                        <a
                          href={`${repoUrl}/blob/main/README.md`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {copy.docs}
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
