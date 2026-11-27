import {useState} from 'react';
import {ArrowRight, Box, Check} from 'lucide-react';
import {motion} from 'motion/react';
import {
  TECH_CATEGORIES,
  TECHNOLOGIES,
  TechnologyItem,
} from '../data/portfolioData';

export function TechnologyLabel({item}: {item: TechnologyItem}) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-xl border border-[#F5F7FA]/15 bg-[#F5F7FA] px-3 py-3.5 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FFB000]">
      {/* Consistent transparent logo display area preserving official colors */}
      <div className="flex h-10 w-10 items-center justify-center">
        {!logoFailed ? (
          <img
            src={item.logoPath}
            alt={`${item.name} logo`}
            width={34}
            height={34}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="max-h-8 max-w-8 h-auto w-auto object-contain"
          />
        ) : (
          <Box className="h-6 w-6 text-[#07152E]/60" aria-hidden="true" />
        )}
      </div>

      <span className="mt-2.5 text-xs font-semibold text-[#07152E] whitespace-nowrap">
        {item.name}
      </span>
      <span className="mt-0.5 text-[10px] leading-tight text-[#07152E]/70">
        {item.domain}
      </span>
    </div>
  );
}

export function TechnologiesSection() {
  const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#services');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const techByName = new Map(TECHNOLOGIES.map((tech) => [tech.name, tech]));

  return (
    <section
      id="technologies"
      className="border-b border-[#D4AF37]/20 bg-[#0B2347]/45 py-16 sm:py-20 text-[#F5F7FA]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
        >
          <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#00BFFF]">
                TECHNICAL EXPERTISE
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#F5F7FA] sm:text-4xl">
                Technologies I Work With
              </h2>
              <p className="mt-2 text-sm text-[#A7B5CA] sm:text-base">
                Core platforms, languages, databases, and automation tools organized by technical
                discipline.
              </p>
            </div>

            <a
              href="#services"
              onClick={handleScrollToServices}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 self-start rounded-full border border-[#D4AF37]/60 bg-[#07152E] px-5 py-2 text-xs font-semibold text-[#FFB000] transition-colors hover:bg-[#FFB000] hover:text-[#07152E] whitespace-nowrap shrink-0 md:self-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 4 categorized technical expertise cards containing official logos */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TECH_CATEGORIES.map((category) => {
              const items = category.techNames
                .map((name) => techByName.get(name))
                .filter((item): item is TechnologyItem => Boolean(item));

              return (
                <div
                  key={category.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-[#07152E] p-6 transition-colors duration-150 hover:border-[#D4AF37]/60"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#F5F7FA]/10 pb-3.5">
                      <h3 className="font-display text-xl font-bold text-[#F5F7FA]">
                        {category.title}
                      </h3>
                      <span className="h-1.5 w-8 rounded-full bg-[#00BFFF]/75" aria-hidden="true" />
                    </div>

                    <ul className="mt-4 space-y-2">
                      {category.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#A7B5CA] sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean white official logo cards inside each category */}
                  <div
                    className={`mt-6 grid gap-3 ${
                      items.length >= 4
                        ? 'grid-cols-2 sm:grid-cols-4'
                        : 'grid-cols-2'
                    }`}
                  >
                    {items.map((tech) => (
                      <TechnologyLabel key={tech.name} item={tech} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
