import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  MapPin,
  Network,
  Shield,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EASE, SectionHeading } from '@/components/fx';

type Lang = 'fr' | 'en' | 'ar';

interface ProjectCopy {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: string;
}

interface ProjectDefinition {
  id: string;
  /** GitHub repository name */
  repo: string;
  /** GitHub owner when the repository is not on hajjouj-marouane */
  owner?: string;
  /** Live demo URL (replaces the docs button when provided) */
  demo?: string;
  icon: typeof Shield;
  index: string;
  year: string;
  accent: string;
  tags: string[];
  content: Record<Lang, ProjectCopy>;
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
    accent: '#5BC0EB',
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
    accent: '#C5F05C',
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
  {
    id: 'visitmaroc',
    repo: 'visitMaroc',
    owner: 'Reda-Yh',
    demo: 'https://visitmaroc.vercel.app/',
    icon: MapPin,
    index: '04',
    year: '2025',
    accent: '#F2A33A',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Bootstrap Icons', 'Responsive'],
    content: {
      fr: {
        title: 'VisitMaroc — Site vitrine touristique',
        tagline: 'HTML5 · CSS3 · JavaScript · Bootstrap · Design responsive',
        description:
          "Site web multi-pages dédié à la promotion du tourisme au Maroc : destinations populaires, actualités, patrimoine et monuments historiques, transports et espace contact. Réalisé en équipe de quatre membres avec une interface responsive et des contenus générés dynamiquement en JavaScript.",
        highlights: [
          'Six pages complètes : accueil, destinations, actualités & patrimoine, transport, à propos, contact',
          'Composants Bootstrap et icônes Bootstrap Icons pour une interface responsive',
          'Rendu dynamique des destinations populaires et des actualités via JavaScript',
          'Projet d’équipe (4 membres) versionné sur GitHub et déployé sur Vercel',
        ],
        category: 'Développement Web',
      },
      en: {
        title: 'VisitMaroc — Tourism Showcase Website',
        tagline: 'HTML5 · CSS3 · JavaScript · Bootstrap · Responsive design',
        description:
          'Multi-page website promoting tourism in Morocco: popular destinations, news, heritage and historical monuments, transport and a contact section. Built by a four-member team with a responsive interface and content rendered dynamically in JavaScript.',
        highlights: [
          'Six complete pages: home, destinations, news & heritage, transport, about, contact',
          'Bootstrap components and Bootstrap Icons for a responsive interface',
          'Dynamic rendering of popular destinations and news through JavaScript',
          'Team project (4 members) versioned on GitHub and deployed on Vercel',
        ],
        category: 'Web Development',
      },
      ar: {
        title: 'VisitMaroc — موقع سياحي تعريفي',
        tagline: 'HTML5 · CSS3 · JavaScript · Bootstrap · تصميم متجاوب',
        description:
          'موقع متعدد الصفحات للترويج للسياحة في المغرب: الوجهات الشهيرة، الأخبار، التراث والمعالم التاريخية، النقل وقسم الاتصال. أُنجز ضمن فريق من أربعة أعضاء بواجهة متجاوبة ومحتوى يُعرض ديناميكياً باستخدام JavaScript.',
        highlights: [
          'ست صفحات كاملة: الرئيسية، الوجهات، الأخبار والتراث، النقل، من نحن، الاتصال',
          'مكونات Bootstrap وأيقونات Bootstrap Icons لواجهة متجاوبة',
          'عرض ديناميكي للوجهات الشهيرة والأخبار عبر JavaScript',
          'مشروع جماعي (4 أعضاء) محفوظ على GitHub ومنشور على Vercel',
        ],
        category: 'تطوير الويب',
      },
    },
  },
];

const GITHUB_PROFILE = 'https://github.com/hajjouj-marouane';

export default function Projects() {
  const { t, language } = useLanguage();
  const lang = (['fr', 'en', 'ar'].includes(language) ? language : 'fr') as Lang;

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#1d2124] px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Décor */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-grid bg-grid-fade absolute inset-0 opacity-40" />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#86C232]/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#61892F]/15 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('projects.eyebrow')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const text = project.content[lang] || project.content.fr;
            const repoUrl = `https://github.com/${project.owner ?? 'hajjouj-marouane'}/${project.repo}`;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: EASE }}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="group relative flex h-full flex-col overflow-hidden border-[#6B6E70]/70 bg-[#474B4F]/85 transition-colors duration-300 hover:border-[#86C232] hover:shadow-xl hover:shadow-black/30">
                  <div
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#61892F] via-[#86C232] to-[#C5F05C] transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
                    style={{ backgroundColor: project.accent }}
                    aria-hidden="true"
                  />

                  <CardHeader className="relative pb-4">
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div
                        className="rounded-xl p-3 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                        style={{ backgroundColor: `${project.accent}22` }}
                      >
                        <Icon className="h-7 w-7" style={{ color: project.accent }} />
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                          {t('projects.project')} {project.index} · {project.year}
                        </span>
                        <Badge className="border border-[#86C232]/40 bg-[#222629] text-[#86C232] hover:bg-[#222629]">
                          {text.category}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-xl leading-snug text-white">
                      {text.title}
                    </CardTitle>
                    <p className="mt-2 text-sm font-medium text-[#86C232]">{text.tagline}</p>
                  </CardHeader>

                  <CardContent className="relative flex flex-1 flex-col gap-5">
                    <p className="text-sm leading-relaxed text-gray-300">{text.description}</p>

                    <ul className="space-y-2.5">
                      {text.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-gray-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#86C232]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-2 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#6B6E70] bg-[#222629] px-2.5 py-1 text-xs font-medium text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-col gap-3 pt-2 xl:flex-row">
                      <Button
                        asChild
                        className="btn-shine relative flex-1 bg-[#86C232] font-semibold text-[#14181b] hover:bg-[#9AD13F]"
                      >
                        <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          {t('projects.code')}
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="flex-1 border-[#86C232]/70 bg-transparent text-[#86C232] hover:bg-[#86C232] hover:text-[#14181b]"
                      >
                        <a
                          href={project.demo ?? `${repoUrl}/blob/main/README.md`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="mr-2 h-4 w-4" />
                          {project.demo ? t('projects.demo') : t('projects.docs')}
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* CTA GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mt-12 flex justify-center"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group rounded-xl border-[#6B6E70] bg-[#474B4F]/60 px-6 text-gray-200 hover:border-[#86C232] hover:bg-[#474B4F] hover:text-white"
          >
            <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-5 w-5 text-[#86C232]" />
              {t('projects.more')}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
