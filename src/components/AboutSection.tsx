import {useState} from 'react';
import {ArrowRight, Code2, Database, Layers, ShieldCheck} from 'lucide-react';
import {motion} from 'motion/react';
import {siteConfig} from '../config/siteConfig';

const ABOUT_SPECIALTIES = [
  {
    title: 'AI-Built App Debugging',
    description:
      'Resolving broken database queries and backend failures in Lovable and Base44 apps.',
    icon: Code2,
  },
  {
    title: 'Supabase & Authentication Setup',
    description:
      'Configuring Supabase tables, Row Level Security, and Google sign-in workflows.',
    icon: ShieldCheck,
  },
  {
    title: 'Commodity Operations',
    description:
      'Data management, supplier records, procurement systems, and operational coordination.',
    icon: Database,
  },
  {
    title: 'Practical Execution',
    description:
      'Identifying the technical cause directly and implementing a reliable working fix.',
    icon: Layers,
  },
] as const;

export function AboutSection() {
  const [logoFailed, setLogoFailed] = useState(false);

  const handleExploreServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#services');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <section
      id="about"
      className="border-b border-[#D4AF37]/20 bg-[#07152E] py-16 sm:py-20 lg:py-24 text-[#F5F7FA]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
          className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0B2347]"
        >
          {/* Upper editorial split: Bio & CTA | Clean Brand Visual */}
          <div className="grid grid-cols-1 items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            {/* Left: Structured editorial copy (unchanged copy) */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                ABOUT ME
              </p>

              <h2 className="mt-3 font-display text-balance text-3xl font-bold leading-tight text-[#F5F7FA] sm:text-4xl">
                Solving Practical Technical Problems Through Code.
              </h2>

              <div className="my-5 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-16 bg-[#D4AF37]" />
                <span className="h-1 w-1 rounded-full bg-[#00BFFF]" />
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed text-[#A7B5CA] sm:text-base">
                <p className="font-medium text-[#F5F7FA]">
                  I&apos;m John, the developer behind Eurotas.
                </p>
                <p>
                  I focus on helping developers and SaaS founders resolve technical problems in
                  AI-built applications, particularly database integration, authentication, and
                  backend configuration.
                </p>
                <p>
                  I work with platforms such as Lovable and Base44, alongside backend technologies
                  such as Supabase, Node.js, Express, and TypeScript.
                </p>
                <p>
                  I also develop automation workflows for agricultural commodity operations, with a
                  focus on supplier sourcing, procurement, and operational coordination.
                </p>
                <p className="font-medium text-[#F5F7FA]">
                  My approach is to understand the problem, identify the technical cause, and build
                  a practical solution that works.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href="#services"
                  onClick={handleExploreServices}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#FFB000] px-6 py-3 text-sm font-bold text-[#07152E] transition-colors duration-150 hover:bg-[#D4AF37] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2347]"
                >
                  <span>Explore My Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right: Clean Eurotas logo artwork without old tagline + new tagline */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl border border-[#D4AF37]/35 bg-[#07152E] p-7 sm:p-8 text-center">
                <div className="flex items-center justify-between border-b border-[#F5F7FA]/10 pb-4 text-[11px] font-semibold uppercase tracking-widest">
                  <span className="text-[#00BFFF]">Brand Identity</span>
                  <span className="text-[#D4AF37]">{siteConfig.brandName}</span>
                </div>

                <div className="my-8 flex flex-col items-center justify-center">
                  {!logoFailed ? (
                    <img
                      src={siteConfig.images.brandLogo}
                      alt="Eurotas logo"
                      width={560}
                      height={315}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="h-auto w-full max-w-[270px] object-contain"
                    />
                  ) : (
                    <p className="font-display text-3xl font-bold text-[#D4AF37]">
                      {siteConfig.brandName}
                    </p>
                  )}

                  <p className="mt-5 font-display text-base italic tracking-wide text-[#F5F7FA]">
                    {siteConfig.tagline}
                  </p>
                </div>

                <div className="border-t border-[#F5F7FA]/10 pt-4 text-xs leading-relaxed text-[#A7B5CA]">
                  Database integration, authentication troubleshooting, backend development, and
                  operational workflow automation.
                </div>
              </div>
            </div>
          </div>

          {/* Unified lower technical specialty strip (4 coherent columns inside the editorial layout) */}
          <div className="border-t border-[#D4AF37]/25 bg-[#07152E]/70 px-6 py-7 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ABOUT_SPECIALTIES.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group flex flex-col justify-between rounded-xl border border-[#F5F7FA]/10 bg-[#0B2347]/70 p-5 transition-colors duration-150 hover:border-[#D4AF37]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#00BFFF]/30 bg-[#07152E] text-[#00BFFF]">
                          <IconComponent className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <span className="h-px w-8 bg-[#D4AF37]/60" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-[#F5F7FA]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A7B5CA]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
