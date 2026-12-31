import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  Bug,
  Code2,
  Database,
  Layers,
  Link2,
  Network,
  Router,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SectionHeading } from '@/components/fx';

type Lang = 'fr' | 'en' | 'ar';
type CategoryId = 'network' | 'security' | 'dev' | 'data';
type FilterId = 'all' | CategoryId;

interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

interface Tool {
  name: string;
  category: CategoryId;
  icon: LucideIcon;
  color: string;
  hint: LocalizedText;
  /** Real brand logo(s) served from /public/tools. When absent, the Lucide icon is used. */
  logos?: string[];
  /** Wider tile for horizontal logos (e.g. Nmap). */
  wide?: boolean;
}

const tools: Tool[] = [
  // Réseaux & Infrastructure
  {
    name: 'pfSense',
    category: 'network',
    icon: ShieldCheck,
    color: '#D94F4F',
    logos: ['/tools/pfsense.svg'],
    hint: { fr: 'Pare-feu & routage', en: 'Firewall & routing', ar: 'جدار ناري وتوجيه' },
  },
  {
    name: 'OPNsense',
    category: 'network',
    icon: ShieldCheck,
    color: '#F2500D',
    logos: ['/tools/opnsense.svg'],
    hint: { fr: 'Pare-feu & filtrage', en: 'Firewall & filtering', ar: 'جدار ناري وتصفية' },
  },
  {
    name: 'Proxmox VE',
    category: 'network',
    icon: Network,
    color: '#E57000',
    logos: ['/tools/proxmox.svg'],
    hint: { fr: 'Virtualisation de serveurs', en: 'Server virtualization', ar: 'محاكاة الخوادم افتراضياً' },
  },
  {
    name: 'ZeroTier',
    category: 'network',
    icon: Link2,
    color: '#FFB441',
    logos: ['/tools/zerotier.svg'],
    hint: { fr: 'Accès distant privé', en: 'Private remote access', ar: 'وصول بعيد خاص' },
  },
  {
    name: 'VLAN',
    category: 'network',
    icon: Network,
    color: '#5BC0EB',
    hint: { fr: 'Segmentation réseau', en: 'Network segmentation', ar: 'تقسيم الشبكة' },
  },
  {
    name: 'Routage',
    category: 'network',
    icon: Router,
    color: '#7BD389',
    hint: { fr: 'Interconnexion des réseaux', en: 'Network interconnection', ar: 'ربط الشبكات' },
  },
  {
    name: 'Administration réseau',
    category: 'network',
    icon: Activity,
    color: '#9B87F5',
    hint: { fr: 'Configuration & supervision', en: 'Configuration & monitoring', ar: 'الإعداد والمراقبة' },
  },

  // Cybersécurité
  {
    name: 'Wazuh',
    category: 'security',
    icon: ShieldCheck,
    color: '#3AAED8',
    logos: ['/tools/wazuh.svg'],
    hint: { fr: 'SIEM & détection des menaces', en: 'SIEM & threat detection', ar: 'SIEM وكشف التهديدات' },
  },
  {
    name: 'Nmap',
    category: 'security',
    icon: Network,
    color: '#4B3B8F',
    logos: ['/tools/nmap.png'],
    wide: true,
    hint: { fr: 'Découverte & cartographie', en: 'Discovery & service mapping', ar: 'الاستكشاف ورسم الخرائط' },
  },
  {
    name: 'OpenVAS',
    category: 'security',
    icon: Bug,
    color: '#3BA55C',
    logos: ['/tools/openvas.svg'],
    hint: { fr: 'Analyse de vulnérabilités', en: 'Vulnerability scanning', ar: 'تحليل الثغرات' },
  },
  {
    name: 'Analyse de vulnérabilités',
    category: 'security',
    icon: Bug,
    color: '#E06C75',
    hint: { fr: 'Qualification CVSS 3.1', en: 'CVSS 3.1 rating', ar: 'تقييم CVSS 3.1' },
  },
  {
    name: 'Sécurisation des systèmes',
    category: 'security',
    icon: ShieldCheck,
    color: '#61892F',
    hint: { fr: 'Durcissement & bonnes pratiques', en: 'Hardening & best practices', ar: 'التحصين والممارسات الجيدة' },
  },

  // Développement
  {
    name: 'React.js',
    category: 'dev',
    icon: Code2,
    color: '#61DAFB',
    logos: ['/tools/react.svg'],
    hint: { fr: 'Interfaces dynamiques', en: 'Dynamic user interfaces', ar: 'واجهات تفاعلية' },
  },
  {
    name: 'JavaScript',
    category: 'dev',
    icon: Code2,
    color: '#F7DF1E',
    logos: ['/tools/javascript.svg'],
    hint: { fr: 'Logique front-end', en: 'Front-end logic', ar: 'منطق الواجهة الأمامية' },
  },
  {
    name: 'HTML5',
    category: 'dev',
    icon: Code2,
    color: '#E34F26',
    logos: ['/tools/html5.svg'],
    hint: { fr: 'Structure des pages web', en: 'Web page structure', ar: 'هيكلة صفحات الويب' },
  },
  {
    name: 'CSS3',
    category: 'dev',
    icon: Code2,
    color: '#1572B6',
    logos: ['/tools/css3.svg'],
    hint: { fr: 'Mise en page & design', en: 'Layout & styling', ar: 'التنسيق والتصميم' },
  },
  {
    name: 'Node.js',
    category: 'dev',
    icon: Code2,
    color: '#68A063',
    logos: ['/tools/nodejs.svg'],
    hint: { fr: 'Back-end & API', en: 'Back-end & APIs', ar: 'الواجهة الخلفية وAPI' },
  },
  {
    name: 'API REST',
    category: 'dev',
    icon: Link2,
    color: '#86C232',
    hint: { fr: 'Intégration & échanges de données', en: 'Integration & data exchange', ar: 'التكامل وتبادل البيانات' },
  },
  {
    name: 'Laravel',
    category: 'dev',
    icon: Code2,
    color: '#FF2D20',
    logos: ['/tools/laravel.svg'],
    hint: { fr: 'Applications PHP', en: 'PHP applications', ar: 'تطبيقات PHP' },
  },
  {
    name: 'Angular',
    category: 'dev',
    icon: Code2,
    color: '#DD0031',
    logos: ['/tools/angular.svg'],
    hint: { fr: 'SPA & TypeScript', en: 'SPAs & TypeScript', ar: 'تطبيقات SPA وTypeScript' },
  },
  {
    name: 'Java',
    category: 'dev',
    icon: Code2,
    color: '#F89820',
    logos: ['/tools/java.svg'],
    hint: { fr: 'Applications orientées objet', en: 'Object-oriented applications', ar: 'تطبيقات كائنية التوجه' },
  },
  {
    name: 'Flutter',
    category: 'dev',
    icon: Code2,
    color: '#54C5F8',
    logos: ['/tools/flutter.svg'],
    hint: { fr: 'Applications mobiles', en: 'Mobile applications', ar: 'تطبيقات الهاتف المحمول' },
  },
  {
    name: 'Python',
    category: 'dev',
    icon: Code2,
    color: '#3776AB',
    logos: ['/tools/python.svg'],
    hint: { fr: 'Scripts & automatisation', en: 'Scripting & automation', ar: 'البرمجة والأتمتة' },
  },
  {
    name: 'Bootstrap',
    category: 'dev',
    icon: Code2,
    color: '#7952B3',
    logos: ['/tools/bootstrap.svg'],
    hint: { fr: 'Interfaces responsives', en: 'Responsive interfaces', ar: 'واجهات متجاوبة' },
  },

  // Données & Outils
  {
    name: 'MongoDB',
    category: 'data',
    icon: Database,
    color: '#47A248',
    logos: ['/tools/mongodb.svg'],
    hint: { fr: 'Base NoSQL orientée documents', en: 'Document NoSQL database', ar: 'قاعدة بيانات NoSQL وثائقية' },
  },
  {
    name: 'SQL',
    category: 'data',
    icon: Database,
    color: '#4479A1',
    logos: ['/tools/mysql.svg'],
    hint: { fr: 'Bases de données relationnelles', en: 'Relational databases', ar: 'قواعد البيانات العلائقية' },
  },
  {
    name: 'NoSQL',
    category: 'data',
    icon: Layers,
    color: '#9B87F5',
    hint: { fr: 'Modélisation flexible', en: 'Flexible data modeling', ar: 'نمذجة مرنة للبيانات' },
  },
  {
    name: 'Postman',
    category: 'data',
    icon: Link2,
    color: '#FF6C37',
    logos: ['/tools/postman.svg'],
    hint: { fr: 'Tests & validation d’API', en: 'API testing & validation', ar: 'اختبار واجهات API والتحقق منها' },
  },
  {
    name: 'Docker',
    category: 'data',
    icon: Database,
    color: '#2496ED',
    logos: ['/tools/docker.svg'],
    hint: { fr: 'Conteneurisation', en: 'Containerization', ar: 'الحاويات والنشر' },
  },
  {
    name: 'Git & GitHub',
    category: 'data',
    icon: Code2,
    color: '#F05032',
    logos: ['/tools/git.svg', '/tools/github.svg'],
    hint: { fr: 'Versioning & collaboration', en: 'Version control & collaboration', ar: 'إدارة الإصدارات والتعاون' },
  },
];

