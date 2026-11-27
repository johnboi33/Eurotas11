import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {SERVICES, ServiceOption} from '../data/portfolioData';
import {ServiceCard} from './ServiceCard';

interface ServicesSectionProps {
  onSelectServiceAndScroll: (serviceOption: ServiceOption) => void;
}

export function ServicesSection({onSelectServiceAndScroll}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#D4AF37]/20 bg-[#07152E] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Split header row */}
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col justify-between gap-6 border-b border-[#D4AF37]/20 pb-8 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
              WHAT I DO
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold text-[#F5F7FA] sm:text-4xl">
              Technical Services I Offer
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4 md:items-end md:text-right">
            <p className="text-sm leading-relaxed text-[#A7B5CA] sm:text-base">
              Practical technical solutions for developers, SaaS founders, and agricultural
              commodity businesses.
            </p>
            <button
              type="button"
              onClick={() => onSelectServiceAndScroll('AI-Built Application Troubleshooting')}
              aria-label="Inquire about technical services"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0B2347] text-[#FFB000] transition-colors hover:border-[#FFB000] hover:bg-[#FFB000] hover:text-[#07152E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000]"
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={onSelectServiceAndScroll}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
