import {useState} from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  DatabaseZap,
  Layers,
  Workflow,
} from 'lucide-react';
import {ServiceItem, ServiceOption} from '../data/portfolioData';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceOption: ServiceOption) => void;
}

function ServiceIcon({iconName}: {iconName: ServiceItem['iconName']}) {
  switch (iconName) {
    case 'database-zap':
      return <DatabaseZap className="h-5 w-5" aria-hidden="true" />;
    case 'workflow':
      return <Workflow className="h-5 w-5" aria-hidden="true" />;
    case 'layers':
      return <Layers className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServiceCard({service, onSelectService}: ServiceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isPrimary = Boolean(service.isPrimary);
  const panelId = `service-details-${service.id}`;

  return (
    <article
      className={`group flex flex-col rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 ${
        isPrimary
          ? 'border-[#D4AF37]/60 bg-[#0B2347] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.65)] hover:border-[#FFB000]'
          : 'border-[#00BFFF]/20 bg-[#0B2347]/80 hover:border-[#D4AF37]/60'
      }`}
    >
      {/* Top subtle gold/electric accent hairline */}
      <div
        aria-hidden="true"
        className={`mb-5 h-0.5 w-12 rounded-full ${
          isPrimary ? 'bg-[#FFB000]' : 'bg-[#00BFFF]/70'
        }`}
      />

      {/* Card header: technical icon + subheading */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F5F7FA]/10 pb-5">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
            isPrimary
              ? 'border-[#FFB000]/60 bg-[#07152E] text-[#FFB000]'
              : 'border-[#00BFFF]/35 bg-[#07152E] text-[#00BFFF]'
          }`}
        >
          <ServiceIcon iconName={service.iconName} />
        </div>

        <div className="text-right text-xs font-medium text-[#A7B5CA]">
          <span className="tabular-nums font-semibold text-[#D4AF37]">
            {service.number}
          </span>
          {service.badgeLabel && (
            <>
              <span className="mx-1.5 text-[#00BFFF]" aria-hidden="true">
                ·
              </span>
              <span>{service.badgeLabel}</span>
            </>
          )}
        </div>
      </div>

      {/* Heading */}
      <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-[#F5F7FA]">
        {service.title}
      </h3>

      {/* Collapsible description & capabilities list */}
      {isExpanded && (
        <div id={panelId} className="mt-4 border-t border-[#F5F7FA]/10 pt-4">
          <p className="text-sm leading-relaxed text-[#A7B5CA]">
            {service.description}
          </p>

          <div className="mt-5 border-t border-[#F5F7FA]/10 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
              Services Include
            </p>
            <ul className="mt-3 space-y-2.5">
              {service.capabilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[#F5F7FA]/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00BFFF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Card actions: Primary CTA + Read/Hide description toggle */}
      <div className="mt-6 flex flex-col gap-3 border-t border-[#F5F7FA]/10 pt-5">
        <button
          type="button"
          onClick={() => onSelectService(service.preselectedService)}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B2347] ${
            isPrimary
              ? 'bg-[#FFB000] text-[#07152E] hover:bg-[#D4AF37]'
              : 'border border-[#D4AF37]/60 bg-[#07152E] text-[#F5F7FA] hover:bg-[#D4AF37] hover:text-[#07152E]'
          }`}
        >
          <span>{service.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={panelId}
          onClick={() => setIsExpanded((prev) => !prev)}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 text-xs font-semibold tracking-wide text-[#00BFFF] underline decoration-[#D4AF37]/60 underline-offset-4 transition-colors hover:text-[#FFB000] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BFFF] rounded-sm"
        >
          <span>{isExpanded ? 'Hide Description' : 'Read Description'}</span>
          {isExpanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
}