export const TOTAL_TOOLS = tools.length;

const CATEGORY_META: Record<CategoryId, { key: string; color: string; icon: LucideIcon }> = {
  network: { key: 'tools.cat.network', color: '#5BC0EB', icon: Network },
  security: { key: 'tools.cat.security', color: '#86C232', icon: ShieldCheck },
  dev: { key: 'tools.cat.dev', color: '#C5F05C', icon: Code2 },
  data: { key: 'tools.cat.data', color: '#F2A33A', icon: Database },
};

const FILTERS: FilterId[] = ['all', 'network', 'security', 'dev', 'data'];

function LogoTile({ src, name, wide, small }: { src: string; name: string; wide?: boolean; small?: boolean }) {
  const sizeClass = small ? 'h-12 w-12 p-1.5' : wide ? 'h-14 w-20 p-1.5' : 'h-14 w-14 p-2';
  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-inner shadow-black/25 ring-1 ring-black/5 ${sizeClass}`}
    >
      <img
        src={src}
        alt={`Logo ${name}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
      />
    </div>
  );
}

export default function Tools() {
  const { t, language } = useLanguage();
  const lang = (['fr', 'en', 'ar'].includes(language) ? language : 'fr') as Lang;
  const [filter, setFilter] = useState<FilterId>('all');

  const filtered = useMemo(
    () => (filter === 'all' ? tools : tools.filter((tool) => tool.category === filter)),
    [filter]
  );

  const countFor = (id: FilterId) =>
    id === 'all' ? tools.length : tools.filter((tool) => tool.category === id).length;

  const marqueeTools = useMemo(() => [...tools, ...tools], []);

  return (
    <section id="tools" className="relative overflow-hidden bg-[#222629] py-24 px-4 sm:px-6 lg:px-8">
      {/* decorative glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#61892F]/15 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#86C232]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t('tools.eyebrow')}
          title={t('tools.title')}
          subtitle={t('tools.subtitle')}
        />

        {/* Filtres par catégorie */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {FILTERS.map((id) => {
            const active = filter === id;
            const meta = id === 'all' ? null : CATEGORY_META[id];
            const Icon = meta?.icon ?? Layers;
            const label = id === 'all' ? t('tools.all') : t(meta!.key);
            return (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                aria-pressed={active}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 sm:px-5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'border-[#86C232] text-[#14181b]'
                    : 'border-[#6B6E70]/70 text-gray-300 hover:border-[#86C232]/60 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tools-filter-pill"
                    className="absolute inset-0 rounded-full bg-[#86C232]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      active ? 'bg-[#14181b]/15 text-[#14181b]' : 'bg-[#474B4F] text-gray-400'
                    }`}
                  >
                    {countFor(id)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Grille d'outils */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tool, index) => {
              const Icon = tool.icon;
              const category = CATEGORY_META[tool.category];
              return (
                <motion.div
                  key={tool.name}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.25) }}
                  whileHover={{ y: -6 }}
                  className="h-full"
                >
                  <div className="group relative flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-[#6B6E70]/60 bg-[#474B4F]/70 p-4 sm:p-5 transition-colors duration-300 hover:border-[#86C232]/50 hover:shadow-lg hover:shadow-black/20">
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(120% 120% at 0% 0%, ${tool.color}26 0%, transparent 55%)`,
                      }}
                    />
                    <div className="relative flex items-start justify-between gap-2">
                      {tool.logos ? (
                        <div className="flex shrink-0 items-center gap-1.5">
                          {tool.logos.map((logo) => (
                            <LogoTile
                              key={logo}
                              src={logo}
                              name={tool.name}
                              wide={tool.wide}
                              small={tool.logos!.length > 1}
                            />
                          ))}
                        </div>
                      ) : (
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/5"
                          style={{ backgroundColor: `${tool.color}1f` }}
                        >
                          <Icon className="h-7 w-7" style={{ color: tool.color }} />
                        </div>
                      )}
                      <span
                        className="mt-1 h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: tool.color }}
                      />
                    </div>

                    <div className="relative">
                      <h3 className="text-base font-semibold leading-tight text-white">
                        {tool.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">
                        {tool.hint[lang]}
                      </p>
                    </div>

                    <span className="relative mt-auto inline-flex w-fit items-center rounded-md border border-[#6B6E70]/50 bg-[#222629] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gray-400">
                      {t(category.key)}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bandeau défilant */}
        <div className="marquee-mask relative mt-16 overflow-hidden py-2">
          <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
            {marqueeTools.map((tool, index) => (
              <span
                key={`${tool.name}-${index}`}
                className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#6B6E70]/50 bg-[#474B4F]/50 py-1.5 pl-2 pr-4 text-sm text-gray-300"
              >
                {tool.logos ? (
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white p-1">
                    <img
                      src={tool.logos[0]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : (
                  <span
                    className="ml-1 h-2 w-2 rounded-full"
                    style={{ backgroundColor: tool.color }}
                  />
                )}
                {tool.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
