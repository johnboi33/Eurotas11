import {ArrowRight, CalendarCheck2, Code2, ShieldCheck, Workflow} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {ServiceOption} from '../data/portfolioData';
import {PortraitSlot} from './PortraitSlot';

interface HeroSectionProps {
  onSelectServiceAndScroll: (service: ServiceOption) => void;
}

const HERO_FOCUS_PILLARS = [
  {
    title: 'Lovable & Base44',
    subtitle: 'AI App Troubleshooting',
    icon: Code2,
  },
  {
    title: 'Supabase & OAuth',
    subtitle: 'Database & Auth Setup',
    icon: ShieldCheck,
  },
  {
    title: 'n8n & Make',
    subtitle: 'Commodity Automation',
    icon: Workflow,
  },
] as const;

export function HeroSection({onSelectServiceAndScroll}: HeroSectionProps) {
  const handleViewWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#D4AF37]/20 bg-[#07152E] py-14 sm:py-18 lg:py-22 text-[#F5F7FA]"
    >
      {/* Subtle technical architecture grid & restrained electric-blue data-flow backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <svg
          className="h-full w-full opacity-[0.16]"
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="hero-tech-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                stroke="#00BFFF"
                strokeWidth="0.6"
                strokeOpacity="0.28"
              />
            </pattern>
            <radialGradient id="hero-ambient" cx="72%" cy="42%" r="48%">
              <stop offset="0%" stopColor="#00BFFF" stopOpacity="0.22" />
              <stop offset="55%" stopColor="#0B2347" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#07152E" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1440" height="760" fill="url(#hero-tech-grid)" />
          <rect width="1440" height="760" fill="url(#hero-ambient)" />

          {/* Abstract circuit & data-flow lines connecting infrastructure behind portrait */}
          <path
            d="M 740 120 H 920 L 970 170 H 1260"
            stroke="#00BFFF"
            strokeWidth="1.25"
            className="animate-data-flow"
          />
          <path
            d="M 780 610 H 980 L 1030 550 H 1340"
            stroke="#00BFFF"
            strokeWidth="1.25"
            className="animate-data-flow"
          />
          <path
            d="M 860 80 V 210 M 1310 170 V 550"
            stroke="#D4AF37"
            strokeWidth="1"
            strokeOpacity="0.45"
          />

          {/* Subtle database cylinder silhouettes on upper/lower right */}
          <g transform="translate(830, 88)" stroke="#00BFFF" strokeOpacity="0.45" strokeWidth="1.2">
            <ellipse cx="28" cy="10" rx="22" ry="7" />
            <path d="M6 10 V42 C6 46 16 49 28 49 C40 49 50 46 50 42 V10" />
            <path d="M6 26 C6 30 16 33 28 33 C40 33 50 30 50 26" />
          </g>

          {/* Server rack outline */}
          <g transform="translate(1270, 210)" stroke="#D4AF37" strokeOpacity="0.4" strokeWidth="1.1">
            <rect x="0" y="0" width="54" height="84" rx="6" />
            <line x1="10" y1="20" x2="44" y2="20" />
            <line x1="10" y1="42" x2="44" y2="42" />
            <line x1="10" y1="64" x2="44" y2="64" />
            <circle cx="14" cy="12" r="2" fill="#00BFFF" />
            <circle cx="14" cy="34" r="2" fill="#00BFFF" />
            <circle cx="14" cy="56" r="2" fill="#FFB000" />
          </g>

          {/* Cloud node silhouette */}
          <path
            d="M 1225 585 H 1295 C 1308 585 1318 575 1318 563 C 1318 552 1310 543 1299 542 C 1295 526 1281 515 1264 515 C 1245 515 1230 529 1228 547 C 1216 549 1208 558 1208 570 C 1208 578 1215 585 1225 585 Z"
            stroke="#00BFFF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Developer introduction (preserving exact copy) */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium">
              <span className="inline-flex items-center gap-2 text-[#00BFFF]">
                <CalendarCheck2 className="h-4 w-4 text-[#00BFFF]" aria-hidden="true" />
                <span className="text-[#F5F7FA]">{siteConfig.availabilityText}</span>
              </span>
              <span className="text-[#D4AF37]" aria-hidden="true">
                /
              </span>
              <span className="font-semibold tracking-wider uppercase text-[#D4AF37]">
                HELLO, I&apos;M JOHN
              </span>
            </div>

            <h1 className="font-display text-balance text-3xl font-bold leading-[1.13] tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.95rem]">
              I Fix <span className="text-[#FFB000]">Database</span> and{' '}
              <span className="text-[#D4AF37]">Authentication Issues</span> in AI-Built
              Applications.
            </h1>

            <p className="mt-5 text-sm font-semibold tracking-wide text-[#00BFFF] sm:text-base">
              Supabase Integration | Authentication Troubleshooting | Backend Configuration
            </p>

            {/* Thin gold divider rule with subtle technical symbol */}
            <div className="my-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-16 bg-[#D4AF37]" />
              <span className="font-mono text-[11px] text-[#00BFFF]">&lt;/&gt;</span>
              <span className="h-px w-8 bg-[#D4AF37]/40" />
            </div>

            <div className="max-w-2xl space-y-3.5 text-sm leading-relaxed text-[#A7B5CA] sm:text-base">
              <p>
                Have you built an application using Lovable, Base44, or another AI-powered
                development platform, but your database connection, login system, or Google
                sign-in isn&apos;t working properly?
              </p>
              <p>
                I help developers and SaaS founders troubleshoot these problems, connect their
                applications to Supabase, configure authentication, and resolve common backend
                integration issues.
              </p>
              <p>
                I also build targeted procurement and supplier-sourcing automations for
                agricultural commodity businesses.
              </p>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onSelectServiceAndScroll('AI-Built Application Troubleshooting')
                }
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#FFB000] px-6 py-3 text-sm font-bold text-[#07152E] shadow-[0_8px_24px_-8px_rgba(255,176,0,0.45)] transition-all duration-150 hover:bg-[#D4AF37] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07152E]"
              >
                <span>Fix My Application</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#projects"
                onClick={handleViewWork}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#0B2347]/65 px-6 py-3 text-sm font-semibold text-[#F5F7FA] transition-all duration-150 hover:border-[#00BFFF] hover:text-[#00BFFF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07152E]"
              >
                View My Work
              </a>
            </div>
          </motion.div>

          {/* Right column: Layered developer portrait inside technical infrastructure frame */}
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer technical layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-2xl border border-[#00BFFF]/25 bg-[#0B2347]/40"
              />
              {/* Ambient controlled lighting glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-radial from-[#00BFFF]/12 via-transparent to-transparent blur-xl"
              />

              <div className="relative rounded-2xl border border-[#D4AF37]/45 bg-[#0B2347] p-4 sm:p-5 shadow-[0_24px_56px_-20px_rgba(0,0,0,0.7)]">
                {/* Top technical frame bar */}
                <div className="mb-3 flex items-center justify-between text-[11px] font-medium text-[#A7B5CA]">
                  <span className="font-mono text-[#00BFFF]">app → auth → db</span>
                  <span className="text-[#D4AF37]">{siteConfig.brandName}</span>
                </div>

                <PortraitSlot
                  imageUrl={siteConfig.images.heroPortrait}
                  alt="John, founder of Eurotas"
                  slotLabel="Portrait of John"
                  slotInstruction="Replace siteConfig.images.heroPortrait in src/config/siteConfig.ts with your compressed portrait photo."
                  aspectClass="aspect-[800/774]"
                  priority
                />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D4AF37]/25 pt-3 text-xs">
                  <span className="font-medium text-[#F5F7FA]">
                    {siteConfig.brandName} ·{' '}
                    <span className="text-[#D4AF37]">{siteConfig.tagline}</span>
                  </span>
                  <span className="text-[#A7B5CA]">Founder: {siteConfig.founderName}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sophisticated horizontal highlights bar with dark navy surface, gold dividers & technical icons */}
        <div className="mt-14 rounded-2xl border border-[#D4AF37]/25 bg-[#0B2347]/85 px-6 py-5 sm:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#D4AF37]/20 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_FOCUS_PILLARS.map((pillar, index) => {
              const IconComponent = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`flex items-center gap-4 py-3 sm:py-1 ${
                    index === 0
                      ? 'sm:pr-6'
                      : index === 1
                        ? 'sm:px-6'
                        : 'sm:pl-6'
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00BFFF]/30 bg-[#07152E] text-[#00BFFF]">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-base font-bold text-[#F5F7FA]">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#A7B5CA]">
                      {pillar.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
